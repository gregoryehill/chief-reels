# The reel engine

Films short upright videos (1080 × 1920, 30 fps, H.264 + AAC 48 kHz) of one story told fast: a
cloned voice reading the script in one take, tightened to about 3.2 words a second; a scene for each
beat that fills the frame and keeps moving (crowds that thin, bars that overtake, a page the camera
moves in on, counters, stamps), with words landing as they're said; big captions with the word
being said marked; and a score written to fit the cut. It knows nothing about any one brand. Copy
this folder into another repository unchanged, add a brand file and its stylesheets, and it films
that brand.

## Run it

From the folder that holds `brand.ts` (here, `reels/`):

```sh
bun install                                              # playwright-core; Chrome and ffmpeg come from the machine
bun engine/film.ts <name> --silent --stills --guides     # layout proof: no voice, a contact sheet, the safe box shaded
bun engine/film.ts <name> --silent --at 1200,6400        # just those moments, full size, as out/<name>@<ms>.png
bun engine/film.ts <name> --silent --inspect             # only the layout checks, no filming
bun engine/due.ts                                        # the specs the camera would film now
bun engine/film.ts <name> --stills                       # the real thing, with a contact sheet (two frames a second)
bun engine/film.ts <name> --sound-only                   # lay the sound again on the picture already filmed
bun engine/film.ts <name> --publish                      # also writes <publish.dir>/<name>.{mp4,jpg,json} and index.json
bun engine/recaption.ts <name>                           # rewrite a shelf reel's captions from its spec's copy, no refilm
```

`<name>` is a file in the brand's `specs` folder (`.ts` exporting `reel`, or plain `.json`). The key
for the voice, `ELEVENLABS_API_KEY`, is read from the environment or from `.env.local` beside the
brand file. The take is kept in `<out>/<name>/` and asked for again only when the words or the
voice change, so refilming costs nothing.

## The checks

Every film is measured the way a viewer would see it, and with `--publish` a film that fails is
held instead of published (`held.ts`: `<publish.held>/<name>.json` with the problems and a
fingerprint of the spec, so the same spec is not filmed again until it changes):

- **The layout** (`window.reelInspect` in `frame.js`), at the end of every card and halfway through
  every caption: letters outside x 60–1020, y 250–1500; letters cut off by their box; type under
  34 px. Ornaments (the big quote mark) may hang past the margin.
- **The captions**: every word said is on its card as it is said, or in a caption while it is said.
- **The picture**: with the captions cropped off, nothing on the stage stays the same for four
  seconds (ffmpeg `freezedetect`, noise 0.02, so the camera's slow drift alone doesn't count).
- **The voice**: at least 2.7 words a second from the first word to the last.
- **The sound**: −15 to −13 LUFS, peaks at −1 dBFS or under. **The length**: 18 to 42 seconds.

The thresholds were set on the first three reels, which pass with room. The brand's own script
check runs before any of this (here, `reels/check.ts` with `reels/shapes.ts`).

Check every film by eye as well: open the contact sheet and look for a card that sits still for more than four
seconds, small or crowded words, anything past the safe box, and captions that lag. Read the
loudness the script prints (−14 LUFS, peaks under −1 dBFS) and the pace (about 3.2 words a second).
Transcribing the take back is the quickest way to catch a misread word:
`curl -F model_id=scribe_v1 -F file=@<out>/<name>/voice.wav https://api.elevenlabs.io/v1/speech-to-text`.

## A brand

`brand.ts` exports `brand: Brand` (see `types.ts`):

| Field | What it is |
| --- | --- |
| `id`, `name`, `site` | Short id for the posting desk ("maw", "chief"), the name, the site without a trailing slash |
| `css` | The theme stylesheets, absolute paths, in order. They style the classes `frame.js` writes |
| `address`, `disclosure` | The end card's address, and the line that says whose voice this is (at least 40 px) |
| `voice` | ElevenLabs voice id and model; `speed` (the model's, up to 1.2), `tempo` (the take sped up again, pitch kept), `gap` (the longest pause left, seconds) |
| `music`, `score` | A licensed track, if there is one. Without it the engine writes its own (`score.ts`): `bpm`, `key`, and `level` in dB under the voice |
| `specs`, `out` | Where specs are read and work is kept |
| `cta`, `badge` | A line under the end card's address (what to do there); the badge beside an AI's name in a `chat` (default "Agent") |
| `team` | The brand's named workers: `{ Name: { role, portrait, face } }`, absolute paths to square images. A `worker` scene shows one; a `chat` message from one gets their face |
| `publish` | Where `--publish` writes, and the address those files are served at; `held`, where held reels are recorded; `sheets`, where each film's contact sheet is kept |

Models at Work's stylesheets are `design/tokens.css` and `design/reel.css`; copy `reel.css` and
change the colors and faces for another brand.

## A reel

A spec exports `reel: ReelSpec`: a format, the article it is cut from, its beats and its copy.

**The story first.** A hook in the first two and a half seconds (who did what, with the stakes), an
open loop by second six, the turn (mark it `drop`) from the fourth beat on, then what isn't known,
what to do, and the end card. Eight to ten beats of two to four seconds; 80 to 95 words. Models at
Work's exact shape is `reels/shapes.ts`.

**A beat** says one thing (`say`, written for the ear: numbers and initials as spoken) and shows
one scene (`show`). `tone` picks the paper (`paper`, `ink`, `marker`); changing it wipes the frame
diagonally, keeping it pushes the next card up. `stamp` says where a figure came from. `drop` stops
the music for a breath and lands it with a hit, at the beat's start (`true`) or at a word.

**Cues.** Anything that happens inside a beat can be tied to a word with `on`: the first word of
the beat's `say` that starts with it (`"payroll"`), the nth (`"million#2"`), or a share of the beat
(`0.8`).

| Scene | What it shows | Fields |
| --- | --- | --- |
| `title` | Big words, each landing as it's said; the marker swipes `hl` | `text` (five to nine words), `hl`, `slam` |
| `people` | A crowd (or a row) of people; `cut` of them turn red and fall at the cue | `head`, `hl`, `total`, `cut`, `label` (a big figure), `note`, `on` |
| `count` | One number counting up at the cue, a line under it, and a row of shops lighting up | `head`, `from`, `to`, `decimals`, `prefix`, `suffix`, `line`, `tone` (`up` red, `down` green), `stores: {total, lit}`, `on`, `slam` |
| `bars` | Two or three bars growing at their cues; `gap` hatches how far the last overtakes the first | `head`, `bars: [{label, value, text, tone, on}]`, `gap: {text, on}` |
| `doc` | A page of the source, the camera moving in, the marker on the line that matters | `source`, `title`, `text` (the document's own words, eighteen or fewer), `hl`, `on`, `slam` |
| `quote` | Someone's own words landing as they're read, and who said them | `text`, `hl`, `who` |
| `timeline` | A line drawn from one date to another while a counter runs; a stamp at the end | `from: {label, sub}`, `to: {label, sub}`, `count`, `unit`, `slam` |
| `missing` | What nobody published: rows crossed out as they're named, then the stamp | `head`, `items: [{label, on}]`, `slam: {text, on}` |
| `scan` | A camera sweeping a shelf, boxes on every item; with `wrong`, that many go red at the cue | `head`, `hl`, `wrong`, `on` |
| `worker` | One of the brand's named workers (`brand.team`): portrait, name and role; their updates landing one by one (a time, the words, a status chip); with no updates the portrait large; a level chip that changes at `promote.on` | `who`, `head`, `hl`, `updates: [{time, text, status, on}]`, `level`, `promote: {to, on}` |
| `end` | Silent: the series, the brand, its address and the brand's `cta` | `text` |

`head`, `fig` and `receipt` (the first engine's cards) still film. A card whose words are the words
being said gets no caption; a caption that would only repeat what's on the card is dropped.

**Copy.** One opening sentence that every platform's caption starts with, word for word (the posting
desk knows a reel is already on an account by it), then per-platform text. X stays under 280
characters with no link and no hashtag; the engine refuses to film a reel that breaks that.

## The frame

One master for Instagram, TikTok and Shorts. Words sit inside x 80–980, y 270–1250, inside every
app's header, buttons and caption; pictures may run past it. Headlines 90 px and up, one figure 140
px and up, nothing under 40 px. Captions sit at the foot of that box, three words at a time.

## The sound

- **The voice.** Three takes are recorded lossless (16-bit PCM at 48 kHz) and transcribed back;
  only a take with every word right is kept, the briskest of those. Pauses longer than `gap` are
  shortened in the silence only (never through a breath or a consonant) with 12 ms equal-power
  crossfades, and the take is lifted by `tempo` with ffmpeg's `atempo`, which keeps consonants
  crisp (a phase vocoder smears them). Then a chain set by measurement: high-pass at 110 Hz,
  −7 dB at 180 Hz and −4 dB at 400 Hz (this clone is thick there), +4.5 dB at 3 kHz and +6 dB at
  6.3 kHz and +3 dB above 9.5 kHz (it is dull there), a de-esser, a gentle compressor. Measure a
  new voice before reusing the chain: `take.wav` against a broadcast voice, band by band.
- **The music.** One of the brand's beds, picked by the reel's name, with its low-mids and
  2.8 kHz carved out for the voice, 18 dB under it and ducked smoothly while he speaks, dipping
  into the payoff.
- **The effects.** Recorded, not synthesized: `brand.sfx` holds whoosh, tick, pop, thud, hit,
  riser and marker, each trimmed and peaking at −1 dBFS. The marks the frame asks for play them.
- **The master.** Mixed to a lossless file, measured, brought to −14 LUFS in one linear step (no
  pumping) and held under −1.5 dB true peak before the AAC encode at 256 kbps.

Models at Work's beds (`music/`) and effects (`sfx/`) were made with ElevenLabs Music and Sound
Effects on Gregory Hill's plan, which clears them for commercial use, then checked for vocals,
gaps and noise.
