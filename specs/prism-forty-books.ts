import type { ReelSpec } from '../engine/types'

// Product fact: your people and your AI team work in one place, shown with Prism (data analyst, Finance)
// for a made-up small bookstore (an example). One book sold forty copies last week; most weeks it sells
// four. The order for more closes at noon. Prism can see the jump but not the reason, so Prism asks the
// bookseller at the counter, who knows: one teacher bought thirty-five for a class. That leaves five, a
// normal week. Prism asks the owner: order forty more, or five? The owner orders five. From the homepage
// (your people and your AI team work in one place) and Prism's lines in VOICE.md (what changed and why;
// never a number with no source). The store, the book and the counts are the example's, not results.
//
// The story in four lines:
//   Hook: one book sold forty copies last week, and the order for more closes at noon.
//   Open loop: Prism can see the jump, but not the reason.
//   Turn (drop): the bookseller at the counter knows. One teacher bought thirty-five.
//   What changed: the owner orders five copies instead of forty, before noon.
//
// Keeps a clock in the hook and the December 28 review (the owner's concrete choice, the unknown asked
// about, not guessed). New on purpose: the answer comes from a person on the owner's staff, not from the
// worker, and the hook is good news that would lead to a mistake. Not lloyd-one-place (two founders, one
// calendar) or prism-monday-senior (a report with a day missing): here the numbers are right.
// Held once on film (December 31): the voice ran at 2.70 words a second. Fewer stops now: the short
// sentences in beat 5 are joined, and longer words are swapped for short ones.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/google-sheets-weekly-report',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'A book sold forty copies last week. The order for more closes at noon.',
      show: {
        kind: 'doc',
        source: 'Bookstore · Monday',
        title: 'Last week’s top seller',
        text: 'The Garden Mystery. 40 copies sold.',
        hl: '40 copies',
        on: 'forty',
        slam: { text: 'Due by noon', on: 'order' },
      },
    },
    {
      say: 'An example: a small bookstore. Prism does the numbers for them.',
      show: {
        kind: 'worker',
        who: 'Prism',
        head: 'An example: a small bookstore',
        hl: 'bookstore',
        level: 'Senior',
        updates: [{ time: 'Mon 9:05', text: 'One book sold ten times its usual.', status: 'done', on: 'Prism' }],
      },
    },
    {
      say: 'Most weeks it sells a few. Prism could see the jump but not the reason.',
      show: {
        kind: 'bars',
        head: 'Copies sold in a week',
        bars: [
          { label: 'Most weeks', value: 4, text: '4', tone: 'plain', on: 'few' },
          { label: 'Last week', value: 40, text: '40', tone: 'down', on: 'jump' },
        ],
      },
    },
    {
      say: 'Your people and your AI team work in one place.',
      show: { kind: 'title', text: 'Your people and your AI team work in one place.', hl: 'one place.' },
    },
    {
      say: 'So Prism asked the bookseller, and a teacher had bought most of them.',
      show: {
        kind: 'chat',
        where: 'Bookstore · Monday, 9:10 am',
        messages: [
          { who: 'Prism', agent: true, text: 'One book jumped to 40. Do you know why?', on: 'asked' },
          { who: 'The bookseller', text: 'A teacher bought 35, for one class.', on: 'teacher' },
        ],
      },
      tone: 'ink',
      drop: 'teacher',
    },
    {
      say: 'Take out the class and it was a normal week. Order forty more, or just a few?',
      show: {
        kind: 'worker',
        who: 'Prism',
        level: 'Senior',
        updates: [
          { time: 'Mon 9:20', text: 'Without the class, it sold 5.', status: 'done', on: 'Take' },
          { time: 'Mon 9:21', text: 'Order 40 more, or 5?', status: 'needs-you', on: 'Order' },
        ],
      },
    },
    {
      say: 'The owner ordered five of them, well before noon.',
      show: {
        kind: 'approve',
        label: 'Monday · for the owner',
        title: 'The Garden Mystery',
        body: '5 copies. The order closes at noon.',
        yes: 'Order 5',
        result: 'Ordered at 9:40 am.',
        on: 'ordered',
      },
    },
    {
      say: 'Who asks why the number jumped?',
      show: { kind: 'title', text: 'Who asks why the number jumped?', hl: 'number jumped?' },
      tone: 'marker',
    },
    {
      say: 'Get Prism on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Prism on your team.', hl: 'Prism' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A book sold forty copies last week. The order for more closes at noon.',
    more: 'An example: a small bookstore, where that book sells about four copies most weeks. Prism, the data analyst on Chief’s AI team, could see the jump but not the reason, so Prism asked the bookseller at the counter. One teacher had bought thirty-five for a class. The owner ordered five more, not forty.',
    ask: 'Get Prism on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small bookstore, where that book sells about four copies most weeks.\n\nPrism, their AI employee for the numbers, could see the jump on Monday morning. The sales report didn’t say why.\n\nAt Chief, your people and your AI team work in one place. So Prism asked the bookseller at the counter, who knew: one teacher had bought thirty-five for a class.\n\nThat left five, a normal week. Prism put the choice to the owner: order forty more, or five? The owner ordered five.\n\nSee how Prism does a weekly report:',
    x: 'An example: Prism could see the jump at a small bookstore, but not the reason. The bookseller knew. One teacher had bought thirty-five for a class. The owner ordered five more.',
    tags: ['smallbusiness', 'bookstore', 'inventory'],
  },
}
