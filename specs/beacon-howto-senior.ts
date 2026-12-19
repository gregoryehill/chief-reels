import type { ReelSpec } from '../engine/types'

// Promotion: Beacon (customer support, Customers) moves from Junior to Senior on one job, how-to
// questions, for the homepage's three-person software startup (an example). Customers wrote in
// overnight while the founders were on a flight; as a Junior, Beacon drafted each answer and it waited
// for a founder's OK, so customers waited about nine hours. Over three weeks, a hundred and twenty
// answers, and the founders changed two. The turn: the founders made Beacon a Senior on how-to
// questions. The limit kept: a refund over $200 still waits for the founders (Beacon's line in
// VOICE.md: never promises a refund). What changed: customers hear back at night. The startup, the
// counts and the hours are the example's, not results.
//
// The story in four lines:
//   Hook: fourteen customers wrote in overnight; the founders were on a flight.
//   Open loop: Beacon drafted every answer, but each one waited for a founder's OK.
//   Turn (drop): a hundred and twenty answers, two changed, so the founders made Beacon a Senior.
//   What changed: how-to answers go out at night; the refund over $200 still waits for them.
//
// Follows the working default (customers and a clock in the hook) and the weekly review (one labeled
// job, the owner's choice: the promotion, the limit kept). Customers haven't starred since December 18
// (Herald) and Beacon not since December 15; a new job and level for Beacon (Junior → Senior, after
// beacon-promoted's Trainee → Junior on December 1). Startup example, for the playbook's audience
// rotation. Opens on a customer's `chat`, then a `timeline`. Copy: `linkedin` and `x` follow the
// opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/answer-customer-emails',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Fourteen customers wrote in overnight. The founders were on a flight.',
      show: {
        kind: 'chat',
        where: 'Support email · 2:14 am',
        messages: [{ who: 'A customer', text: 'How do I export last month’s invoices?', on: 'overnight' }],
      },
    },
    {
      say: 'An example: a small software startup. Beacon drafted every answer, as a Junior.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        head: 'An example: a software startup',
        hl: 'software startup',
        level: 'Junior',
        updates: [{ time: '2:30 am', text: 'Drafted 14 how-to answers. Ready for your OK.', status: 'needs-you', on: 'drafted' }],
      },
    },
    {
      say: 'But each one waited for a founder. Customers waited nine hours.',
      show: { kind: 'timeline', from: { label: '2:14 am', sub: 'question in' }, to: { label: '11:20 am', sub: 'answer out' }, count: 9, unit: 'hours' },
    },
    {
      say: 'Then the founders looked back. They’d changed two answers out of a hundred and twenty.',
      show: { kind: 'count', head: 'How-to answers, three weeks', from: 0, to: 120, line: 'the founders changed 2', tone: 'plain', on: 'hundred' },
    },
    {
      say: 'So the founders made Beacon a Senior on how-to questions.',
      show: { kind: 'worker', who: 'Beacon', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now those answers go out at night. A big refund still waits for the founders.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Senior',
        updates: [
          { time: '3:05 am', text: 'Answered 11 how-to questions. Sent.', status: 'done', on: 'go' },
          { time: '3:06 am', text: 'One wants a refund over $200. That’s yours.', status: 'needs-you', on: 'refund' },
        ],
      },
    },
    {
      say: 'Customers hear back in minutes, even at night.',
      show: {
        kind: 'chat',
        where: 'Support email · 3:09 am',
        messages: [{ who: 'A customer', text: 'That worked. Thanks for the quick answer.', on: 'minutes' }],
      },
    },
    {
      say: 'Who answers your customers at night?',
      show: { kind: 'title', text: 'Who answers your customers at night?', hl: 'at night?' },
      tone: 'marker',
    },
    {
      say: 'Get Beacon on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Beacon on your team.', hl: 'Beacon' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Fourteen customers wrote in overnight. The founders were on a flight.',
    more: 'An example: a three-person software startup. Beacon, the customer support worker on Chief’s AI team, drafted every how-to answer as a Junior, and each waited for a founder. After a hundred and twenty answers with two changed, the founders made Beacon a Senior on how-to questions. Refunds over $200 still wait for them.',
    ask: 'Get Beacon on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a three-person software startup whose customers write in at all hours.\n\nBeacon, their AI employee for customer emails, started as a Junior: every how-to answer was drafted and waited for a founder’s OK. Overnight, that meant customers waited about nine hours.\n\nOver three weeks Beacon drafted a hundred and twenty answers, and the founders changed two. So they made Beacon a Senior on how-to questions: those go out at night now, and Beacon tells them after. A refund over $200 still waits for the founders.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Beacon drafted a startup’s how-to answers as a Junior. After 120 answers and two changes, the founders made Beacon a Senior on how-to questions. Refunds over $200 still wait for them.',
    tags: ['startups', 'customersupport', 'smallbusiness'],
  },
}
