import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import type { Brand } from './engine/types'

// Chief on video: the landing page made upright (design/chief.css over the engine's design/reel.css):
// cream paper, warm ink, Fraunces with one italic blue word, the golden-retriever crew from the
// homepage, and the app's real surfaces drawn large. Greg's cloned voice read briskly, Chief's own
// music beds and the shared recorded effects. The voice and the strategy: VOICE.md.
const here = import.meta.dir

/**
 * The 15 workers on letchief.work, with their roles as the homepage writes them
 * (letcairnwork/chief apps/web/src/components/marketing/landing/content.ts) and their portraits
 * (apps/web/public/team, copied to design/team). Only these names appear in a reel.
 */
const ROLES: Record<string, string> = {
  Beacon: 'Customer support',
  Haven: 'Customer success & sales',
  Herald: 'Community manager',
  Mercury: 'Head of marketing',
  Crier: 'Social media',
  Gauge: 'Search and your website',
  Scout: 'Market research',
  Lloyd: 'Assistant',
  Atlas: 'Operations',
  Charter: 'Legal',
  Ledger: 'Books and invoices',
  Prism: 'Data analyst',
  Compass: 'Project manager',
  Forge: 'Engineer',
  Weaver: 'Design and websites',
}

export const TEAM_NAMES = Object.keys(ROLES)

export const brand: Brand = {
  id: 'chief',
  name: 'Chief',
  site: 'https://letchief.work',
  css: [resolve(here, 'design/fonts.css'), resolve(here, 'design/reel.css'), resolve(here, 'design/chief.css')],
  // The working dog from the site's logo (apps/web/public/chief-logo-square.png).
  mark: `<img class="mark__img" alt="" src="data:image/png;base64,${readFileSync(resolve(here, 'chief-logo.png')).toString('base64')}">`,
  address: 'letchief.work',
  // The homepage's promise and its one action.
  series: 'Grow your business without hiring.',
  cta: 'Get your team. Free 30-minute setup call.',
  // The site never says "agent": a worker in a chat is an AI employee.
  badge: 'AI employee',
  team: Object.fromEntries(
    Object.entries(ROLES).map(([who, role]) => [
      who,
      { role, portrait: resolve(here, `design/team/${who.toLowerCase()}.jpg`), face: resolve(here, `design/team/faces/${who.toLowerCase()}.jpg`) },
    ]),
  ),
  // Greg's own voice, cloned in his ElevenLabs account (the same settings as Models at Work's reels).
  voice: { id: '32WQRLWBfywZU80Mgae5', model: 'eleven_v3', stability: 0.5, similarity: 0.85, speed: 1.2, tempo: 1.08, gap: 0.17, takes: 3 },
  // Beds made with ElevenLabs Music on Greg's plan (cleared for commercial use), trimmed and levelled.
  music: [resolve(here, 'music/warm-104.mp3'), resolve(here, 'music/keys-112.mp3')],
  sfx: resolve(here, 'sfx'),
  score: { level: 18 },
  // VOICE.md: at most three on Instagram and TikTok, none on X, LinkedIn or Facebook.
  hashtags: { instagram: 3, tiktok: 3, linkedin: 0, youtube: 0 },
  specs: resolve(here, 'specs'),
  out: resolve(here, 'out'),
  // The shelf the posting desk reads (gregoryehill/social-desk, brand `chief`), served by GitHub Pages.
  // Every caption's link is the reel's `article` (the homepage or a use-case page) with
  // utm_source=<platform>, utm_medium=video, utm_campaign=<reel name> (engine/film.ts).
  publish: { dir: resolve(here, 'shelf'), base: 'https://gregoryehill.github.io/chief-reels/shelf', held: resolve(here, 'held'), sheets: resolve(here, 'sheets') },
}
