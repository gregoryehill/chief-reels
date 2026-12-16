import type { ReelSpec } from '../engine/types'

// Staffing: Chief as a staffing agency. The homepage's three-person ceramics shop (an example) had a
// job nobody had time for: the wholesale invoices. A gift shop that stocks their mugs asked for
// November's invoice, with their books closing Friday. On the free setup call we staffed Ledger
// (books and invoices, Finance) on it as a Trainee, who runs every invoice by the owner. Ledger
// drafted all four from the order sheet; one order had twelve bowls the price list didn't have, so
// Ledger asked instead of guessing. The owner set the price and approved all four, and we watched
// that first week with the owner. From the homepage (we staff your team, set each worker's level and
// watch the first week with you), Ledger's lines in VOICE.md (polite and persistent about money owed;
// never moves money) and the weekly review (keep the unknown charge in what's said and shown). The
// shop, the orders and the prices are the example's, not results.
//
// The story in four lines:
//   Hook: a gift shop asked for November's invoice; their books closed Friday.
//   Open loop: nobody had time for invoices, so on the setup call we staffed Ledger as a Trainee.
//   Turn (drop): one order had bowls not on the price list, so Ledger asked instead of guessing.
//   What changed: the owner set the price and approved all four; we watched the first week together.
//
// Staffing has the best Facebook day2 median in the weekly review (67) and is the thinnest written
// arm with a source (7). Finance hadn't starred since December 14 (Prism); Ledger last starred
// December 13. Ledger's measured staffing reel (ledger-paid-or-not, 205 Facebook views) opened on
// clients and a clock; this keeps a customer and a clock and changes the story and the turn.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'A gift shop asked for November’s invoice. Their books closed Friday.',
      show: {
        kind: 'chat',
        where: 'Wholesale email · Monday 9:05',
        messages: [{ who: 'A gift shop', text: 'Can you send November’s invoice? Our books close Friday.', on: 'invoice' }],
      },
    },
    {
      say: 'An example: a three-person ceramics shop.',
      show: { kind: 'title', text: 'An example: a three-person ceramics shop.', hl: 'ceramics shop.' },
    },
    {
      say: 'Nobody had time for invoices. On the setup call, we staffed Ledger as a Trainee.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        level: 'Trainee',
        updates: [{ time: 'Mon 10:00', text: 'Staffed on your wholesale invoices. As a Trainee, I run each one by you.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Ledger drafted every November invoice from the order sheet.',
      show: { kind: 'count', head: 'November invoices', from: 0, to: 4, line: 'drafted from the order sheet', tone: 'plain', on: 'every' },
    },
    {
      say: 'One order had bowls the price list didn’t have.',
      show: {
        kind: 'missing',
        head: 'Not on the price list',
        items: [{ label: 'Gift shop: 12 speckled bowls', on: 'bowls' }],
        mark: 'ask',
      },
    },
    {
      say: 'The rest were ready for the owner’s OK. For the bowls, Ledger asked instead of guessing.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        level: 'Trainee',
        updates: [
          { time: 'Mon 3:40', text: 'Three invoices ready for your OK.', status: 'done', on: 'rest' },
          { time: 'Mon 3:41', text: 'The bowls aren’t on your price list. What do they sell for?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The owner set the price and approved them all. We watched that first week together.',
      show: {
        kind: 'approve',
        label: 'Invoice · Gift shop',
        title: 'November · $1,392',
        body: '48 mugs at $24. 12 speckled bowls at $20.',
        yes: 'Send',
        result: 'Sent. I’ll tell you when it’s paid.',
        on: 'approved',
      },
    },
    {
      say: 'Who sends your invoices?',
      show: { kind: 'title', text: 'Who sends your invoices?', hl: 'invoices?' },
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
    opening: 'A gift shop asked for November’s invoice. Their books closed Friday.',
    more: 'An example: a three-person ceramics shop. Nobody had time for the wholesale invoices, so on the setup call we staffed Ledger, the books and invoices worker on Chief’s AI team, as a Trainee. One order had bowls the price list didn’t have, and Ledger asked instead of guessing.',
    ask: 'Tell us the job nobody has time for on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a three-person ceramics shop. Nobody had time for the wholesale invoices, so on the free setup call we staffed Ledger, the books and invoices worker, as a Trainee who runs every invoice by the owner.\n\nLedger drafted all four November invoices from the order sheet. Three were ready for the owner’s OK.\n\nThe fourth had twelve bowls that weren’t on the price list. Ledger didn’t guess. Ledger asked what they sell for.\n\nThe owner set the price and approved all four, and we watched that first week together.\n\nTell us the job nobody on your team has time for, on a free 30-minute call:',
    x: 'An example: Ledger drafted a ceramics shop’s four wholesale invoices. One had bowls the price list didn’t have, so Ledger asked instead of guessing. The owner set the price and sent all four.',
    tags: ['ceramics', 'smallbusiness', 'bookkeeping'],
  },
}
