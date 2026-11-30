// Checks every spec against Chief's voice (docs/social/VOICE.md) and the reel's shape (shapes.ts)
// before the camera spends anything on it: the banned words and phrases, no emoji, the word and
// number budgets, the copy limits the posting desk depends on.
//
//   bun check.ts [name…]          (all specs when no name is given)
//   bun check.ts --hold <name…>   a spec that fails is held (engine/held.ts) with its problems

import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import { brand } from './brand'
import { hold } from './engine/held'
import type { ReelSpec } from './engine/types'
import { shapeProblems } from './shapes'

const dir = resolve(import.meta.dir, 'specs')
const holding = process.argv.includes('--hold')
const wanted = process.argv.slice(2).filter((arg) => arg !== '--hold')
const names = wanted.length ? wanted : [...new Set(readdirSync(dir).filter((f) => /\.(ts|json)$/.test(f)).map((file) => file.replace(/\.(ts|json)$/, '')))]

/** docs/social/VOICE.md, "Never". */
const BANNED = [
  'game-changer', 'game changer', 'revolutionize', 'revolutionise', 'unlock', 'seamless', 'leverage', 'supercharge', 'empower',
  "in today's fast-paced world", 'the future of work', "let's dive in", "here's the thing", 'did you know', 'buckle up',
  'this changes everything', 'follow for more', 'synergy', 'cutting-edge', 'next-level', 'effortless', 'magic',
]
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u
const SPOKEN_NUMBER = /\b(\d[\d,.]*|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|hundred|thousand|million|percent)\b/gi

export function voiceProblems(text: string): string[] {
  const problems: string[] = []
  const lower = text.toLowerCase().replace(/[’]/g, "'")
  for (const phrase of BANNED) if (lower.includes(phrase)) problems.push(`uses "${phrase}" (VOICE.md, Never)`)
  if (EMOJI.test(text)) problems.push('has an emoji')
  if (/\bnot (just )?\w+[^.]*?, (it's|it is|but) /i.test(text)) problems.push('is a knock-down contrast ("not X, it\'s Y")')
  if (/!/.test(text)) problems.push('has an exclamation mark')
  return problems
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
  problems.push(...shapeProblems(reel))
  if (problems.length) {
    bad++
    console.log(`${name}:\n  ${problems.join('\n  ')}`)
    if (holding) hold(brand, name, 'script', problems)
  } else console.log(`${name}: passes`)
}
process.exit(bad ? 1 : 0)
