import type { ReelSpec } from '../engine/types'

// Promotion: Atlas (operations) moves from Junior to Senior on one job, the Friday order check, for a
// made-up two-person flower shop (an example). A hotel needs sixty centerpieces for New Year's Eve and
// the vases haven't shipped. Atlas catches it on Friday's check, lists what is missing (a ship date and
// a backup supplier) instead of guessing, and as a Junior drafts the question to the supplier for the
// owner to read first. The vases ship Monday. It is the eighth Friday list with nothing guessed, so the
// owner makes Atlas a Senior on order checks: Atlas asks suppliers for dates and tells the owner after.
// Buying anything stays with the owner. From the Chief blog post "What should I bring to an AI team
// setup call?" (its made-up example: open orders every Friday, the ones at risk, the missing
// information beside each one, shown before contacting anyone) and Atlas's lines in VOICE.md
// (checklists; never changes a process without writing it down). The shop, the hotel, the dates and
// the counts are the example's, not results.
//
// The story in four lines:
//   Hook: a hotel needs sixty centerpieces for New Year's Eve; the vases haven't shipped.
//   Open loop: Atlas caught it on Friday's order check and listed what was missing.
//   Turn (drop): eight Friday lists, nothing guessed, so the owner makes Atlas a Senior on order checks.
//   What changed: Atlas asks suppliers and tells the owner after; buying stays the owner's call.
//
// Keeps the customer-and-clock default (a habit still being tested, not a rule). New on purpose: a
// flower shop, and a hook that opens on a `timeline` running down to the customer's date instead of the
// customer's `chat`. Not atlas-wedding-headcount's story (a changed headcount) or
// atlas-returns-made-junior's (returns, Trainee to Junior).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A hotel needs sixty centerpieces for New Year’s Eve. The vases haven’t shipped.',
      show: {
        kind: 'timeline',
        from: { label: 'Friday', sub: 'December 18' },
        to: { label: 'New Year’s Eve', sub: '60 centerpieces' },
        count: 13,
        unit: 'days',
        slam: { text: 'No vases yet', on: 'vases' },
      },
    },
    {
      say: 'An example: a two-person flower shop. Atlas caught it on Friday’s order check.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        head: 'An example: a flower shop',
        hl: 'flower shop',
        level: 'Junior',
        updates: [{ time: 'Fri 8:10', text: 'Checked 14 open orders. The hotel’s is at risk.', status: 'needs-you', on: 'caught' }],
      },
    },
    {
      say: 'Atlas listed what was missing. A ship date, and a backup.',
      show: {
        kind: 'missing',
        head: 'The hotel order: what’s missing',
        items: [
          { label: 'A ship date for the vases', on: 'ship' },
          { label: 'A backup supplier', on: 'backup' },
        ],
      },
    },
    {
      say: 'As a Junior, Atlas drafted the question. The owner sent it.',
      show: {
        kind: 'approve',
        label: 'Email · the vase supplier',
        title: 'When do our 60 vases ship?',
        body: 'We need them by December 28.',
        yes: 'Send',
        result: 'Sent Friday at 8:40.',
        on: 'sent',
      },
    },
    {
      say: 'The supplier answered by lunch. The vases shipped Monday.',
      show: {
        kind: 'chat',
        where: 'Email · Friday 11:50 am',
        messages: [{ who: 'The supplier', text: 'Sorry, we missed this one. All 60 ship Monday.', on: 'answered' }],
      },
    },
    {
      say: 'Eight Friday lists, nothing guessed. So the owner made Atlas a Senior on order checks.',
      show: { kind: 'worker', who: 'Atlas', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now Atlas asks suppliers and tells the owner after. Buying stays with the owner.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Senior',
        updates: [
          { time: 'Fri 8:15', text: 'Asked two suppliers for ship dates. Both on time.', status: 'done', on: 'asks' },
          { time: 'Fri 8:20', text: 'Ribbon is running low. Buy more?', status: 'needs-you', on: 'Buying' },
        ],
      },
    },
    {
      say: 'Who checks your orders on Friday?',
      show: { kind: 'title', text: 'Who checks your orders on Friday?', hl: 'on Friday?' },
      tone: 'marker',
    },
    {
      say: 'Get Atlas on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Atlas on your team.', hl: 'Atlas' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A hotel needs sixty centerpieces for New Year’s Eve. The vases haven’t shipped.',
    more: 'An example: a two-person flower shop. Atlas, the operations worker on Chief’s AI team, caught it on Friday’s order check, listed what was missing and drafted the question for the owner to send. After eight Friday lists with nothing guessed, the owner made Atlas a Senior on order checks. Buying anything is still the owner’s call.',
    ask: 'Get Atlas on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person flower shop with fourteen open orders and one at risk.\n\nAtlas, their AI employee for operations, caught it on Friday’s order check and listed what was missing: a ship date for the vases, and a backup supplier. As a Junior, Atlas drafted the question and the owner read it before it went. The vases shipped Monday.\n\nIt was the eighth Friday list with nothing guessed. So the owner made Atlas a Senior on order checks: Atlas asks suppliers for dates and tells the owner after. Buying anything is still the owner’s call.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Atlas caught it on a flower shop’s Friday order check and listed what was missing. Eight lists with nothing guessed, so Atlas is now a Senior. Buying stays with the owner.',
    tags: ['smallbusiness', 'florist', 'operations'],
  },
}
