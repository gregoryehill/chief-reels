import type { ReelSpec } from '../engine/types'

// Job-story: Mercury (head of marketing, Marketing) does one job for a made-up two-person
// landscaping company: says what the spring offer email brought in. From the Chief blog posts
// "Marketing measurement: pageviews are not inquiries" (count the result and its receipt: requests
// in the inbox, not visits or opens) and "AI marketing tests: don't move the finish line" (a test
// that can't answer by its deadline is stopped as planned, not given more time; the owner decides).
// Mercury's lines in VOICE.md: Monday's plan and what worked last month; never claims a number
// nobody measured; never spends money without the owner's yes. People, counts and days are the
// example's, not results.
//
// The story in four lines:
//   Hook: two hundred people opened the spring offer this week; not one asked for a quote.
//   Open loop: Mercury counted the quote inbox, not the opens: email zero, yard signs three.
//   Turn (drop): the test ends Friday; Mercury doesn't move the date, the owner decides.
//   What changed: Monday's plan puts the yard signs first; new signs wait for the owner's yes.
//
// Follows the working default in LEARNED.md (people and a clock in the hook: this week) and the
// weekly review (one labeled job, a named worker, one concrete owner's decision). Something new on
// purpose: the first reel about marketing's own numbers told through the customers who didn't ask,
// opening on a `people` scene that all fall. First Marketing star since December 7, first Mercury
// since December 3 (mercury-monday-plan, a middle reel).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Two hundred people opened the spring offer this week. Not one asked for a quote.',
      show: { kind: 'people', head: '200 opened the spring offer', total: 20, cut: 20, label: '0 asked for a quote', on: 'Not' },
    },
    {
      say: 'An example: a two-person landscaping company.',
      show: { kind: 'title', text: 'An example: a two-person landscaping company.', hl: 'landscaping company.' },
    },
    {
      say: 'Mercury plans their marketing, and counts what it was for: quote requests.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        updates: [
          { time: 'Mon 8:00', text: 'Checked the quote inbox, not the opens.', status: 'done', on: 'counts' },
          { time: 'Mon 8:01', text: 'Spring email: 0 quote requests. Yard signs: 3.', status: 'done', on: 'quote' },
        ],
      },
    },
    {
      say: 'The opens looked great. The email brought zero quotes. The yard signs brought three.',
      show: {
        kind: 'bars',
        head: 'Quote requests this week',
        bars: [
          { label: 'Spring email', value: 0, text: '0', on: 'email' },
          { label: 'Yard signs', value: 3, text: '3', on: 'signs' },
        ],
      },
    },
    {
      say: 'Mercury won’t call opens quotes.',
      show: { kind: 'quote', text: 'Opens aren’t quotes. I count the requests in your inbox.', hl: 'Opens aren’t quotes.', who: 'Mercury, head of marketing' },
    },
    {
      say: 'The email test ends Friday. Mercury didn’t move the date. That call is the owner’s.',
      show: {
        kind: 'approve',
        label: 'Mercury · for the owner',
        title: 'End the email test Friday, as planned',
        body: 'It can’t answer the question with more time.',
        yes: 'End it',
        no: 'Keep going',
        result: 'Ended Friday.',
        on: 'owner',
      },
      tone: 'ink',
      drop: 'Friday',
    },
    {
      say: 'Monday’s plan puts the yard signs first. New signs wait for the owner’s yes.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        updates: [
          { time: 'Mon 9:00', text: 'This month: yard signs first, one email. I’ll count quotes, not opens.', status: 'scheduled', on: 'plan' },
          { time: 'Mon 9:01', text: 'Ten more signs cost $90. That’s your yes.', status: 'needs-you', on: 'New' },
        ],
      },
    },
    {
      say: 'What does your marketing actually bring in?',
      show: { kind: 'title', text: 'What does your marketing actually bring in?', hl: 'bring in?' },
      tone: 'marker',
    },
    {
      say: 'Get Mercury on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Mercury on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Two hundred people opened the spring offer this week. Not one asked for a quote.',
    more: 'An example: a two-person landscaping company. Mercury, the head of marketing on Chief’s AI team, counted quote requests in the inbox instead of opens, left the date of the test alone, and left the owner one yes: ten more yard signs.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person landscaping company. Mercury, their AI employee for marketing, counted what the email was for: quote requests in the inbox. The email brought zero. The yard signs brought three.\n\nThe test was set to end Friday. Mercury didn’t give it more time; ending it was the owner’s call. Monday’s plan now puts the yard signs first, and the ten new signs wait for the owner’s yes.\n\nWe set up your team with you on a free 30-minute call:',
    x: 'An example: Mercury counted a landscaping company’s quote requests, not opens. Email: zero. Yard signs: three. Monday’s plan puts the signs first, and the $90 for more waits for the owner’s yes.',
    tags: ['smallbusiness', 'marketing', 'landscaping'],
  },
}
