import type { ReelSpec } from '../engine/types'

// Product fact: every worker has a level, and you can change it any time, for any worker (the
// homepage's levels: a Senior handles it and tells you after; a Junior shows you before it goes
// out). Told through Beacon (customer support, Customers) at the homepage's example business, a
// three-person ceramics shop. Before the holidays customers ask for rush shipping, which the shop
// has never offered; Beacon never promises a policy the owner hasn't set, so the owner moves Beacon
// from Senior to Junior for the week, reads each rush reply, and moves Beacon back in January.
// Names, dates and prices are the example's, not results.
//
// The story in four lines:
//   Hook: the week before Christmas, customers asked for rush shipping the shop never offered.
//   Open loop: Beacon is a Senior, who handles it and tells you after, and rush shipping is new.
//   Turn (drop): the owner moves Beacon to Junior for the week. You can change any level, anytime.
//   What changed: every rush reply waited for the owner's OK, and customers heard back the same day.
//
// Follows the rule in LEARNED.md (customers in the hook) and tries the hint (a clock beside them:
// the week before Christmas). Opens on a customers' `chat`. New here: the level moves down, then back.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/answer-customer-emails',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'The week before Christmas, customers asked for rush shipping the shop never offered.',
      show: {
        kind: 'chat',
        where: 'Customer email · December 18',
        messages: [
          { who: 'A customer', text: 'Can you get this here by the 24th?', on: 'customers' },
          { who: 'Another customer', text: 'Do you do overnight shipping?', on: 'rush' },
        ],
      },
    },
    {
      say: 'An example: a three-person ceramics shop. Beacon, a Senior, answers their email.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        level: 'Senior',
        updates: [{ time: 'Dec 18 · 7:10 am', text: 'Answered 9 from overnight. 4 ask for rush shipping, and you haven’t set a rush policy.', status: 'needs-you', on: 'Beacon' }],
      },
    },
    {
      say: 'A Senior handles it and tells you after. But rush shipping was new.',
      show: { kind: 'title', text: 'A Senior handles it and tells you after.', hl: 'tells you after.' },
      tone: 'ink',
    },
    {
      say: 'So the owner moved Beacon to Junior. You can change any worker’s level, anytime.',
      show: { kind: 'worker', who: 'Beacon', level: 'Senior', promote: { to: 'Junior', on: 'Junior' } },
      drop: 'Junior',
    },
    {
      say: 'A Junior shows you before it goes out. Every rush reply waited for an OK.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Junior',
        updates: [{ time: 'Dec 18 · 7:40 am', text: 'Drafted 4 rush shipping replies. Ready for you to read.', status: 'needs-you', on: 'rush' }],
      },
    },
    {
      say: 'The owner set the price, and customers heard back that morning.',
      show: { kind: 'approve', label: 'Reply · draft', title: 'We can ship by the 22nd for $18.', yes: 'Send', no: 'Edit', result: 'Sent', on: 'customers' },
      tone: 'ink',
    },
    {
      say: 'In January, Beacon went back to Senior.',
      show: { kind: 'worker', who: 'Beacon', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
    },
    {
      say: 'Who answers when the rules change?',
      show: { kind: 'title', text: 'Who answers when the rules change?', hl: 'the rules change?' },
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
    opening: 'The week before Christmas, customers asked for rush shipping the shop never offered.',
    more: 'An example: a three-person ceramics shop. Beacon, the customer support worker on Chief’s AI team, was a Senior on email. The owner moved Beacon to Junior for the week, so every rush shipping reply waited for the owner’s OK. You can change any worker’s level, any time.',
    ask: 'Meet the team and book the free 30-minute setup call at letchief.work.',
    linkedin:
      'The week before Christmas, customers asked for rush shipping the shop never offered.\n\nAn example: a three-person ceramics shop. Beacon, their AI employee for customer support, was a Senior on email: Beacon handled it and told the owner after. But rush shipping was new, and the owner hadn’t set a policy for it.\n\nSo the owner moved Beacon to Junior for the week. A Junior shows you before it goes out, so every rush reply waited for the owner’s OK. The owner set the price, and each customer heard back that morning. In January, Beacon went back to Senior.\n\nEvery worker on Chief has a level, and you can change it any time. We set each one with you on a free 30-minute call:',
    x: 'The week before Christmas, customers asked for rush shipping the shop never offered. An example: the owner moved Beacon from Senior to Junior for the week, so every rush reply waited for an OK.',
    tags: ['smallbusiness', 'customerservice', 'ecommerce'],
  },
}
