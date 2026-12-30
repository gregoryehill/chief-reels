import type { ReelSpec } from '../engine/types'

// Job story: Ledger (books and invoices, Finance) for a made-up small flower shop (an example). The
// accountant wants the year's receipts by Friday and nineteen are missing. Ledger finds eighteen in the
// shop's email and matches each to a card charge. The last is $212 at a hardware store in June, with no
// receipt anywhere. Ledger doesn't guess what it was for and asks: the shop's, or the owner's own? It was
// a grill for the owner's backyard, so it comes out of the shop's costs. The owner sends the lot on
// Wednesday. From Ledger's lines in VOICE.md (polite and persistent; never moves money) and the
// homepage's "keeps your books". The shop, the charges and the counts are the example's, not results.
//
// The story in four lines:
//   Hook: the accountant wants the year's receipts by Friday, and nineteen are missing.
//   Open loop: Ledger finds all but one in the shop's email.
//   Turn (drop): Ledger won't guess what the last charge was for, so the question goes to the owner.
//   What changed: the owner's own grill is out of the shop's costs, and the receipts go two days early.
//
// Keeps the December 28 review (the owner's concrete choice, the unknown left unknown until answered).
// New on purpose: a clock with no customer in the hook, the other half of the customer-and-clock habit
// that forge-delivery-price (a customer, no clock) tries. Not ledger-paid-or-not (clients' payments
// matched to a statement): here it is the shop's own spending, at year end.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'The accountant wants the year’s receipts by Friday. Nineteen are missing.',
      show: {
        kind: 'doc',
        source: 'Email · from the accountant',
        title: 'Your year-end books',
        text: 'Please send me every receipt by Friday.',
        hl: 'by Friday.',
        on: 'Friday',
        slam: { text: '19 missing', on: 'Nineteen' },
      },
    },
    {
      say: 'An example: a small flower shop. Ledger keeps their books.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        head: 'An example: a small flower shop',
        hl: 'flower shop',
        level: 'Junior',
        updates: [{ time: 'Mon 8:15', text: 'Looking for all 19 receipts.', on: 'Ledger' }],
      },
    },
    {
      say: 'Most were sitting in the shop’s email. Ledger matched each one to a card charge.',
      show: {
        kind: 'bars',
        head: '19 missing receipts',
        bars: [
          { label: 'Found', value: 18, text: '18', tone: 'down', on: 'Most' },
          { label: 'Not found', value: 1, text: '1', tone: 'up', on: 'matched' },
        ],
      },
    },
    {
      say: 'The last one was from a hardware store, in June. There was no receipt anywhere.',
      show: {
        kind: 'doc',
        source: 'Shop card · June',
        title: 'Hardware store',
        text: 'Saturday, June 13. $212. No note.',
        hl: '$212.',
        on: 'June',
      },
    },
    {
      say: 'Ledger didn’t guess what it was for. That question went to the owner.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        level: 'Junior',
        updates: [
          { time: 'Mon 11:40', text: '18 receipts found and matched.', status: 'done', on: 'guess' },
          { time: 'Mon 11:41', text: 'The $212 in June: the shop’s, or yours?', status: 'needs-you', on: 'question' },
        ],
      },
      tone: 'ink',
      drop: 'question',
    },
    {
      say: 'It was a grill, for the owner’s backyard. So it came out of the shop’s costs.',
      show: {
        kind: 'chat',
        where: 'Ledger · Monday',
        messages: [
          { who: 'The owner', text: 'That’s my backyard grill. Not the shop’s.', on: 'grill' },
          { who: 'Ledger', agent: true, text: 'Taken out of the shop’s costs, with a note.', on: 'came' },
        ],
      },
    },
    {
      say: 'The owner sent everything on Wednesday, two days early.',
      show: {
        kind: 'approve',
        label: 'Wednesday · for the owner',
        title: 'Receipts for the year',
        body: '18 found. 1 taken out, with a note.',
        yes: 'Send to the accountant',
        result: 'Sent, two days early.',
        on: 'Wednesday',
      },
    },
    {
      say: 'Who finds your missing receipts?',
      show: { kind: 'title', text: 'Who finds your missing receipts?', hl: 'missing receipts?' },
      tone: 'marker',
    },
    {
      say: 'Get Ledger on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Ledger on your team.', hl: 'Ledger' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'The accountant wants the year’s receipts by Friday. Nineteen are missing.',
    more: 'An example: a small flower shop. Ledger, who keeps the books on Chief’s AI team, found eighteen in the shop’s email and matched each one to a card charge. The last was $212 at a hardware store in June, with no receipt. Ledger asked instead of guessing. It was the owner’s backyard grill, so it came out of the shop’s costs.',
    ask: 'Get Ledger on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small flower shop closing out its year.\n\nLedger, their AI employee for books and invoices, found eighteen of them in the shop’s email and matched each one to a card charge.\n\nThe last was $212 at a hardware store, on a Saturday in June. There was no receipt and no note. Ledger didn’t guess. The question went to the owner: the shop’s, or yours?\n\nIt was a grill for the owner’s backyard, so it came out of the shop’s costs, with a note for the accountant. The owner sent everything on Wednesday, two days early.\n\nMeet the team:',
    x: 'An example: Ledger found eighteen in a flower shop’s email. The last was $212 at a hardware store, so Ledger asked the owner. It was a backyard grill, and it came out of the shop’s costs.',
    tags: ['smallbusiness', 'bookkeeping', 'flowershop'],
  },
}
