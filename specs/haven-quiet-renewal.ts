import type { ReelSpec } from '../engine/types'

// Job-story: Haven (customer success & sales), a Junior, for the homepage's four-person software
// startup (an example). A customer hasn't logged in since October and their yearly plan renews on
// January 1. Haven spots it, drafts a check-in, and a founder reads it and sends it. The customer's team
// has shrunk and they want fewer seats. That changes the price, so Haven asks the founder, who says yes
// before the renewal date. From Haven's role on the homepage (customer success) and Haven's lines in
// VOICE.md (never pushes, never discounts without asking). The startup, the customer, the dates and the
// seat counts are the example's, not results.
//
// The story in four lines:
//   Hook: a customer hasn't logged in since October; their yearly plan renews January 1.
//   Open loop: Haven spotted it on Monday and drafted a check-in.
//   Turn (drop): fewer seats changes the price, so Haven asked the founder.
//   What changed: the customer renewed for what they use, with no surprise bill.
//
// Keeps the customer-and-clock habit under test, and the December 21 review (one labeled job ending in
// the owner's concrete choice). New on purpose: the customer never complained or asked; the silence is
// the hook, on a `count`. Not haven-cold-quotes (quotes nobody chased) or prism-cancel-notes (customers
// who had already left).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/customer-follow-ups',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A customer hasn’t logged in since October. Their yearly plan renews January first.',
      show: {
        kind: 'count',
        head: 'One quiet customer',
        from: 0,
        to: 73,
        line: 'days since they logged in',
        tone: 'up',
        on: 'logged',
        slam: { text: 'Renews January 1', on: 'renews' },
      },
    },
    {
      say: 'An example: a four-person software startup. Haven spotted it on Monday.',
      show: {
        kind: 'worker',
        who: 'Haven',
        head: 'An example: a software startup',
        hl: 'software startup',
        level: 'Junior',
        updates: [{ time: 'Mon 9:05', text: 'One plan renews January 1. No logins since October 9.', status: 'needs-you', on: 'spotted' }],
      },
    },
    {
      say: 'As a Junior, Haven drafted a check-in. A founder sent it.',
      show: {
        kind: 'approve',
        label: 'Email · the customer',
        title: 'Is your plan still the right size?',
        body: 'It renews January 1.',
        yes: 'Send',
        result: 'Sent Monday at 9:40.',
        on: 'sent',
      },
    },
    {
      say: 'The customer wrote back that afternoon. Their team had gotten smaller.',
      show: {
        kind: 'chat',
        where: 'Email · Monday 2:15 pm',
        messages: [{ who: 'The customer', text: 'Glad you asked. We’re down to 3 people. Can we drop to 3 seats?', on: 'wrote' }],
      },
    },
    {
      say: 'Fewer seats means a new price. So Haven asked before promising anything.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Junior',
        updates: [
          { time: 'Mon 2:20', text: 'They want 3 seats, down from 8.', status: 'done', on: 'seats' },
          { time: 'Mon 2:21', text: 'I haven’t promised a price. That one’s yours.', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The founder said yes, with a week to spare.',
      show: {
        kind: 'chat',
        where: 'Haven · Monday 3:00 pm',
        messages: [
          { who: 'The founder', text: 'Yes. 3 seats, starting January 1.', on: 'said' },
          { who: 'Haven', agent: true, text: 'Thanks. I’ll have the reply ready for you to read.', on: 'week' },
        ],
      },
    },
    {
      say: 'So the customer stayed, on a plan that fits. And nobody got a surprise bill.',
      show: {
        kind: 'board',
        title: 'Yearly renewal',
        who: 'Haven · for the founders',
        steps: ['Gone quiet', 'Checked in', 'Resized', 'Staying'],
        from: 1,
        on: ['stayed', 'nobody'],
      },
    },
    {
      say: 'Which customer has gone quiet on you?',
      show: { kind: 'title', text: 'Which customer has gone quiet on you?', hl: 'gone quiet' },
      tone: 'marker',
    },
    {
      say: 'Get Haven on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Haven on your team.', hl: 'Haven' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A customer hasn’t logged in since October. Their yearly plan renews January 1.',
    more: 'An example: a four-person software startup. Haven, customer success on Chief’s AI team, spotted the quiet customer and drafted a check-in. They needed fewer seats. Haven asked the founder before promising a price, and the customer stayed.',
    ask: 'Tell us which customers nobody has time to check on, on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a four-person software startup. Haven, who handles customer success, spotted it on Monday and drafted a short check-in: is your plan still the right size? A founder read it and sent it.\n\nThe customer’s team had shrunk. They wanted 3 seats, down from 8.\n\nThat changes the price, so Haven promised nothing and asked. The founder said yes, and the customer stayed on a plan that fits.\n\nTell us which customers nobody has time to check on, on a free 30-minute call:',
    x: 'An example: at a four-person startup, Haven drafted the check-in and asked the founder before promising a new price. The customer stayed, on a smaller plan.',
    tags: ['smallbusiness', 'startup', 'customersuccess'],
  },
}
