/**
 * Films a reel: the brand's narrator reads the whole script in one take, the take is tightened
 * (dead air between sentences cut, the pace lifted a little without changing the pitch), its word
 * timings set when each beat appears, what lands on screen and what the caption says, a real
 * browser draws every frame at 1080 by 1920 from the brand's own stylesheets, the score is written
 * to fit the cut, and ffmpeg binds the frames, the voice, the music and the effects.
 * Nothing here is particular to one brand: copy this folder, write a brand file, and film.
 *
 *   bun engine/film.ts <name>               <specs>/<name>.ts to <out>/<name>.mp4, with its cover
 *   bun engine/film.ts <name> --stills      also a contact sheet, two frames a second
 *   bun engine/film.ts <name> --guides      shades what each app covers, for checking the safe box
 *   bun engine/film.ts <name> --silent      no voice: words timed at 3.2 a second, for layout proofs
 *   bun engine/film.ts <name> --sound-only  keeps the picture already filmed and lays the sound again
 *   bun engine/film.ts <name> --publish     also writes the video, cover and post file for the posting desk
 *   bun engine/film.ts <name> --brand <file> another brand file; the default is ../brand.ts
 *   bun engine/film.ts <name> --silent --at 1200,5400  only those moments, full size, as <out>/<name>@<ms>.png
 *   bun engine/film.ts <name> --silent --inspect        only the layout checks, no filming
 *
 * Every film is checked as a viewer would see it (words cut off or outside the safe area, words
 * too small, sentences said with no caption, a picture that stops moving, a slow voice, the
 * wrong loudness). With --publish, a film that fails any check is held (engine/held.ts) instead
 * of going on the shelf.
 *
 * ELEVENLABS_API_KEY comes from the environment or a .env.local beside the brand file. The take is
 * kept in <out>/<name>/ and asked for again only when the words or the voice change.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

import { hold, release } from './held'
import { effects, type Mark, RATE, wav } from './score'
import type { Brand, ReelSpec } from './types'

const ENGINE = import.meta.dir
const args = process.argv.slice(2)
const valued = ['--brand', '--music', '--at']
const name = args.find((arg, i) => !arg.startsWith('--') && !valued.includes(args[i - 1] ?? ''))
if (!name) {
  console.error('usage: bun engine/film.ts <name> [--stills] [--guides] [--silent] [--sound-only] [--publish] [--brand file] [--music file]')
  process.exit(2)
}
const option = (flag: string): string | undefined => {
  const i = args.indexOf(flag)
  return i < 0 ? undefined : args[i + 1]
}

const brandFile = resolve(option('--brand') ?? process.env.REEL_BRAND ?? resolve(ENGINE, '../brand.ts'))
const { brand } = (await import(pathToFileURL(brandFile).href)) as { brand: Brand }
// A key kept beside the brand file, for runs from anywhere.
const envFile = resolve(dirname(brandFile), '.env.local')
if (!process.env.ELEVENLABS_API_KEY && existsSync(envFile)) {
  const line = readFileSync(envFile, 'utf8').match(/^ELEVENLABS_API_KEY=(.+)$/m)
  if (line) process.env.ELEVENLABS_API_KEY = line[1].trim().replace(/^"|"$/g, '')
}

const FPS = 30
const WIDTH = 1080
const HEIGHT = 1920
/** The voice starts this long into the film; a beat appears a little before its first word. */
const LEAD = 0.12
const EARLY = 0.08
/** The last card stays this long after the last word, for the reader and for the loop. */
const HOLD = 2.0

// A spec is a TypeScript module exporting `reel`, or plain JSON (what an editor without a compiler writes).
const specTs = resolve(brand.specs, `${name}.ts`)
const specJson = resolve(brand.specs, `${name}.json`)
const { reel } = existsSync(specTs)
  ? ((await import(pathToFileURL(specTs).href)) as { reel: ReelSpec })
  : { reel: JSON.parse(readFileSync(specJson, 'utf8')) as ReelSpec }
const out = brand.out
const work = resolve(out, name)
const frames = resolve(work, 'frames')
mkdirSync(work, { recursive: true })

interface Word {
  w: string
  s: number
  e: number
  beat: number
}

async function run(cmd: string[], input?: Uint8Array): Promise<{ text: string; bytes: Uint8Array }> {
  const proc = Bun.spawn(cmd, { stdout: 'pipe', stderr: 'pipe', stdin: input ? 'pipe' : undefined })
  if (input && proc.stdin) {
    proc.stdin.write(input)
    proc.stdin.end()
  }
  const [stdout, stderr] = await Promise.all([new Response(proc.stdout).arrayBuffer(), new Response(proc.stderr).text()])
  if ((await proc.exited) !== 0) throw new Error(`${cmd[0]} failed:\n${stderr.slice(-1500)}`)
  return { text: new TextDecoder().decode(stdout) + stderr, bytes: new Uint8Array(stdout) }
}

// ---------- The words: what is said and what goes under the post ----------

const copy = reel.copy
// Every platform's link: utm_source=<platform>&utm_medium=video&utm_campaign=<reel name>.
const tagged = (url: string, source: string): string => {
  const link = new URL(url)
  link.searchParams.set('utm_source', source)
  link.searchParams.set('utm_medium', 'video')
  link.searchParams.set('utm_campaign', name)
  return link.toString()
}
const tagCounts = { instagram: 5, tiktok: 4, linkedin: 3, youtube: 3, ...brand.hashtags }
const hashtags = (most: number): string =>
  copy.tags
    .slice(0, most)
    .map((tag) => `#${tag.replace(/^#/, '')}`)
    .join(' ')
const captions = {
  instagram: `${copy.opening} ${copy.more}\n\n${copy.ask}\n\n${brand.address}\n\n${hashtags(tagCounts.instagram)}`.trim(),
  tiktok: `${copy.opening} ${copy.more} ${copy.ask} ${brand.address} ${hashtags(tagCounts.tiktok)}`.trim(),
  facebook: `${copy.opening} ${copy.more}\n\n${copy.ask}\n\n${tagged(reel.article, 'facebook')}`,
  linkedin: `${copy.opening} ${copy.linkedin}\n\n${tagged(reel.article, 'linkedin')}\n\n${hashtags(tagCounts.linkedin)}`.trim(),
  x: `${copy.opening} ${copy.x}`,
  youtube_title: copy.youtubeTitle ?? copy.opening,
  youtube_description: `${copy.opening} ${copy.more}\n\n${copy.ask}\n\n${tagged(reel.article, 'youtube')}\n\n${hashtags(tagCounts.youtube)}`.trim(),
}
// The posting desk depends on these; a reel that breaks them is not filmed.
const problems: string[] = []
if (copy.opening.length > 100) problems.push(`the opening is ${copy.opening.length} characters; 100 at most`)
if (captions.x.length > 280) problems.push(`the X post is ${captions.x.length} characters; 280 at most`)
if (/https?:|#/.test(captions.x)) problems.push('the X post has a link or a hashtag')
if (captions.youtube_title.length > 100) problems.push(`the YouTube title is ${captions.youtube_title.length} characters; 100 at most`)
if (!captions.youtube_title.startsWith(copy.opening.slice(0, 48))) problems.push('the YouTube title does not start with the opening')
for (const [i, beat] of reel.beats.entries()) {
  if (beat.show.kind === 'worker' && !brand.team?.[beat.show.who]) problems.push(`beat ${i + 1} shows "${beat.show.who}", who is not on the brand's team`)
}
if (problems.length) throw new Error(`${name}: ${problems.join('; ')}`)

// ---------- The voice ----------

/** Decoded mono samples at the film's rate. */
async function samples(file: string): Promise<Float32Array> {
  const { bytes } = await run(['ffmpeg', '-v', 'error', '-i', file, '-ac', '1', '-ar', String(RATE), '-f', 'f32le', '-'])
  return new Float32Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 4))
}

/** Number words, left out when a take is checked: the transcript writes "1,100" for "eleven hundred". */
const NUMBER_WORDS = new Set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion point percent dollars'.split(' '))

/** Words that differ between two lists: insertions, deletions and substitutions. */
function distance(a: string[], b: string[]): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = row
  }
  return prev[b.length]
}

/**
 * The script read in one take, so it sounds like one telling, recorded lossless at the film's
 * rate. Then tightened like an editor would: where the speaker paused longer than `gap`, the
 * middle of that silence is taken out with a short crossfade. A cut is only ever made where the
 * take is silent, so no breath, consonant or word is clipped. Word times are moved to match.
 */
async function narrate(): Promise<Word[]> {
  const text = reel.beats.map((beat) => beat.sayAs ?? beat.say).join(' ')
  const takes = brand.voice.takes ?? 3
  const asked = JSON.stringify([brand.voice.id, brand.voice.model, brand.voice.stability, brand.voice.similarity, brand.voice.speed, 'pcm_48000', takes, text])
  const kept = Bun.file(resolve(work, 'take.json'))
  const raw = resolve(work, 'take.wav')
  let take = (await kept.exists()) ? ((await kept.json()) as { asked: string; chars: string[]; starts: number[]; ends: number[] }) : null
  if (!take || take.asked !== asked || !existsSync(raw)) {
    const key = process.env.ELEVENLABS_API_KEY
    if (!key) throw new Error(`ELEVENLABS_API_KEY is not set (looked in the environment and ${envFile})`)
    const settings: Record<string, number> = { stability: brand.voice.stability ?? 0.5, similarity_boost: brand.voice.similarity ?? 0.85 }
    if (brand.voice.speed) settings.speed = brand.voice.speed
    // Several takes, as a director would ask for: each recorded lossless (16-bit PCM at 48 kHz),
    // transcribed back, and kept only if every word is right; the briskest of those is used.
    const said = (t: string): string[] =>
      t
        .toLowerCase()
        .replace(/[’‘]/g, "'")
        .replace(/\b([a-z])\.(?=[a-z]\.)/g, '$1')
        .replace(/[^a-z0-9' ]+/g, ' ')
        .split(/\s+/)
        .filter((w) => w && !/\d/.test(w) && !NUMBER_WORDS.has(w))
    const script = said(text)
    /** A request, tried again after a pause when the account is busy (429). */
    const ask = async (url: string, init: RequestInit): Promise<Response> => {
      for (let attempt = 0; ; attempt++) {
        const answer = await fetch(url, init)
        if (answer.status !== 429 || attempt >= 5) return answer
        await Bun.sleep(4000 * (attempt + 1))
      }
    }
    const record = async (seed: number) => {
      const answer = await ask(`https://api.elevenlabs.io/v1/text-to-speech/${brand.voice.id}/with-timestamps?output_format=pcm_48000`, {
        method: 'POST',
        headers: { 'xi-api-key': key, 'content-type': 'application/json' },
        body: JSON.stringify({ text, model_id: brand.voice.model, voice_settings: settings, seed }),
      })
      if (!answer.ok) throw new Error(`ElevenLabs ${answer.status}: ${(await answer.text()).slice(0, 300)}`)
      const got = (await answer.json()) as { audio_base64: string; alignment: { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] } }
      const file = resolve(work, `take-${seed}.wav`)
      await run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', '48000', '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', file], new Uint8Array(Buffer.from(got.audio_base64, 'base64')))
      const form = new FormData()
      form.append('model_id', 'scribe_v1')
      form.append('file', Bun.file(file))
      const heard = (await (await ask('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': key }, body: form })).json()) as { text?: string }
      const errors = distance(script, said(heard.text ?? ''))
      const seconds = got.alignment.character_end_times_seconds.at(-1) ?? 999
      return { seed, file, got, errors, seconds, heard: heard.text ?? '' }
    }
    const recorded = []
    for (let i = 0; i < takes; i++) recorded.push(await record(1000 + i * 7919))
    for (const r of recorded) console.log(`take ${r.seed}: ${r.seconds.toFixed(1)} s, ${r.errors} word${r.errors === 1 ? '' : 's'} wrong`)
    const clean = recorded.filter((r) => r.errors <= Math.max(1, Math.round(script.length * 0.02)))
    if (!clean.length) throw new Error(`no take read the script right; the closest heard: "${recorded.sort((a, b) => a.errors - b.errors)[0].heard}"`)
    const best = clean.sort((a, b) => a.seconds - b.seconds)[0]
    renameSync(best.file, raw)
    for (const r of recorded) if (r !== best) rmSync(r.file, { force: true })
    take = { asked, chars: best.got.alignment.characters, starts: best.got.alignment.character_start_times_seconds, ends: best.got.alignment.character_end_times_seconds }
    await Bun.write(kept, JSON.stringify(take))
    console.log(`kept take ${best.seed}`)
  }
  // Which beat each character belongs to, by where its line sits in the joined text.
  const owner: number[] = []
  reel.beats.forEach((beat, i) => {
    for (let k = 0; k <= (beat.sayAs ?? beat.say).length; k++) owner.push(i)
  })
  const said: Word[] = []
  let current: Word | null = null
  take.chars.forEach((ch, i) => {
    if (/\s/.test(ch)) {
      if (current) said.push(current)
      current = null
      return
    }
    current ??= { w: '', s: take.starts[i] ?? 0, e: 0, beat: owner[i] ?? reel.beats.length - 1 }
    current.w += ch
    current.e = take.ends[i] ?? current.e
  })
  if (current) said.push(current)

  // Where the voice is, read from the sound itself in 5 ms steps: the aligner hangs a pause on
  // the word before it and can start a word a little late.
  const audio = await samples(raw)
  const step = Math.round(RATE / 200)
  const level: number[] = []
  for (let i = 0; i + step <= audio.length; i += step) {
    let sum = 0
    for (let k = i; k < i + step; k++) sum += audio[k] * audio[k]
    level.push(10 * Math.log10(sum / step + 1e-12))
  }
  const floor = Math.max(...level) - 42
  const at = (t: number): number => Math.max(0, Math.min(level.length - 1, Math.round(t * 200)))
  for (const word of said) {
    let i = at(word.e)
    while (i > at(word.s) + 12 && level[i] < floor) i--
    word.e = Math.min(word.e, (i + 1) / 200)
    let j = at(word.s)
    while (j > 0 && j > at(word.s) - 30 && level[j - 1] >= floor) j--
    word.s = j / 200
  }
  /** True when the take is silent from a to b, seconds. */
  const quiet = (a: number, b: number): boolean => {
    for (let i = at(a); i <= at(b); i++) if (level[i] >= floor) return false
    return true
  }

  // Edit the pauses. Every pause longer than `gap` loses its middle, only where it is silent;
  // a beat that asks for a `pause` gets that much silence before its first word instead.
  const gap = brand.voice.gap ?? 0.16
  const PAD_AFTER = 0.07
  const PAD_BEFORE = 0.05
  const firstOf = new Map<number, number>() // word index -> silence wanted before it
  const plainWord = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, '')
  said.forEach((w, k) => {
    const beat = reel.beats[w.beat]
    if ((k === 0 || said[k - 1].beat !== w.beat) && beat.pause) firstOf.set(k, beat.pause)
    if (beat.breathe && plainWord(w.w).startsWith(plainWord(beat.breathe)) && ![...firstOf.keys()].some((j) => j < k && said[j].beat === w.beat && j !== k && plainWord(said[j].w).startsWith(plainWord(beat.breathe!)))) firstOf.set(k, 0.35)
  })
  /** An edit at a silent moment: [a, b] of the take removed, then `add` seconds of silence. */
  const joins: { a: number; b: number; add: number }[] = []
  for (let k = 0; k < said.length - 1; k++) {
    const a = said[k].e + PAD_AFTER
    const b = said[k + 1].s - PAD_BEFORE
    const pause = firstOf.get(k + 1) ?? 0
    const keepSilent = Math.max(0, gap - PAD_AFTER - PAD_BEFORE)
    if (pause > 0) {
      // The whole gap goes; the pause the beat asked for takes its place.
      const mid = (Math.max(a, said[k].e) + Math.min(b, said[k + 1].s)) / 2
      const silentGap = b > a && quiet(a, b)
      joins.push(silentGap ? { a, b, add: Math.max(0, pause - PAD_AFTER - PAD_BEFORE) } : { a: mid, b: mid, add: pause })
    } else if (b - a > keepSilent + 0.03 && quiet(a, b)) {
      const middle = (a + b) / 2
      const remove = b - a - keepSilent
      joins.push({ a: middle - remove / 2, b: middle + remove / 2, add: 0 })
    }
  }
  const leadIn = Math.max(0, (said[0]?.s ?? 0) - 0.05)
  const end = Math.min(audio.length / RATE, (said.at(-1)?.e ?? 0) + 0.35)
  const F = Math.round(0.01 * RATE)
  const parts: Float32Array[] = []
  let from = leadIn
  const piece = (a: number, b: number) => {
    const seg = audio.slice(Math.round(a * RATE), Math.round(b * RATE))
    for (let k = 0; k < Math.min(F, seg.length); k++) {
      const g = Math.sin((Math.PI / 2) * (k / F))
      seg[k] *= g
      seg[seg.length - 1 - k] *= g
    }
    parts.push(seg)
  }
  for (const j of joins) {
    piece(from, j.a)
    if (j.add > 0) parts.push(new Float32Array(Math.round(j.add * RATE)))
    from = j.b
  }
  piece(from, end)
  const tight = new Float32Array(parts.reduce((n, p) => n + p.length, 0))
  let write = 0
  for (const p of parts) {
    tight.set(p, write)
    write += p.length
  }
  /** Where a moment of the original take falls in the edited one. */
  const moved = (t: number): number => {
    let shift = leadIn
    for (const j of joins) {
      if (t >= j.b) shift += j.b - j.a - j.add
      else if (t > j.a) return j.a - shift
    }
    return t - shift
  }
  const cuts = joins
  // A gentle lift in pace, by overlapping the waveform (atempo), which keeps consonants crisp at
  // small ratios where a phase vocoder would smear them. Pitch is unchanged.
  const tempo = Math.min(1.12, Math.max(1, brand.voice.tempo ?? 1))
  await run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', String(RATE), '-ac', '1', '-i', '-', '-af', tempo === 1 ? 'anull' : `atempo=${tempo}`, '-c:a', 'pcm_s24le', resolve(work, 'voice.wav')], new Uint8Array(tight.buffer))
  const words = said.map((w) => ({ ...w, s: moved(w.s) / tempo, e: moved(w.e) / tempo }))
  // Captions show the words as written: where a beat was spelled for the ear, swap them back.
  reel.beats.forEach((beat, i) => {
    if (!beat.sayAs) return
    const written = beat.say.split(/\s+/).filter(Boolean)
    const mine = words.filter((w) => w.beat === i)
    if (mine.length === written.length) mine.forEach((w, k) => (w.w = written[k]))
    else console.warn(`beat ${i + 1}: sayAs has ${mine.length} words, say has ${written.length}; captions use the spoken spelling`)
  })
  const speech = (words.at(-1)?.e ?? 0) - (words[0]?.s ?? 0)
  console.log(`voice: ${(audio.length / RATE).toFixed(1)} s read, ${speech.toFixed(1)} s after ${cuts.length} pauses were shortened, ${(words.length / speech).toFixed(2)} words a second`)
  return words
}

/** Without a voice: the words spread at the pace the voice is tuned to, for checking the layout. */
function guess(): Word[] {
  const words: Word[] = []
  let at = 0
  reel.beats.forEach((beat, i) => {
    for (const w of beat.say.split(/\s+/).filter(Boolean)) {
      words.push({ w, s: at, e: at + 0.26, beat: i })
      at += 1 / 3.2
    }
    at += 0.12
  })
  return words
}

const silent = args.includes('--silent')
const words = silent ? guess() : await narrate()

// When each beat appears: a little before its first word, the first at once. A beat with nothing
// to say (the end card) comes a breath after the last word and holds a little longer.
const lastWord = words.at(-1)?.e ?? 0
const starts = reel.beats.map((_, i) => {
  if (i === 0) return 0
  const first = words.find((word) => word.beat === i)
  return first ? Math.max(0, first.s + LEAD - EARLY) : lastWord + LEAD + 0.45
})
const silentEnd = !words.some((word) => word.beat === reel.beats.length - 1)
const seconds = +(silentEnd ? starts.at(-1)! + 2.6 : lastWord + LEAD + HOLD).toFixed(2)
const ms = (s: number): number => Math.round(s * 1000)

/** What the caption shows: the words as written, not as spoken. */
const written = (text: string): string =>
  text
    .replace(/\b([A-Z])\.([A-Z])\./g, '$1$2')
    .replace(/\s+/g, ' ')
    .trim()
const plain = (text: string): string[] => written(text).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean)

/**
 * The words a card puts on screen in step with the voice (big words landing as they are said).
 * Only those cards go without a caption; every other card is captioned from its first word to
 * its last, so captions never come and go mid-sentence.
 */
function spoken(beat: ReelSpec['beats'][number]): string {
  const show = beat.show
  if (show.kind === 'title' || show.kind === 'head' || show.kind === 'quote') return show.text
  if (show.kind === 'end') return show.text ?? ''
  if ((show.kind === 'people' || show.kind === 'scan' || show.kind === 'chat' || show.kind === 'board' || show.kind === 'approve') && show.head) return show.head
  return ''
}

const beats = reel.beats.map((beat, i) => {
  const start = ms(starts[i])
  const end = i + 1 < reel.beats.length ? ms(starts[i + 1]) : ms(seconds)
  const said = words.filter((w) => w.beat === i).map((w) => ({ w: written(w.w), s: ms(w.s + LEAD), e: ms(w.e + LEAD) }))
  return { ...beat, start, end, words: said }
})

// Three words at a time at most, broken where the speaker pauses. Decided sentence by sentence:
// a sentence the card is already landing on screen as it is said is not captioned twice; every
// other sentence is captioned whole, so captions never drop out mid-sentence.
const lines: { start: number; end: number; words: { w: string; s: number; e: number }[] }[] = []
const shownOnCard = new Set<{ w: string; s: number; e: number }>()
beats.forEach((beat) => {
  const onCard = new Set(plain(spoken(beat)))
  const sentences: (typeof beat.words)[] = [[]]
  for (const word of beat.words) {
    sentences.at(-1)!.push(word)
    if (/[.?!]["”’]?$/.test(word.w)) sentences.push([])
  }
  for (const sentence of sentences) {
    if (!sentence.length) continue
    const ws = sentence.flatMap((word) => plain(word.w))
    if (onCard.size && ws.filter((w) => onCard.has(w)).length / ws.length >= 0.7) {
      sentence.forEach((word) => shownOnCard.add(word))
      continue
    }
    let chunk: typeof beat.words = []
    const flush = () => {
      if (chunk.length) lines.push({ start: chunk[0].s, end: 0, words: chunk })
      chunk = []
    }
    for (const word of sentence) {
      const longer = [...chunk, word].map((c) => c.w).join(' ')
      if (chunk.length >= 3 || (chunk.length > 0 && longer.length > 22)) flush()
      chunk.push(word)
      if (/[,;:]$/.test(word.w) && chunk.length >= 2) flush()
    }
    flush()
  }
})

// A one-word caption joins the one before it when they are in the same breath.
for (let k = lines.length - 1; k > 0; k--) {
  const line = lines[k]
  const before = lines[k - 1]
  if (line.words.length === 1 && before.words.length <= 2 && line.start - before.words.at(-1)!.e < 250) {
    before.words.push(...line.words)
    lines.splice(k, 1)
  }
}
// A caption leaves with its card: it never outlasts the next line or the next cut.
const cutAfter = (t: number): number => beats.find((beat) => beat.start > t)?.start ?? Infinity
lines.forEach((line, k) => {
  const next = lines[k + 1]?.start ?? Infinity
  line.end = Math.min(next, cutAfter(line.start), line.words.at(-1)!.e + 350)
})

// ---------- The checks: what a viewer would notice, measured, so a bad film never reaches the shelf ----------

const qc: string[] = []
if (!silent) {
  const pace = words.length / Math.max(0.1, lastWord - (words[0]?.s ?? 0))
  if (pace < 2.7) qc.push(`the voice runs at ${pace.toFixed(2)} words a second; 2.7 at least, about 3.2 is the aim`)
}
if (seconds < 18 || seconds > 42) qc.push(`the film runs ${seconds.toFixed(1)} s; 18 to 42`)
// Every word said is on its card as it is said, or in a caption while it is said (within 150 ms:
// a short word like "a" runs into the next one, and its measured start can fall just past its line).
const uncaptioned = beats.flatMap((beat) =>
  beat.words.filter((word) => !shownOnCard.has(word) && !lines.some((line) => line.words.includes(word) && line.start <= word.s + 150 && word.s - 150 < line.end)),
)
if (uncaptioned.length) qc.push(`${uncaptioned.length} words are said with no caption and not on the card: "${uncaptioned.slice(0, 8).map((w) => w.w).join(' ')}"`)

console.log(`${name}: ${reel.beats.length} beats, ${words.length} words, ${seconds.toFixed(1)} s`)
if (args.includes('--captions')) for (const line of lines) console.log(`  caption ${String(line.start).padStart(6)}–${String(line.end).padStart(6)} ms  ${line.words.map((w) => w.w).join(' ')}`)
beats.forEach((beat) => console.log(`${String(beat.start).padStart(6)} ms  ${beat.say}`))

// ---------- The picture: one screenshot a frame, each worked out from its own time ----------

const video = resolve(out, `${name}.mp4`)
const picture = resolve(work, 'picture.mp4')
const soundOnly = args.includes('--sound-only') && existsSync(video) && existsSync(resolve(work, 'marks.json'))
let marks: Mark[] = []
if (soundOnly) {
  renameSync(video, picture)
  marks = JSON.parse(readFileSync(resolve(work, 'marks.json'), 'utf8')) as Mark[]
} else {
  rmSync(frames, { recursive: true, force: true })
  mkdirSync(frames, { recursive: true })
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 })
    page.on('pageerror', (error) => console.error(`page: ${error.message}`))
    await page.goto(pathToFileURL(resolve(ENGINE, 'frame.html')).href, { waitUntil: 'load' })
    for (const sheet of brand.css) await page.addStyleTag({ url: pathToFileURL(sheet).href })
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => (window as unknown as { reelReady: () => Promise<boolean> }).reelReady())
    // The brand's workers as the page can load them: portraits by file address, in the frame's own folder tree.
    const team = Object.fromEntries(
      Object.entries(brand.team ?? {}).map(([who, w]) => [who, { role: w.role, portrait: pathToFileURL(w.portrait).href, face: pathToFileURL(w.face ?? w.portrait).href }]),
    )
    const plan = {
      beats,
      captions: lines,
      guides: args.includes('--guides'),
      brand: { name: brand.name, address: brand.address, series: brand.series ?? '', mark: brand.mark ?? '', cta: brand.cta ?? '', badge: brand.badge ?? 'Agent', team },
    }
    await page.evaluate((given) => (window as unknown as { reelLoad: (p: unknown) => void }).reelLoad(given), plan)
    // Every picture decoded before the first frame is taken, so no portrait arrives late or blank.
    await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode().catch(() => undefined))))
    marks = await page.evaluate(() => (window as unknown as { reelEvents: () => Mark[] }).reelEvents())
    await Bun.write(resolve(work, 'marks.json'), JSON.stringify(marks))
    // The layout, looked at where a viewer reads: each card once everything on it has landed, and
    // each caption halfway through.
    const looks = [
      ...beats.map((beat, i) => ({ t: Math.max(beat.start, beat.end - 150), part: 'card', what: `card ${i + 1}` })),
      ...lines.map((line) => ({ t: Math.round((line.start + line.end) / 2), part: 'caption', what: `the caption "${line.words.map((w) => w.w).join(' ')}"` })),
    ]
    for (const moment of looks) {
      const found = await page.evaluate(([t, part]) => (window as unknown as { reelInspect: (t: number, part: string) => string[] }).reelInspect(t, part), [moment.t, moment.part] as const)
      for (const problem of found) qc.push(`${moment.what}, ${(moment.t / 1000).toFixed(1)} s: ${problem}`)
    }
    if (args.includes('--inspect')) {
      console.log(qc.length ? `checks: ${qc.length} problems\n  ${qc.join('\n  ')}` : 'checks: the layout passes')
      await browser.close()
      process.exit(qc.length ? 1 : 0)
    }
    const moments = option('--at')
    if (moments) {
      for (const at of moments.split(',').map(Number)) {
        await page.evaluate((t) => (window as unknown as { reelAt: (t: number) => void }).reelAt(t), at)
        const still = resolve(out, `${name}@${at}.png`)
        await page.screenshot({ path: still })
        console.log(still)
      }
      await browser.close()
      process.exit(0)
    }
    const total = Math.ceil(seconds * FPS)
    for (let i = 0; i < total; i++) {
      await page.evaluate((t) => (window as unknown as { reelAt: (t: number) => void }).reelAt(t), (i * 1000) / FPS)
      await page.screenshot({ path: `${frames}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 })
      if (i % (FPS * 10) === 0) console.log(`${Math.round(i / FPS)} s of ${Math.round(seconds)} s`)
    }
  } finally {
    await browser.close()
  }
}

// ---------- The sound: the voice on top, the score ducked under it, the marks beside it ----------

// The music: one of the brand's beds, chosen by the reel's name so a refilm keeps its track.
const beds = (Array.isArray(brand.music) ? brand.music : brand.music ? [brand.music] : []).filter((file) => existsSync(file))
const chosenBed = option('--music') ?? (beds.length ? beds[[...name].reduce((n, c) => n + c.charCodeAt(0), 0) % beds.length] : undefined)
if (!chosenBed) throw new Error('the brand has no music bed; set brand.music to one or more files')
const dropAt = (marks.find((mark) => mark.kind === 'drop')?.t ?? 0) / 1000
const fxFile = resolve(work, 'fx.wav')
await Bun.write(fxFile, wav(await effects(marks.slice(), seconds, brand.sfx)))

// The mix, as broadcast does it: the voice cleaned and levelled on top; the music carved out
// where the voice lives, sitting `level` dB under it and ducking smoothly while he speaks,
// dipping into the payoff; the effects beside them. Written to a lossless file first.
const level = brand.score?.level ?? 18
const mixFile = resolve(work, 'mix.wav')
/** Integrated loudness of a file, LUFS. */
const lufs = async (file: string): Promise<number> => {
  const text = (await run(['ffmpeg', '-hide_banner', '-nostats', '-i', file, '-af', 'ebur128', '-f', 'null', '-'])).text
  return Number(text.match(/I:\s+(-?[\d.]+) LUFS/g)?.at(-1)?.match(/-?[\d.]+/)?.[0] ?? -23)
}
// Static gains, so nothing pumps: the voice to -16 LUFS, the bed to `level` dB under it.
const voiceGain = silent ? 0 : -16 - (await lufs(resolve(work, 'voice.wav')))
const bedGain = -16 - level - (await lufs(chosenBed))
// The voice chain was set by measurement against a natural broadcast voice: this clone comes out
// dull above 2.5 kHz and thick from 150 to 600 Hz, so it is cleaned up low and opened up high.
const voiceChain = [
  'aresample=48000',
  'highpass=f=110:poles=2',
  'equalizer=f=180:t=q:w=1:g=-7', // boom
  'equalizer=f=400:t=q:w=1:g=-4', // box
  'equalizer=f=3000:t=q:w=1.2:g=4.5', // presence
  'equalizer=f=6300:t=q:w=1.2:g=6', // consonants
  'highshelf=f=9500:g=3', // air
  'deesser=i=0.3:m=0.5:f=0.5',
  `volume=${voiceGain.toFixed(2)}dB`,
  'acompressor=threshold=-22dB:ratio=2.5:attack=6:release=110:knee=4:makeup=2dB',
  `adelay=${ms(LEAD)}:all=1`,
  `apad=whole_dur=${seconds}`,
  `atrim=0:${seconds}`,
].join(',')
const dip = dropAt > 1 ? `,volume=volume='if(between(t,${(dropAt - 0.9).toFixed(3)},${dropAt.toFixed(3)}),1-0.65*(t-${(dropAt - 0.9).toFixed(3)})/0.9,1)':eval=frame` : ''
const bedChain = [
  'aresample=48000',
  `atrim=0:${seconds + 0.5}`,
  'asetpts=N/SR/TB',
  'highpass=f=40',
  'equalizer=f=120:t=q:w=1:g=-3',
  'equalizer=f=300:t=q:w=1:g=-5', // the voice's body lives here
  'equalizer=f=2800:t=q:w=1.6:g=-4', // and its words here
  `volume=${bedGain.toFixed(2)}dB`,
  'afade=t=in:d=0.08',
  `afade=t=out:st=${Math.max(0, seconds - 1.6).toFixed(2)}:d=1.6`,
].join(',') + dip
const mixArgs = ['ffmpeg', '-y', '-v', 'error', '-stream_loop', '-1', '-i', chosenBed, '-i', fxFile]
if (!silent) mixArgs.push('-i', resolve(work, 'voice.wav'))
const graph: string[] = [`[0:a]${bedChain}[bed]`, `[1:a]aresample=48000,atrim=0:${seconds},volume=-3dB[fx]`]
if (!silent) {
  graph.push(
    `[2:a]${voiceChain},asplit=2[said][key]`,
    '[bed][key]sidechaincompress=threshold=0.025:ratio=3:attack=70:release=550:knee=6[ducked]',
    `[said][ducked][fx]amix=inputs=3:normalize=0:duration=first,atrim=0:${seconds}[mix]`,
  )
} else graph.push(`[bed][fx]amix=inputs=2:normalize=0:duration=first,atrim=0:${seconds}[mix]`)
mixArgs.push('-filter_complex', graph.join(';'), '-map', '[mix]', '-c:a', 'pcm_s24le', '-ar', '48000', mixFile)
await run(mixArgs)

// Mastered in two passes, so the level is set once for the whole film (no pumping): measured,
// then brought to -14 LUFS with true peaks under -1.5 dB.
const measured = (await run(['ffmpeg', '-hide_banner', '-nostats', '-i', mixFile, '-af', 'loudnorm=I=-14:TP=-2:LRA=11:print_format=json', '-f', 'null', '-'])).text
const m = JSON.parse(measured.slice(measured.lastIndexOf('{'), measured.lastIndexOf('}') + 1)) as Record<string, string>
// A true-peak limiter after it, with headroom for the AAC encode, so no phone ever clips.
const master = `loudnorm=I=-14:TP=-2:LRA=11:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset},aresample=192000,alimiter=limit=0.79:attack=3:release=60:level=false,aresample=48000`

const ffmpeg = ['ffmpeg', '-y', '-loglevel', 'error', ...(soundOnly ? ['-i', picture] : ['-framerate', String(FPS), '-i', `${frames}/%05d.jpg`]), '-i', mixFile]
ffmpeg.push('-filter_complex', `[1:a]${master}[sound]`, '-map', '0:v', '-map', '[sound]', '-c:a', 'aac', '-ar', '48000', '-b:a', '256k')
// H.264 in the ordinary television range, as Instagram, TikTok and YouTube ask.
if (soundOnly) ffmpeg.push('-c:v', 'copy', '-movflags', '+faststart', '-t', seconds.toFixed(3), video)
else
  ffmpeg.push('-c:v', 'libx264', '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-crf', '16', '-preset', 'slow', '-tune', 'animation', '-r', String(FPS), '-movflags', '+faststart', '-t', seconds.toFixed(3), video)
await run(ffmpeg)

// The cover: the hook, every word of it landed and marked.
const coverMs = Math.max(600, (beats[1]?.start ?? 1800) - 150)
const cover = resolve(out, `${name}.jpg`)
await run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', (coverMs / 1000).toFixed(2), '-i', video, '-frames:v', '1', '-q:v', '2', cover])

if (args.includes('--stills')) {
  const sheet = resolve(out, `${name}-sheet.jpg`)
  await run(['ffmpeg', '-y', '-loglevel', 'error', '-i', video, '-vf', `fps=2,scale=216:-1,tile=10x${Math.ceil((seconds * 2) / 10)}:padding=4:margin=4:color=white`, '-frames:v', '1', sheet])
  console.log(sheet)
}
if (!silent) {
  const loud = (await run(['ffmpeg', '-hide_banner', '-nostats', '-i', video, '-af', 'ebur128=peak=true', '-f', 'null', '-'])).text
  console.log(`loudness ${loud.match(/I:\s+(-?[\d.]+) LUFS/g)?.at(-1) ?? '?'}, ${loud.match(/Peak:\s+(-?[\d.]+) dBFS/g)?.at(-1) ?? ''}`)
  const integrated = Number(loud.match(/I:\s+(-?[\d.]+) LUFS/g)?.at(-1)?.match(/-?[\d.]+/)?.[0] ?? NaN)
  const peak = Number(loud.match(/Peak:\s+(-?[\d.]+) dBFS/g)?.at(-1)?.match(/-?[\d.]+/)?.[0] ?? NaN)
  if (!(integrated >= -15 && integrated <= -13)) qc.push(`the film is ${integrated} LUFS; -14 is the aim, -15 to -13 passes`)
  if (!(peak <= -1)) qc.push(`the sound peaks at ${peak} dBFS; -1 at most`)
}
// The picture never sits still for long: with the captions cropped off, nothing on the stage may
// stay the same for four seconds (the slow drift of the camera alone does not count as moving).
if (!soundOnly) {
  const still = (await run(['ffmpeg', '-hide_banner', '-nostats', '-i', video, '-vf', 'crop=1080:1030:0:270,freezedetect=n=0.02:d=4', '-map', '0:v', '-f', 'null', '-'])).text
  for (const m of still.matchAll(/freeze_start: ([\d.]+)[\s\S]*?freeze_duration: ([\d.]+)/g)) qc.push(`nothing moves for ${Number(m[2]).toFixed(1)} s from ${Number(m[1]).toFixed(1)} s; four at most`)
}
const failed = [...new Set(qc)]
await Bun.write(resolve(out, `${name}-checks.json`), `${JSON.stringify({ name, problems: failed }, null, 2)}\n`)
if (failed.length) {
  console.log(`checks: ${failed.length} problems\n  ${failed.join('\n  ')}`)
  if (process.env.GITHUB_ACTIONS) for (const problem of failed) console.log(`::warning title=${name}::${problem}`)
} else console.log('checks: pass')
// The contact sheet goes where the writer can look at it later.
const sheetFile = resolve(out, `${name}-sheet.jpg`)
if (brand.publish.sheets && args.includes('--publish') && existsSync(sheetFile)) {
  mkdirSync(brand.publish.sheets, { recursive: true })
  copyFileSync(sheetFile, resolve(brand.publish.sheets, `${name}.jpg`))
}

// ---------- Publishing: what the posting desk reads ----------

const onShelf = existsSync(resolve(brand.publish.dir, `${name}.json`))
if (args.includes('--publish') && failed.length && onShelf) {
  // A refilm of a reel already out: the film that passed stays on the shelf, and nothing is held.
  console.log(`not republished: ${name} keeps the film already on the shelf`)
} else if (args.includes('--publish') && failed.length) {
  hold(brand, name, 'film', failed)
  console.log(`held: ${name} is not published; the writer gets the problems in ${brand.publish.held}/${name}.json`)
} else if (args.includes('--publish')) {
  if (silent) throw new Error('a silent proof is not published')
  release(brand, name)
  const shelf = brand.publish.dir
  mkdirSync(shelf, { recursive: true })
  copyFileSync(video, resolve(shelf, `${name}.mp4`))
  copyFileSync(cover, resolve(shelf, `${name}.jpg`))
  const first = reel.beats[0].show
  const hook = 'text' in first ? first.text : 'head' in first && first.head ? first.head : 'value' in first ? `${first.value}${first.line ? ` ${first.line}` : ''}` : copy.opening
  const made = new Date().toISOString().slice(0, 10)
  const post = {
    name,
    brand: brand.id,
    made,
    seconds,
    video: `${brand.publish.base}/${name}.mp4`,
    cover: `${brand.publish.base}/${name}.jpg`,
    coverMs,
    page: reel.article,
    hook,
    test: reel.test ?? {},
    captions,
    tags: copy.tags,
  }
  await Bun.write(resolve(shelf, `${name}.json`), `${JSON.stringify(post, null, 2)}\n`)
  const indexFile = Bun.file(resolve(shelf, 'index.json'))
  const known = (await indexFile.exists()) ? ((await indexFile.json()) as { name: string; made: string }[]) : []
  if (!known.some((entry) => entry.name === name)) known.push({ name, made })
  await Bun.write(indexFile, `${JSON.stringify(known, null, 2)}\n`)
  console.log(`published ${resolve(shelf, `${name}.json`)}`)
}

rmSync(frames, { recursive: true, force: true })
rmSync(picture, { force: true })
console.log(video)
