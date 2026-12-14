import type { ReelSpec } from '../engine/types'

// Staffing: Chief as a staffing agency. The homepage's one-person consulting firm (an example) had a
// job nobody did: the quarter's hours report for a retainer client. On the free setup call we staffed
// Prism (data analyst, Finance) on it as a Trainee, who runs everything by the owner. Prism read the
// hours sheet, found two weeks with nothing logged, marked them unknown instead of counting them as
// zero, and left filling them to the owner. From Prism's lines in VOICE.md (never false precision, or
// a number with no source) and the weekly playbook (unknown totals are unknown, not zero). The client,
// hours, weeks and renewal are the example's, not results.
//
// The story in four lines:
//   Hook: a client asked what this quarter's retainer paid for; the renewal call was Friday.
//   Open loop: nobody kept the hours report, so we staffed Prism as a Trainee on the setup call.
//   Turn (drop): two weeks had nothing logged; Prism marked them unknown, not zero, and asked.
//   What changed: the owner filled them from the calendar; the client had the report Thursday.
//
// Follows the weekly review of December 14 (one labeled job ending on an owner's choice; study the
// three reels that sent a homepage-click/form visit, lloyd-own-logins, compass-made-junior and
// charter-unread-pages, without repeating them: they share the one-person consulting firm and a
// client with a clock, so this keeps those and changes the star, the job and the opening's worker).
// Staffing has the best Facebook day2 median in the review and was last written December 12.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/google-sheets-weekly-report',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'A client asked what this quarter’s retainer paid for. The renewal call was Friday.',
      show: {
        kind: 'chat',
        where: 'Client email · Monday 8:10',
        messages: [
          { who: 'A client', text: 'Before Friday’s call, can you show what the retainer covered this quarter?', on: 'retainer' },
        ],
      },
    },
    {
      say: 'An example: a one-person consulting firm.',
      show: { kind: 'title', text: 'An example: a one-person consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'Nobody kept the hours report. On the setup call, we staffed Prism as a Trainee.',
      show: {
        kind: 'worker',
        who: 'Prism',
        level: 'Trainee',
        updates: [{ time: 'Mon 9:00', text: 'Staffed on your hours report. As a Trainee, I run it all by you.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Prism read the hours sheet. A hundred and twelve hours, in ten weeks.',
      show: { kind: 'count', head: 'Hours in the sheet', from: 0, to: 112, line: 'ten of twelve weeks logged', tone: 'plain', on: 'hundred' },
    },
    {
      say: 'Two weeks had nothing logged at all.',
      show: {
        kind: 'missing',
        head: 'Weeks with no hours',
        items: [
          { label: 'Week 5', on: 'Two' },
          { label: 'Week 6', on: 'nothing' },
        ],
        slam: { text: 'Unknown', on: 'all' },
      },
    },
    {
      say: 'Prism marked them unknown, not zero, and asked the owner.',
      show: {
        kind: 'worker',
        who: 'Prism',
        level: 'Trainee',
        updates: [
          { time: 'Wed 4:10', text: 'Weeks 5 and 6 have no hours. I marked them unknown, not zero.', status: 'done', on: 'unknown' },
          { time: 'Wed 4:11', text: 'Can you fill them from your calendar? I won’t guess.', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The owner filled them from the calendar. The client had it Thursday.',
      show: {
        kind: 'chat',
        where: 'Client email · Thursday 10:30',
        messages: [
          { who: 'The owner', text: 'Here’s the quarter, week by week: 131 hours.', on: 'filled' },
          { who: 'A client', text: 'Clear. Let’s keep going on Friday.', on: 'Thursday' },
        ],
      },
    },
    {
      say: 'Who keeps your client hours?',
      show: { kind: 'title', text: 'Who keeps your client hours?', hl: 'client hours?' },
      tone: 'marker',
    },
    {
      say: 'Book the free setup call. Let chief dot work.',
      show: { kind: 'title', text: 'Book the free setup call.', hl: 'setup call.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A client asked what this quarter’s retainer paid for. The renewal call was Friday.',
    more: 'An example: a one-person consulting firm. Nobody kept the hours report, so on the setup call we staffed Prism, the data analyst on Chief’s AI team, as a Trainee. Two weeks had no hours logged, and Prism marked them unknown, not zero, and asked the owner.',
    ask: 'Tell us the job nobody does on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a one-person consulting firm. Nobody kept the hours report, so on the free setup call we staffed Prism, the data analyst, as a Trainee who runs everything by the owner.\n\nPrism read the hours sheet: 112 hours across ten weeks. Two weeks had nothing logged at all.\n\nPrism didn’t count them as zero, and didn’t guess. Prism marked them unknown and asked the owner to fill them from the calendar.\n\nThe owner did, and the client had the quarter, week by week, on Thursday.\n\nTell us the job nobody on your team does, on a free 30-minute call:',
    x: 'An example: Prism read a consultant’s hours sheet and found two weeks with nothing logged. Prism marked them unknown, not zero, and asked. The owner filled them from the calendar.',
    tags: ['consulting', 'smallbusiness', 'bookkeeping'],
  },
}
