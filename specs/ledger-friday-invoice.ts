import type { ReelSpec } from '../engine/types'

// Job-story: Ledger (books and invoices) sends the invoice minutes after a client says yes on a
// Friday, for a made-up example business on the homepage's list, a one-person consulting firm. The
// handoff is the crew's running bit (Haven closes it, Ledger invoices it) and Ledger's ("I'll tell
// you when it's paid"). The turn is the one thing Ledger won't decide: the client asks to pay in two
// halves, and new terms are the owner's. Names, times and numbers are the example's, not results.
// Follows the rule in LEARNED.md (a customer in the hook): unlike ledger-late-invoices (a bottom-third
// reel that opened on a title and the owner's own backlog), this opens on the client's own message.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A client said yes on Friday afternoon, and asked how to pay.',
      show: {
        kind: 'chat',
        where: 'Client email · Friday 4:00',
        messages: [{ who: 'A client', text: 'Yes, let’s start. How do I pay you?', on: 'pay' }],
      },
    },
    {
      say: 'An example: a one-person consulting firm, and the owner was out all afternoon.',
      show: { kind: 'title', text: 'An example: a one-person consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'Haven closed the job. Ledger had the invoice out twelve minutes later.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        updates: [
          { time: 'Fri 4:12', text: 'Haven closed the website job. Sent the invoice, $3,600.', status: 'sent', on: 'invoice' },
          { time: 'Fri 4:12', text: 'I’ll tell you when it’s paid.', on: 'later' },
        ],
      },
    },
    {
      say: 'Then the client asked to pay it in halves.',
      show: {
        kind: 'chat',
        where: 'Client email · Friday 4:30',
        messages: [{ who: 'A client', text: 'Could we pay in two halves?', on: 'halves' }],
      },
    },
    {
      say: 'New terms are the owner’s call. Ledger left it for them.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        updates: [
          { time: 'Fri 4:12', text: 'Sent the invoice, $3,600.', status: 'sent', on: 0.05 },
          { time: 'Fri 4:31', text: 'Client asked to pay in two halves. Terms are yours.', status: 'needs-you', on: 'call' },
        ],
      },
      tone: 'ink',
      drop: 'call',
    },
    {
      say: 'That evening, the owner said yes with a tap.',
      show: {
        kind: 'approve',
        label: 'Ledger · for the owner',
        title: 'Split the $3,600 invoice in two',
        yes: 'Split it',
        no: 'Keep one payment',
        result: 'Two invoices sent, $1,800 each',
        on: 'tap',
      },
    },
    {
      say: 'Monday morning, the first half was paid, and Ledger told the owner.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        updates: [{ time: 'Mon 9:05', text: 'Paid. $1,800. The second half is due on the 15th.', status: 'done', on: 'paid' }],
      },
    },
    {
      say: 'Who sends your invoices on a Friday?',
      show: { kind: 'title', text: 'Who sends your invoices on a Friday?', hl: 'on a Friday?' },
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
    opening: 'A client said yes on Friday afternoon, and asked how to pay.',
    more: 'An example: a one-person consulting firm. Ledger, the books and invoices worker on Chief’s AI team, sent the invoice in twelve minutes and left new payment terms for the owner.',
    ask: 'Get your team at letchief.work. The 30-minute setup call is free.',
    linkedin:
      'A client said yes on Friday afternoon, and asked how to pay.\n\nAn example: a one-person consulting firm, the owner out with another client all afternoon. Haven, their AI employee on sales, closed the job. Ledger, on books and invoices, had the $3,600 invoice out twelve minutes later.\n\nThen the client asked to pay in two halves. New terms are the owner’s call, so Ledger didn’t agree to anything. They left it marked for the owner, who said yes with a tap that evening.\n\nThe first half was paid Monday morning, and Ledger told the owner. We set up your team with you on a free 30-minute call:',
    x: 'A client said yes on Friday afternoon, and asked how to pay. An example: Ledger sent the invoice twelve minutes later, and left the client’s ask for new terms to the owner.',
    tags: ['smallbusiness', 'invoicing', 'consulting'],
  },
}
