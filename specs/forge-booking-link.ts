import type { ReelSpec } from '../engine/types'

// Job-story: Forge (engineer, Projects & engineering) does one job for the homepage's one-person
// consulting firm: the booking link on the firm's site went to an old calendar, so a client couldn't
// book Friday's call. Beacon logged it, Forge found why and made the fix on a test page, and the one
// thing left for the owner was the OK to put it live. From Forge's lines in VOICE.md (fixes what
// Beacon logged by lunch; never ships without a check, or changes things without saying) and the
// weekly review (one labeled job ending on an owner's choice; keep proposed and deployed fixes apart).
// The client, link and days are the example's, not results.
//
// The story in four lines:
//   Hook: a client tried to book Friday's call, and the booking link went nowhere.
//   Open loop: Beacon logged it; why was the link dead, and would Forge just change the site?
//   Turn (drop): Forge fixed it on a test page and checked it books, but asked before going live.
//   What changed: the owner said yes; the link went live and the client booked Friday.
//
// Tests the December 14 hint (the one-person consulting firm, a client and a clock in the hook, the
// owner's one choice at the end) with a star, job and opening scene none of its three reels used.
// Job-story was not written last run; first Projects & engineering star since December 13.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A client tried to book Friday’s call. The booking link went nowhere.',
      show: {
        kind: 'chat',
        where: 'Client email · Monday 8:40',
        messages: [{ who: 'A client', text: 'Your booking link says this page doesn’t exist. Still on for Friday?', on: 'nowhere' }],
      },
    },
    {
      say: 'An example: a one-person consulting firm.',
      show: { kind: 'title', text: 'An example: a one-person consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'Their support worker logged it. Forge, their engineer, took it.',
      show: {
        kind: 'worker',
        who: 'Forge',
        level: 'Junior',
        updates: [{ time: 'Mon 9:05', text: 'Took the broken booking link Beacon logged.', status: 'scheduled', on: 'took' }],
      },
    },
    {
      say: 'The link still pointed at last year’s calendar. Three clients hit it this month.',
      show: { kind: 'count', head: 'Clients who hit the dead link', from: 0, to: 3, line: 'this month', tone: 'plain', on: 'Three' },
    },
    {
      say: 'Forge fixed it on a test page, and booked a test call through it.',
      show: {
        kind: 'worker',
        who: 'Forge',
        level: 'Junior',
        updates: [
          { time: 'Mon 11:20', text: 'Pointed the link at your new calendar, on a test page.', status: 'done', on: 'fixed' },
          { time: 'Mon 11:32', text: 'Booked a test call through it. It landed on your calendar.', status: 'done', on: 'booked' },
        ],
      },
    },
    {
      say: 'But the live site wasn’t changed. That call was the owner’s.',
      show: {
        kind: 'approve',
        label: 'Fix · booking link',
        title: 'Put the new booking link on the live site.',
        body: 'Tested on a test page. The live site is unchanged.',
        yes: 'Approve',
        no: 'Not yet',
        result: 'Approved',
        on: 'owner’s',
      },
      tone: 'ink',
      drop: 'owner’s',
    },
    {
      say: 'The owner said yes before lunch. The client booked Friday.',
      show: {
        kind: 'chat',
        where: 'Client email · Monday 12:15',
        messages: [{ who: 'A client', text: 'Booked for Friday. Link works now.', on: 'booked' }],
      },
    },
    {
      say: 'Where do your clients get stuck?',
      show: { kind: 'title', text: 'Where do your clients get stuck?', hl: 'get stuck?' },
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
    opening: 'A client tried to book Friday’s call. The booking link went nowhere.',
    more: 'An example: a one-person consulting firm. Forge, the engineer on Chief’s AI team, found the link still pointed at last year’s calendar, fixed it on a test page, and asked the owner before changing the live site.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a one-person consulting firm. Their AI support worker logged it, and Forge, their AI engineer, took it.\n\nThe link still pointed at last year’s calendar. Three clients had hit it that month.\n\nForge pointed it at the new calendar on a test page and booked a test call through it. The live site stayed as it was until the owner said yes.\n\nThe owner approved before lunch, and the client booked Friday.\n\nWe staff your team for jobs like this on a free 30-minute setup call:',
    x: 'An example: Forge found the link pointed at last year’s calendar, fixed it on a test page and booked a test call. The live site waited for the owner’s yes.',
    tags: ['consulting', 'smallbusiness', 'website'],
  },
}
