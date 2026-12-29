import type { ReelSpec } from '../engine/types'

// Staffing: Gauge (search and your website, Marketing) for a made-up small driving school (an example).
// Twenty parents called about weekend lessons, and sign-ups open Monday. The school already teaches on
// Saturdays; its website just says to call. On the setup call we staff Gauge as a Junior. Gauge rewrites
// the page with the Saturday times and stops at Sundays, because an instructor hasn't said yes: put
// Sundays up now, or just Saturdays? The owner says just Saturdays.
// From the homepage (the setup call, staffing your team, each worker's level, the first week watched with
// you) and Gauge's lines in VOICE.md (fixes the page that loses visitors; never promises what isn't sure).
// The school, the parents and the numbers are the example's, not results.
//
// The story in four lines:
//   Hook: twenty parents called about weekend lessons, and sign-ups open Monday.
//   Open loop: the school already teaches Saturdays, and its website never says so.
//   Turn (drop): Sundays aren't settled, so the owner decides what the page promises.
//   What changed: parents signed up from the page on Monday, nine of them for a Saturday.
//
// Keeps the customer-and-clock habit under test and the December 28 review (the owner's concrete choice,
// the unknown kept unknown). Not gauge-old-address (wrong facts online) or gauge-promoted (a title nobody
// clicked): here the page is missing the one thing customers phone to ask.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Twenty parents called about weekend driving lessons. Sign-ups open Monday.',
      show: {
        kind: 'count',
        head: 'Calls about weekend lessons',
        to: 20,
        on: 'Twenty',
        slam: { text: 'Sign-ups open Monday', on: 'Sign-ups' },
      },
    },
    {
      say: 'An example: a small driving school. On the setup call, we staffed Gauge as a Junior.',
      show: {
        kind: 'worker',
        who: 'Gauge',
        head: 'An example: a small driving school',
        hl: 'driving school',
        level: 'Junior',
        updates: [{ time: 'Wed 10:00', text: 'Starting with your lessons page.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'The school already teaches on Saturdays. Its website never said so.',
      show: {
        kind: 'doc',
        source: 'Website · Lessons',
        title: 'Driving lessons',
        text: 'Patient local instructors. Call us for times.',
        hl: 'Call us for times.',
        on: 'website',
      },
    },
    {
      say: 'Gauge rewrote the page, with every Saturday time on it.',
      show: {
        kind: 'missing',
        head: 'On the new page',
        mark: 'tick',
        items: [
          { label: 'A title parents search for', on: 'rewrote' },
          { label: 'Every Saturday time', on: 'every' },
          { label: 'A sign-up button', on: 'time' },
        ],
      },
    },
    {
      say: 'But the Sunday instructor hadn’t said yes yet. So Gauge asked the owner.',
      show: {
        kind: 'worker',
        who: 'Gauge',
        level: 'Junior',
        updates: [
          { time: 'Thu 3:00', text: 'The page is ready for you to check.', status: 'done', on: 'Sunday' },
          { time: 'Thu 3:01', text: 'Put Sundays up now, or just Saturdays?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'Just Saturdays, the owner said. The page went live on Friday.',
      show: {
        kind: 'approve',
        label: 'New page · for the owner',
        title: 'Saturday lessons',
        body: 'Sundays are off the page for now.',
        yes: 'Put it live',
        result: 'Live Friday at 9:00.',
        on: 'live',
      },
    },
    {
      say: 'On Monday, nine parents picked a Saturday. We watched that first week with the owner.',
      show: {
        kind: 'chat',
        where: 'Gauge · Monday',
        messages: [
          { who: 'Gauge', agent: true, text: 'Nine signed up for Saturdays today.', on: 'nine' },
          { who: 'The owner', text: 'And nobody had to call.', on: 'watched' },
        ],
      },
    },
    {
      say: 'What do customers call to ask?',
      show: { kind: 'title', text: 'What do customers call to ask?', hl: 'call to ask?' },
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
    opening: 'Twenty parents called about weekend driving lessons. Sign-ups open Monday.',
    more: 'An example: a small driving school. It already taught on Saturdays, but its website never said so. On the setup call, we staffed Gauge, the search and website worker on Chief’s AI team. Gauge rewrote the page, then asked about Sundays, because that instructor hadn’t said yes. The owner kept it to Saturdays.',
    ask: 'Book a free 30-minute setup call at letchief.work, and we’ll staff your team with you.',
    linkedin:
      'An example: a small driving school that already taught on Saturdays. Its website only said to call for times.\n\nOn the setup call, we staffed Gauge, their AI employee for search and the website. As a Junior, Gauge shows the owner before anything goes live.\n\nGauge rewrote the lessons page with every Saturday time, then stopped at Sundays. That instructor hadn’t said yes yet. Put Sundays up now, or just Saturdays? The owner chose Saturdays, and the page went live on Friday, before sign-ups opened.\n\nTell us what your customers keep calling to ask, on a free 30-minute setup call:',
    x: 'An example: the driving school taught Saturdays, but its website never said so. Gauge rewrote the page, then asked about Sundays. The owner kept it to Saturdays.',
    tags: ['smallbusiness', 'drivingschool', 'website'],
  },
}
