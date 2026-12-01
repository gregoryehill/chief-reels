import type { ReelSpec } from '../engine/types'

// Job-story: Forge (engineer) fixes a sign-in bug Beacon logged, for the homepage's example
// business, a four-person software startup, and waits for the founder's yes before shipping (Forge
// is a Junior; never ships without a check). The handoff is the crew's running bit ("Beacon logs it,
// Forge fixes it"); Forge's homepage line: "Fixed the sign-in bug Beacon logged. Both customers can
// get in now." Names, times and the noon demo are the example's, not results.
// Experiment: the first reel to open on a `chat` (the customer's own message), not a title or a worker.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Two customers couldn’t sign in, and the founders had a demo at noon.',
      show: {
        kind: 'chat',
        where: 'Support email',
        messages: [
          { who: 'A customer', text: 'I can’t sign in. The reset link does nothing.', on: 'sign' },
          { who: 'Beacon', agent: true, text: 'Sorry about that. I’ve logged it for our engineer.', on: 'founders' },
        ],
      },
    },
    {
      say: 'This is an example: a four-person software startup, all heads down.',
      show: { kind: 'title', text: 'An example: a software startup.', hl: 'software startup.' },
    },
    {
      say: 'Beacon logged it. Forge, the engineer, found the cause by nine thirty.',
      show: {
        kind: 'worker',
        who: 'Forge',
        updates: [{ time: '9:30 am', text: 'Found it: reset links expired after one minute.', status: 'done', on: 'found' }],
      },
    },
    {
      say: 'Forge wrote the fix, then tested it before anything went live.',
      show: {
        kind: 'board',
        title: 'Fix the sign-in bug Beacon logged',
        who: 'Forge · for the founders',
        steps: ['Logged', 'Fixing', 'Testing', 'Ready'],
        from: 0,
        on: ['wrote', 'tested', 'live'],
      },
    },
    {
      say: 'Forge is a Junior, so the fix waited for the founder’s yes.',
      show: {
        kind: 'worker',
        who: 'Forge',
        level: 'Junior',
        updates: [
          { time: '9:30 am', text: 'Found it: reset links expired after one minute.', status: 'done', on: 0.05 },
          { time: '10:40 am', text: 'The fix is tested. Ready to ship on your yes.', status: 'needs-you', on: 'waited' },
        ],
      },
      tone: 'ink',
      drop: 'yes',
    },
    {
      say: 'The founder said ship it.',
      show: { kind: 'approve', label: 'Forge · for the founder', title: 'Ship the sign-in fix', yes: 'Ship it', no: 'Not yet', result: 'Live. Both customers can get in now', on: 'ship' },
    },
    {
      say: 'Both customers were back in by eleven, well before the demo.',
      show: { kind: 'count', head: 'Back in by 11 am', from: 0, to: 2, suffix: ' customers', line: 'well before the noon demo', tone: 'down', on: 'back' },
    },
    {
      say: 'Who fixes your bugs by lunch?',
      show: { kind: 'title', text: 'Who fixes your bugs by lunch?', hl: 'by lunch?' },
      tone: 'marker',
    },
    {
      say: 'Get Forge on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Forge on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Two customers couldn’t sign in, and the founders had a demo at noon.',
    more: 'An example: a four-person software startup. Beacon logged the bug, Forge, the engineer on Chief’s AI team, found and tested the fix, and as a Junior waited for the founder’s yes before it went live.',
    ask: 'Grow your business without hiring. Get your team at letchief.work. The setup call is free.',
    linkedin:
      'Two customers couldn’t sign in, and the founders had a demo at noon.\n\nAn example: a four-person software startup, everyone heads down. Beacon, the AI employee on support, logged the bug. Forge, the engineer, found the cause by 9:30 and tested a fix.\n\nForge is a Junior, so nothing ships without a yes. The founder said ship it, and both customers were back in by eleven.\n\nForge is one of 15 workers on Chief’s ready-made team, set up with you on a free 30-minute call:',
    x: 'Two customers couldn’t sign in, and the founders had a demo at noon. An example: Beacon logged the bug, Forge tested a fix and waited for the founder’s yes. Both were back in by eleven.',
    tags: ['startup', 'smallbusiness', 'engineering'],
  },
}
