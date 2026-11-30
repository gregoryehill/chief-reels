/**
 * Prints the reels the camera should film, one name a line: specs with no film on the shelf that
 * aren't held for this very version of the spec (engine/held.ts).
 *
 *   bun engine/due.ts [--brand file]
 */
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import { due } from './held'
import type { Brand } from './types'

const i = process.argv.indexOf('--brand')
const file = resolve(i > 0 ? process.argv[i + 1] : process.env.REEL_BRAND ?? resolve(import.meta.dir, '../brand.ts'))
const { brand } = (await import(pathToFileURL(file).href)) as { brand: Brand }
for (const name of due(brand)) console.log(name)
