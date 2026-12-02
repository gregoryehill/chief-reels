import type { ReelSpec } from '../engine/types'

// Job-story: Scout (market research) compares three clay suppliers for the homepage's example
// business, a three-person ceramics shop, on the same order, flags the one whose price left out
// delivery instead of ranking it, and leaves the buying to the owner. The job is the one on Scout's
// use-case page (compare supplier quotes) and the Chief blog post "AI supplier comparison: research
// isn't a purchase order" (don't treat an omitted delivery charge as free; no outreach, no order).
// Names and numbers are the example's, not results.
// Experiment: the first reel to open on a `doc` (the supplier's price notice).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/compare-supplier-quotes',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'The clay bill went up again, and nobody had time to shop around.',
      show: { kind: 'doc', source: 'Email · the clay supplier', title: 'New prices from January', text: 'Stoneware, 500 lb: now $410 per order.', hl: 'now $410', on: 'again' },
    },
    {
      say: 'An example: a three-person ceramics shop. Scout does their research.',
      show: {
        kind: 'worker',
        who: 'Scout',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        updates: [{ time: 'Mon 9:00 am', text: 'Comparing 3 clay suppliers on your 500 lb order.', status: 'scheduled', on: 'Scout' }],
      },
    },
    {
      say: 'Scout compared three suppliers, all on the very same order.',
      show: {
        kind: 'bars',
        head: '500 lb of stoneware',
        bars: [
          { label: 'Current supplier', value: 410, text: '$410', tone: 'plain', on: 'compared' },
          { label: 'Riverbank Clay', value: 360, text: '$360', tone: 'down', on: 'suppliers' },
          { label: 'Kiln Road Clay', value: 335, text: '$335?', tone: 'down', on: 'order' },
        ],
      },
    },
    {
      say: 'The cheapest didn’t list delivery, so Scout flagged it instead of ranking it.',
      show: {
        kind: 'worker',
        who: 'Scout',
        updates: [
          { time: 'Mon 11:40 am', text: 'Riverbank is $360 delivered, $50 under what you pay now.', status: 'done', on: 0.05 },
          { time: 'Mon 11:41 am', text: 'Kiln Road is $335 but lists no delivery. Flagged, not ranked.', status: 'needs-you', on: 'flagged' },
        ],
      },
      tone: 'ink',
    },
    {
      say: 'The owner asked. Delivery was ninety-five dollars, which made it the priciest.',
      show: {
        kind: 'chat',
        where: 'Email · Kiln Road Clay',
        messages: [
          { who: 'The owner', text: 'What does delivery cost on 500 lb?', on: 0.05 },
          { who: 'Kiln Road Clay', text: '$95 to your area.', on: 'ninety' },
        ],
      },
    },
    {
      say: 'Scout didn’t order anything. Picking the supplier was the owner’s call.',
      show: {
        kind: 'worker',
        who: 'Scout',
        updates: [{ time: 'Mon 2:15 pm', text: 'The table’s in your inbox. Which supplier is your call.', status: 'needs-you', on: 'owner' }],
      },
      tone: 'ink',
      drop: 'owner',
    },
    {
      say: 'The owner switched to Riverbank. Every order costs fifty dollars less.',
      show: { kind: 'count', head: 'Every clay order', from: 0, to: 50, prefix: '$', line: 'less, delivery included', tone: 'down', on: 'fifty' },
    },
    {
      say: 'When did you last compare suppliers?',
      show: { kind: 'title', text: 'When did you last compare suppliers?', hl: 'compare suppliers?' },
      tone: 'marker',
    },
    {
      say: 'Get Scout on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Scout on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'The clay bill went up again, so Scout compared three suppliers on the same order.',
    more: 'An example: a three-person ceramics shop. Scout, the research worker on Chief’s AI team, compared three clay suppliers on the same 500 lb order and flagged the cheapest because it listed no delivery. Scout didn’t contact or order from anyone; the owner picked the supplier.',
    ask: 'Meet the team and book the free 30-minute setup call at letchief.work.',
    linkedin:
      'The clay bill went up again, and nobody at the shop had time to shop around.\n\nAn example: a three-person ceramics shop. Scout, the AI employee who does their research, compared three suppliers on the same 500 lb order.\n\nThe cheapest price left out delivery, so Scout flagged it instead of ranking it. The owner asked: delivery was $95, which made it the most expensive of the three.\n\nScout didn’t contact or order from anyone. The owner picked Riverbank, and every order now costs $50 less.\n\nScout is one of 15 workers on Chief’s ready-made team. We set it up with you on a free 30-minute call:',
    x: 'The clay bill went up again, so Scout compared three suppliers on the same order. An example: the cheapest listed no delivery, so Scout flagged it. The owner chose and saves $50 an order.',
    tags: ['smallbusiness', 'ceramics', 'suppliers'],
  },
}
