import type { ReelSpec } from '../engine/types'

// Promotion: Scout (market research, Marketing) moves from Junior to Senior on one job, finding
// suppliers, for a made-up two-person coffee roaster. A café wants sixty boxed gift sets by March 1
// and the roaster has no box that fits. From the Chief blog post "Can AI find suppliers for my
// business?" (a short list with each supplier's own page, the stated size, minimum order and lead
// time, the date it was checked; anything a page doesn't state is marked "unconfirmed"; no contact,
// no order) and Scout's line in VOICE.md (never contacts anyone for you; never guesses when a source
// is missing). As a Junior, each short list waited for the owner's check. What earned Senior: six
// short lists in a month the owner found nothing to fix in. The one thing left for the owner: a box
// maker whose page doesn't state its minimum order, a question to ask before a quote. Café, counts
// and dates are the example's, not results.
//
// The story in four lines:
//   Hook: a café wants sixty boxed gift sets by March 1; nobody has found a box maker.
//   Open loop: Scout, a Junior, brings a short list; each waits for the owner's check.
//   Turn (drop): six short lists with nothing to fix, so the owner makes Scout a Senior.
//   What changed: the short list comes straight to the owner, with the questions to ask; Scout still
//   contacts no one, and the calls and the choice stay with the owner.
//
// Follows the working default in LEARNED.md (a customer and a clock in the hook) and the weekly
// review (one labeled job, a named worker, one concrete owner's decision, the exclusion kept: Scout
// contacts no one). Scout is a top-third star (scout-clay-suppliers); first Scout promotion and first
// Scout since December 6; Marketing's last star was Mercury on December 9. Not a bottom reel's
// opening (title, count) or owner's-backlog hook. A new example business, a coffee roaster, instead
// of Scout's two ceramics-shop stories.
// Film hold (December 10): the transcript heard "cafe", "1st" and "chief.work", three words off the
// script's count. The hook now says "by March" (the date stays on screen) and is read as "cafe".
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/compare-supplier-quotes',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A café wants sixty gift boxes by March. Nobody has found a box maker.',
      sayAs: 'A cafe wants sixty gift boxes by March. Nobody has found a box maker.',
      show: {
        kind: 'chat',
        where: 'Orders · a café',
        messages: [
          { who: 'A café owner', text: 'Can we get 60 gift sets by March 1? Boxed, please.', on: 'sixty' },
          { who: 'The roaster', text: 'Yes. Still looking for boxes that fit.', on: 'Nobody' },
        ],
      },
    },
    {
      say: 'An example: a two-person coffee roaster.',
      show: { kind: 'title', text: 'An example: a two-person coffee roaster.', hl: 'coffee roaster.' },
    },
    {
      say: 'Scout, their research worker, is a Junior. Every short list waits for the owner.',
      show: {
        kind: 'worker',
        who: 'Scout',
        level: 'Junior',
        updates: [{ time: 'Mon 9:10', text: 'Found 4 box makers that fit your bags. Short list ready for your check.', status: 'scheduled', on: 'short' }],
      },
    },
    {
      say: 'Size, minimum order, ship date. If a page doesn’t say, Scout writes unconfirmed.',
      show: {
        kind: 'missing',
        head: 'For each box maker',
        mark: 'ask',
        items: [
          { label: 'Fits the gift set', on: 'size' },
          { label: 'Minimum order', on: 'minimum' },
          { label: 'Ships by March 1', on: 'ship' },
        ],
      },
    },
    {
      say: 'Six short lists in a month. The owner found nothing to fix.',
      show: { kind: 'count', head: 'Nothing to fix', from: 0, to: 6, suffix: ' of 6', line: 'short lists in a month', tone: 'plain', on: 'Six' },
    },
    {
      say: 'So the owner made Scout a Senior on finding suppliers.',
      show: { kind: 'worker', who: 'Scout', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now the list comes straight to the owner. Scout still contacts no one.',
      show: {
        kind: 'worker',
        who: 'Scout',
        level: 'Senior',
        updates: [
          { time: 'Tue 9:05', text: 'Sent you 3 box makers that can ship 60 by March 1.', status: 'sent', on: 'straight' },
          { time: 'Tue 9:06', text: 'One doesn’t state a minimum order. Ask before you get a quote.', status: 'needs-you', on: 'contacts' },
        ],
      },
    },
    {
      say: 'Who finds your suppliers?',
      show: { kind: 'title', text: 'Who finds your suppliers?', hl: 'your suppliers?' },
      tone: 'marker',
    },
    {
      say: 'Get Scout on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Scout on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A café wants sixty gift boxes by March 1. Nobody has found a box maker.',
    more: 'An example: a two-person coffee roaster. Scout, the market research worker on Chief’s AI team, brought short lists of box makers as a Junior, marked anything a page didn’t state as unconfirmed, and earned Senior on finding suppliers. Scout never contacts anyone; the calls stay with the owner.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person coffee roaster. Scout, their AI employee for market research, started as a Junior on finding suppliers. Every short list waited for the owner’s check: each box maker’s own page, the size, the minimum order, how fast it ships, and the word "unconfirmed" wherever a page didn’t say.\n\nAfter six short lists in a month with nothing to fix, the owner made Scout a Senior on finding suppliers. The list now comes straight to them, with the questions to ask. Scout still contacts no one; the calls and the choice are the owner’s.\n\nWe set up your team, and each worker’s level, with you on a free 30-minute call:',
    x: 'An example: Scout brought a coffee roaster six short lists of suppliers, marked whatever a page didn’t state as unconfirmed, and was made a Senior. Scout still contacts no one. The calls stay with the owner.',
    tags: ['smallbusiness', 'coffee', 'suppliers'],
  },
}
