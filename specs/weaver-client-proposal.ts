import type { ReelSpec } from '../engine/types'

// Job-story: Weaver (design and websites, Projects & engineering) puts a client proposal into the
// owner's new brand for the homepage's one-person consulting firm (an example). The firm changed its
// logo and colors in October; the proposal template still had the old ones, and the client wanted the
// proposal by Thursday. Weaver moved all fourteen slides to the new colors and logo and used the
// owner's own photo, no stock. The turn is the line Weaver doesn't cross: slide nine still had last
// year's day rate, and prices are the owner's, so Weaver changed nothing there and marked it "Needs
// you". The owner set the rate and approved; the proposal went Wednesday night, a day early. From
// Weaver's lines in VOICE.md (everything looks like one brand; never stock photos or off-brand colors)
// and the weekly review (one labeled job ending on an owner's choice; keep the exception in what's
// said, shown and captioned). The firm, the client, the slides and the days are the example's, not
// results.
//
// The story in four lines:
//   Hook: a client wanted the proposal by Thursday; it still had the old logo.
//   Open loop: Weaver took the deck and moved all fourteen slides to the new brand.
//   Turn (drop): slide nine had last year's day rate; prices are the owner's, so Weaver stopped there.
//   What changed: the owner set the rate and said yes; the proposal went Wednesday night, a day early.
//
// Follows the working default in LEARNED.md (a client and a clock in the hook) and tests the
// December 14 consulting-firm hint a fourth time with a new star (forge-booking-link, gauge-workshop-
// page before it). Job-story: the playbook keeps it the largest pillar and none was written since
// December 17. Weaver last starred December 15 (weaver-shipping-date, the ceramics shop); this changes
// the business, the job and the turn. Opens on the client's `chat`. About 31 seconds.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A client wanted the proposal by Thursday. It still had the old logo.',
      show: {
        kind: 'chat',
        where: 'Client email · Monday 9:05',
        messages: [{ who: 'A client', text: 'Could we have your proposal by Thursday?', on: 'proposal' }],
      },
    },
    {
      say: 'An example: a one-person consulting firm, with new colors since October.',
      show: { kind: 'title', text: 'An example: a one-person consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'Weaver, their design worker, took the deck on Monday.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        updates: [
          { time: 'Mon 2:10', text: 'Moved all 14 slides to your new colors and logo.', status: 'done', on: 'took' },
          { time: 'Mon 3:30', text: 'Cover uses your own office photo. No stock.', status: 'done', on: 'Monday' },
        ],
      },
    },
    {
      say: 'Fourteen slides, one brand, by Monday afternoon.',
      show: { kind: 'count', head: 'Slides in the new brand', from: 0, to: 14, line: 'by Monday afternoon', tone: 'plain', on: 'Fourteen' },
    },
    {
      say: 'Then Weaver stopped at slide nine. It still had last year’s day rate.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        updates: [{ time: 'Mon 3:45', text: 'Slide 9 has last year’s day rate. Prices are yours.', status: 'needs-you', on: 'nine' }],
      },
      tone: 'ink',
      drop: 'stopped',
    },
    {
      say: 'Prices are the owner’s call. The owner set the rate and said yes.',
      show: {
        kind: 'approve',
        label: 'Weaver · for the owner',
        title: 'Proposal, 14 slides, new day rate on slide 9',
        yes: 'Approve',
        result: 'Sent Wednesday night.',
        on: 'yes',
      },
    },
    {
      say: 'The proposal went out Wednesday night, a day early.',
      show: {
        kind: 'chat',
        where: 'Client email · Wednesday 9:20 pm',
        messages: [{ who: 'A client', text: 'Got it, a day early. We’ll read it tomorrow.', on: 'Wednesday' }],
      },
    },
    {
      say: 'Does your proposal look like you?',
      show: { kind: 'title', text: 'Does your proposal look like you?', hl: 'like you?' },
      tone: 'marker',
    },
    {
      say: 'Get Weaver on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Weaver on your team.', hl: 'Weaver' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A client wanted the proposal by Thursday. It still had the old logo.',
    more: 'An example: a one-person consulting firm with new colors since October. Weaver, the design worker on Chief’s AI team, moved all fourteen slides to the new brand and stopped at the one slide with last year’s day rate: prices are the owner’s. The owner set the rate, and the proposal went out a day early.',
    ask: 'Get Weaver on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a one-person consulting firm that changed its logo and colors in October. The proposal template never caught up.\n\nWeaver, their AI employee for design, took the deck on Monday: all fourteen slides in the new colors and logo, and the owner’s own photo on the cover, no stock.\n\nWeaver stopped at slide nine. It still had last year’s day rate, and prices are the owner’s call, so that one was marked for the owner. The owner set the rate and said yes, and the proposal went out Wednesday night, a day early.\n\nWe staff your team with you on a free 30-minute setup call:',
    x: 'An example: Weaver put a consulting firm’s fourteen-slide proposal in its new brand and stopped at the one slide with last year’s day rate. Prices are the owner’s. It went out a day early.',
    tags: ['consulting', 'smallbusiness', 'design'],
  },
}
