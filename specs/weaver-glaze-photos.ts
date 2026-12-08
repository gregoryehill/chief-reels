import type { ReelSpec } from '../engine/types'

// Promotion: Weaver (design and websites, Projects & engineering) moves from Trainee to Junior on
// one job, the product pages, for the homepage's example three-person ceramics shop. Customers sent
// mugs back because the glaze looked different online. As a Trainee, Weaver redid each glaze page
// with the owner's own daylight photos and ran every change by the owner. What earned the promotion
// is Weaver's line in VOICE.md (never stock photos or off-brand colors): twelve pages approved as
// written. A Junior shows you before it goes out, so the owner still sees each page, and the one
// thing left for the owner is which of two photos is true. Customers, counts and days are the
// example's, not results.
//
// The story in four lines:
//   Hook: four customers sent mugs back this month; the glaze didn't match the photos.
//   Open loop: Weaver started as a Trainee, every page change run by the owner.
//   Turn (drop): after twelve pages done the owner's way, the owner makes Weaver a Junior.
//   What changed: pages match the glaze; Weaver shows each new one first; one photo left for the owner.
//
// Follows the working default in LEARNED.md (customers and a clock in the hook: this month) and the
// weekly review (one labeled job, a named worker, one concrete owner's decision). Weaver's
// weaver-holiday-sale has the most visits of any reel; this is Weaver's first promotion. Opens on
// a customers' `chat`.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Four customers sent mugs back this month. The glaze didn’t match the photos.',
      show: {
        kind: 'chat',
        where: 'Shop messages · this month',
        messages: [
          { who: 'A customer', text: 'The blue looks gray in person. Sending it back.', on: 'customers' },
          { who: 'Another customer', text: 'Not the green from the photo.', on: 'glaze' },
        ],
      },
    },
    {
      say: 'An example: a three-person ceramics shop.',
      show: { kind: 'title', text: 'An example: a three-person ceramics shop.', hl: 'ceramics shop.' },
    },
    {
      say: 'Weaver started as a Trainee, redoing the glaze pages and running every change by the owner.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        level: 'Trainee',
        updates: [{ time: 'Mon 9:10', text: 'Redid the speckled blue page with your daylight photo. Ready for your OK.', status: 'needs-you', on: 'Trainee' }],
      },
    },
    {
      say: 'Weaver used only the owner’s own photos, taken by the window. No stock shots.',
      show: { kind: 'quote', text: 'Only your photos, by the window. No stock shots, no filters.', hl: 'Only your photos', who: 'Weaver, design and websites' },
    },
    {
      say: 'Twelve glaze pages went up just as Weaver made them.',
      show: { kind: 'count', head: 'Approved as Weaver made them', from: 0, to: 12, suffix: ' of 12', line: 'glaze pages in three weeks', tone: 'plain', on: 'Twelve' },
    },
    {
      say: 'So the owner made Weaver a Junior on product pages.',
      show: { kind: 'worker', who: 'Weaver', level: 'Trainee', promote: { to: 'Junior', on: 'Junior' } },
      tone: 'ink',
      drop: 'Junior',
    },
    {
      say: 'Now Weaver shows each new page first. One choice is left for the owner.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        level: 'Junior',
        updates: [
          { time: 'Mon 9:00', text: 'Added the 3 new glazes, same window light. Ready for you to see.', status: 'done', on: 'shows' },
          { time: 'Mon 9:01', text: 'The ash white has two photos in your folder. Which one is true?', status: 'needs-you', on: 'choice' },
        ],
      },
    },
    {
      say: 'Do your photos match what customers get?',
      show: { kind: 'title', text: 'Do your photos match what customers get?', hl: 'customers get?' },
      tone: 'marker',
    },
    {
      say: 'Get Weaver on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Weaver on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Four customers sent mugs back this month. The glaze didn’t match the photos.',
    more: 'An example: a three-person ceramics shop. Weaver, the design worker on Chief’s AI team, redid twelve glaze pages with the owner’s own daylight photos, every change run by the owner, and earned Junior on product pages.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'Four customers sent mugs back this month. The glaze didn’t match the photos.\n\nAn example: a three-person ceramics shop. Weaver, their AI employee for design and the website, started as a Trainee, redoing the glaze pages and running every change by the owner.\n\nWeaver used only the owner’s own photos, taken by the window: no stock shots, no filters. After twelve pages went up just as Weaver made them, the owner made Weaver a Junior on product pages.\n\nNow Weaver shows each new page before it goes up, and leaves the owner one choice: which of two photos is true to the glaze. We set up your team, and each worker’s level, with you on a free 30-minute call:',
    x: 'Four customers sent mugs back this month. The glaze didn’t match the photos. An example: after twelve glaze pages redone with the owner’s own photos, the owner made Weaver a Junior on product pages.',
    tags: ['smallbusiness', 'ceramics', 'webdesign'],
  },
}
