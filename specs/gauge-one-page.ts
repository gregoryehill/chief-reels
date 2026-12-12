import type { ReelSpec } from '../engine/types'

// Staffing: the free setup call, told through one job nobody at the business was doing: watching the
// website. An example: the homepage's three-person ceramics shop. We staff Gauge (search and your
// website) as a Trainee. From the Chief blog post "AI website reports: ask about the page you changed"
// (a page-sized question; one exact page, not whole-site totals; report and explain only, no edits to
// the website; the website decision-maker decides any follow-up). Gauge's line in VOICE.md (fixes the
// page that loses visitors; never promises page one). Customers, counts and dates are the example's,
// not results.
//
// The story in four lines:
//   Hook: customers asked about custom mugs this week, but site visits fell.
//   Open loop: we staffed Gauge on the setup call; the whole-site report had the owner wanting the old page back.
//   Turn (drop): the dip was an old holiday post; keeping the new page was the owner's call.
//   What changed: the owner kept the page; Gauge changed nothing on the site.
//
// Follows the working default in LEARNED.md (customers and a clock in the hook: this week) and the
// weekly review (one labeled job, a named worker, one concrete owner's decision; the exclusion kept:
// Gauge reports and changes nothing). Gauge, a bottom-third star (gauge-promoted, an owner-side hook on
// a page with searches and no clicks), is back on purpose, as Atlas and Ledger were, with a customers'
// `chat` opening and a different story (whole site versus the one page), to tell the hook from the star.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Three customers asked about custom mugs this week, but site visits fell.',
      show: {
        kind: 'chat',
        where: 'Shop inbox · this week',
        messages: [
          { who: 'A customer', text: 'Do you still make custom mugs?', on: 'customers' },
          { who: 'Another customer', text: 'Saw your new page. Can I order a set of eight?', on: 'mugs' },
        ],
      },
    },
    {
      say: 'An example: a three-person ceramics shop.',
      show: { kind: 'title', text: 'An example: a three-person ceramics shop.', hl: 'ceramics shop.' },
    },
    {
      say: 'Nobody watched the website, so on the setup call, we staffed Gauge as a Trainee.',
      show: {
        kind: 'worker',
        who: 'Gauge',
        level: 'Trainee',
        updates: [{ time: 'Mon 9:00', text: 'Staffed on your website. As a Trainee, I run everything by you.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'The report covered the whole site. The owner wanted the old page back.',
      show: { kind: 'count', head: 'Visits, whole site', from: 0, to: 30, prefix: '−', suffix: '%', line: 'this month', tone: 'down', on: 'whole' },
    },
    {
      say: 'Gauge checked just the custom-orders page. Clicks from search were up.',
      show: {
        kind: 'bars',
        head: 'Custom-orders page, clicks from search',
        bars: [
          { label: 'Two weeks before', value: 9, text: '9', tone: 'plain', on: 'checked' },
          { label: 'Two weeks since', value: 31, text: '31', tone: 'up', on: 'up' },
        ],
      },
    },
    {
      say: 'The dip was an old holiday post. Keeping the page was the owner’s call.',
      show: {
        kind: 'worker',
        who: 'Gauge',
        level: 'Trainee',
        updates: [
          { time: 'Fri 9:10', text: 'The site’s dip is last year’s holiday post, not this page.', status: 'done', on: 'dip' },
          { time: 'Fri 9:12', text: 'Keep the new page? Your call. I changed nothing.', status: 'needs-you', on: 'call' },
        ],
      },
      tone: 'ink',
      drop: 'call',
    },
    {
      say: 'The owner kept it. Gauge changed nothing on the site.',
      show: {
        kind: 'approve',
        label: 'Gauge · for the owner',
        title: 'Keep the new custom-orders page',
        body: 'Its clicks from search are up. The dip is elsewhere.',
        yes: 'Keep it',
        no: 'Old page back',
        result: 'Kept. Nothing on the site changed.',
        on: 'kept',
      },
    },
    {
      say: 'Who’s checking the page you just changed?',
      show: { kind: 'title', text: 'Who’s checking the page you just changed?', hl: 'just changed?' },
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
    opening: 'Three customers asked about custom mugs this week, but site visits fell.',
    more: 'An example: a three-person ceramics shop. We staffed Gauge, the search and website worker on Chief’s AI team, as a Trainee. Gauge checked only the page that changed, found the dip was elsewhere, and left keeping the page to the owner.',
    ask: 'Tell us the job nobody does on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a three-person ceramics shop with a new custom-orders page. Nobody watched the website, so on the free setup call we staffed Gauge, the search and website worker, as a Trainee who runs everything by the owner.\n\nThe month’s report covered the whole site, and visits were down. The owner wanted the old page back.\n\nGauge asked a smaller question: just the page that changed. Its clicks from search were up. The dip was last year’s holiday post.\n\nKeeping the page was the owner’s call, and Gauge changed nothing on the site. The owner kept it.\n\nTell us the job nobody on your team does, on a free 30-minute call:',
    x: 'An example: the whole-site report was down, so a ceramics shop nearly pulled its new page. Gauge checked just that page. Its clicks from search were up; the dip was an old post. The owner kept it.',
    tags: ['smallbusiness', 'website', 'seo'],
  },
}
