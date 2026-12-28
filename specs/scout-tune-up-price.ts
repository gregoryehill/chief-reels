import type { ReelSpec } from '../engine/types'

// Job story: Scout (market research, Marketing) for a made-up bike shop run by one person (an example).
// A customer found a $60 tune-up across town and asks the owner to match it by noon; the owner charges
// $95. Scout reads the price lists of five shops nearby. Four post a tune-up price and one doesn't, so
// that one stays blank. The $60 leaves out the wheels and the cleaning, $40 more, so the same work comes
// to $100 there. Scout asks: match the $60, or say what's included? The owner keeps the price and texts
// the customer. From Scout's lines in VOICE.md (knows what competitors charge; never contacts anyone for
// you or guesses when a source is missing). The shops, the prices and the times are the example's, not
// results.
//
// The story in four lines:
//   Hook: a customer found a cheaper tune-up across town and wants an answer by noon.
//   Open loop: the other shop really does charge less, $60 against $95.
//   Turn (drop): the wheels and the cleaning are extra over there.
//   What changed: the owner answered before noon with the same work compared, and kept the price.
//
// Keeps the customer-and-clock habit under test and the December 21 review (the owner's concrete choice,
// the unknown price kept unknown). New on purpose: a shorter cut, nine beats and under 90 words, because
// the last cuts run 34 to 39 seconds. Not scout-gift-box-price or scout-yearly-price (setting a first
// price) or the supplier reels (what the owner pays): here a customer questions a price already set.
// The customer's answer is left unknown.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/compare-supplier-quotes',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A customer found a cheaper tune-up across town. They want an answer by noon.',
      show: {
        kind: 'chat',
        where: 'Text · Saturday, 9:00 am',
        messages: [
          { who: 'A customer', text: 'The shop across town does a tune-up for $60.', on: 0 },
          { who: 'A customer', text: 'Can you match it? I’m heading out at noon.', on: 'answer' },
        ],
      },
    },
    {
      say: 'An example: a small bike shop. Scout read the price lists nearby.',
      show: {
        kind: 'worker',
        who: 'Scout',
        head: 'An example: a small bike shop',
        hl: 'bike shop',
        level: 'Senior',
        updates: [
          { time: 'Sat 9:20', text: 'Read 5 price lists. One shop posts no price.', status: 'done', on: 'Scout' },
        ],
      },
    },
    {
      say: 'The other shop charges sixty dollars. The owner charges ninety-five.',
      show: {
        kind: 'bars',
        head: 'One tune-up',
        bars: [
          { label: 'Across town', value: 60, text: '$60', tone: 'plain', on: 'sixty' },
          { label: 'The owner', value: 95, text: '$95', tone: 'plain', on: 'owner' },
        ],
      },
    },
    {
      say: 'But over there, the wheels and the cleaning are extra. That’s forty more.',
      show: {
        kind: 'doc',
        source: 'Price list · across town',
        title: 'Basic tune-up, $60',
        text: 'Brakes and gears. Wheels and cleaning are extra: $40.',
        hl: 'extra: $40.',
        on: 'extra',
      },
      tone: 'ink',
      drop: 'extra',
    },
    {
      say: 'Scout compared the same work, and left the price to the owner.',
      show: {
        kind: 'worker',
        who: 'Scout',
        level: 'Senior',
        updates: [
          { time: 'Sat 9:40', text: 'Same work: $100 there, $95 here.', status: 'done', on: 'compared' },
          { time: 'Sat 9:41', text: 'Match the $60, or say what’s included?', status: 'needs-you', on: 'left' },
        ],
      },
    },
    {
      say: 'The owner kept the price, and told the customer why before noon.',
      show: {
        kind: 'chat',
        where: 'Text · Saturday, 10:15 am',
        messages: [
          { who: 'The owner', text: 'Ours is $95, with wheels and cleaning.', on: 'owner' },
          { who: 'The owner', text: 'The same work there comes to $100.', on: 'told' },
        ],
      },
    },
    {
      say: 'What does their price leave out?',
      show: { kind: 'title', text: 'What does their price leave out?', hl: 'leave out?' },
      tone: 'marker',
    },
    {
      say: 'Get Scout on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Scout on your team.', hl: 'Scout' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A customer found a cheaper tune-up across town. They want an answer by noon.',
    more: 'An example: a small bike shop. Scout, the market research worker on Chief’s AI team, read five shops’ price lists. The $60 tune-up left out the wheels and the cleaning, so the same work came to $100 there and $95 here. The owner kept the price and told the customer why.',
    ask: 'Get Scout on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small bike shop that charges $95 for a tune-up. The shop across town charges $60.\n\nScout, their AI employee for market research, read five shops’ price lists that morning. One shop posts no price, so Scout left it blank.\n\nThe $60 covers brakes and gears. Wheels and cleaning are $40 more, so the same work comes to $100 there. Scout asked the owner: match the $60, or say what’s included?\n\nThe owner kept the price and told the customer why before noon.\n\nSee how Scout compares prices:',
    x: 'An example: Scout read the other bike shop’s price list. Its $60 leaves out wheels and cleaning, $40 more. The same work is $95 here. The owner kept the price and said why.',
    tags: ['smallbusiness', 'bikeshop', 'pricing'],
  },
}
