// Checks every spec against Chief's voice (docs/social/VOICE.md) and the reel's shape (shapes.ts)
// before the camera spends anything on it: the banned words and phrases, no emoji, the word and
// number budgets, the copy limits the posting desk depends on.
//
//   bun check.ts [name…]          (all specs when no name is given)
//   bun check.ts --hold <name…>   a spec that fails is held (engine/held.ts) with its problems

import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import { brand, TEAM_NAMES } from './brand'
import { hold } from './engine/held'
import type { ReelSpec } from './engine/types'
import { shapeProblems } from './shapes'

const dir = resolve(import.meta.dir, 'specs')
const holding = process.argv.includes('--hold')
const wanted = process.argv.slice(2).filter((arg) => arg !== '--hold')
const names = wanted.length ? wanted : [...new Set(readdirSync(dir).filter((f) => /\.(ts|json)$/.test(f)).map((file) => file.replace(/\.(ts|json)$/, '')))]

/** VOICE.md, "Words" and "Never": the hype, and every word the homepage never uses. */
const BANNED = [
  'game-changer', 'game changer', 'revolutionize', 'revolutionise', 'unlock', 'seamless', 'leverage', 'supercharge', 'empower',
  "in today's fast-paced world", 'the future of work', "let's dive in", "here's the thing", 'did you know', 'buckle up',
  'this changes everything', 'follow for more', 'synergy', 'cutting-edge', 'next-level', 'effortless', 'magic',
  'workspace', 'company brain', 'harness', 'multiplayer', 'orchestrat', 'autonomous', 'never sleeps', '24/7',
  'replace your staff', 'replace your team', 'transform your', 'delve', 'game changing',
]
/** Whole words the homepage never uses: "agent" (say employee or worker). */
const BANNED_WORDS: [RegExp, string][] = [[/\bagents?\b/i, 'says "agent"; the site says AI employee or worker']]
/** Chief's internal workers aren't on the site, so a viewer can't know them. Only TEAM_NAMES appear. */
const INTERNAL = ['Pagoda', 'Quill', 'Rook', 'Virgil', 'Sentinel', 'Sextant', 'Raynor', 'Wren', 'Juno']
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u
const SPOKEN_NUMBER = /\b(\d[\d,.]*|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|hundred|thousand|million|percent)\b/gi

export function voiceProblems(text: string): string[] {
  const problems: string[] = []
  const lower = text.toLowerCase().replace(/[’]/g, "'")
  for (const phrase of BANNED) if (lower.includes(phrase)) problems.push(`uses "${phrase}" (VOICE.md, Never)`)
  for (const [pattern, why] of BANNED_WORDS) if (pattern.test(text)) problems.push(why)
  for (const name of INTERNAL) if (new RegExp(`\\b${name}\\b`).test(text)) problems.push(`names "${name}", an internal worker not on the site; only the 15 on letchief.work appear`)
  if (EMOJI.test(text)) problems.push('has an emoji')
  if (/\bnot (just )?\w+[^.]*?, (it's|it is|but) /i.test(text)) problems.push('is a knock-down contrast ("not X, it\'s Y")')
  if (/!/.test(text)) problems.push('has an exclamation mark')
  return problems
}

/** Every string a scene puts on screen. */
function onScreen(show: unknown): string[] {
  if (typeof show === 'string') return [show]
  if (Array.isArray(show)) return show.flatMap(onScreen)
  if (show && typeof show === 'object') return Object.entries(show).flatMap(([key, value]) => (key === 'kind' || key === 'on' || key === 'status' ? [] : onScreen(value)))
  return []
}

let bad = 0
for (const name of names) {
  let reel: ReelSpec
  try {
    reel = (await import(pathToFileURL(resolve(dir, `${name}.ts`)).href)).reel as ReelSpec
  } catch {
    reel = JSON.parse(readFileSync(resolve(dir, `${name}.json`), 'utf8')) as ReelSpec
  }
  const problems: string[] = []
  const said = reel.beats.map((beat) => beat.say).join(' ')
  const words = said.split(/\s+/).filter(Boolean).length
  // About 3.2 words a second once the take is tightened: 100 words is a little over 30 seconds.
  if (words > 105) problems.push(`the script is ${words} words; 105 at most`)
  const groups = said.replace(SPOKEN_NUMBER, '#').replace(/#(\s*(and|point|in)?\s*#)+/g, '#').match(/#/g)?.length ?? 0
  if (groups > 4) problems.push(`${groups} numbers are said; four at most, the rest on screen`)
  for (const [i, beat] of reel.beats.entries()) for (const why of voiceProblems(beat.say)) problems.push(`beat ${i + 1} ${why}`)
  for (const [key, text] of Object.entries(reel.copy)) if (typeof text === 'string') for (const why of voiceProblems(text)) problems.push(`copy.${key} ${why}`)
  // What's on screen is held to the same words as what's said.
  for (const [i, beat] of reel.beats.entries()) for (const why of voiceProblems(onScreen(beat.show).join(' '))) problems.push(`beat ${i + 1} on screen ${why}`)
  for (const [i, beat] of reel.beats.entries()) if (beat.show.kind === 'worker' && !TEAM_NAMES.includes(beat.show.who)) problems.push(`beat ${i + 1} shows "${beat.show.who}"; the workers are ${TEAM_NAMES.join(', ')}`)
  // Every business in a story is an example, and says so (VOICE.md, "Examples are examples").
  const arm = reel.test?.arm
  if (arm === 'job-story' || arm === 'promotion') {
    const screen = reel.beats.flatMap((beat) => onScreen(beat.show)).join(' ')
    if (!/\bexample\b/i.test(screen)) problems.push('no card says the business is an example (VOICE.md, "Examples are examples")')
    if (!/\bexample\b/i.test(`${reel.copy.opening} ${reel.copy.more} ${reel.copy.ask}`)) problems.push('the caption never says the business is an example')
  }
  problems.push(...shapeProblems(reel))
  if (problems.length) {
    bad++
    console.log(`${name}:\n  ${problems.join('\n  ')}`)
    if (holding) hold(brand, name, 'script', problems)
  } else console.log(`${name}: passes`)
}
process.exit(bad ? 1 : 0)
