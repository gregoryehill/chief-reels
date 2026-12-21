import type { ReelSpec } from '../engine/types'

// Product fact: you connect your own logins, and the job gets done in your accounts. Told through
// Prism (data analyst, Finance) at a made-up small yoga studio (an example). Members want another
// early class in January and the schedule is due Friday. Prism reads the class sheet the studio
// already keeps, compares early and late classes, and says which weeks have no count instead of
// guessing (Prism never gives false precision). Prism reads; the owner sets the schedule. From the
// Chief blog post "Is there an AI agent for Google Sheets?" (a reader's job first: explain what
// changed, flag what's missing, leave the cells alone). The studio, members and counts are the
// example's, not results.
//
// The story in four lines:
//   Hook: nine members asked for another early class; the January schedule is due Friday.
//   Open loop: Prism opened the class sheet the studio already keeps.
//   Turn (drop): some weeks had no count; Prism said so and didn't guess.
//   What changed: the owner traded a late class for an early one, and the schedule went out.
//
// Follows the customer-and-clock working default and the December 21 review (one labeled job ending
// in the owner's concrete choice; unknowns kept as unknowns). New on purpose: the turn is a gap in
// the records, not money or a message.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/google-sheets-weekly-report',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'Nine members asked for another early class. The January schedule was due Friday.',
      show: {
        kind: 'chat',
        where: 'Studio email · Tuesday',
        messages: [
          { who: 'A member', text: 'The early class is always full. Could you add another?', on: 'asked' },
          { who: 'Another member', text: 'Any more early classes in January?', on: 'January' },
        ],
      },
    },
    {
      say: 'An example: a small yoga studio.',
      show: { kind: 'title', text: 'An example: a small yoga studio.', hl: 'yoga studio.' },
    },
    {
      say: 'Prism, their data analyst, opened the class sheet the studio already keeps.',
      show: {
        kind: 'worker',
        who: 'Prism',
        updates: [{ time: 'Tue 2:10', text: 'Reading your class sheet. I won’t change a cell.', on: 'opened' }],
      },
    },
    {
      say: 'On Chief, you connect your own logins. The job gets done in your accounts.',
      show: { kind: 'title', text: 'You connect your own logins.', hl: 'your own logins.' },
      tone: 'ink',
    },
    {
      say: 'Early classes were full all fall. Late classes were half empty.',
      show: {
        kind: 'bars',
        head: 'People per class, of 16',
        bars: [
          { label: 'Early', value: 16, text: '16', tone: 'plain', on: 'Early' },
          { label: 'Late', value: 8, text: '8', tone: 'plain', on: 'Late' },
        ],
      },
    },
    {
      say: 'But two weeks had no count at all. Prism said so, and didn’t guess.',
      show: {
        kind: 'worker',
        who: 'Prism',
        updates: [
          { time: 'Tue 2:25', text: 'Compared early and late classes since September.', status: 'done', on: 'weeks' },
          { time: 'Tue 2:26', text: 'Two November weeks are blank, so I left them out. The schedule is yours.', status: 'needs-you', on: 'said' },
        ],
      },
      tone: 'ink',
      drop: 'said',
    },
    {
      say: 'The owner made the call: a late class became an early class. Members heard on Thursday.',
      show: {
        kind: 'approve',
        label: 'January schedule · the owner',
        title: 'Swap Thursday’s late class for an early one',
        yes: 'Make the swap',
        no: 'Leave it',
        result: 'Schedule sent to members.',
        on: 'became',
      },
    },
    {
      say: 'Who reads your numbers for you?',
      show: { kind: 'title', text: 'Who reads your numbers for you?', hl: 'your numbers' },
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
    opening: 'Nine members asked for another early class. The January schedule was due Friday.',
    more: 'An example: a small yoga studio. On Chief you connect your own logins, so Prism, the data analyst, read the class sheet the studio already keeps. Two weeks had no count, and Prism said so instead of guessing. The owner decided the schedule.',
    ask: 'Tell us which numbers nobody has time to read on a free 30-minute setup call. letchief.work',
    linkedin:
      'An example: a small yoga studio. On Chief, you connect your own logins, and your AI employees do the job in your accounts.\n\nPrism, the data analyst, read the class sheet the studio already keeps and didn’t change a cell. Early classes were full all fall. Late classes were half empty.\n\nTwo weeks in November had no count. Prism left them out and said so.\n\nThe schedule was the owner’s call. They swapped a late class for an early one, and members heard on Thursday.\n\nTell us the job nobody on your team has time for, on a free 30-minute call:',
    x: 'An example: Prism read a yoga studio’s own class sheet, flagged two weeks with no count instead of guessing, and left the schedule to the owner.',
    tags: ['smallbusiness', 'yogastudio', 'googlesheets'],
  },
}
