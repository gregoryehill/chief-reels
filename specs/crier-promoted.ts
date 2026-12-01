import type { ReelSpec } from '../engine/types'

// Promotion: Crier (social media) is a Junior at the homepage's example business, a one-host
// cooking channel, so every clip waits for the host's OK. After eight weeks with nothing changed,
// the host promotes Crier to Senior: Crier posts on schedule and tells the host after. A paid post
// still waits. All of it an example.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Every clip Crier cut waited a full day for the host’s OK.',
      show: { kind: 'title', text: 'Every clip waited a day for an OK.', hl: 'a day' },
    },
    {
      say: 'This is an example: a one-host cooking channel. Crier is a Junior, so every post waits for the host.',
      show: {
        kind: 'worker',
        who: 'Crier',
        head: 'An example: a cooking channel',
        hl: 'cooking channel',
        level: 'Junior',
        updates: [{ time: 'Tue 6:10 pm', text: 'Cut 3 clips from Tuesday’s video. Ready for your OK.', status: 'needs-you', on: 'Junior' }],
      },
    },
    {
      say: 'Each week, the host read the clips and pressed go. Nothing ever needed a change.',
      show: { kind: 'approve', label: 'Crier · for the host', title: 'Post 3 clips: Wed, Fri and Sun', yes: 'Go ahead', no: 'Not yet', result: 'Scheduled', on: 'go' },
    },
    {
      say: 'Eight weeks in a row, the host didn’t change a single post.',
      show: { kind: 'count', head: 'Weeks in a row', from: 0, to: 8, line: 'and the host changed nothing', tone: 'plain', on: 'weeks' },
    },
    {
      say: 'So the host promoted Crier to Senior.',
      show: { kind: 'worker', who: 'Crier', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'promoted',
    },
    {
      say: 'Now Crier posts on schedule and tells the host after. A paid post still waits.',
      show: {
        kind: 'chat',
        where: 'Crier · the example channel',
        messages: [
          { who: 'Crier', agent: true, text: 'Posted the soup clip. Friday and Sunday are scheduled.', on: 'posts' },
          { who: 'Crier', agent: true, text: 'A brand asked about a paid post. That one’s yours.', on: 'paid' },
        ],
      },
    },
    {
      say: 'Who posts your videos?',
      show: { kind: 'title', text: 'Who posts your videos?', hl: 'your videos?' },
      tone: 'marker',
    },
    {
      say: 'Get Crier on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Crier on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Every clip Crier cut waited a day for the host’s OK. Then the host promoted Crier.',
    more: 'An example: a one-host cooking channel. As a Junior, Crier showed every clip to the host before it went out. After eight weeks with nothing changed, the host moved Crier to Senior: Crier now posts on schedule and tells the host after. A paid post still waits for the host.',
    ask: 'Start your AI employees where you’re comfortable and promote them as they earn it. The setup call is free at letchief.work.',
    linkedin:
      'Every clip Crier cut waited a full day for the host’s OK.\n\nAn example: a one-host cooking channel. Crier, the social media worker on Chief’s AI team, started as a Junior, so every post was shown to the host before it went out.\n\nEight weeks in a row, the host didn’t change one. So the host promoted Crier to Senior: Crier now posts on schedule and tells the host after. A paid post still waits.\n\nEvery worker on Chief has a level you set. We set up your team with you on a free 30-minute call.',
    x: 'Every clip Crier cut waited a day for the host’s OK. Then the host promoted Crier. An example from a cooking channel: eight weeks, nothing changed. A paid post still waits. The setup call is free.',
    tags: ['creators', 'socialmedia', 'smallbusiness'],
  },
}
