import type { ReelSpec } from '../engine/types'

// Product fact: you can pause any worker, any time; their work is kept, and you turn them back on.
// Told through Crier (social media, Marketing, usually Senior: handles it and tells you after) for a
// made-up small neighborhood restaurant (an example). A pipe bursts an hour before Crier's post about
// New Year's Eve dinner. Nobody knows yet if dinner is on, so the owner pauses Crier and the post stays
// put. The next day the kitchen is dry and Crier is back on, and the post still says forty seats. Crier
// asks before sending it; the back room is still closed, so the owner says thirty. The restaurant, the
// pipe, the seats and the times are the example's, not results.
//
// The story in four lines:
//   Hook: a pipe burst at four; the New Year's Eve dinner post goes out at five.
//   Open loop: Crier posts without waiting, and nobody knows if dinner is still on.
//   Turn (drop): the owner pauses Crier.
//   What changed: no post went out about a dinner in doubt, and the one that did had the right seats.
//
// Keeps a clock in the hook and the December 21 review (the owner's concrete choice, an unknown kept
// unknown). New on purpose: the shortest clock so far, one hour, and an accident nobody caused. Not herald-paused
// (a mistake in a video, answers held, the owner writes the fix): here nobody made a mistake, and the
// worker checks an old draft on the way back.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'A pipe burst at four. The New Year’s Eve dinner post goes out at five.',
      show: {
        kind: 'doc',
        source: 'Next post · 5:00 pm',
        title: 'New Year’s Eve dinner',
        text: '40 seats. Doors at 7. Book your table.',
        hl: '40 seats.',
        on: 'dinner',
        slam: { text: 'Pipe burst at 4:00', on: 'burst' },
      },
    },
    {
      say: 'An example: a small neighborhood restaurant.',
      show: { kind: 'title', text: 'An example: a small neighborhood restaurant.', hl: 'restaurant.' },
    },
    {
      say: 'Crier, a Senior, posts without waiting for the owner.',
      show: {
        kind: 'worker',
        who: 'Crier',
        level: 'Senior',
        updates: [{ time: 'Mon 3:30', text: 'New Year’s Eve dinner: 40 seats. Goes out at 5:00.', status: 'scheduled', on: 'posts' }],
      },
    },
    {
      say: 'Nobody knew yet if dinner was still on. So the owner paused Crier.',
      show: {
        kind: 'approve',
        label: 'Crier · social media',
        title: 'Pause Crier?',
        body: '1 post is set for 5:00.',
        yes: 'Pause',
        no: 'Not now',
        result: 'Paused at 4:20.',
        on: 'paused',
      },
      tone: 'ink',
      drop: 'paused',
    },
    {
      say: 'You can pause any worker, any time. The post waited, and the draft was kept.',
      show: {
        kind: 'missing',
        head: 'While Crier is paused',
        mark: 'tick',
        items: [
          { label: 'The post waits', on: 'post' },
          { label: 'The draft is kept', on: 'draft' },
          { label: 'Crier waits for you', on: 'kept' },
        ],
      },
    },
    {
      say: 'The next day, the kitchen was dry. Crier checked the old post first.',
      show: {
        kind: 'worker',
        who: 'Crier',
        level: 'Senior',
        updates: [
          { time: 'Tue 11:00', text: 'Back on. Nothing went out yesterday.', status: 'done', on: 'kitchen' },
          { time: 'Tue 11:02', text: 'The post says 40 seats. Still right?', status: 'needs-you', on: 'checked' },
        ],
      },
    },
    {
      say: 'The back room was still closed. The owner said thirty, and then it went out.',
      show: {
        kind: 'chat',
        where: 'Crier · Tuesday',
        messages: [
          { who: 'The owner', text: 'Make it 30. The back room is closed.', on: 'back' },
          { who: 'Crier', agent: true, text: 'Changed to 30 seats, and posted at noon.', on: 'thirty' },
        ],
      },
    },
    {
      say: 'Can you stop a post in time?',
      show: { kind: 'title', text: 'Can you stop a post in time?', hl: 'in time?' },
      tone: 'marker',
    },
    {
      say: 'Get Crier on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Crier on your team.', hl: 'Crier' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A pipe burst at four. The New Year’s Eve dinner post goes out at five.',
    more: 'An example: a small neighborhood restaurant. Crier, the social media worker on Chief’s AI team, is a Senior there, so posts go out without waiting. Nobody knew if dinner was still on, so the owner paused Crier. The post waited. The next day Crier asked if forty seats was still right, and the owner said thirty.',
    ask: 'You can pause any worker, any time. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small neighborhood restaurant, three days before New Year’s Eve.\n\nCrier, their AI employee for social media, is a Senior: posts go out, and Crier tells the owner after. With water on the kitchen floor, nobody knew if dinner was still on. So the owner paused Crier, and the post waited.\n\nThe next day the kitchen was dry. Crier came back on and asked about the old draft before sending it: it said 40 seats, was that still right? The back room was closed, so the owner said 30. Then it went out.\n\nYou can pause any worker, any time. We set your team up with you on a free 30-minute call:',
    x: 'An example: the owner paused Crier, so the post waited. The next day Crier asked if 40 seats was still right. The owner said 30, and then it went out. You can pause any worker, any time.',
    tags: ['smallbusiness', 'restaurant', 'socialmedia'],
  },
}
