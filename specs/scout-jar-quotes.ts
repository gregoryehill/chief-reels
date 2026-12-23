import type { ReelSpec } from '../engine/types'

// Job story: Scout (market research) compares three supplier quotes for a made-up one-person candle
// maker (an example). A gift shop wants ninety candles by Valentine's Day and the maker is out of jars.
// Three quotes are already in the inbox. Scout puts them side by side; the cheapest never mentions
// shipping, so Scout marks it unknown, names no winner and contacts no one. The owner asks, shipping is
// $60, and the cheapest quote becomes the dearest. From the Chief blog post "How do I check an
// AI-generated supplier comparison?" (a missing delivery charge means the total is unfinished, not that
// delivery is free) and Scout's lines in VOICE.md (never contacts anyone; never guesses). The maker, the
// gift shop and every price are the example's, not results.
//
// The story in four lines:
//   Hook: a gift shop wants ninety candles by Valentine's Day; the candle maker is out of jars.
//   Open loop: three quotes are in, and one looks cheapest.
//   Turn (drop): that quote never mentions shipping, so Scout marks it unknown and picks no winner.
//   What changed: the owner asks one question and orders from the second jar maker.
//
// Keeps the customer-and-clock habit under test and the December 21 review (unknowns stay unknown; the
// owner's choice). New on purpose: a number that reverses, the cheapest bar turning out the dearest.
// Not scout-box-makers-senior (finding suppliers) or scout-clay-suppliers (a short list).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/compare-supplier-quotes',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A gift shop wants ninety candles by Valentine’s Day. The candle maker is out of jars.',
      show: {
        kind: 'doc',
        source: 'The candle maker’s order sheet',
        title: 'Gift shop: ninety candles',
        text: 'Deliver by February 12. Jars on hand: none.',
        hl: 'Jars on hand: none.',
        on: 'maker',
        slam: { text: 'Out of jars', on: 'out' },
      },
    },
    {
      say: 'An example: a candle maker who works alone, with a few jar quotes to compare.',
      show: { kind: 'title', text: 'An example: a candle maker who works alone.', hl: 'candle maker' },
    },
    {
      say: 'Scout read them all and put them side by side.',
      show: {
        kind: 'worker',
        who: 'Scout',
        updates: [{ time: 'Mon 10:20', text: 'Read all three quotes. Same jar, same count, one table.', status: 'done', on: 'read' }],
      },
    },
    {
      say: 'The cheapest was almost forty dollars less.',
      show: {
        kind: 'bars',
        head: 'Ninety jars, as quoted',
        bars: [
          { label: 'First', value: 210, text: '$210', tone: 'down', on: 'cheapest' },
          { label: 'Second', value: 248, text: '$248', tone: 'plain', on: 'almost' },
          { label: 'Third', value: 265, text: '$265', tone: 'plain', on: 'dollars' },
        ],
      },
    },
    {
      say: 'But that quote never mentioned shipping. Scout marked it unknown, and picked no winner.',
      show: {
        kind: 'worker',
        who: 'Scout',
        updates: [
          { time: 'Mon 10:24', text: 'The second and third include shipping. The first doesn’t say.', status: 'done', on: 'quote' },
          { time: 'Mon 10:25', text: 'Marked it unknown. Asking them is yours.', status: 'needs-you', on: 'unknown' },
        ],
      },
      tone: 'ink',
      drop: 'unknown',
    },
    {
      say: 'So the owner asked. Shipping was sixty dollars more.',
      show: {
        kind: 'chat',
        where: 'Email · Monday 11:05 am',
        messages: [
          { who: 'The owner', text: 'Does $210 include shipping?', on: 'asked' },
          { who: 'The first jar maker', text: 'No, shipping is $60 more.', on: 'sixty' },
        ],
      },
    },
    {
      say: 'The cheapest quote was really the highest. The owner ordered from someone else.',
      show: {
        kind: 'approve',
        label: 'Jars · the owner’s order',
        title: 'Second quote: $248, shipped',
        body: 'The first comes to $270.',
        yes: 'Order',
        result: 'Ordered Monday by the owner.',
        on: 'ordered',
      },
    },
    {
      say: 'What did your last quote leave out?',
      show: { kind: 'title', text: 'What did your last quote leave out?', hl: 'leave out?' },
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
    opening: 'A gift shop wants ninety candles by Valentine’s Day. The candle maker is out of jars.',
    more: 'An example: a one-person candle maker with three jar quotes. Scout, the market researcher on Chief’s AI team, put them side by side. The cheapest never mentioned shipping, so Scout marked it unknown and picked no winner. The owner asked, and ordered from the second one.',
    ask: 'Tell us which job nobody has time for on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a one-person candle maker with three jar quotes in the inbox.\n\nScout, the market researcher, put them side by side: same jar, same count. The first was $210, almost forty dollars under the next.\n\nIt never mentioned shipping. Scout marked that unknown, picked no winner and contacted no one.\n\nThe owner asked. Shipping was $60, so the cheapest quote came to $270, the highest of the three. The owner ordered from the second, at $248 shipped.\n\nSee how Scout compares quotes:',
    x: 'An example: of three jar quotes, the $210 one looked cheapest. It never mentioned shipping, so Scout marked it unknown. The owner asked: $60 more. They ordered the $248 one instead.',
    tags: ['smallbusiness', 'candlemaker', 'suppliers'],
  },
}
