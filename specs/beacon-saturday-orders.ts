import type { ReelSpec } from '../engine/types'

// Job-story: Beacon (customer support) answers Saturday-morning "where's my order?" emails for a
// made-up example business, a two-person candle shop, straight from its shipping page, and leaves
// the one it can't answer (a lost package) for the owner instead of guessing. Beacon is set to Senior
// on delivery questions only (any worker can be set to any level), so routine answers go out and the
// owner hears after. Follows the blog post "How do I get AI to answer my emails?" (supply the
// answers first; a missing order is left for you with the reason) and the homepage fact that
// customers hear back nights and weekends. Names, times and numbers are the example's, not results.
// Tests the hint from LEARNED.md: a hook with a customer waiting (forge-signin-fix, beacon-promoted).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/answer-customer-emails',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Five customers asked where their orders were, early on a Saturday.',
      show: {
        kind: 'chat',
        where: 'Shop email · Saturday',
        messages: [
          { who: 'A customer', text: 'Where’s my order? It’s a gift for Sunday.', on: 'customers' },
          { who: 'Another customer', text: 'Has my candle shipped yet?', on: 'orders' },
        ],
      },
    },
    {
      say: 'An example: a small candle shop, and both owners were off.',
      show: { kind: 'title', text: 'An example: a two-person candle shop.', hl: 'candle shop.' },
    },
    {
      say: 'Beacon answers their delivery questions as a Senior, straight from the shipping page.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Senior',
        updates: [{ time: 'Sat 8:40', text: 'Reading 5 order emails against your Shipping page.', status: 'scheduled', on: 'shipping' }],
      },
    },
    {
      say: 'Four customers had a delivery date before nine.',
      show: { kind: 'count', head: 'Answered by 9 am', from: 0, to: 4, suffix: ' of 5', line: 'each with a delivery date', tone: 'plain', on: 'delivery' },
    },
    {
      say: 'The last order was lost in the mail. Beacon didn’t guess. They left it for the owner.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Senior',
        updates: [
          { time: 'Sat 8:55', text: 'Answered 4, each with a delivery date.', status: 'sent', on: 0.05 },
          { time: 'Sat 8:58', text: 'One order shows lost in transit. That one’s yours.', status: 'needs-you', on: 'left' },
        ],
      },
      tone: 'ink',
      drop: 'left',
    },
    {
      say: 'On Monday, the owner sent a new candle with a tap.',
      show: { kind: 'approve', label: 'Beacon · for the owner', title: 'Lost order: send a new candle', yes: 'Send a new one', no: 'Refund instead', result: 'A new candle is on its way', on: 'tap' },
    },
    {
      say: 'Everyone heard back over the weekend, and Monday started quiet.',
      show: {
        kind: 'chat',
        where: 'Shop email · Saturday',
        messages: [
          { who: 'A customer', text: 'Thanks. That’s before Sunday.', on: 'heard' },
          { who: 'Beacon', agent: true, text: 'Glad to help. Enjoy the candle.', on: 'Monday' },
        ],
      },
    },
    {
      say: 'Who answers your customers on Saturday?',
      show: { kind: 'title', text: 'Who answers your customers on Saturday?', hl: 'on Saturday?' },
      tone: 'marker',
    },
    {
      say: 'Get Beacon on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Beacon on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Five customers asked where their orders were, early on a Saturday.',
    more: 'An example: a two-person candle shop. Beacon, the support worker on Chief’s AI team, answered four from the shipping page and left the lost package for the owner.',
    ask: 'Get your team at letchief.work. The 30-minute setup call is free.',
    linkedin:
      'Five customers asked where their orders were, early on a Saturday.\n\nAn example: a two-person candle shop, both owners off for the weekend. Beacon, their AI employee on support, is set to Senior for delivery questions, so they answered four from the shop’s shipping page before nine.\n\nThe fifth order was lost in the mail. Beacon didn’t guess at a date. They left it for the owner, who sent a new candle on Monday with one tap.\n\nCustomers heard back on the weekend, and Monday started with one email instead of five. We set up your team with you on a free 30-minute call:',
    x: 'Five customers asked where their orders were, early on a Saturday. An example: Beacon answered four from the shipping page and left the lost one for the owner.',
    tags: ['smallbusiness', 'customerservice', 'ecommerce'],
  },
}
