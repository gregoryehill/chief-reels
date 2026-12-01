import type { ReelSpec } from '../engine/types'

// Job-story: Haven (customer success & sales) follows up two quotes within a day for a made-up
// example business, a two-person kitchen remodeler, and leaves the start date to the owner (Haven's
// line on the homepage: "The kitchen job wants to start in January"). Names and numbers are the
// example's, not results. Experiment: the first reel to open on the worker's own update, not a title.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/customer-follow-ups',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Two quotes went out Thursday, and by Friday nobody had called back.',
      show: {
        kind: 'worker',
        who: 'Haven',
        head: 'Two quotes. No reply.',
        hl: 'No reply.',
        updates: [{ time: 'Thu 10:05 am', text: 'Sent 2 quotes: $8,400 and $3,100.', status: 'sent', on: 'quotes' }],
      },
    },
    {
      say: 'This is an example: a two-person kitchen remodeler, too busy building to chase quotes.',
      show: { kind: 'title', text: 'An example: a kitchen remodeler.', hl: 'kitchen remodeler.' },
    },
    {
      say: 'Haven follows up every quote within a day. So Friday morning, both got a short note.',
      show: {
        kind: 'worker',
        who: 'Haven',
        updates: [{ time: 'Fri 9:10 am', text: 'Followed up both quotes from Thursday.', status: 'sent', on: 'note' }],
      },
      tone: 'ink',
    },
    {
      say: 'The kitchen job wrote back. They want to start in January.',
      show: {
        kind: 'chat',
        where: 'Email · the kitchen job',
        messages: [
          { who: 'Haven', agent: true, text: 'Checking in on Thursday’s quote. Any questions?', on: 0.05 },
          { who: 'The kitchen job', text: 'Looks good. Can you start in January?', on: 'January' },
        ],
      },
    },
    {
      say: 'Haven didn’t promise a start date. That one went to the owner.',
      show: {
        kind: 'worker',
        who: 'Haven',
        updates: [
          { time: 'Fri 11:20 am', text: 'The kitchen job wants to start in January.', status: 'done', on: 0.05 },
          { time: 'Fri 11:22 am', text: 'The start date is your call.', status: 'needs-you', on: 'owner' },
        ],
      },
      tone: 'ink',
      drop: 'owner',
    },
    {
      say: 'The owner picked the date, and an eighty-four hundred dollar job went on the calendar.',
      show: { kind: 'count', head: 'The kitchen job, booked', from: 0, to: 8400, prefix: '$', line: 'on the calendar for January', tone: 'down', on: 'eighty' },
    },
    {
      say: 'Who follows up your quotes?',
      show: { kind: 'title', text: 'Who follows up your quotes?', hl: 'your quotes?' },
      tone: 'marker',
    },
    {
      say: 'Get Haven on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Haven on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Two quotes went out Thursday. By Friday, Haven had followed up both.',
    more: 'An example: a two-person kitchen remodeler. Haven, the sales worker on Chief’s AI team, follows up every quote within a day. The kitchen job wrote back wanting a January start, and Haven left the date to the owner.',
    ask: 'Grow your business without hiring. Get your team at letchief.work. The setup call is free.',
    linkedin:
      'Two quotes went out Thursday, and by Friday nobody had called back.\n\nAn example: a two-person kitchen remodeler, too busy on site to chase quotes. Haven, the AI employee who handles follow-ups, sent both a short note Friday morning.\n\nThe kitchen job wrote back wanting to start in January. Haven didn’t promise a date; that one went to the owner, who booked the $8,400 job.\n\nHaven is one of 15 workers on Chief’s ready-made team. We set it up with you on a free 30-minute call.',
    x: 'Two quotes went out Thursday. By Friday, Haven had followed up both. An example from a kitchen remodeler: the $8,400 job wrote back, and the start date went to the owner. The setup call is free.',
    tags: ['smallbusiness', 'sales', 'followup'],
  },
}
