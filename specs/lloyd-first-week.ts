import type { ReelSpec } from '../engine/types'

// Staffing: a made-up example, a one-person consulting firm, books the free setup call; we staff
// the team and Lloyd (assistant) starts as a Trainee, running every calendar change by the owner.
// In the first week, which we watch with the owner, Lloyd leaves a clash for the owner instead of
// guessing. Lloyd's homepage line: "Your 2:00 moved to Thursday. It's on your calendar."
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Every Friday, the consultant lost the afternoon to moving meetings.',
      show: { kind: 'title', text: 'Every Friday went to moving meetings.', hl: 'moving meetings.' },
    },
    {
      say: 'An example: a one-person consulting firm. On a free call, we staffed their team.',
      show: {
        kind: 'missing',
        head: 'An example: a consulting firm',
        mark: 'tick',
        items: [
          { label: 'A free setup call', on: 'free' },
          { label: 'The team, staffed', on: 'staffed' },
        ],
      },
    },
    {
      say: 'Lloyd, the assistant, started as a Trainee, so every change ran by the owner.',
      show: { kind: 'worker', who: 'Lloyd', level: 'Trainee' },
    },
    {
      say: 'Monday, Lloyd asked to move a two o’clock to Thursday. The owner said yes.',
      show: { kind: 'approve', label: 'Lloyd · for the owner', title: 'Move your 2:00 to Thursday', yes: 'Go ahead', no: 'Not yet', result: 'On your calendar', on: 'yes' },
    },
    {
      say: 'Thursday, two clients asked for the same slot.',
      show: {
        kind: 'chat',
        where: 'Email · to Lloyd',
        messages: [
          { who: 'A client', text: 'Can we meet Friday at 10?', on: 'two' },
          { who: 'Another client', text: 'Friday at 10 works for me.', on: 'same' },
        ],
      },
    },
    {
      say: 'Lloyd booked neither and asked the owner.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Trainee',
        updates: [
          { time: 'Mon 9:40 am', text: 'Your 2:00 moved to Thursday. It’s on your calendar.', status: 'done', on: 0.05 },
          { time: 'Thu 8:15 am', text: 'Two clients want Friday at 10. Which one?', status: 'needs-you', on: 'neither' },
        ],
      },
      tone: 'ink',
      drop: 'neither',
    },
    {
      say: 'That Friday, the owner got the afternoon back. We watched the whole first week with them.',
      show: { kind: 'count', head: 'Friday afternoon, back', from: 0, to: 4, suffix: ' hours', line: 'and week one, watched with us', tone: 'down', on: 'afternoon' },
    },
    {
      say: 'Who moves your meetings?',
      show: { kind: 'title', text: 'Who moves your meetings?', hl: 'your meetings?' },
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
    opening: 'A consultant lost every Friday to moving meetings. One free call staffed the team.',
    more: 'An example: a one-person consulting firm. On the free setup call, we staffed the team. Lloyd, the assistant, started as a Trainee and ran every change by the owner, and when two clients wanted the same slot, Lloyd asked instead of guessing. We watched that first week with the owner.',
    ask: 'Chief works like a staffing agency for AI employees. Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'Every Friday, the consultant lost the afternoon to moving meetings.\n\nAn example: a one-person consulting firm. On a free 30-minute setup call, we learned the business and staffed the team. Lloyd, the assistant, started as a Trainee, so every calendar change ran by the owner first.\n\nOn Thursday two clients wanted the same slot. Lloyd booked neither and asked the owner.\n\nWe watch the first week with you, and keep hiring as you grow. Book the call:',
    x: 'A consultant lost every Friday to moving meetings. One free call staffed the team. An example: Lloyd started as a Trainee, ran every change by the owner, and we watched week one with them.',
    tags: ['smallbusiness', 'consulting', 'productivity'],
  },
}
