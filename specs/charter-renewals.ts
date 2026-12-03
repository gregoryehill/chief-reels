import type { ReelSpec } from '../engine/types'

// Promotion: Charter (legal, Operations, usually a Trainee) reads the contracts at the homepage's
// example business, a four-person software startup. As a Trainee, every renewal date Charter found
// waited for the founder's yes. After six weeks without a date corrected, the founder promotes
// Charter to Junior on one job, contract renewals: now Charter drafts each notice, the founder reads
// it before it goes, and anything odd still goes to a real lawyer (Charter's line in VOICE.md:
// "The lease renews unless you give 60 days' notice. That's March 2. Worth a lawyer's look.").
// Names, dates and numbers are the example's, not results.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Three contracts were set to renew on their own, and nobody knew the dates.',
      show: {
        kind: 'doc',
        source: 'The hosting contract',
        title: 'Renewal',
        text: 'Renews each year unless you give 60 days’ notice.',
        hl: '60 days’ notice.',
        on: 'renew',
      },
    },
    {
      say: 'An example: a four-person software startup. Charter reads their contracts, and started as a Trainee.',
      show: {
        kind: 'worker',
        who: 'Charter',
        head: 'An example: a software startup',
        hl: 'software startup',
        level: 'Trainee',
        updates: [{ time: 'Mon 9:10 am', text: 'Found 3 renewal dates. Hosting needs notice by March 2. OK to add them?', status: 'needs-you', on: 'reads' }],
      },
    },
    {
      say: 'So every date Charter found waited for the founder’s yes.',
      show: { kind: 'approve', label: 'Charter · for the founder', title: 'Add 3 renewal dates to your calendar', yes: 'Go ahead', no: 'Not yet', result: 'Added', on: 'waited' },
    },
    {
      say: 'Six weeks in, the founder hadn’t corrected a single date.',
      show: { kind: 'count', head: 'Weeks in a row', from: 0, to: 6, line: 'and not one date corrected', tone: 'plain', on: 'weeks' },
    },
    {
      say: 'So the founder promoted Charter to Junior, on contract renewals.',
      show: { kind: 'worker', who: 'Charter', level: 'Trainee', promote: { to: 'Junior', on: 'promoted' } },
      tone: 'ink',
      drop: 'promoted',
    },
    {
      say: 'Now Charter drafts each notice, and the founder reads it before it goes out.',
      show: {
        kind: 'chat',
        where: 'Charter · the example startup',
        messages: [
          { who: 'Charter', agent: true, text: 'Drafted the notice to end the hosting deal. Ready for you to read.', on: 'drafts' },
          { who: 'The founder', text: 'Read it. Sending now.', on: 'reads' },
        ],
      },
    },
    {
      say: 'And anything odd still goes to a real lawyer.',
      show: {
        kind: 'worker',
        who: 'Charter',
        level: 'Junior',
        updates: [{ time: 'Thu 2:40 pm', text: 'The software license has an odd clause. Worth a lawyer’s look.', status: 'needs-you', on: 'odd' }],
      },
    },
    {
      say: 'Who reads your fine print?',
      show: { kind: 'title', text: 'Who reads your fine print?', hl: 'fine print?' },
      tone: 'marker',
    },
    {
      say: 'Get Charter on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Charter on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Three contracts were set to renew on their own, so Charter found the dates.',
    more: 'An example: a four-person software startup. Charter, the legal worker on Chief’s AI team, started as a Trainee: every renewal date waited for the founder’s yes. After six weeks without one corrected, the founder promoted Charter to Junior on contract renewals. Now Charter drafts each notice, the founder reads it first, and anything odd goes to a real lawyer.',
    ask: 'Start your AI employees as trainees and promote them as they earn it. The setup call is free at letchief.work.',
    linkedin:
      'Three contracts were set to renew on their own, and nobody knew the dates.\n\nAn example: a four-person software startup. Charter, the legal worker on Chief’s AI team, started as a Trainee. Every renewal date Charter found waited for the founder’s yes.\n\nSix weeks in, the founder hadn’t corrected a single one, so Charter moved up to Junior on contract renewals. Now Charter drafts each notice and the founder reads it before it goes out.\n\nCharter never gives a final legal opinion or signs anything. A clause that looks odd still goes to a real lawyer.\n\nEvery worker on Chief has a level you set. We set up your team with you on a free 30-minute call:',
    x: 'Three contracts were set to renew on their own, so Charter found the dates. An example from a startup: six weeks, no date corrected, and Charter moved up to Junior.',
    tags: ['startups', 'smallbusiness', 'contracts'],
  },
}
