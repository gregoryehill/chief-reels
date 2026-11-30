/**
 * The shape every Chief reel keeps. A spec that drifts from it is held before anything is spent on
 * filming it (check.ts, engine/held.ts).
 *
 *   1. The hook: a picture or a big plain sentence, one short line, never a question.
 *   2. The app on screen: at least one of Chief's own surfaces (a chat, the board, an approval),
 *      so every reel shows the product a viewer can go and check.
 *   3. The turn: one beat marked `drop`, from the third beat on, with room after it.
 *   4. The question and what to do: two blue title cards, a question and then an action.
 *   5. The end card, silent.
 */
import type { ReelSpec } from './engine/types'

type Kind = ReelSpec['beats'][number]['show']['kind']

/** The kinds of reel the lab compares. */
export const ARMS = ['how-it-works', 'story', 'practice'] as const

const APP: Kind[] = ['chat', 'board', 'approve']
const words = (text: string): number => text.split(/\s+/).filter(Boolean).length

export function shapeProblems(reel: ReelSpec): string[] {
  const problems: string[] = []
  const beats = reel.beats
  const n = beats.length
  const kinds = beats.map((beat) => beat.show.kind)
  if (n < 7 || n > 10) problems.push(`${n} beats; a reel has 7 to 10`)
  if (n < 5) return problems

  const end = beats[n - 1]
  if (end.show.kind !== 'end') problems.push('the last beat is not the end card')
  else if (end.say.trim()) problems.push('the end card says something; it is silent')

  const [ask, act] = [beats[n - 3], beats[n - 2]]
  const blueTitle = (beat: (typeof beats)[number]): boolean => beat.show.kind === 'title' && beat.tone === 'marker'
  if (!blueTitle(ask) || !blueTitle(act)) problems.push('the two beats before the end are not blue title cards (a question, then what to do)')
  if (!ask.say.trim().endsWith('?')) problems.push(`beat ${n - 2} should be the question; it doesn't end with a question mark`)
  if (act.say.trim().endsWith('?')) problems.push(`beat ${n - 1} should say what to do, not ask`)
  if (words(ask.say) > 7) problems.push(`the question is ${words(ask.say)} words; 7 at most`)
  if (words(act.say) > 10) problems.push(`the action is ${words(act.say)} words; 10 at most`)

  if (beats[0].say.trim().endsWith('?')) problems.push('the hook is a question; state the fact')
  if (words(beats[0].say) > 16) problems.push(`the hook is ${words(beats[0].say)} words; 16 at most, under three seconds`)

  if (!kinds.some((kind) => APP.includes(kind))) problems.push('no chat, board or approve scene: every reel shows Chief itself')

  const drops = beats.flatMap((beat, i) => (beat.drop ? [i] : []))
  if (drops.length !== 1) problems.push(`${drops.length} beats have a drop; one turn, exactly`)
  else if (drops[0] < 2 || drops[0] > n - 4) problems.push(`the turn (drop) is beat ${drops[0] + 1}; it belongs between beat 3 and beat ${n - 3}`)

  const arm = reel.test?.arm
  if (arm && !(ARMS as readonly string[]).includes(arm)) problems.push(`the arm "${arm}" is not one the lab knows (${ARMS.join(', ')})`)

  const body = kinds.slice(0, n - 3)
  if (new Set(body).size < 3) problems.push(`only ${new Set(body).size} kinds of scene before the question; use at least 3 so the picture keeps changing`)
  for (let i = 2; i < n - 1; i++) if (kinds[i] === kinds[i - 1] && kinds[i] === kinds[i - 2]) problems.push(`beats ${i - 1} to ${i + 1} are all ${kinds[i]} scenes; never three in a row`)
  beats.forEach((beat, i) => {
    if (words(beat.say) > 22) problems.push(`beat ${i + 1} says ${words(beat.say)} words; 22 at most`)
  })
  return problems
}
