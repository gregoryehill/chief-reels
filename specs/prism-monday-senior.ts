import type { ReelSpec } from '../engine/types'

// Promotion: Prism (data analyst, Finance) moves from Junior to Senior on one job, the Monday
// bookings report, for a made-up two-chair hair salon. One Monday the report said bookings were
// down, but the week it counted stopped early, and eight Sunday clients weren't in it. Since then
// every report Prism prepares starts with the dates and the salon's time, and keeps cancellations
// apart; as a Junior Prism shows it to the owner before it goes out. What earned Senior: eight
// Mondays the owner didn't have to change. Now it goes out at nine and the owner hears after; a gap
// in the export is still marked unavailable, not counted as zero. From the Chief blog post "AI weekly
// reports: define when the week ends" (state the dates and time zone at the top; keep cancellations
// separate; flag a difference, don't silently adjust; label an incomplete comparison unavailable)
// and Prism's line in VOICE.md (never false precision, or a number with no source). The salon,
// bookings and days are the example's, not results.
//
// The story in four lines:
//   Hook: Monday's report said bookings were down; Sunday's eight clients weren't in it.
//   Open loop: Prism, a Junior on the report, found where they went.
//   Turn (drop): after eight Mondays done the owner's way, the owner makes Prism a Senior on it.
//   What changed: the report goes out at nine and the owner hears after; a gap is still flagged.
//
// Follows the working default in LEARNED.md (customers and a clock in the hook: Sunday's clients,
// Monday's report) and the weekly review (one labeled job, a named worker; the exclusion kept: a short
// export is marked unavailable, never zero). Something new on purpose: a new example business, a hair
// salon, and a `doc` opening on the report itself. First Finance star since December 9; Prism's last
// reel (prism-cancel-notes) opened on `bars`, so this doesn't repeat it.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/google-sheets-weekly-report',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Monday’s report said bookings were down. Sunday’s eight clients weren’t in it.',
      show: {
        kind: 'doc',
        source: 'Monday report · bookings',
        title: 'Last week',
        text: 'Bookings: 38. Down on the week before.',
        hl: 'Down',
        on: 'down',
      },
    },
    {
      say: 'An example: a two-chair hair salon. Prism, a Junior on the report, found where they went.',
      show: {
        kind: 'worker',
        who: 'Prism',
        head: 'An example: a hair salon',
        hl: 'hair salon',
        level: 'Junior',
        updates: [{ time: 'Mon 9:05', text: 'The week stopped at Sunday noon. 8 bookings after that weren’t counted.', status: 'needs-you', on: 'found' }],
      },
    },
    {
      say: 'Since then, every report starts the same way. The dates, the salon’s time, and cancellations kept apart.',
      show: {
        kind: 'missing',
        head: 'Every Monday report',
        mark: 'tick',
        items: [
          { label: 'Monday to Sunday, dated', on: 'dates' },
          { label: 'In the salon’s time', on: 'time' },
          { label: 'Cancellations kept apart', on: 'cancellations' },
        ],
      },
    },
    {
      say: 'Eight Mondays in a row, shown first, and the owner changed nothing.',
      show: { kind: 'count', head: 'Shown to the owner first', from: 0, to: 8, suffix: ' of 8', line: 'reports the owner didn’t change', tone: 'plain', on: 'Eight' },
    },
    {
      say: 'So the owner made Prism a Senior on the Monday report.',
      show: { kind: 'worker', who: 'Prism', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now it goes out at nine, and the owner hears after. A gap still gets flagged.',
      show: {
        kind: 'worker',
        who: 'Prism',
        level: 'Senior',
        updates: [
          { time: 'Mon 9:00', text: 'Sent last week’s report: Monday to Sunday, salon time. 46 bookings.', status: 'sent', on: 'nine' },
          { time: 'Mon 9:01', text: 'Saturday’s export came in short. I marked it unavailable, not zero.', status: 'needs-you', on: 'gap' },
        ],
      },
    },
    {
      say: 'Who checks your Monday numbers?',
      show: { kind: 'title', text: 'Who checks your Monday numbers?', hl: 'Monday numbers?' },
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
    opening: 'Monday’s report said bookings were down. Sunday’s eight clients weren’t in it.',
    more: 'An example: a two-chair hair salon. Prism, the data analyst on Chief’s AI team, found the week had stopped at Sunday noon, then started every report with the dates and the salon’s time. After eight Mondays done the owner’s way, the owner made Prism a Senior on the report.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-chair hair salon. Prism, their AI employee for the numbers, was a Junior on the Monday report, so the owner saw it before it went out. Prism found the week had stopped at Sunday noon.\n\nSince then every report starts the same way: Monday to Sunday, dated, in the salon’s time, with cancellations kept apart.\n\nAfter eight Mondays the owner didn’t change, the owner made Prism a Senior on that report. It goes out at nine and the owner hears after. When the export comes in short, Prism marks that day unavailable, not zero.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Prism found a salon’s week had stopped at Sunday noon, then dated every Monday report in the salon’s time. Eight Mondays later, the owner made Prism a Senior on it.',
    tags: ['smallbusiness', 'salon', 'reporting'],
  },
}
