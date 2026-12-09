import type { ReelSpec } from '../engine/types'

// Staffing: the free setup call, told through one job nobody at the business was doing: the books.
// An example: the homepage's one-person consulting firm. We staff Ledger (books and invoices) as a
// Trainee. From the Chief blog post "Can AI do my bookkeeping? Start with what's missing": match
// invoices to the bank statement, list what can't be matched, don't send reminders or change the
// books, and treat a missing record as missing, not as an answer. Ledger's line in VOICE.md (never
// sends a reminder in a tone you wouldn't) and running bit ("I'll tell you when it's paid"). Clients,
// counts and days are the example's, not results.
//
// The story in four lines:
//   Hook: two clients said they'd paid last week; the books said neither had.
//   Open loop: we staffed Ledger on the setup call; one payment matched, one didn't.
//   Turn (drop): the other wasn't in this statement, and Ledger sent no reminder.
//   What changed: Ledger asked for the next statement; the payment was there; no paying client chased.
//
// Follows the working default in LEARNED.md (clients and a clock in the hook: last week) and the
// weekly review (one labeled job, a named worker, one concrete owner's decision). Staffing has the
// fewest measured reels after founder; both measured staffing reels opened on the owner's own work,
// this one opens on clients' `chat`. Ledger's last reel (ledger-friday-invoice) is not yet measured.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Two clients said they’d paid last week. The books said neither had.',
      show: {
        kind: 'chat',
        where: 'Client emails · last week',
        messages: [
          { who: 'A client', text: 'Paid the October invoice on Tuesday.', on: 'paid' },
          { who: 'Another client', text: 'Ours went out Thursday. Can you confirm?', on: 'books' },
        ],
      },
    },
    {
      say: 'An example: a one-person consulting firm.',
      show: { kind: 'title', text: 'An example: a one-person consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'On the free setup call, we staffed Ledger for the books, as a Trainee.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        level: 'Trainee',
        updates: [{ time: 'Mon 9:00', text: 'Staffed on your books. As a Trainee, I run everything by you.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Ledger matched each invoice to the bank statement. A client’s payment was there.',
      show: { kind: 'count', head: 'Matched to the bank statement', from: 0, to: 15, suffix: ' of 16', line: 'invoices from October', tone: 'plain', on: 'matched' },
    },
    {
      say: 'The other wasn’t, and Ledger sent no reminder.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        level: 'Trainee',
        updates: [
          { time: 'Tue 8:40', text: 'Harbor & Co. paid $1,240 on Tuesday. Marked paid.', status: 'done', on: 0.05 },
          { time: 'Tue 8:41', text: 'The other payment isn’t in this statement. No reminder sent.', status: 'needs-you', on: 'reminder' },
        ],
      },
      tone: 'ink',
      drop: 'reminder',
    },
    {
      say: 'Not in this statement isn’t the same as unpaid. So Ledger asked for the next statement.',
      show: { kind: 'quote', text: 'Not in this statement isn’t the same as unpaid. Can you send me the next one?', hl: 'isn’t the same as unpaid', who: 'Ledger, books and invoices' },
    },
    {
      say: 'The owner sent it. The payment was there, two days late.',
      show: {
        kind: 'approve',
        label: 'Ledger · for the owner',
        title: 'Next bank statement',
        body: 'To check the second client’s payment.',
        yes: 'Send it',
        no: 'Later',
        result: 'Paid. Two days late.',
        on: 'sent',
      },
    },
    {
      say: 'Do your books know who’s paid?',
      show: { kind: 'title', text: 'Do your books know who’s paid?', hl: 'who’s paid?' },
      tone: 'marker',
    },
    {
      say: 'Book the free setup call. Let chief dot work.',
      show: { kind: 'title', text: 'Book the free setup call.', hl: 'setup call.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Two clients said they’d paid last week. The books said neither had.',
    more: 'An example: a one-person consulting firm. We staffed Ledger, the books and invoices worker on Chief’s AI team, as a Trainee. One payment wasn’t in the bank statement, so Ledger sent no reminder and asked the owner for the next one.',
    ask: 'Tell us your jobs on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a one-person consulting firm. On the free setup call, we staffed Ledger, the books and invoices worker, as a Trainee who runs everything by the owner.\n\nLedger matched each invoice to the bank statement. One client’s payment was there. The other wasn’t, so Ledger sent no reminder and didn’t mark it unpaid. Not in this statement isn’t the same as unpaid.\n\nLedger asked the owner for the next statement. The payment was in it, two days late, and no client who had paid got a reminder.\n\nWe staff your team the same way, on a free 30-minute call:',
    x: 'An example: Ledger matched a consulting firm’s invoices to the bank. One payment wasn’t in the statement, so Ledger sent no reminder and asked the owner for the next one.',
    tags: ['smallbusiness', 'bookkeeping', 'invoicing'],
  },
}
