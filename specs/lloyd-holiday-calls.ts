import type { ReelSpec } from '../engine/types'

// Job-story: Lloyd (assistant, Operations) fits three client calls into the week before the
// holidays for the homepage's one-person consulting firm (an example). Lloyd is a Junior on the
// calendar, so the plan is shown to the owner before any invite goes out. Two clients take Tuesday
// morning. The third can only do Christmas Eve, a day the owner hasn't OK'd, so Lloyd leaves that one
// for the owner (Lloyd never accepts anything you haven't OK'd). Every call gets a prep note the night
// before (Lloyd's running bit). From Lloyd's lines in VOICE.md, the homepage's levels and its
// one-person consulting firm. The firm, the clients, the times and the notes are the example's, not
// results.
//
// The story in four lines:
//   Hook: three clients wanted a call before the holidays; the owner had one free morning.
//   Open loop: Lloyd, a Junior on the calendar, fit all three into Tuesday morning.
//   Turn (drop): the third could only do Christmas Eve; Lloyd left that one for the owner.
//   What changed: every call had a prep note; all three were done before the break.
//
// Follows the customer-and-clock rule and tests the consulting-firm hint again with a star it
// hasn't had (Lloyd last starred December 15, the longest gap on the crew). Something new on
// purpose: a seasonal clock in the hook for the week it posts, and the owner's choice answered in
// a closing chat with the worker.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Three clients wanted a call before the holidays. The owner had one free morning.',
      show: {
        kind: 'chat',
        where: 'Client emails · Monday',
        messages: [
          { who: 'A client', text: 'Can we talk before the break?', on: 'Three' },
          { who: 'Another client', text: 'Any time this week for a quick call?', on: 'holidays' },
          { who: 'A third client', text: 'Need 30 minutes before the 25th.', on: 'owner' },
        ],
      },
    },
    {
      say: 'An example: a one-person consulting firm.',
      show: { kind: 'title', text: 'An example: a one-person consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'Lloyd, a Junior on the calendar, fit them all into Tuesday morning.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Junior',
        updates: [{ time: 'Mon 9:05', text: 'Put all three in Tuesday morning: 9, 10 and 11. Ready for your OK.', status: 'scheduled', on: 'fit' }],
      },
    },
    {
      say: 'The owner said yes. The invites went out before lunch.',
      show: {
        kind: 'approve',
        label: 'Calendar · Tuesday',
        title: 'Client calls at 9, 10 and 11',
        yes: 'Send invites',
        result: 'Invites sent.',
        on: 'yes',
      },
    },
    {
      say: 'The last client could only do Christmas Eve. Lloyd left that call for the owner.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Junior',
        updates: [
          { time: 'Mon 12:10', text: 'Two of three accepted for Tuesday.', status: 'done', on: 'last' },
          { time: 'Mon 4:30', text: 'The third can only do Christmas Eve at 10. You haven’t OK’d that day, so it’s yours.', status: 'needs-you', on: 'left' },
        ],
      },
      tone: 'ink',
      drop: 'left',
    },
    {
      say: 'Every call got a prep note the night before.',
      show: {
        kind: 'doc',
        source: 'Prep note from Lloyd',
        title: 'Tuesday 9:00 · client call',
        text: 'Last call: November 18. Open item: the January proposal. They asked about pricing twice.',
        hl: 'the January proposal',
        on: 'prep',
      },
    },
    {
      say: 'The owner took the Christmas Eve call, a short one. Every call was done before the break.',
      show: {
        kind: 'chat',
        where: 'Lloyd · Monday 5:02',
        messages: [
          { who: 'The owner', text: 'Christmas Eve at 10 works. Keep it to 30 minutes.', on: 'took' },
          { who: 'Lloyd', agent: true, text: 'Booked. It’s on your calendar.', on: 'Every' },
        ],
      },
    },
    {
      say: 'Who books your client calls?',
      show: { kind: 'title', text: 'Who books your client calls?', hl: 'client calls?' },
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
    opening: 'Three clients wanted a call before the holidays. The owner had one free morning.',
    more: 'An example: a one-person consulting firm. Lloyd, the assistant on Chief’s AI team, is a Junior on the calendar, so the plan waits for the owner’s OK. Lloyd put all three calls in Tuesday morning, and two accepted. The third could only do Christmas Eve, so Lloyd left that one for the owner.',
    ask: 'Tell us which job nobody has time for on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a one-person consulting firm in the last week before the break.\n\nLloyd, the assistant, is a Junior on the owner’s calendar: every plan is shown before an invite goes out. Lloyd fit all three calls into Tuesday morning, and the owner said yes.\n\nTwo clients accepted by noon. The third could only do Christmas Eve, a day the owner hadn’t OK’d, so Lloyd didn’t book it. That one went to the owner, who took it for thirty minutes.\n\nEvery call had a prep note the night before.\n\nTell us the job nobody on your team has time for, on a free 30-minute call:',
    x: 'An example: Lloyd fit two of a consultant’s client calls into Tuesday morning. The third could only do Christmas Eve, a day the owner hadn’t OK’d, so Lloyd left that one for the owner.',
    tags: ['consulting', 'smallbusiness', 'productivity'],
  },
}
