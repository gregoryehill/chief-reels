import type { ReelSpec } from '../engine/types'

// Product fact: everything your workers do is written down, so you can check any of it. Told through
// Prism (data analyst), Senior at the homepage's example business, a four-person software startup:
// Monday's numbers ("Signups are up 18% this week, mostly from the pricing page", Prism's homepage
// line). A founder asks where a number came from and the written record answers. All numbers are
// the example's, not results.
// Experiment: a shorter cut (eight beats, about 75 words) to compare with the nine-to-ten-beat reels.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'Signups were up eighteen percent, and the founder wanted to know why.',
      show: { kind: 'count', head: 'Signups this week', from: 0, to: 18, prefix: '+', suffix: '%', line: 'but from where?', tone: 'down', on: 'eighteen' },
    },
    {
      say: 'This is an example: a four-person software startup. Prism does their Monday numbers.',
      show: {
        kind: 'worker',
        who: 'Prism',
        head: 'An example: a software startup',
        hl: 'software startup',
        updates: [{ time: 'Mon 8:00 am', text: 'Signups are up 18% this week, mostly from the pricing page.', status: 'done', on: 'Monday' }],
      },
    },
    {
      say: 'Everything a worker does on Chief is written down.',
      show: { kind: 'title', text: 'Everything they do is written down.', hl: 'written down.' },
      tone: 'ink',
      drop: 'written',
    },
    {
      say: 'So the founder opened Monday’s report and read each step Prism took to get there.',
      show: {
        kind: 'board',
        title: 'Monday’s numbers',
        who: 'Prism · for the founders',
        steps: ['Pulled signups', 'Split by page', 'Checked last week', 'Sent'],
        from: 0,
        on: ['opened', 'read', 'took'],
      },
    },
    {
      say: 'Most of the new ones came from the pricing page. The source sat right under the number.',
      show: { kind: 'quote', text: 'Source: the signup form, split by the page each person came from.', hl: 'the page each person came from', who: 'Prism, data analyst' },
    },
    {
      say: 'Want to check their work?',
      show: { kind: 'title', text: 'Want to check their work?', hl: 'their work?' },
      tone: 'marker',
    },
    {
      say: 'Get Prism on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Prism on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Signups were up 18%, and the founder wanted to know why.',
    more: 'An example: a four-person software startup. Prism, the data analyst on Chief’s AI team, sends the Monday numbers. Everything a worker does on Chief is written down, so the founder could read the steps and see the source under the number.',
    ask: 'Meet the team and book the free 30-minute setup call at letchief.work.',
    linkedin:
      'Signups were up 18%, and the founder wanted to know why.\n\nAn example: a four-person software startup. Prism, the AI employee who does their Monday numbers, said most of the new signups came from the pricing page.\n\nEverything a worker does on Chief is written down. So the founder opened Monday’s report, read the steps Prism took and found the source right under the number.\n\nPrism is one of 15 workers on Chief’s ready-made team. We set it up with you on a free 30-minute call:',
    x: 'Signups were up 18%, and the founder wanted to know why. An example: everything Prism does is written down, so the steps and the source sat right under the number.',
    tags: ['startup', 'analytics', 'smallbusiness'],
  },
}
