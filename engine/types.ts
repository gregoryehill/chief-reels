/**
 * The reel engine's two contracts: a brand (how a publication looks and sounds) and a reel spec
 * (one story, told in beats). The engine knows nothing else about any brand; copy this folder to
 * another repository, write a brand file and its theme CSS, and it films that brand's reels.
 */

/** How far to trust a figure, in the words of the articles' evidence block. */
export type Grade = 'filed' | 'study' | 'claim' | 'vendor' | 'estimate' | 'press'

/** The recurring formats; each viewer learns their shape. */
export type Format = 'Receipts' | 'Company says / Filing says' | 'One number' | 'The price changed' | 'They stopped' | 'The chart' | 'How it works' | 'Story' | 'Practice'

export interface Brand {
  /** Short id the posting desk files reels under: "maw", "chief". */
  id: string
  name: string
  /** The site, without a trailing slash: "https://modelsatwork.news". */
  site: string
  /** Theme stylesheets, absolute paths, loaded in order. They style the classes frame.js writes (README). */
  css: string[]
  /** The brand's mark as inline SVG, shown beside its name on the end card. Optional. */
  mark?: string
  /** The last card's address line, as written: "modelsatwork.news". */
  address: string
  /** The series the reels belong to, as the end card shows it: "AI, Actually". */
  series?: string
  /**
   * The narrator: an ElevenLabs voice and model. `speed` is the model's own (0.7 to 1.2); `tempo`
   * lifts the finished take again without changing its pitch (1 to 1.12); `gap` is the longest
   * pause left between words, in seconds; `takes` is how many are recorded to choose from.
   */
  voice: { id: string; model: string; stability?: number; similarity?: number; speed?: number; tempo?: number; gap?: number; takes?: number }
  /**
   * The music: one bed or several (the engine picks one per reel by its name, so a refilm keeps
   * its track). `score.level` is how far under the voice the bed sits, in dB, before ducking.
   */
  music?: string | string[]
  /** A folder of recorded effects (whoosh, tick, pop, thud, hit, riser, marker .wav), each peaking at −1 dBFS. */
  sfx: string
  score?: { level?: number }
  /** Absolute paths: where specs are read and work is kept. */
  specs: string
  out: string
  /**
   * Where `--publish` puts the video, cover and post file, and the address they are served at;
   * `held`, where a reel the checks hold back is recorded instead (engine/held.ts); `sheets`, where
   * each film's contact sheet is kept for the writer to look at.
   */
  publish: { dir: string; base: string; held?: string; sheets?: string }
  /** How many of the spec's tags each platform's caption carries (default 5, 4, 3, 3). */
  hashtags?: { instagram?: number; tiktok?: number; linkedin?: number; youtube?: number }
  /** A line under the end card's address, saying what to do there: "Free 30-minute setup call". */
  cta?: string
  /** The badge beside an AI's name in a `chat` scene (default "Agent"). */
  badge?: string
  /**
   * The brand's named characters, for the `worker` scene and for chat avatars: each one's role and
   * portrait (an absolute path to a square image; `face`, head and shoulders, for small avatars).
   */
  team?: Record<string, { role: string; portrait: string; face?: string }>
}

/**
 * When something happens inside a beat: a word from that beat's `say` (the first word that starts
 * with it, ignoring case and punctuation), or a share of the beat (0.5 is halfway). Unset means
 * soon after the beat starts.
 */
export type Cue = string | number

/** A rubber stamp that lands on a card at its cue, with a thud: "NOT DISCLOSED", "ENDED". */
export interface Slam {
  text: string
  on?: Cue
}

/** One bar of a bar chart. */
export interface Bar {
  label: string
  /** The bar's height against the others. */
  value: number
  /** What is written on the bar, as it should read: "−$8.9M". */
  text: string
  /** down: a saving (green); up: a cost (red); plain: ink. */
  tone?: 'down' | 'up' | 'plain'
  on?: Cue
}

/** The one thing a beat shows. Every kind fills the frame; words in it are big. */
export type Show =
  /** Big words, each landing as it is said. Five to nine words. `hl` is the part the highlighter swipes. */
  | { kind: 'title'; text: string; hl?: string; slam?: Slam }
  /**
   * A crowd of people, `total` of them, and `cut` of them leave at the cue. `head` is a line above
   * (six words or fewer), `label` the big figure that lands over the crowd ("−14%").
   */
  | { kind: 'people'; head?: string; hl?: string; total?: number; cut: number; label?: string; note?: string; on?: Cue; icon?: 'person' | 'day'; cols?: number }
  /** One number counting to its value at the cue: `to` with `prefix`/`suffix`; `line` is a few words under it. */
  | {
      kind: 'count'
      head?: string
      from?: number
      to: number
      decimals?: number
      prefix?: string
      suffix?: string
      line?: string
      tone?: 'down' | 'up' | 'plain'
      on?: Cue
      slam?: Slam
      /** A row of shops under the number, `lit` of `total` lighting up once it lands: "9 in 10 stores". */
      stores?: { total: number; lit: number }
    }
  /** Two or three bars growing at their cues; `gap` brackets how far the last overtakes the first. */
  | { kind: 'bars'; head?: string; hl?: string; bars: Bar[]; gap?: { text: string; on?: Cue } }
  /** A page of the source, the camera moving in to the line that matters. Eighteen words or fewer. */
  | { kind: 'doc'; source: string; title: string; text: string; hl?: string; on?: Cue; slam?: Slam }
  /** Someone's own words, landing as they are read, and who said them. */
  | { kind: 'quote'; text: string; hl?: string; who: string }
  /** A line drawn from one date to another while a counter runs: "9 months". */
  | { kind: 'timeline'; from: { label: string; sub?: string }; to: { label: string; sub?: string }; count: number; unit: string; slam?: Slam }
  /**
   * A list, each item marked as it is said: a cross (what nobody published), a tick (what a tool
   * now does) or a question mark (what to ask). Then the stamp, if there is one.
   */
  | { kind: 'missing'; head?: string; items: { label: string; on?: Cue }[]; slam?: Slam; mark?: 'cross' | 'tick' | 'ask' }
  /** A camera counting a shelf: boxes on every item, then `wrong` of them go red at the cue. */
  | { kind: 'scan'; head?: string; hl?: string; wrong?: number; on?: Cue }
  /** Older cards, still filmed: a headline, a figure, a receipt, a clipping. */
  | { kind: 'head'; text: string; hl?: string }
  | { kind: 'fig'; value: string; line?: string }
  | { kind: 'receipt'; lines: [string, string][]; total: [string, string] }
  /** A conversation in the app: a channel or DM, its messages landing at their cues (people and agents). */
  | { kind: 'chat'; head?: string; hl?: string; where: string; messages: { who: string; agent?: boolean; text: string; on?: Cue }[] }
  /** One task on the board, its status moving a column at each cue in `on` (from `from`, 0 = the first step). */
  | { kind: 'board'; head?: string; hl?: string; title: string; who: string; steps?: string[]; from?: number; on?: Cue[] }
  /** A draft waiting for a person: the approve button is pressed at the cue, then `result` shows. */
  | { kind: 'approve'; head?: string; hl?: string; label: string; title: string; body?: string; yes?: string; no?: string; result?: string; on?: Cue }
  /**
   * One of the brand's named workers (`who`, a key of `brand.team`): their portrait, name and role,
   * and their updates landing one by one at their cues (a time, what they did, a status chip).
   * Without updates the portrait is shown large. `level` is a chip under the role; `promote`
   * changes it at its cue, with a thud: Trainee → Junior.
   */
  | {
      kind: 'worker'
      who: string
      head?: string
      hl?: string
      level?: string
      promote?: { to: string; on?: Cue }
      updates?: { time?: string; text: string; status?: 'done' | 'sent' | 'posted' | 'scheduled' | 'needs-you'; on?: Cue }[]
    }
  /** The last card, silent: the series, the brand and its address. */
  | { kind: 'end'; text?: string }

export interface Beat {
  /** What is said, written for the ear: numbers and initials as they are spoken. */
  say: string
  show: Show
  /** Where the figure on screen came from. Left out on the end card. */
  stamp?: { grade: Grade; text: string }
  /** The card's paper: the usual sheet, ink (dark, for the turn), or marker yellow. */
  tone?: 'paper' | 'ink' | 'marker'
  /** The music stops for a breath, then lands with a hit: at the beat's start (true) or at its cue. */
  drop?: boolean | Cue
  /** Silence before this beat is said, in seconds: a breath before the turn, a beat after the payoff. */
  pause?: number
  /**
   * How the narrator should say it, when that differs from how it is written: the same words in
   * the same number, spelled for the ear ("Ahva Kahdoh" for "Ava Cado"). Captions keep `say`.
   */
  sayAs?: string
  /** A breath (0.35 s) before this word of the beat's `say`: "But" at the turn. */
  breathe?: string
}

/**
 * The words under the post. Every platform's caption starts with `opening`, word for word: the
 * posting desk knows a reel is already on an account by it. The rest varies by platform.
 */
export interface Copy {
  /** One sentence, 100 characters or fewer; also the start of the YouTube title. */
  opening: string
  /** One or two sentences after the opening, for Instagram, TikTok, Facebook and YouTube. */
  more: string
  /** The question or the ask: "Send this to whoever owns your budget." */
  ask: string
  /** Two to four sentences after the opening, for LinkedIn: a little more context, professionally. */
  linkedin: string
  /** What follows the opening on X; with it, 280 characters or fewer, no link, no hashtags. */
  x: string
  /** The YouTube title: starts with the opening, 100 characters or fewer. Defaults to the opening. */
  youtubeTitle?: string
  /** Hashtag words without the #, most important first; three to five are used. */
  tags: string[]
}

export interface ReelSpec {
  format: Format
  /** The story on the site this reel is cut from, without tracking. */
  article: string
  beats: Beat[]
  copy: Copy
  /** The experiment and arm this reel belongs to, once the lab runs one. */
  test?: { exp: string; arm: string }
}
