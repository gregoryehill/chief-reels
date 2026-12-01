import type { ReelSpec } from '../engine/types'

// Job-story: Ledger (books and invoices) chases three late invoices for the homepage's example
// business, a three-person ceramics shop, and leaves the one decision that's the owner's. The names
// and numbers are the homepage's example (Hartley Supply, $1,240), not results.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Three invoices were a week late, and nobody had time to chase them.',
      show: { kind: 'title', text: 'Three invoices, a week late.', hl: 'a week late.' },
    },
    {
      say: 'This shop is an example. Ledger keeps its books, and sent reminders before the owner was up.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        updates: [{ time: '7:40 am', text: 'Sent reminders on 3 late invoices.', status: 'sent', on: 'reminders' }],
      },
    },
    {
      say: 'By lunch, Hartley Supply had paid in full, without a single call.',
      show: { kind: 'count', head: 'Hartley Supply, by lunch', from: 0, to: 1240, prefix: '$', line: 'paid in full, no calls', tone: 'down', on: 'paid' },
    },
    {
      say: 'A client asked for new payment terms. That call, Ledger left for the owner.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        updates: [
          { time: '12:15 pm', text: 'Hartley Supply paid $1,240.', status: 'done', on: 0.05 },
          { time: '2:30 pm', text: 'A client wants new payment terms. That one is yours.', status: 'needs-you', on: 'terms' },
        ],
      },
      tone: 'ink',
      drop: 'terms',
    },
    {
      say: 'The owner chased nobody, got paid, and still decided the terms.',
      show: {
        kind: 'missing',
        head: 'The owner’s morning',
        mark: 'tick',
        items: [
          { label: 'Chased nobody', on: 'chased' },
          { label: 'Got paid $1,240', on: 'paid' },
          { label: 'Decided the terms', on: 'terms' },
        ],
      },
    },
    {
      say: 'Who chases your invoices?',
      show: { kind: 'title', text: 'Who chases your invoices?', hl: 'your invoices?' },
      tone: 'marker',
    },
    {
      say: 'Get Ledger on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Ledger on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Three invoices were a week late. Ledger chased them before the owner was up.',
    more: 'An example: a three-person ceramics shop. Ledger, the books-and-invoices worker on Chief’s AI team, sent the reminders, and Hartley Supply paid $1,240 by lunch. The client who asked for new terms went to the owner.',
    ask: 'Grow your business without hiring. Get your team at letchief.work. The setup call is free.',
    linkedin:
      'An example from a three-person ceramics shop. Ledger, the AI employee who keeps the books, sent the reminders before the owner was up, and Hartley Supply paid $1,240 by lunch. One client asked for new payment terms, and Ledger left that decision for the owner. Ledger is one of 15 workers on Chief’s ready-made team, set up with you on a free 30-minute call.',
    x: 'An example from a three-person ceramics shop: Hartley Supply paid $1,240 by lunch, and the one client asking for new terms went to the owner. The setup call is free.',
    tags: ['smallbusiness', 'invoicing', 'bookkeeping'],
  },
}
