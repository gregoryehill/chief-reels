import type { ReelSpec } from '../engine/types'

// Staffing: the free setup call and the first week watched with you, told through one job. An
// example: a small two-person café whose week lives in nobody's plan, so the owner finds out what
// slipped too late. On the setup call the owner names the job; we staff Compass (project manager) as
// a Trainee and watch the first week. Compass's homepage line: "Next week's plan is ready for your
// OK. The menu reprint is two days late." The café, its days and the reprint are the example's, not
// results.
// Experiment: first reel to open on a `timeline` (the days lost), to compare with title, worker,
// chat and count openings.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'The new menus were two days late, and the owner found out at the printer.',
      show: { kind: 'timeline', from: { label: 'Due', sub: 'Monday' }, to: { label: 'Found out', sub: 'Wednesday' }, count: 2, unit: 'days late' },
    },
    {
      say: 'This is an example: a small café. Nobody kept the week’s plan.',
      show: {
        kind: 'missing',
        head: 'An example: a small café',
        items: [
          { label: 'A plan for the week', on: 'plan' },
          { label: 'What’s running late', on: 'week' },
        ],
      },
    },
    {
      say: 'On the free setup call, the owner named that job. We staffed Compass for it.',
      show: {
        kind: 'worker',
        who: 'Compass',
        level: 'Trainee',
        updates: [{ time: 'Mon', text: 'Staffed to keep your weekly plan. Starting as a Trainee.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'We watched the first week with her. Compass gave every job a date.',
      show: {
        kind: 'board',
        title: 'Next week’s plan',
        who: 'Compass · for the owner',
        steps: ['Listed jobs', 'Set dates', 'Checked suppliers', 'Ready for OK'],
        from: 0,
        on: ['gave', 'job', 'date'],
      },
    },
    {
      say: 'On Friday, the plan came with one line on top. The reprint was late again.',
      show: {
        kind: 'worker',
        who: 'Compass',
        level: 'Trainee',
        updates: [{ time: 'Fri 4:00 pm', text: 'Next week’s plan is ready for your OK. The menu reprint is two days late.', status: 'needs-you', on: 'line' }],
      },
      tone: 'ink',
      drop: 'late',
    },
    {
      say: 'This time she knew first. She put the specials on the board and said yes.',
      show: {
        kind: 'approve',
        label: 'Compass · for the owner',
        title: 'Next week’s plan',
        body: 'Menu reprint: two days late. Specials board until Thursday?',
        yes: 'Approve',
        no: 'Change',
        result: 'Plan sent to the team',
        on: 'yes',
      },
    },
    {
      say: 'Who tells you what slipped?',
      show: { kind: 'title', text: 'Who tells you what slipped?', hl: 'slipped?' },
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
    opening: 'The new menus were two days late, and the owner found out at the printer.',
    more: 'An example: a small café. On the free setup call the owner named the job nobody did, keeping the week’s plan. We staffed Compass, the project manager on Chief’s AI team, as a Trainee, and by Friday the plan came with the late reprint on top.',
    ask: 'Tell us your jobs on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'The new menus were two days late, and the owner found out at the printer.\n\nAn example: a small café. Nobody kept the plan for the week, so slips showed up when it was too late to work around them.\n\nOn the free setup call, the owner named that job. We staffed Compass, the project manager, as a Trainee and watched the first week with her. Compass listed every job and gave each a date.\n\nOn Friday the plan arrived with one line on top: the menu reprint is two days late. She put the specials on the board and approved the plan. We set up your team the same way, on a free 30-minute call:',
    x: 'The new menus were two days late, and the owner found out at the printer. An example: we staffed Compass to keep the week’s plan, and the next slip was the first line of Friday’s update.',
    tags: ['smallbusiness', 'restaurant', 'operations'],
  },
}
