import type { ReelSpec } from '../engine/types'

// Job-story: Compass (project manager) checks who already owns a job before adding a task. An
// example: the homepage's three-person ceramics shop, with Sam, one of the shop's people, who
// already owns the quote. From the Chief blog post "AI task management: check for an owner before
// assigning" (before handing out more work, check who already owns the result; new information goes
// with the existing work, not a parallel quote; the worker sends no quotes, changes no prices and
// reassigns nothing; a question goes to a person instead of being decided silently). Compass's line in
// VOICE.md (keeps everyone on the same page, with dates; never hides a slip). The hotel, the mugs, Sam
// and the days are the example's, not results.
//
// The story in four lines:
//   Hook: a hotel emailed new mug sizes and wanted the quote by Thursday.
//   Open loop: before adding a task, Compass checked who already had it.
//   Turn (drop): Sam owned it, but Sam's next check was Friday, a day too late: the owner's call.
//   What changed: the owner moved it to Thursday; one quote, one owner; Compass sent nothing.
//
// Follows the working default in LEARNED.md (a customer and a clock in the hook) and the weekly
// review (one labeled job, a named worker, one concrete owner's decision; the exclusion kept: Compass
// sends no quote and changes no price). Opens on the customer's `chat`. First Compass since December 8;
// your people and your AI team on one board.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A hotel emailed new mug sizes on Monday, and wanted the quote by Thursday.',
      show: {
        kind: 'chat',
        where: 'Shop inbox · Monday',
        messages: [{ who: 'A hotel', text: 'New sizes attached. Can we have the quote by Thursday?', on: 'emailed' }],
      },
    },
    {
      say: 'An example: a three-person ceramics shop.',
      show: { kind: 'title', text: 'An example: a three-person ceramics shop.', hl: 'ceramics shop.' },
    },
    {
      say: 'Compass plans the week. Before adding a task, Compass checked who already had it.',
      show: {
        kind: 'worker',
        who: 'Compass',
        level: 'Junior',
        updates: [{ time: 'Mon 9:00', text: 'New hotel email. Checking the board before I add anything.', status: 'done', on: 'checked' }],
      },
    },
    {
      say: 'Sam already owned that quote. So the new sizes went to Sam’s task, not a new task.',
      show: {
        kind: 'board',
        title: 'Hotel quote · 120 mugs',
        who: 'Sam · owner since last week',
        steps: ['Asked', 'New sizes', 'Pricing', 'Sent'],
        from: 0,
        on: ['owned', 'sizes'],
      },
    },
    {
      say: 'But Sam’s next check was Friday, a day too late.',
      show: {
        kind: 'worker',
        who: 'Compass',
        level: 'Junior',
        updates: [
          { time: 'Mon 9:06', text: 'Added the new sizes to Sam’s quote. No second quote.', status: 'done', on: 'But' },
          { time: 'Mon 9:07', text: 'The hotel wants it Thursday. Sam’s check is Friday. Move it up?', status: 'needs-you', on: 'Friday' },
        ],
      },
      tone: 'ink',
      drop: 'Friday',
    },
    {
      say: 'The owner moved it to Thursday. One quote, one owner. Compass sent nothing.',
      show: {
        kind: 'approve',
        label: 'Compass · for the owner',
        title: 'Move Sam’s hotel quote to Thursday',
        body: 'Sam owns it. The new sizes are in.',
        yes: 'Move it',
        no: 'Keep Friday',
        result: 'Moved. Compass sent no quote and set no price.',
        on: 'moved',
      },
    },
    {
      say: 'Who owns each job on your board?',
      show: { kind: 'title', text: 'Who owns each job on your board?', hl: 'each job' },
      tone: 'marker',
    },
    {
      say: 'Get Compass on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Compass on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A hotel emailed new mug sizes on Monday, and wanted the quote by Thursday.',
    more: 'An example: a three-person ceramics shop. Compass, the project manager on Chief’s AI team, checked who already owned the quote before adding a task, and left one date for the owner to move. Compass sent no quote and set no price.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a three-person ceramics shop, where Compass, their AI project manager, plans the week.\n\nBefore adding a task, Compass checked the board. Sam, one of the shop’s people, already owned the hotel quote. So the new sizes went to Sam’s task, not a second quote.\n\nOne thing didn’t fit: Sam’s next check was Friday, a day after the hotel’s deadline. Compass flagged it for the owner instead of deciding.\n\nThe owner moved it to Thursday. One quote, one owner. Compass sent no quote and set no price.\n\nMeet the team, and book a free 30-minute setup call:',
    x: 'An example: before adding a task, Compass checked the board. Sam already owned the quote, so the sizes went there. Sam’s check was Friday, a day late. The owner moved it up. Compass sent nothing.',
    tags: ['smallbusiness', 'projectmanagement', 'ceramics'],
  },
}
