import type { ReelSpec } from '../engine/types'

// Staffing: the free setup call and the first week watched with you, told through one job. An
// example: the homepage's one-person consulting firm, where people who ask for a first call wait
// days for a time because the owner is in client work. On the setup call the owner names the job;
// we staff Lloyd (assistant) as a Trainee and watch the first week. Lloyd never accepts anything the
// owner hasn't OK'd, so a Saturday request goes to her. Names, days and times are the example's, not
// results. Follows the rule in LEARNED.md (customers waiting in the hook); not atlas-packing-checklist's
// title opening or owner's-backlog hook.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Two people asked to book a first call, and waited three days for a time.',
      show: { kind: 'timeline', from: { label: 'Asked', sub: 'Monday' }, to: { label: 'Got a time', sub: 'Thursday' }, count: 3, unit: 'days waiting' },
    },
    {
      say: 'An example: a one-person consulting firm, in client work all day.',
      show: {
        kind: 'chat',
        head: 'An example: a consulting firm',
        where: 'Website inquiries',
        messages: [
          { who: 'A new client', text: 'Could we talk this week about a project?', on: 'consulting' },
          { who: 'Another', text: 'Any time Thursday for a first call?', on: 'client' },
        ],
      },
    },
    {
      say: 'On the free setup call, she named that job. We staffed Lloyd for it.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Trainee',
        updates: [{ time: 'Mon', text: 'Staffed to book your first calls. Starting as a Trainee.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'We watched the first week with her. Lloyd offered times, and she said yes.',
      show: {
        kind: 'approve',
        label: 'Lloyd · for the owner',
        title: 'First call times',
        body: 'Tuesday 10:00 and Wednesday 2:00, from your calendar.',
        yes: 'Approve',
        no: 'Change',
        result: 'Times sent to both',
        on: 'yes',
      },
    },
    {
      say: 'By Tuesday, both first calls were booked.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Trainee',
        updates: [{ time: 'Tue 8:15', text: 'Both first calls are on your calendar, with a prep note.', status: 'done', on: 'booked' }],
      },
    },
    {
      say: 'Then someone asked for Saturday. Lloyd left that one for her.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Trainee',
        updates: [{ time: 'Wed 4:40', text: 'A new client asked for Saturday. You don’t book weekends, so that one’s yours.', status: 'needs-you', on: 'left' }],
      },
      tone: 'ink',
      drop: 'left',
    },
    {
      say: 'Now every first call gets a time the same day.',
      show: { kind: 'quote', text: 'Every first call gets a time the same day.', hl: 'same day.', who: 'Lloyd · Assistant' },
    },
    {
      say: 'How long do people wait for you?',
      show: { kind: 'title', text: 'How long do people wait for you?', hl: 'wait' },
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
    opening: 'Two people asked to book a first call, and waited three days for a time.',
    more: 'An example: a one-person consulting firm. On the free setup call the owner named the job nobody had time for, booking first calls. We staffed Lloyd, the assistant on Chief’s AI team, as a Trainee and watched the first week with her.',
    ask: 'Tell us your jobs on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'Two people asked to book a first call, and waited three days for a time.\n\nAn example: a one-person consulting firm, in client work all day. Nobody answered the website inquiries until the evening, and the times went back and forth.\n\nOn the free setup call, the owner named that job. We staffed Lloyd, the assistant, as a Trainee and watched the first week with her. Lloyd offered times from her calendar, she approved them, and both first calls were booked by Tuesday.\n\nWhen someone asked for a Saturday, Lloyd left that one for her. We set up your team the same way, on a free 30-minute call:',
    x: 'Two people asked to book a first call, and waited three days for a time. An example: we staffed Lloyd to book first calls for a one-person consulting firm. Both were booked by Tuesday.',
    tags: ['smallbusiness', 'consulting', 'scheduling'],
  },
}
