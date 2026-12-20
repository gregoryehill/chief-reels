import type { ReelSpec } from '../engine/types'

// Job-story: Ledger (books and invoices, Finance) matches a two-person landscaping crew's payments
// each morning (an example). On a Sunday night a client wrote in: they thought they'd paid the same
// invoice twice. On Monday at seven, Ledger matched the week's payments and found it: invoice 112,
// $640, paid twice. Ledger told the client the second payment was seen and the owner would be in
// touch, and did not promise or send a refund: Ledger never moves money (VOICE.md). The turn: the
// refund is the one thing left for the owner. What changed: the owner sent it back at lunch and the
// client had an answer before they had to ask again. From Ledger's lines in VOICE.md (polite and
// persistent about money; "I'll tell you when it's paid"; never moves money), the homepage's "keeps
// your books" and the weekly review (one labeled job ending on an owner's choice; keep the exception
// in what's said and shown). The crew, the client, the invoice and the amounts are the example's,
// not results.
//
// The story in four lines:
//   Hook: a client paid the same invoice twice and noticed on Sunday night.
//   Open loop: the owner was out on a job; Ledger matched Monday's payments and found it.
//   Turn (drop): Ledger never moves money, so the refund is the one thing left for the owner.
//   What changed: the owner sent it back at lunch; the client had an answer before asking twice.
//
// Follows the customer-and-clock rule; Finance hasn't been written since December 16. Something new
// on purpose: a new kind of business (a landscaping crew, a trade) and a turn that is the business's
// own mistake in the customer's favor: money going back, not coming in.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A client paid the same invoice twice. They noticed on Sunday night.',
      show: {
        kind: 'chat',
        where: 'Email · Sunday 9:40 pm',
        messages: [{ who: 'A client', text: 'I think I paid invoice 112 twice?', on: 'twice' }],
      },
    },
    {
      say: 'An example: a two-person landscaping crew. Ledger matches their payments every morning.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        head: 'An example: a landscaping crew',
        hl: 'landscaping crew',
        updates: [{ time: 'Mon 7:00', text: 'Matched 9 payments to invoices.', status: 'done', on: 'matches' }],
      },
    },
    {
      say: 'Six hundred forty dollars, paid two times. The owner was already out on a job.',
      show: { kind: 'count', head: 'Invoice 112, paid twice', from: 0, to: 640, prefix: '$', line: 'one payment too many', tone: 'plain', on: 'forty' },
    },
    {
      say: 'Ledger wrote back first thing, so the client wasn’t left wondering.',
      show: {
        kind: 'chat',
        where: 'Email · Monday 7:05 am',
        messages: [
          { who: 'A client', text: 'I think I paid invoice 112 twice?' },
          { who: 'Ledger', agent: true, text: 'You did. We see both payments. The owner will be in touch today.', on: 'wrote' },
        ],
      },
    },
    {
      say: 'But Ledger never moves money. The refund was the one thing left for the owner.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        updates: [
          { time: 'Mon 7:06', text: 'Told the client we saw it.', status: 'sent', on: 'never' },
          { time: 'Mon 7:07', text: 'Refund of $640 to the client. That’s yours.', status: 'needs-you', on: 'refund' },
        ],
      },
      tone: 'ink',
      drop: 'refund',
    },
    {
      say: 'The owner sent it back at lunch. Ledger put it in the books.',
      show: {
        kind: 'approve',
        label: 'Refund · Invoice 112',
        title: '$640 back to the client',
        body: 'Paid twice on Sunday. Sent back by the owner.',
        yes: 'Sent',
        result: 'Recorded. The books match again.',
        on: 'lunch',
      },
    },
    {
      say: 'Who checks your payments?',
      show: { kind: 'title', text: 'Who checks your payments?', hl: 'payments?' },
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
    opening: 'A client paid the same invoice twice. They noticed on Sunday night.',
    more: 'An example: a two-person landscaping crew. Ledger, the books and invoices worker on Chief’s AI team, matches their payments every morning, found the second payment, and told the client the owner would be in touch. Ledger never moves money, so the refund was the owner’s.',
    ask: 'Get Ledger on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person landscaping crew whose owner is out on jobs most days.\n\nLedger, their AI employee for books and invoices, matches the week’s payments every morning. On Monday at seven, Ledger found invoice 112 paid twice, $640 too much, and wrote back to the client before they had to ask again.\n\nLedger never moves money. So the refund was the one thing left for the owner, who sent it back at lunch. Ledger put it in the books.\n\nWe staff your team with you on a free 30-minute setup call:',
    x: 'An example: Ledger matched a landscaping crew’s payments on Monday morning, found the double payment and wrote back to the client. Ledger never moves money, so the $640 refund was the owner’s.',
    tags: ['smallbusiness', 'bookkeeping', 'landscaping'],
  },
}
