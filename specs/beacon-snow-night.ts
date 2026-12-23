import type { ReelSpec } from '../engine/types'

// Product fact: the homepage's nights-and-weekends line (customers hear back even when you're off), for
// a made-up small ski rental shop (an example). Snow closes the mountain road at nine on a Saturday
// night and forty renters write in after closing. Beacon (customer support) is a Senior on pickup
// questions, so the answers go out that night, by the rule the owner already wrote: pickup moves to Monday,
// no charge. One renter wants their money back. The owner has no rule for that, so Beacon leaves it for
// the morning. From the homepage's levels and Beacon's lines in VOICE.md (one left for you; never
// promises a refund you haven't set). The shop, the renters and the numbers are the example's.
//
// The story in four lines:
//   Hook: snow closed the mountain road at nine; forty renters wrote in before midnight.
//   Open loop: the owner had gone home, and Beacon was still answering.
//   Turn (drop): one renter wanted a refund, with no rule for it, so Beacon left it for the owner.
//   What changed: thirty-nine answered that night; one message for the owner in the morning.
//
// Keeps the customer-and-clock habit under test and the December 21 review (the owner's choice). New on
// purpose: the clock is the weather, which nobody at the business set. Second reel on nights and
// weekends (haven-weekend-date was a couple's booking); not beacon-saturday-orders (late parcels).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/answer-customer-emails',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'Snow closed the mountain road at nine. Forty renters wrote in before midnight.',
      show: {
        kind: 'chat',
        where: 'Shop inbox · Saturday 9:20 pm',
        messages: [
          { who: 'A renter', text: 'The road’s closed. We pick up skis at 8.', on: 'Snow' },
          { who: 'Another renter', text: 'Can we come Monday instead?', on: 'renters' },
        ],
      },
    },
    {
      say: 'An example: a small ski rental shop. The owner had gone home.',
      show: { kind: 'title', text: 'An example: a small ski rental shop.', hl: 'ski rental shop.' },
    },
    {
      say: 'Beacon is a Senior on pickup questions, so customers hear back that night.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Senior',
        updates: [{ time: 'Sat 9:25', text: 'Answered the first six. Moved their pickups to Monday.', status: 'done', on: 'Senior' }],
      },
    },
    {
      say: 'The owner had already set the rule. Pickup moves to Monday, no charge.',
      show: {
        kind: 'doc',
        source: 'The owner’s snow rule',
        title: 'If the road closes',
        text: 'Pickup moves to the next open day. No charge.',
        hl: 'No charge.',
        on: 'charge',
      },
    },
    {
      say: 'By midnight, thirty-nine renters had an answer.',
      show: { kind: 'count', head: 'Answered by midnight', from: 0, to: 39, line: 'of forty renters', tone: 'down', on: 'thirty' },
    },
    {
      say: 'The last renter wanted a refund. There’s no rule for that, so Beacon left it.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Senior',
        updates: [
          { time: 'Sat 11:50', text: 'Told the last renter you’ll answer in the morning.', status: 'done', on: 'last' },
          { time: 'Sat 11:51', text: 'They want a refund. You haven’t set a rule, so it’s yours.', status: 'needs-you', on: 'rule' },
        ],
      },
      tone: 'ink',
      drop: 'rule',
    },
    {
      say: 'In the morning, only that message was waiting. The owner gave the refund.',
      show: {
        kind: 'approve',
        label: 'Refund · one renter',
        title: 'Two pairs of skis: $96',
        body: 'Their trip was only for Sunday.',
        yes: 'Refund',
        result: 'Refunded Sunday at 7:10.',
        on: 'gave',
      },
    },
    {
      say: 'Who answers after you’ve gone home?',
      show: { kind: 'title', text: 'Who answers after you’ve gone home?', hl: 'gone home?' },
      tone: 'marker',
    },
    {
      say: 'Get Beacon on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Beacon on your team.', hl: 'Beacon' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Snow closed the mountain road at nine. Forty renters wrote in before midnight.',
    more: 'An example: a small ski rental shop. Beacon, who handles customer support on Chief’s AI team, is a Senior on pickup questions, so thirty-nine renters heard back that night, by the owner’s own snow rule. One wanted a refund, and Beacon left that for the owner.',
    ask: 'Customers can hear back on nights and weekends, even when you’re off. We set each worker’s level with you on a free 30-minute setup call. letchief.work',
    linkedin:
      'An example: a small ski rental shop on a Saturday night. The owner had gone home.\n\nBeacon, who handles customer support, is a Senior on pickup questions: Beacon answers, and tells the owner after. The owner had already set the rule. If the road closes, pickup moves to the next open day, at no charge.\n\nBy midnight, thirty-nine renters had an answer.\n\nThe last one wanted a refund. The owner had no rule for that, so Beacon left it for the morning. The owner gave it.\n\nSee how Beacon answers customer emails:',
    x: 'An example: Beacon answered 39 of a ski shop’s renters that night, by the owner’s own snow rule. One wanted a refund. There’s no rule for that, so Beacon left it for the owner.',
    tags: ['smallbusiness', 'skirental', 'customerservice'],
  },
}
