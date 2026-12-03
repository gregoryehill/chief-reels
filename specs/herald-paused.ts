import type { ReelSpec } from '../engine/types'

// Product fact: you can pause any worker, any time, and the work waits instead of disappearing.
// Told through Herald (community manager, Customers, usually Senior: handles it and tells you after)
// at the homepage's example business, a one-host cooking channel. A recipe video goes out with the
// wrong oven temperature; the host pauses Herald so no answer repeats it, pins the fix, and turns
// Herald back on. The pause-and-keep-the-record idea follows the Chief blog post "AI workflow
// controls: pause the work, keep the record". Names and numbers are the example's, not results.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'A recipe went out with the wrong oven temperature, and comments were piling up.',
      show: { kind: 'title', text: 'The recipe said the wrong temperature.', hl: 'wrong temperature.' },
    },
    {
      say: 'An example: a one-host cooking channel. Herald answers their comments.',
      show: {
        kind: 'worker',
        who: 'Herald',
        head: 'An example: a cooking channel',
        hl: 'cooking channel',
        level: 'Senior',
        updates: [{ time: 'Sun 6:40 pm', text: '12 new comments on the bread video. Answering now.', status: 'scheduled', on: 'Herald' }],
      },
    },
    {
      say: 'Twelve people asked about the temperature. Herald was about to answer with the wrong number.',
      show: {
        kind: 'chat',
        where: 'Comments · the bread video',
        messages: [
          { who: 'A viewer', text: 'Mine burned at 450. Is that right?', on: 0.05 },
          { who: 'Another viewer', text: 'Same here. 450 seems hot.', on: 'Herald' },
        ],
      },
    },
    {
      say: 'So the host paused Herald. You can pause any worker, anytime.',
      show: { kind: 'title', text: 'You can pause any worker.', hl: 'pause' },
      tone: 'ink',
      drop: 'paused',
    },
    {
      say: 'The twelve comments waited. Nothing went out, and nothing was lost.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Paused',
        updates: [{ time: 'Sun 6:52 pm', text: 'Paused. Holding 12 comments until you turn me back on.', status: 'needs-you', on: 'waited' }],
      },
    },
    {
      say: 'The host pinned the fix: bake at four hundred degrees.',
      show: { kind: 'approve', label: 'Pinned comment', title: 'Correction: bake at 400°F.', yes: 'Pin it', no: 'Edit', result: 'Pinned', on: 'four' },
    },
    {
      say: 'Then Herald went back on, and they all got the right number.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Senior',
        updates: [{ time: 'Sun 7:30 pm', text: 'Answered all 12 with 400°F and the pinned fix.', status: 'done', on: 'right' }],
      },
      tone: 'ink',
    },
    {
      say: 'Need a way to hit pause?',
      show: { kind: 'title', text: 'Need a way to hit pause?', hl: 'hit pause?' },
      tone: 'marker',
    },
    {
      say: 'Get Herald on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Herald on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A recipe went out with the wrong oven temperature, so the host paused Herald.',
    more: 'An example: a one-host cooking channel. Herald, the community worker on Chief’s AI team, answers their comments. You can pause any worker, any time: the twelve comments waited, the host pinned the fix, and Herald answered all twelve with the right number.',
    ask: 'Meet the team and book the free 30-minute setup call at letchief.work.',
    linkedin:
      'A recipe video went out with the wrong oven temperature, and the comments were piling up.\n\nAn example: a one-host cooking channel. Herald, the AI employee who answers their comments, was about to answer twelve of them with the number in the video.\n\nSo the host paused Herald. You can pause any worker on Chief, any time. The comments waited, and nothing was lost.\n\nThe host pinned the fix, switched Herald back on, and all twelve got the right temperature.\n\nHerald is one of 15 workers on Chief’s ready-made team. We set it up with you on a free 30-minute call:',
    x: 'A recipe went out with the wrong oven temperature, so the host paused Herald. An example from a cooking channel: the twelve comments waited, the fix got pinned, and every answer had the right number.',
    tags: ['creators', 'cooking', 'community'],
  },
}
