# Chief reels

Short upright videos for Chief (https://letchief.work): one of Chief's 15 named workers doing one job
for a labeled example business a reel (their portrait from the homepage, their updates landing),
Greg's cloned voice, Chief's look (cream, warm ink, Fraunces with one word in blue italics), the
homepage's promise on the end card ("Grow your business without hiring."), and checks that keep a bad
film off the shelf.

- `specs/`: one reel a file. `JOB.md` is the daily writer's job; `VOICE.md` the voice; `shapes.ts` the shape.
- `.github/workflows/reel.yml`: the camera. A pushed spec is checked, filmed, checked again and put on
  `shelf/` (served at https://gregoryehill.github.io/chief-reels/shelf/), or held in `held/` with reasons.
- `engine/`: the engine Models at Work's reels use too (`engine/README.md`), with Chief's scenes
  (`worker`, `chat`, `board`, `approve`) and `design/chief.css` over `design/reel.css`. The workers'
  portraits are in `design/team/` (copied from letcairnwork/chief `apps/web/public/team`).
- `retired/`: the reels made before the homepage changed on December 1, 2026, taken off the shelf's
  index (their films stay in `shelf/`) with the reasons in `retired/index.json`.
- The posting desk (gregoryehill/social-desk, brand `chief`) posts what's on the shelf.

Locally: `bun install`, a `.env.local` with `ELEVENLABS_API_KEY`, then `bun check.ts` and
`bun engine/film.ts <name> --stills`.
