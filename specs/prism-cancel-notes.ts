import type { ReelSpec } from '../engine/types'

// Job-story: Prism (data analyst) reads every cancel note for the homepage's example business, a
// four-person software startup, after cancellations triple in a month. Prism's line they'd never
// cross (a number with no source) is the middle: two notes gave no reason, so Prism doesn't guess.
// The turn is the one thing left for the owners: what to fix first. Then the crew's handoff to Forge.
// Names, months and numbers are the example's, not results. Follows the rule in LEARNED.md
// (customers in the hook). Experiment: the first C2 reel to open on `bars`.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/google-sheets-weekly-report',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Nine customers canceled in November, three times the usual.',
      show: {
        kind: 'bars',
        head: 'Customers who canceled',
        bars: [
          { label: 'September', value: 3, text: '3', tone: 'plain', on: 'Nine' },
          { label: 'October', value: 3, text: '3', tone: 'plain', on: 'canceled' },
          { label: 'November', value: 9, text: '9', tone: 'up', on: 'November' },
        ],
        gap: { text: '3× the usual', on: 'three' },
      },
    },
    {
      say: 'An example: a four-person software startup. Prism does their numbers, so Prism read every cancel note.',
      show: {
        kind: 'worker',
        who: 'Prism',
        head: 'An example: a software startup',
        hl: 'software startup',
        updates: [{ time: 'Mon 8:00 am', text: 'Reading all 9 cancel notes from November.', status: 'scheduled', on: 'read' }],
      },
    },
    {
      say: 'Most of them said the same thing. The export kept failing.',
      show: {
        kind: 'doc',
        source: 'Cancel note · Nov 18',
        title: 'Why are you leaving?',
        text: 'The export keeps failing. We can’t close the month without it.',
        hl: 'keeps failing.',
        on: 'export',
      },
    },
    {
      say: 'A couple gave no reason, so Prism didn’t guess at those.',
      show: {
        kind: 'worker',
        who: 'Prism',
        updates: [
          { time: 'Mon 9:10 am', text: '6 of 9 cancel notes mention the spreadsheet export.', status: 'done', on: 0.05 },
          { time: 'Mon 9:10 am', text: '2 gave no reason. I didn’t guess.', status: 'done', on: 'guess' },
        ],
      },
    },
    {
      say: 'What to fix first was the founders’ call. Prism left it with them.',
      show: {
        kind: 'worker',
        who: 'Prism',
        updates: [
          { time: 'Mon 9:10 am', text: '6 of 9 cancel notes mention the spreadsheet export.', status: 'done', on: 0.02 },
          { time: 'Mon 9:12 am', text: 'Fix the export first? That’s your call.', status: 'needs-you', on: 'call' },
        ],
      },
      tone: 'ink',
      drop: 'call',
    },
    {
      say: 'They put the export first. Forge had it fixed by Thursday.',
      show: {
        kind: 'board',
        title: 'Fix the spreadsheet export',
        who: 'Forge',
        steps: ['To do', 'Doing', 'Done'],
        from: 0,
        on: ['first', 'Thursday'],
      },
    },
    {
      say: 'Since then, nobody’s canceled over the export.',
      show: { kind: 'quote', text: 'Since the fix, no one has canceled over the export.', hl: 'no one', who: 'Prism · Data analyst' },
    },
    {
      say: 'Do you know why your customers leave?',
      show: { kind: 'title', text: 'Do you know why customers leave?', hl: 'leave?' },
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
    opening: 'Nine customers canceled in November, three times the usual.',
    more: 'An example: a four-person software startup. Prism, the data analyst on Chief’s AI team, read every cancel note, found the reason six of them shared, and left what to fix first to the founders.',
    ask: 'Get your team at letchief.work. The 30-minute setup call is free.',
    linkedin:
      'Nine customers canceled in November, three times the usual.\n\nAn example: a four-person software startup. Prism, their AI employee on the numbers, read every cancel note. Six of the nine said the same thing: the export to their spreadsheet kept failing.\n\nTwo gave no reason, so Prism didn’t guess at those. And what to fix first was the founders’ call, so Prism left it with them.\n\nThey put the export first, and Forge had it fixed by Thursday. Since then, nobody has canceled over it. Meet the team, and book the free setup call:',
    x: 'Nine customers canceled in November, three times the usual. An example: Prism read every cancel note, found six blamed the same broken export, and left what to fix first to the founders.',
    tags: ['startups', 'saas', 'customerretention'],
  },
}
