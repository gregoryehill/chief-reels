/**
 * The reel's sound effects: the marks the frame asks for (a whoosh on every cut, a tick on every
 * count, a thud under every stamp, a hit on the payoff), placed from the brand's library of
 * recorded effects to the millisecond, panned a little, and summed into one stereo track. Every
 * file in the library is trimmed and peaks at −1 dBFS, so the gains below mean the same for each.
 */
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

export interface Mark {
  t: number
  kind: string
  gain: number
}

export const RATE = 48000

/** Which recording each mark plays, how loud (dB under the file's peak), and how far it may pan. */
const PLAYS: Record<string, { file: string; db: number; pan: number; lead?: number }> = {
  // A cut: the whoosh peaks on the cut, so it starts a little before.
  whoosh: { file: 'whoosh', db: -9, pan: 0.35, lead: 0.32 },
  wipe: { file: 'whoosh', db: -6, pan: 0.5, lead: 0.32 },
  swipe: { file: 'marker', db: -15, pan: 0.15 },
  pop: { file: 'pop', db: -12, pan: 0.1 },
  tick: { file: 'tick', db: -16, pan: 0.25 },
  rise: { file: 'whoosh', db: -16, pan: 0.1, lead: 0.2 },
  hit: { file: 'hit', db: -8, pan: 0 },
  thud: { file: 'thud', db: -5, pan: 0 },
  // The payoff: a riser that ends on it, then the hit.
  drop: { file: 'riser', db: -12, pan: 0, lead: 1.24 },
}

async function load(file: string): Promise<Float32Array[]> {
  const proc = Bun.spawn(['ffmpeg', '-v', 'error', '-i', file, '-ac', '2', '-ar', String(RATE), '-f', 'f32le', '-'], { stdout: 'pipe' })
  const bytes = new Uint8Array(await new Response(proc.stdout).arrayBuffer())
  const all = new Float32Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 4))
  const n = all.length / 2
  const L = new Float32Array(n)
  const R = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    L[i] = all[2 * i]
    R[i] = all[2 * i + 1]
  }
  return [L, R]
}

/** The marks as one stereo track, `seconds` long, from the recordings in `dir`. */
export async function effects(marks: Mark[], seconds: number, dir: string): Promise<Float32Array[]> {
  const n = Math.ceil(seconds * RATE)
  const out = [new Float32Array(n), new Float32Array(n)]
  const cache = new Map<string, Float32Array[]>()
  let side = 1
  for (const mark of marks) {
    const play = PLAYS[mark.kind]
    if (!play) continue
    const file = resolve(dir, `${play.file}.wav`)
    if (!existsSync(file)) throw new Error(`no ${play.file}.wav in ${dir}`)
    if (!cache.has(file)) cache.set(file, await load(file))
    const [L, R] = cache.get(file) as Float32Array[]
    const gain = Math.pow(10, play.db / 20) * mark.gain
    side = -side
    const pan = play.pan * side
    const start = Math.round((mark.t / 1000 - (play.lead ?? 0)) * RATE)
    const fade = Math.round(0.03 * RATE)
    for (let k = 0; k < L.length; k++) {
      const i = start + k
      if (i < 0 || i >= n) continue
      const tail = Math.min(1, (L.length - k) / fade)
      out[0][i] += L[k] * gain * tail * (1 - pan)
      out[1][i] += R[k] * gain * tail * (1 + pan)
    }
    // The payoff lands with the hit, as the riser ends.
    if (mark.kind === 'drop') marks.push({ t: mark.t, kind: 'hit', gain: 1 })
  }
  return out
}

/** 16-bit stereo WAV at the film's rate. */
export function wav(ch: Float32Array[]): Uint8Array {
  const n = ch[0].length
  const buf = new ArrayBuffer(44 + n * 4)
  const v = new DataView(buf)
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
  str(0, 'RIFF')
  v.setUint32(4, 36 + n * 4, true)
  str(8, 'WAVE')
  str(12, 'fmt ')
  v.setUint32(16, 16, true)
  v.setUint16(20, 1, true)
  v.setUint16(22, 2, true)
  v.setUint32(24, RATE, true)
  v.setUint32(28, RATE * 4, true)
  v.setUint16(32, 4, true)
  v.setUint16(34, 16, true)
  str(36, 'data')
  v.setUint32(40, n * 4, true)
  for (let i = 0; i < n; i++) {
    v.setInt16(44 + i * 4, Math.max(-1, Math.min(1, ch[0][i])) * 32767, true)
    v.setInt16(46 + i * 4, Math.max(-1, Math.min(1, ch[1][i])) * 32767, true)
  }
  return new Uint8Array(buf)
}
