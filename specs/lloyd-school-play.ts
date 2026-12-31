import type { ReelSpec } from '../engine/types'

// Job story: Lloyd (assistant, Operations) for a made-up home inspector who works alone (an example). A
// family needs an inspection by Thursday, and the week is full. Wednesday afternoon has no jobs, but it
// has the school play. Lloyd doesn't offer that time to the family. Lloyd asks the owner: start at seven
// on Thursday, or turn them down? The owner picks seven and keeps the play. From Lloyd's lines in
// VOICE.md (never double-books you or accepts anything you haven't OK'd; a prep note before every call).
// The inspector, the family and the times are the example's, not results.
//
// The story in four lines:
//   Hook: a family needs a home inspection by Thursday, and the inspector's week is full.
//   Open loop: one afternoon has no jobs, but it has the school play.
//   Turn (drop): Lloyd didn't offer it, and asked: start early Thursday, or turn them down?
//   What changed: the family is booked for Thursday at seven, and the owner sees the whole play.
//
// Keeps a customer and a clock in the hook and the December 28 review (the owner's concrete choice).
// New on purpose: what is at stake for the owner is their own time, not money or another customer. Not
// lloyd-holiday-calls (three clients, one free morning) or lloyd-drive-time (visits booked too close).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A family needs a home inspection by Thursday. The inspector’s week is full.',
      show: {
        kind: 'chat',
        where: 'Text · Monday, 8:50 am',
        messages: [
          { who: 'A customer', text: 'We need the house inspected by Thursday.', on: 0 },
          { who: 'A customer', text: 'Do you have any time left?', on: 'week' },
        ],
      },
    },
    {
      say: 'An example: a home inspector who works alone. Lloyd keeps the calendar.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        head: 'An example: a home inspector',
        hl: 'home inspector',
        level: 'Junior',
        updates: [{ time: 'Mon 9:05', text: 'Looking for three hours before Friday.', on: 'Lloyd' }],
      },
    },
    {
      say: 'Tuesday was full. Wednesday had no jobs after lunch, but it had the school play.',
      show: {
        kind: 'doc',
        source: 'Calendar · Wednesday',
        title: 'Wednesday afternoon',
        text: 'No jobs. 2:00 School play.',
        hl: 'School play.',
        on: 'school',
      },
    },
    {
      say: 'Lloyd didn’t offer that time. Lloyd asked the owner: start early on Thursday, or turn them down?',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Junior',
        updates: [
          { time: 'Mon 9:10', text: 'Wednesday is the play, so I didn’t offer it.', status: 'done', on: 'offer' },
          { time: 'Mon 9:11', text: 'Start Thursday at 7:00, or turn them down?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The owner picked seven on Thursday, and kept the play.',
      show: {
        kind: 'approve',
        label: 'Thursday · for the owner',
        title: 'Home inspection at 7:00',
        body: 'Done before your 10:30 job.',
        yes: 'Book it',
        no: 'Turn it down',
        result: 'Approved Monday at 9:40.',
        on: 'picked',
      },
    },
    {
      say: 'The family had their answer before ten.',
      show: {
        kind: 'chat',
        where: 'Text · Monday, 9:45 am',
        messages: [
          { who: 'Lloyd', agent: true, text: 'Thursday at 7:00 is yours.', on: 'family' },
          { who: 'A customer', text: 'Thank you. We’ll be there.', on: 'answer' },
        ],
      },
    },
    {
      say: 'On Wednesday, the owner saw the whole play. The prep note for Thursday came after.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Junior',
        updates: [
          { time: 'Wed 2:00', text: 'School play. Nothing else booked.', status: 'done', on: 'Wednesday' },
          { time: 'Wed 5:00', text: 'Tomorrow at 7:00: the address and the gate code.', status: 'sent', on: 'prep' },
        ],
      },
    },
    {
      say: 'Who keeps your afternoon free?',
      show: { kind: 'title', text: 'Who keeps your afternoon free?', hl: 'afternoon free?' },
      tone: 'marker',
    },
    {
      say: 'Get Lloyd on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Lloyd on your team.', hl: 'Lloyd' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A family needs a home inspection by Thursday. The inspector’s week is full.',
    more: 'An example: a home inspector who works alone. Wednesday afternoon had no jobs, but it had the school play. Lloyd, the assistant on Chief’s AI team, didn’t offer that time to the family. Lloyd asked the owner: start at seven on Thursday, or turn them down? The owner picked seven, and saw the whole play.',
    ask: 'Get Lloyd on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a home inspector who works alone.\n\nLloyd, their AI employee for the calendar, looked for three open hours before Friday. Wednesday afternoon had no jobs. It did have the school play.\n\nLloyd is a Junior there and never gives away time the owner hasn’t OK’d. So the family wasn’t offered Wednesday, and the owner got a choice: start at seven on Thursday, or turn the job down.\n\nThe owner picked seven. The family had their answer before ten that morning, and on Wednesday the owner saw the whole play.\n\nTell us what your calendar has to protect, on a free 30-minute setup call:',
    x: 'An example: the only open afternoon had the school play in it. Lloyd didn’t offer it to the family, and asked the owner first: start at seven on Thursday, or say no? The owner picked seven.',
    tags: ['smallbusiness', 'homeinspector', 'scheduling'],
  },
}
