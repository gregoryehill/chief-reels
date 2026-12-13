import type { ReelSpec } from '../engine/types'

// Promotion: Ledger (books and invoices, Finance) moves from Trainee to Junior on invoices, earned by
// never filling a missing price with a guess. An example: a made-up two-person photo studio. A client
// wants Friday's invoice; the rush fee isn't on the studio's rate card. Ledger drafts the invoice, leaves
// the rush fee out (not at zero) and asks the owner, who sets it once on the card. After a month of
// invoices drafted that way, the owner makes Ledger a Junior: Ledger drafts, the owner looks, then it
// goes. From the Chief blog post "AI cost estimate: same rates, a very different bill" (when a price is
// missing, the calculation returns no estimate, not zero: missing information is not a discount) and
// Ledger's lines in VOICE.md (polite and persistent about money; never sends in a tone you wouldn't;
// "I'll tell you when it's paid"). The studio, client, fee and counts are the example's, not results.
//
// The story in four lines:
//   Hook: a client wanted the invoice by Friday, and the rush fee wasn't on the rate card.
//   Open loop: Ledger, a Trainee, drafted it and left the rush fee out, not at zero.
//   Turn (drop): a month of invoices, not one number guessed, so the owner moved Ledger up to Junior.
//   What changed: Ledger drafts, the owner looks, then it goes; the client paid.
//
// Follows the working default in LEARNED.md (a client and a clock in the hook) and the weekly review
// (one labeled job, a named worker, one owner's decision: set the rush fee; the exclusion kept: a missing
// price is asked about, never guessed). Opens on the client's `chat`, not ledger-late-invoices's title
// and owner's-backlog hook. First Ledger since December 9 and first Finance promotion since December 11.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A client wanted the invoice by Friday, and the rush fee wasn’t on the rate card.',
      show: {
        kind: 'chat',
        where: 'Studio email · Wednesday',
        messages: [{ who: 'A client', text: 'Could you send the invoice by Friday? Our books close then.', on: 'Friday' }],
      },
    },
    {
      say: 'An example: a two-person photo studio.',
      show: { kind: 'title', text: 'An example: a two-person photo studio.', hl: 'photo studio.' },
    },
    {
      say: 'Ledger, a Trainee there, drafted it, and left the rush fee out. Not at zero.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        level: 'Trainee',
        updates: [
          { time: 'Wed 4:10', text: 'Drafted the invoice. Two shoot days, from your rate card.', status: 'done', on: 'drafted' },
          { time: 'Wed 4:11', text: 'The rush fee isn’t on your card, so I left it out. What should it be?', status: 'needs-you', on: 'zero' },
        ],
      },
    },
    {
      say: 'A missing price isn’t a discount. So Ledger asked.',
      show: {
        kind: 'doc',
        source: 'The studio’s rate card',
        title: 'Rates',
        text: 'Half day $600. Full day $1,100. Rush fee: not set.',
        hl: 'not set.',
        on: 'asked',
      },
    },
    {
      say: 'The owner set it once, on the card, and the invoice went out.',
      show: {
        kind: 'approve',
        label: 'Ledger · for the owner',
        title: 'Rush fee: $150, added to the rate card',
        body: 'The invoice goes out with it.',
        yes: 'Set it',
        no: 'Not yet',
        result: 'Sent Thursday. I’ll tell you when it’s paid.',
        on: 'once',
      },
    },
    {
      say: 'A month of invoices like that. Not one number guessed.',
      show: { kind: 'count', head: 'Invoices this month', from: 0, to: 30, line: 'not one number guessed', tone: 'plain', on: 'month' },
    },
    {
      say: 'So the owner made Ledger a Junior on invoices. Now Ledger drafts, and the owner looks first.',
      show: { kind: 'worker', who: 'Ledger', level: 'Trainee', promote: { to: 'Junior', on: 'Junior' } },
      tone: 'ink',
      drop: 'Junior',
    },
    {
      say: 'Who guesses your missing prices?',
      show: { kind: 'title', text: 'Who guesses your missing prices?', hl: 'missing prices?' },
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
    opening: 'A client wanted the invoice by Friday, and the rush fee wasn’t on the rate card.',
    more: 'An example: a two-person photo studio. Ledger, the books and invoices worker on Chief’s AI team, drafted the invoice and left the missing rush fee out instead of guessing. After a month like that, the owner made Ledger a Junior on invoices.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person photo studio, where Ledger, their AI employee for books and invoices, started as a Trainee.\n\nLedger drafted the invoice from the rate card and left the rush fee out. Not at zero: out, with a question for the owner. A missing price isn’t a discount.\n\nThe owner set the fee once, on the card, and the invoice went out Thursday.\n\nAfter a month of invoices like that, with not one number guessed, the owner moved Ledger up to Junior on invoices. Ledger drafts, the owner looks, then it goes.\n\nWe set up your team, and each worker’s level, with you on a free 30-minute call:',
    x: 'An example: Ledger drafted the invoice and left the missing fee out, not at zero, and asked. After a month of invoices with not one number guessed, the owner made Ledger a Junior.',
    tags: ['smallbusiness', 'invoicing', 'photography'],
  },
}
