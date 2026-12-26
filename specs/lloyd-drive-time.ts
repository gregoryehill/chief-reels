import type { ReelSpec } from '../engine/types'

// Promotion: Lloyd (assistant, Operations) moves from Junior to Senior on one job, the visit calendar,
// for a made-up two-person appliance repair shop (an example). A customer waits home all morning for a
// repair, because two visits forty minutes apart were booked back to back. Lloyd, a Junior, shows the
// owner Friday's plan with the drive in it, and the owner says yes. A month and thirty visits later,
// none overlapping, the owner makes Lloyd a Senior on the calendar: Lloyd moves visits and tells the
// owner after. Sunday visits still wait for a yes. From Lloyd's lines in VOICE.md (a step ahead of your
// calendar; never double-books you or accepts anything you haven't OK'd) and the homepage's levels.
// The shop, its customers, the visits and the times are the example's, not results.
//
// The story in four lines:
//   Hook: a customer stayed home all Thursday morning; the repair van was across town.
//   Open loop: Lloyd, a Junior on the calendar, found out why.
//   Turn (drop): thirty visits, all with time to drive, so the owner makes Lloyd a Senior on the calendar.
//   What changed: Lloyd moves visits and tells the owner after; a Sunday visit is still the owner's call.
//
// Lloyd's first promotion on the calendar (lloyd-inquiry-list was a spreadsheet). Keeps the
// customer-and-clock habit under test and the December 21 review (the owner's concrete choice, the
// limit kept). New on purpose: it opens on the day's visit list, where the mistake is already in
// plain sight. Not lloyd-first-calls (days waiting for a time): here the time was given and missed.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A customer stayed home all Thursday morning. The repair van was across town.',
      show: {
        kind: 'doc',
        source: 'Repair shop · Thursday',
        title: 'Today’s visits',
        text: '8:00 Dryer, east side. 9:00 Fridge, west side.',
        hl: '9:00 Fridge,',
        on: 'morning',
        slam: { text: 'Nobody came', on: 'across' },
      },
    },
    {
      say: 'An example: a two-person appliance repair shop.',
      show: { kind: 'title', text: 'An example: a two-person appliance repair shop.', hl: 'repair shop.' },
    },
    {
      say: 'Lloyd, a Junior on the calendar, found out why.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Junior',
        updates: [
          { time: 'Thu 1:10', text: 'Two visits, 40 minutes apart by road.', status: 'done', on: 'Junior' },
          { time: 'Thu 1:12', text: 'They were booked back to back.', status: 'done', on: 'found' },
        ],
      },
    },
    {
      say: 'Nobody had left time to drive. Lloyd fixed Friday’s plan, and the owner said yes.',
      show: {
        kind: 'approve',
        label: 'Friday · for the owner',
        title: 'Fridge repair at 9:00',
        body: 'With an hour to drive after.',
        yes: 'Yes, book it',
        result: 'Booked Thursday at 2:00.',
        on: 'yes',
      },
    },
    {
      say: 'A month later, thirty visits. All of them had time for the drive.',
      show: { kind: 'count', head: 'Visits with time to drive', from: 0, to: 30, suffix: ' of 30', line: 'and none overlapped', tone: 'plain', on: 'thirty' },
    },
    {
      say: 'So the owner made Lloyd a Senior on the calendar.',
      show: { kind: 'worker', who: 'Lloyd', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now Lloyd moves visits and tells the owner after. A Sunday visit still waits for a yes.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Senior',
        updates: [
          { time: 'Tue 10:05', text: 'Moved the dryer repair to 2:00.', status: 'done', on: 'moves' },
          { time: 'Tue 10:20', text: 'They asked for Sunday. Yes, or Monday at 8?', status: 'needs-you', on: 'Sunday' },
        ],
      },
    },
    {
      say: 'Who leaves time for your drive?',
      show: { kind: 'title', text: 'Who leaves time for your drive?', hl: 'your drive?' },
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
    opening: 'A customer stayed home all Thursday morning. The repair van was across town.',
    more: 'An example: a two-person appliance repair shop. Two visits forty minutes apart had been booked back to back. Lloyd, the assistant on Chief’s AI team, put the drive in the plan and showed the owner first. After a month of visits with time to get there, the owner made Lloyd a Senior on the calendar. Sunday visits still wait for a yes.',
    ask: 'Get Lloyd on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person appliance repair shop.\n\nLloyd, their AI employee for the calendar, found out why. Two visits forty minutes apart had been booked back to back, and nobody had left time to drive.\n\nLloyd was a Junior there, so the owner saw Friday’s new plan before anything was booked. A month and thirty visits later, every one had time for the drive, and the owner made Lloyd a Senior on the calendar.\n\nNow Lloyd moves visits and tells the owner after. A customer asking for a Sunday still waits for the owner’s yes.\n\nTell us what your calendar keeps getting wrong, on a free 30-minute setup call:',
    x: 'An example: two visits were booked with no time to drive between them. Lloyd fixed the plan and showed the owner first. A month later, Lloyd is a Senior on the calendar.',
    tags: ['smallbusiness', 'appliancerepair', 'scheduling'],
  },
}
