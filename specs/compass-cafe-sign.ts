import type { ReelSpec } from '../engine/types'

// Promotion: Compass (project manager, Projects & engineering) moves from Junior to Senior on one job,
// the weekly plan, for a made-up two-person sign shop (an example). A café moves its opening up a week,
// so its sign is due in seven days instead of fourteen, with other work already on the bench. Compass,
// a Junior, drafts a new week for the owner to read first, and says what it costs: a dentist's sign
// would finish two days late. Compass hasn't moved that customer's date. The owner calls the dentist,
// who is fine with Thursday. It is the sixth plan with every slip on the first line, so the owner makes
// Compass a Senior on the weekly plan: Compass sets the week and tells the owner after. Moving a
// customer's date stays with the owner. From today's Chief blog post "When is an AI employee ready for
// more responsibility?" (widen one job a step at a time, keep the other limits in place) and Compass's
// lines in VOICE.md (plans with dates; never hides a slip). The shop, its customers, the dates and the
// counts are the example's, not results.
//
// The story in four lines:
//   Hook: a café moved its opening up a week; now the sign is due in seven days.
//   Open loop: Compass, a Junior, redrew the week, and something else had to give.
//   Turn (drop): six plans, no slip hidden, so the owner makes Compass a Senior on the weekly plan.
//   What changed: Compass sets the week and tells the owner after; customers' dates stay the owner's.
//
// Keeps the customer-and-clock habit under test and the December 21 review (the owner's concrete
// choice, the limit kept). New on purpose: the first reel to open on a calendar losing its days
// (`people` with day icons), and a clock that moves. Not compass-late-menus (a supplier running late),
// compass-made-junior (client updates) or compass-one-owner (who has the task).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A café moved its opening up a week. Now their sign is due in seven days.',
      show: { kind: 'people', head: 'Days to make the café’s sign', total: 14, cut: 7, label: '7 days left', on: 'week', icon: 'day', cols: 7 },
    },
    {
      say: 'An example: a two-person sign shop. Compass redrew the week that morning.',
      show: {
        kind: 'worker',
        who: 'Compass',
        head: 'An example: a sign shop',
        hl: 'sign shop',
        level: 'Junior',
        updates: [{ time: 'Mon 8:20', text: 'New plan: the café’s sign goes first. Ready for your OK.', status: 'needs-you', on: 'redrew' }],
      },
    },
    {
      say: 'But something had to give. The first line said what.',
      show: {
        kind: 'doc',
        source: 'This week’s plan, line 1',
        title: 'What slips',
        text: 'The dentist’s sign: two days late. Their date hasn’t moved yet.',
        hl: 'two days late',
        on: 'line',
      },
    },
    {
      say: 'The owner called the dentist. Thursday was fine.',
      show: {
        kind: 'approve',
        label: 'This week’s plan',
        title: 'Café goes first',
        body: 'Dentist: Thursday is fine.',
        yes: 'Use this plan',
        result: 'Plan set Monday at 9:15.',
        on: 'fine',
      },
    },
    {
      say: 'Both signs went up as planned. And that was Compass’s sixth plan with no slip hidden.',
      show: {
        kind: 'missing',
        head: 'Done that week',
        mark: 'tick',
        items: [
          { label: 'Café sign, up before opening', on: 'Both' },
          { label: 'Dentist’s sign, up Thursday', on: 'planned' },
        ],
        slam: { text: 'No slip hidden', on: 'slip' },
      },
    },
    {
      say: 'So the owner made Compass a Senior on the weekly plan.',
      show: { kind: 'worker', who: 'Compass', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now Compass sets the week and tells the owner after. Customers’ dates stay with the owner.',
      show: {
        kind: 'worker',
        who: 'Compass',
        level: 'Senior',
        updates: [
          { time: 'Mon 8:05', text: 'Set this week’s plan. Nine jobs, all on time.', status: 'done', on: 'sets' },
          { time: 'Mon 8:06', text: 'The gym wants Friday, not Monday. Move their date?', status: 'needs-you', on: 'Customers' },
        ],
      },
    },
    {
      say: 'Who tells you what slips this week?',
      show: { kind: 'title', text: 'Who tells you what slips this week?', hl: 'what slips' },
      tone: 'marker',
    },
    {
      say: 'Get Compass on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Compass on your team.', hl: 'Compass' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A café moved its opening up a week. Now their sign is due in seven days.',
    more: 'An example: a two-person sign shop. Compass, the project manager on Chief’s AI team, redrew the week and put the one slip on the first line. After six plans with no slip hidden, the owner made Compass a Senior on the weekly plan. Moving a customer’s date is still the owner’s call.',
    ask: 'Get Compass on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person sign shop with a full week already planned.\n\nCompass, their AI employee for project management, redrew the plan that morning. The first line said what it would cost: a dentist’s sign, two days late. Compass hadn’t moved that date. The owner called the dentist, and Thursday was fine.\n\nIt was the sixth plan with no slip hidden. So the owner made Compass a Senior on the weekly plan: Compass sets the week and tells the owner after. Moving a customer’s date is still the owner’s call.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Compass redrew a sign shop’s week and put the one slip on the first line. Six plans with no slip hidden, so Compass is now a Senior. Customers’ dates stay with the owner.',
    tags: ['smallbusiness', 'signshop', 'projectmanagement'],
  },
}
