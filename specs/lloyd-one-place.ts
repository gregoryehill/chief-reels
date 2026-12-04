import type { ReelSpec } from '../engine/types'

// Product fact: your people and your AI team work in one place. Told through Lloyd (assistant,
// Operations, usually Junior: shows you before it goes out) at the homepage's four-person software
// startup. Two cofounders book the same customer an hour apart because their calendars never meet.
// With Lloyd where the four of them already work, both ask Lloyd for that customer; Lloyd books
// neither and asks the founder first (Lloyd never double-books, never accepts what you haven't
// OK'd), then sends one invite and a prep note (Lloyd's running bit). Names, times and the customer
// are the example's, not results.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'Two cofounders booked the same customer call, an hour apart.',
      show: {
        kind: 'chat',
        where: 'Two calendar invites · Thursday',
        messages: [
          { who: 'The founder', text: 'Demo with the new customer, Thu 2:00.', on: 0.05 },
          { who: 'The cofounder', text: 'Demo with the new customer, Thu 3:00.', on: 'hour' },
        ],
      },
    },
    {
      say: 'An example: a small software startup. The customer got both invites.',
      show: { kind: 'title', text: 'An example: two invites, one customer.', hl: 'two invites,' },
      tone: 'ink',
    },
    {
      say: 'So the team put Lloyd, their assistant, right where all of them work.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Junior',
        updates: [
          { time: 'Mon 9:00', text: 'Joined the team. I can see all four calendars.', status: 'done', on: 'Lloyd' },
          { time: 'Mon 9:05', text: 'A prep note goes out before every call.', status: 'scheduled', on: 'work' },
        ],
      },
    },
    {
      say: 'Your people and your AI team work in one place.',
      show: { kind: 'title', text: 'Your people and your AI team, in one place.', hl: 'one place.' },
      tone: 'ink',
    },
    {
      say: 'A week later, both founders asked Lloyd for the same customer, at different times.',
      show: {
        kind: 'chat',
        where: 'The team · the example startup',
        messages: [
          { who: 'The founder', text: 'Lloyd, book the new customer for Tue 10:00.', on: 'both' },
          { who: 'The cofounder', text: 'Lloyd, set up that customer Tue 1:00.', on: 'different' },
        ],
      },
    },
    {
      say: 'Lloyd didn’t book either. They asked the founder first.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Junior',
        updates: [{ time: 'Mon 4:10', text: 'You both asked for the same customer. Tue 10:00 or 1:00?', status: 'needs-you', on: 'asked' }],
      },
      drop: 'asked',
    },
    {
      say: 'The founder picked ten. Lloyd sent a single invite and a prep note.',
      show: { kind: 'approve', label: 'Lloyd · for the founder', title: 'Customer call, Tue 10:00', yes: 'Book it', no: 'Make it 1:00', result: 'One invite sent', on: 'picked' },
      tone: 'ink',
    },
    {
      say: 'Do your calendars ever meet?',
      show: { kind: 'title', text: 'Do your calendars ever meet?', hl: 'ever meet?' },
      tone: 'marker',
    },
    {
      say: 'Get Lloyd on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Lloyd on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Two cofounders booked the same customer call, an hour apart.',
    more: 'An example: a four-person software startup. On Chief, your people and your AI team work in one place, so when both founders asked Lloyd, the assistant, for the same customer, Lloyd asked the founder first and sent one invite and a prep note.',
    ask: 'Meet the team and book the free 30-minute setup call at letchief.work.',
    linkedin:
      'Two cofounders booked the same customer call, an hour apart.\n\nAn example: a four-person software startup. Their calendars never met, so the customer got two invites.\n\nOn Chief, your people and your AI team work in one place. The startup put Lloyd, the assistant, right where the four of them already work.\n\nA week later both founders asked Lloyd for the same customer at different times. Lloyd booked neither and asked the founder one question first. Then one invite went out, with a prep note.\n\nWe set up your team with you on a free 30-minute call:',
    x: 'Two cofounders booked the same customer call, an hour apart. An example: once Lloyd worked where the team works, the next clash got one question to the founder and one invite.',
    tags: ['startups', 'founders', 'productivity'],
  },
}
