import type { ReelSpec } from '../engine/types'

// A story from Chief's own engineering (Chief blog, "AI quality checks: make the old mistake fail"):
// a release problem stopped part of the app from loading; after the fix, the engineer agent added a
// test that rebuilds the old fault on purpose and expects it to be caught, run on every change; the
// reviewer agent reviewed and merged it.
export const reel: ReelSpec = {
  format: 'Practice',
  article: 'https://letchief.work/blog/ai-quality-checks-make-the-old-mistake-fail',
  test: { exp: 'C1', arm: 'practice' },
  beats: [
    {
      say: 'Before I trust an AI to check our work, I hand it a mistake.',
      show: { kind: 'title', text: 'Hand it a mistake first.', hl: 'a mistake' },
    },
    {
      say: 'A bug once stopped part of our app from starting.',
      show: { kind: 'title', text: 'A bug stopped our app from starting.', hl: 'from starting.' },
      tone: 'ink',
    },
    {
      say: 'Our engineer agent fixed it, then did one more thing.',
      show: {
        kind: 'chat',
        where: '# engineering',
        messages: [
          { who: 'Engineer', agent: true, text: 'Fixed. The app starts again.' },
          { who: 'Engineer', agent: true, text: 'Adding a test that brings the old bug back on purpose.', on: 'more' },
        ],
      },
    },
    {
      say: 'The test rebuilds the old bug on purpose, and expects to catch it.',
      show: {
        kind: 'missing',
        mark: 'tick',
        head: 'The test checks both',
        items: [
          { label: 'The fixed version starts', on: 'rebuilds' },
          { label: 'The old bug gets caught', on: 'catch' },
        ],
      },
      drop: 'catch',
    },
    {
      say: 'Our reviewer agent merged it. Now it runs on every change.',
      show: { kind: 'board', title: 'Check: the old bug still gets caught', who: 'Engineer · reviewed by Reviewer', steps: ['Written', 'In review', 'Merged', 'Runs every time'], from: 1, on: ['merged', 'every'] },
    },
    {
      say: 'Trusting an AI to review work?',
      show: { kind: 'title', text: 'Trusting an AI to review work?', hl: 'review work?' },
      tone: 'marker',
    },
    {
      say: 'Show it one mistake first.',
      show: { kind: 'title', text: 'Show it one mistake first.', hl: 'one mistake' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Before I trust an AI to check our work, I hand it a mistake.',
    more: 'When a bug stopped part of our app from starting, our engineer agent fixed it and then added a test that rebuilds the old bug on purpose and expects to catch it. It runs on every change now.',
    ask: 'Trusting an AI to review work? Show it one example you know is wrong first.',
    linkedin:
      'When a bug stopped part of our app from starting, our engineer agent fixed it, then added a test that rebuilds the old bug on purpose and expects to catch it. Our reviewer agent merged it, and it runs on every change. You don’t need software for the lesson: before you trust any AI check, a quote review, a stock report, give it one example you know is wrong and see if it says so.',
    x: 'Our engineer agent fixed a bug, then added a test that rebuilds it on purpose and expects to catch it.',
    tags: ['smallbusiness', 'aiagents', 'qualitycontrol'],
  },
}
