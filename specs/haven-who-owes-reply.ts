import type { ReelSpec } from '../engine/types'

// Job-story: Haven (customer success & sales, Customers) follows up open quotes each morning for an
// example business, a made-up two-person landscaping company. Before drafting anything, Haven reads the
// latest email on each of four open quotes: two customers owe an answer (nudges drafted for the
// owner's OK), one asked to wait until after New Year (left alone), and the fourth is waiting on the
// owner, who promised a revised price on Monday. Haven sends no nudge on that one and puts it in
// front of the owner. The owner sets the price; it goes out by noon; the customer says yes to a March
// start. From the Chief blog post "How do I use AI to follow up with leads?" (check who owes the next
// action before writing the next email; read the latest conversation; skip declines and requests to
// wait; show proposed replies, send nothing) and Haven's lines in VOICE.md (every quote followed up
// within a day; never pushes or chases a no). The company, quotes, price and dates are the example's,
// not results.
//
// The story in four lines:
//   Hook: a customer had waited since Monday for a revised quote, and nobody had noticed.
//   Open loop: Haven reads the latest email on all four open quotes before drafting a thing.
//   Turn (drop): the fourth was waiting on the owner, not the customer: a new price promised Monday.
//   What changed: no nudge; the owner set the price, it went out by noon, the customer said yes.
//
// Follows the working default in LEARNED.md (a customer and a clock in the hook) and the weekly review
// (one labeled job ending on an owner's choice). Customers hadn't starred since December 15; Haven's
// use-case page is the link. New on purpose: a new example business (a landscaping company) and the
// first turn where the one waiting is the owner, shown on a `doc` of the owner's own last email.
// Kept near 32 seconds and under 100 words after the slow-voice hold on mercury-trial-emails.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/customer-follow-ups',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A customer had waited since Monday for a revised quote. Nobody had noticed.',
      show: {
        kind: 'chat',
        where: 'Email · Thursday 7:15',
        messages: [{ who: 'A customer', text: 'Still waiting on the new patio price. We’d like to book March.', on: 'waited' }],
      },
    },
    {
      say: 'An example: a two-person landscaping company. Haven follows up their quotes.',
      show: {
        kind: 'worker',
        who: 'Haven',
        head: 'An example: a landscaping company',
        hl: 'landscaping company',
        level: 'Junior',
        updates: [{ time: 'Thu 7:20', text: 'Reading the latest email on all four open quotes first.', status: 'scheduled', on: 'follows' }],
      },
    },
    {
      say: 'Four were open. Two owed an answer, so Haven drafted nudges. Another asked to wait.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Junior',
        updates: [
          { time: 'Thu 7:30', text: 'Drafted nudges for two quotes. Ready for your OK.', status: 'scheduled', on: 'Two' },
          { time: 'Thu 7:31', text: 'One asked to hear back after New Year. Leaving it.', status: 'done', on: 'Another' },
        ],
      },
    },
    {
      say: 'The fourth was the owner’s to answer. A new price, promised Monday.',
      show: {
        kind: 'doc',
        source: 'Patio quote',
        title: 'From the owner, Monday',
        text: 'Thanks for walking the yard with me. I’ll send the revised price tomorrow.',
        hl: 'I’ll send the revised price tomorrow.',
        on: 'price',
      },
      tone: 'ink',
      drop: 'owner',
    },
    {
      say: 'So Haven didn’t nudge. That one went to the owner.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Junior',
        updates: [{ time: 'Thu 7:32', text: 'Patio quote: the customer is waiting on you. No nudge sent.', status: 'needs-you', on: 'nudge' }],
      },
    },
    {
      say: 'The owner set the price. It went out by noon.',
      show: {
        kind: 'approve',
        label: 'Patio quote · revised price',
        title: 'New price: $6,400, set by the owner.',
        yes: 'Send',
        no: 'Edit',
        result: 'Sent 11:50',
        on: 'went',
      },
    },
    {
      say: 'That afternoon, the customer said yes to a March start.',
      show: {
        kind: 'chat',
        where: 'Email · Thursday 3:05',
        messages: [{ who: 'The customer', text: 'Looks right. Let’s start the first week of March.', on: 'yes' }],
      },
    },
    {
      say: 'Who’s waiting on you right now?',
      show: { kind: 'title', text: 'Who’s waiting on you right now?', hl: 'right now?' },
      tone: 'marker',
    },
    {
      say: 'Get Haven on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Haven on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A customer had waited since Monday for a revised quote. Nobody had noticed.',
    more: 'An example: a two-person landscaping company. Haven, the sales and follow-up worker on Chief’s AI team, read the latest email on all four open quotes before drafting a thing. Two customers owed an answer, one asked to wait, and the fourth was waiting on the owner. So Haven sent no nudge on that one and handed it to the owner.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person landscaping company with four open quotes.\n\nHaven, their AI employee for sales and follow-ups, read the latest email on each one before drafting anything. Two customers owed an answer, so Haven drafted nudges for the owner’s OK. One asked to hear back after New Year, so Haven left it alone.\n\nThe fourth was different. The owner had promised a revised price on Monday and never sent it. A nudge to that customer would have been the wrong email, so Haven sent none and put it in front of the owner.\n\nThe owner set the price, it went out by noon, and the customer said yes to a March start.\n\nWe staff your team, and set each worker’s level, with you on a free 30-minute call:',
    x: 'An example: Haven read the latest email on four open quotes first. Two got a drafted nudge, one asked to wait, and the fourth was waiting on the owner. No nudge. The owner sent the price by noon.',
    tags: ['smallbusiness', 'landscaping', 'sales'],
  },
}
