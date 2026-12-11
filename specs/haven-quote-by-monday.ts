import type { ReelSpec } from '../engine/types'

// Job-story: Haven (customer success & sales, Customers) drafts a quote for the homepage's example
// three-person ceramics shop. A restaurant wants forty mugs with its logo and a quote by Monday
// morning. Haven drafts it on Saturday from the shop's price list and doesn't send it: the blue glaze
// the restaurant asked for isn't on the list, and Haven won't guess a price. The owner sets it, Haven
// sends the quote Monday at eight at the owner's price, and the restaurant says yes. From the Chief
// blog post "AI delegation: drafts are not permission to send" (prepare an unsent quote from an
// approved price list, leave sending to the owner, stop when a price is missing) and Haven's line in
// VOICE.md (never discounts without asking). The restaurant, prices and days are the example's, not
// results.
//
// The story in four lines:
//   Hook: a restaurant wants forty custom mugs, and a quote by Monday morning.
//   Open loop: Haven drafted the quote on Saturday, and didn't send it.
//   Turn (drop): the blue glaze has no price, so it's the owner's to set. One decision, the owner's.
//   What changed: the quote went out Monday at eight at the owner's price, and the restaurant said yes.
//
// Follows the working default in LEARNED.md (a customer and a clock in the hook) and the weekly review
// (one labeled job, a named worker, one concrete owner's decision, the exclusion kept: Haven sends
// nothing until the price is set). First Customers star since December 8; opens on a customer's
// `chat`, not a bottom reel's title or count opening.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/customer-follow-ups',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A restaurant wants forty custom mugs, and a quote by Monday morning.',
      show: {
        kind: 'chat',
        where: 'Shop email · Friday',
        messages: [
          { who: 'A restaurant', text: 'Can you quote 40 mugs with our logo? Blue glaze. We need it Monday morning.', on: 'forty' },
        ],
      },
    },
    {
      say: 'An example: a three-person ceramics shop. Haven drafted the quote on Saturday, and didn’t send it.',
      show: {
        kind: 'worker',
        who: 'Haven',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        level: 'Junior',
        updates: [{ time: 'Sat 10:12', text: 'Drafted the quote for 40 logo mugs from your price list. Not sent.', status: 'scheduled', on: 'drafted' }],
      },
    },
    {
      say: 'The blue glaze wasn’t on the price list. Haven won’t guess a price.',
      show: { kind: 'quote', text: 'Blue glaze isn’t on your price list. I won’t guess it.', hl: 'I won’t guess it.', who: 'Haven, customer success & sales' },
    },
    {
      say: 'So the owner set it. Four dollars a mug, and send it Monday.',
      show: {
        kind: 'approve',
        label: 'Quote · 40 logo mugs · a restaurant',
        title: 'Blue glaze: $4 a mug, set by the owner.',
        yes: 'Send Monday 8:00',
        no: 'Edit',
        result: 'Scheduled',
        on: 'Four',
      },
      tone: 'ink',
      drop: 'owner',
    },
    {
      say: 'Monday at eight, the quote went out, at the owner’s price.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Junior',
        updates: [{ time: 'Mon 8:00', text: 'Sent the quote, blue glaze at your price. I’ll check in Wednesday if it’s quiet.', status: 'sent', on: 'eight' }],
      },
    },
    {
      say: 'By lunch, the restaurant said yes.',
      show: {
        kind: 'chat',
        where: 'Shop email · Monday',
        messages: [{ who: 'The restaurant', text: 'Looks right. Let’s do it.', on: 'yes' }],
      },
    },
    {
      say: 'Who drafts your quotes?',
      show: { kind: 'title', text: 'Who drafts your quotes?', hl: 'your quotes?' },
      tone: 'marker',
    },
    {
      say: 'Get Haven on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Haven on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A restaurant wants forty custom mugs, and a quote by Monday morning.',
    more: 'An example: a three-person ceramics shop. Haven, the sales and follow-up worker on Chief’s AI team, drafted the quote from the shop’s price list and didn’t send it: the blue glaze had no price, and Haven won’t guess one. The owner set it, and the quote went out Monday at eight.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a three-person ceramics shop. Haven, their AI employee for sales and follow-ups, drafted the quote on Saturday from the shop’s price list.\n\nHaven didn’t send it. The restaurant wanted a blue glaze, and the blue glaze isn’t on the price list. Haven won’t guess a price, so that one line went to the owner.\n\nThe owner set it at $4 a mug. Haven sent the quote Monday at eight, at the owner’s price, and the restaurant said yes by lunch.\n\nWe staff your team, and set each worker’s level, with you on a free 30-minute call:',
    x: 'An example: Haven drafted the quote Saturday from the price list and held it, because the blue glaze had no price. The owner set it. The quote went out Monday at eight.',
    tags: ['smallbusiness', 'ceramics', 'sales'],
  },
}
