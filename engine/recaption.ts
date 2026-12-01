/**
 * Rewrites the captions of a reel already on the shelf from its spec's `copy`, without filming it
 * again: for when only the words under a reel change (a caption that breaks the voice, a better
 * link). The film, cover and everything else in <publish.dir>/<name>.json stay as they are.
 *
 *   bun engine/recaption.ts <name…> [--brand file]
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import { captionProblems, captionsFor } from './captions'
import { specFile } from './held'
import type { Brand, ReelSpec } from './types'

const i = process.argv.indexOf('--brand')
const file = resolve(i > 0 ? process.argv[i + 1] : process.env.REEL_BRAND ?? resolve(import.meta.dir, '../brand.ts'))
const { brand } = (await import(pathToFileURL(file).href)) as { brand: Brand }
const names = process.argv.slice(2).filter((arg, k, all) => !arg.startsWith('--') && all[k - 1] !== '--brand')
let bad = 0
for (const name of names) {
  const shelfFile = resolve(brand.publish.dir, `${name}.json`)
  const spec = specFile(brand, name)
  if (!existsSync(shelfFile) || !spec) {
    console.log(`${name}: not on the shelf, or no spec`)
    bad++
    continue
  }
  const reel = spec.endsWith('.ts') ? ((await import(pathToFileURL(spec).href)).reel as ReelSpec) : (JSON.parse(readFileSync(spec, 'utf8')) as ReelSpec)
  const captions = captionsFor(brand, reel, name)
  const problems = captionProblems(reel, captions)
  if (problems.length) {
    console.log(`${name}: ${problems.join('; ')}`)
    bad++
    continue
  }
  const post = JSON.parse(readFileSync(shelfFile, 'utf8'))
  writeFileSync(shelfFile, `${JSON.stringify({ ...post, page: reel.article, captions, tags: reel.copy.tags }, null, 2)}\n`)
  console.log(`${name}: captions rewritten`)
}
process.exit(bad ? 1 : 0)
