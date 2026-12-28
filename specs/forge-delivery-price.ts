import type { ReelSpec } from '../engine/types'

// Product fact: everything your workers do is written down, shown with Forge (engineer, Projects &
// engineering) for a made-up small plant shop (an example). A customer paid $12 for delivery in November
// and sees $20 now. The owner doesn't remember changing it. Forge's record does: on December 1 the owner
// asked for a holiday price and said yes to it, and no end date was given. Forge asks: back to $12, or
// keep $20? The owner picks $12, sees the change first (Forge is a Junior) and answers the customer.
// From the homepage (everything they do is written down; Juniors show you before it goes out) and
// Forge's lines in VOICE.md (never ships without a check, or changes things without saying). The shop,
// the prices and the times are the example's, not results.
//
// The story in four lines:
//   Hook: a customer paid twelve dollars for delivery in November, and today it's twenty.
//   Open loop: the owner can't remember changing it.
//   Turn (drop): the owner had asked for it.
//   What changed: the old price is back, and the customer has a true answer the same morning.
//
// Keeps a customer in the hook and the weekly reviews' ask (the owner's concrete choice; the missing end
// date said, not guessed). New on purpose: no deadline in the hook, so the customer half of the habit is
// tried alone, and the turn is the owner's own forgotten request. Not prism-written-down (why a number
// rose) or compass-launch-record: here the record settles who changed a price.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'A customer paid twelve dollars for delivery in November. Today it’s twenty.',
      show: {
        kind: 'chat',
        where: 'Email · Monday, 9:00 am',
        messages: [
          { who: 'A customer', text: 'I paid $12 for delivery in November.', on: 0 },
          { who: 'A customer', text: 'Now it says $20. What changed?', on: 'Today' },
        ],
      },
    },
    {
      say: 'An example: a small plant shop. The owner couldn’t remember changing it.',
      show: {
        kind: 'worker',
        who: 'Forge',
        head: 'An example: a small plant shop',
        hl: 'plant shop',
        level: 'Junior',
        updates: [{ time: 'Mon 9:15', text: 'I’ll look up when the delivery price changed.', on: 'owner' }],
      },
    },
    {
      say: 'At Chief, everything your workers do is written down.',
      show: { kind: 'title', text: 'Everything your workers do is written down.', hl: 'written down.' },
    },
    {
      say: 'So Forge looked it up. The owner had asked for it.',
      show: {
        kind: 'doc',
        source: 'Forge’s record · Dec 1',
        title: 'Delivery: $12 to $20',
        text: 'The owner asked for a holiday price. No end date.',
        hl: 'The owner asked',
        on: 'owner',
      },
      tone: 'ink',
      drop: 'owner',
    },
    {
      say: 'It was a holiday price, and nobody had said when it should end.',
      show: {
        kind: 'worker',
        who: 'Forge',
        level: 'Junior',
        updates: [
          { time: 'Mon 9:20', text: 'Found it: your holiday price, December 1.', status: 'done', on: 'holiday' },
          { time: 'Mon 9:21', text: 'Go back to $12, or keep $20?', status: 'needs-you', on: 'when' },
        ],
      },
    },
    {
      say: 'The owner chose the old price, and saw the change before it went live.',
      show: {
        kind: 'approve',
        label: 'Forge · checkout page',
        title: 'Delivery: back to $12',
        body: 'Checked with one test order.',
        result: 'Live at 9:50 am',
        on: 'change',
      },
    },
    {
      say: 'The customer got a true answer that same morning.',
      show: {
        kind: 'chat',
        where: 'Email · Monday, 10:00 am',
        messages: [
          { who: 'The owner', text: 'That was our holiday price. I forgot to end it.', on: 0 },
          { who: 'The owner', text: 'Delivery is $12 again.', on: 'answer' },
        ],
      },
    },
    {
      say: 'Who remembers what changed?',
      show: { kind: 'title', text: 'Who remembers what changed?', hl: 'what changed?' },
      tone: 'marker',
    },
    {
      say: 'Get Forge on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Forge on your team.', hl: 'Forge' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A customer paid twelve dollars for delivery in November. Today it’s twenty.',
    more: 'An example: a small plant shop. The owner couldn’t remember changing the price. Forge, the engineer on Chief’s AI team, had it written down: the owner asked for a holiday price on December 1 and never said when it should end. The owner went back to $12 and told the customer why.',
    ask: 'Get Forge on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small plant shop where the owner couldn’t remember changing the delivery price.\n\nEverything a worker at Chief does is written down. So Forge, their AI employee for engineering, looked it up. On December 1 the owner had asked for a holiday price of $20 and approved it. Nobody had said when it should end.\n\nForge asked: go back to $12, or keep $20? The owner chose $12, saw the change before it went live, and told the customer what had happened.\n\nMeet the team:',
    x: 'An example: a plant shop’s owner couldn’t remember raising the delivery price. Forge had it written down. The owner had asked for a holiday price, with no end date. It’s $12 again.',
    tags: ['smallbusiness', 'plantshop', 'onlinestore'],
  },
}
