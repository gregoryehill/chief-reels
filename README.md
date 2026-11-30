# Chief reels

Short upright videos for Chief (https://letchief.work): one true story or product fact a reel, Chief's
own app on screen (a channel, the board, an approval), Greg's cloned voice, Chief's look (cream, warm
ink, Fraunces with one word in blue italics), and checks that keep a bad film off the shelf.

- `specs/`: one reel a file. `JOB.md` is the daily writer's job; `VOICE.md` the voice; `shapes.ts` the shape.
- `.github/workflows/reel.yml`: the camera. A pushed spec is checked, filmed, checked again and put on
  `shelf/` (served at https://gregoryehill.github.io/chief-reels/shelf/), or held in `held/` with reasons.
- `engine/`: the engine Models at Work's reels use too (`engine/README.md`), with Chief's scenes
  (`chat`, `board`, `approve`) and `design/chief.css` over `design/reel.css`.
- The posting desk (gregoryehill/social-desk, brand `chief`) posts what's on the shelf.

Locally: `bun install`, a `.env.local` with `ELEVENLABS_API_KEY`, then `bun check.ts` and
`bun engine/film.ts <name> --stills`.
