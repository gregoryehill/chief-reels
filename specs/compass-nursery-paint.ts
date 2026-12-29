import type { ReelSpec } from '../engine/types'

// Job story: Compass (project manager, Projects & engineering) for a made-up small painting company (an
// example). A customer's baby is due in two weeks and the nursery isn't painted. The room needs four
// days and the job calendar has three open in a row. The day before them is a hallway job whose
// customer said any week is fine, but the owner had promised them Thursday, so Compass doesn't move it:
// move the hallway, or paint on Saturday? The owner calls the hallway customer first, then moves it.
// From Compass's lines in VOICE.md (keeps everyone on the same page, with dates; never hides a slip)
// and the homepage's levels (a Junior shows you before anything changes). The company, the customers and
// the days are the example's, not results.
//
// The story in four lines:
//   Hook: a customer's baby is due in two weeks, and the nursery isn't painted.
//   Open loop: the room needs four days, and the calendar has three.
//   Turn (drop): the job that could move was already promised for Thursday, so it's the owner's call.
//   What changed: the nursery was done six days before the due date, and the hallway has a new day.
//
// The days: the message comes on a Monday; the due date is the Monday two weeks on. Thursday was the
// hallway; Friday, Monday and Tuesday were open. The nursery takes those four and ends that Tuesday.
//
// Keeps the customer-and-clock habit under test and the December 28 review (the owner's concrete choice,
// the promise to the other customer kept in view). New on purpose: the choice is between
// two customers, one with a due date and one with a promise, and nobody is late or upset. Not compass-cafe-sign or
// compass-late-menus (a due date moved, or slipped): here nothing is late and the room is short a day.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A customer’s baby is due in two weeks. The nursery isn’t painted.',
      show: {
        kind: 'chat',
        where: 'Text · Monday, 8:10 am',
        messages: [
          { who: 'A customer', text: 'The baby is due two weeks from today.', on: 0 },
          { who: 'A customer', text: 'Can you still paint the nursery?', on: 'nursery' },
        ],
      },
    },
    {
      say: 'An example: a small painting company. Compass keeps their job calendar.',
      show: {
        kind: 'worker',
        who: 'Compass',
        head: 'An example: a small painting company',
        hl: 'painting company',
        level: 'Junior',
        updates: [{ time: 'Mon 8:20', text: 'Checking the next two weeks for the nursery.', on: 'Compass' }],
      },
    },
    {
      say: 'The room needs four days. The calendar had three.',
      show: {
        kind: 'missing',
        head: 'Open for the nursery',
        mark: 'tick',
        items: [
          { label: 'Friday', on: 'four' },
          { label: 'Monday', on: 'calendar' },
          { label: 'Tuesday', on: 'had' },
        ],
        slam: { text: '1 day short', on: 'three' },
      },
    },
    {
      say: 'Right before them was a hallway job. That customer said any week was fine.',
      show: {
        kind: 'doc',
        source: 'Job notes · Thursday',
        title: 'Hallway, two coats',
        text: 'Customer says any week is fine. We told them Thursday.',
        hl: 'any week is fine.',
        on: 'any',
      },
    },
    {
      say: 'But the owner had promised them Thursday. So Compass asked before moving it.',
      show: {
        kind: 'worker',
        who: 'Compass',
        level: 'Junior',
        updates: [
          { time: 'Mon 8:30', text: 'The nursery fits if the hallway moves.', status: 'done', on: 'promised' },
          { time: 'Mon 8:31', text: 'Move the hallway, or paint Saturday?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The owner called the hallway customer first. They were happy to wait.',
      show: {
        kind: 'chat',
        where: 'Compass · Monday',
        messages: [
          { who: 'The owner', text: 'I called them. Move the hallway two weeks.', on: 'called' },
          { who: 'Compass', agent: true, text: 'Moved. The nursery starts Thursday.', on: 'happy' },
        ],
      },
    },
    {
      say: 'The nursery was done six days before the due date.',
      show: { kind: 'count', head: 'Nursery done', from: 0, to: 6, suffix: ' days', line: 'before the due date', tone: 'down', on: 'six' },
    },
    {
      say: 'Who keeps your job calendar?',
      show: { kind: 'title', text: 'Who keeps your job calendar?', hl: 'job calendar?' },
      tone: 'marker',
    },
    {
      say: 'Get Compass on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Compass on your team.', hl: 'Compass' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A customer’s baby is due in two weeks. The nursery isn’t painted.',
    more: 'An example: a small painting company. The room needed four days and the calendar had three. Compass, the project manager on Chief’s AI team, found a hallway job that could move, but the owner had promised that customer Thursday. So Compass asked first. The owner called them, and the nursery was done six days before the due date.',
    ask: 'Get Compass on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small painting company with a full calendar.\n\nThe nursery needed four days. Compass, their AI employee for project management, found three open in a row. The day before them was a hallway job, and that customer had said any week was fine.\n\nBut the owner had already promised them Thursday. Compass is a Junior there and doesn’t move a job alone, so the choice went to the owner: move the hallway, or paint on Saturday?\n\nThe owner called the hallway customer first, then moved the job two weeks. The nursery was done six days before the due date.\n\nMeet the team:',
    x: 'An example: a painting company was one day short. Compass found a job that could move, but the owner had promised it for Thursday. So Compass asked. The owner called that customer first.',
    tags: ['smallbusiness', 'painters', 'scheduling'],
  },
}
