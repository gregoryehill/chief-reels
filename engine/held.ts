/**
 * Reels the checks held back, and why. A spec that fails its script check, or a film that fails
 * the film checks, gets a record at `<brand.publish.held>/<name>.json` instead of a place on the
 * shelf. The record carries a fingerprint of the spec, so the camera does not film the same spec
 * again; once the writer changes the spec, the fingerprint no longer matches and it is filmed anew.
 * A film that passes removes its record.
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

import type { Brand } from './types'

export interface Held {
  name: string
  /** sha256 of the spec file the problems were found in. */
  spec: string
  /** "script": the spec failed its checks and was not filmed; "film": it was filmed and failed. */
  stage: 'script' | 'film'
  at: string
  problems: string[]
}

export function specFile(brand: Brand, name: string): string | undefined {
  for (const ext of ['ts', 'json']) {
    const file = resolve(brand.specs, `${name}.${ext}`)
    if (existsSync(file)) return file
  }
  return undefined
}

export function specHash(brand: Brand, name: string): string {
  const file = specFile(brand, name)
  return file ? new Bun.CryptoHasher('sha256').update(readFileSync(file)).digest('hex') : ''
}

const heldDir = (brand: Brand): string | undefined => brand.publish.held

export function readHeld(brand: Brand, name: string): Held | undefined {
  const dir = heldDir(brand)
  const file = dir && resolve(dir, `${name}.json`)
  return file && existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Held) : undefined
}

export function hold(brand: Brand, name: string, stage: Held['stage'], problems: string[]): void {
  const dir = heldDir(brand)
  if (!dir) return
  mkdirSync(dir, { recursive: true })
  const record: Held = { name, spec: specHash(brand, name), stage, at: new Date().toISOString(), problems }
  writeFileSync(resolve(dir, `${name}.json`), `${JSON.stringify(record, null, 2)}\n`)
}

export function release(brand: Brand, name: string): void {
  const dir = heldDir(brand)
  if (dir) rmSync(resolve(dir, `${name}.json`), { force: true })
}

/** The specs the camera should film: not on the shelf, and not held for this very version of the spec. */
export function due(brand: Brand): string[] {
  const names = [...new Set(readdirSync(brand.specs).filter((f) => /\.(ts|json)$/.test(f)).map((f) => f.replace(/\.(ts|json)$/, '')))]
  return names.filter((name) => {
    if (existsSync(resolve(brand.publish.dir, `${name}.json`))) return false
    const held = readHeld(brand, name)
    return !held || held.spec !== specHash(brand, name)
  })
}
