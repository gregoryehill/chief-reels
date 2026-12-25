import type { ReelSpec } from '../engine/types'

// Promotion: Ledger (books and invoices, Finance) moves from Junior to Senior on one job, payment
// reminders, for a made-up piano teacher who works alone (an example). Six families haven't paid for
// December and the new term starts Monday. Ledger, a Junior, drafts five reminders for the teacher to
// read first and holds the sixth: that family had asked about a lesson the teacher canceled, and
// nobody had answered. The teacher takes the lesson off the bill. It is the third month with no wrong
// reminder, so the teacher makes Ledger a Senior on reminders: Ledger sends them and tells the teacher
// after. Changing a bill stays with the teacher. From Ledger's lines in VOICE.md (polite and persistent
// about money owed; never moves money or sends a reminder in a tone you wouldn't) and the homepage's
// levels. The teacher, the families, the amounts and the counts are the example's, not results.
//
// The story in four lines:
//   Hook: six families haven't paid for December's piano lessons; the new term starts Monday.
//   Open loop: Ledger drafted five reminders and held the other. Why?
//   Turn (drop): the third month with no wrong reminder, so the teacher makes Ledger a Senior on them.
//   What changed: reminders go out without waiting for the teacher; changes to a bill are still theirs.
//
// Keeps the customer-and-clock habit under test and the December 21 review (the owner's concrete
// choice, the limit kept). New on purpose: the promotion is earned by a message the worker didn't
// send. Not ledger-late-invoices (an owner's backlog, a title opening) or ledger-missing-rate (a price
// nobody had set). Approving the new bill and the family paying it are shown as separate steps.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Six families haven’t paid for December’s piano lessons. The new term starts Monday.',
      show: {
        kind: 'doc',
        source: 'Lesson book · December',
        title: 'Who has paid',
        text: 'Paid: 22 families. Not paid yet: 6 families.',
        hl: 'Not paid yet: 6 families.',
        on: 'paid',
        slam: { text: 'New term Monday', on: 'Monday' },
      },
    },
    {
      say: 'An example: a piano teacher. Ledger drafts reminders, and the teacher reads them first.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        head: 'An example: a piano teacher',
        hl: 'piano teacher',
        level: 'Junior',
        updates: [{ time: 'Tue 9:00', text: 'Drafted 5 reminders. Ready for your OK.', status: 'needs-you', on: 'drafts' }],
      },
    },
    {
      say: 'Ledger wrote five and held one. That family’s question was never answered.',
      show: {
        kind: 'chat',
        where: 'Email · December 9',
        messages: [
          { who: 'The teacher', text: 'I’m sick. No lesson today, sorry.', on: 'wrote' },
          { who: 'A parent', text: 'Feel better. Do we still pay for it?', on: 'question' },
        ],
      },
    },
    {
      say: 'So Ledger asked the teacher before asking for money.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        level: 'Junior',
        updates: [
          { time: 'Tue 9:04', text: 'Held one reminder. They asked about December 9.', status: 'done', on: 'Ledger' },
          { time: 'Tue 9:05', text: 'Take that lesson off their bill?', status: 'needs-you', on: 'before' },
        ],
      },
    },
    {
      say: 'The teacher took that lesson off. By Monday, everyone had paid.',
      show: {
        kind: 'approve',
        label: 'December bill · one family',
        title: '3 lessons, not 4',
        body: 'December 9 was canceled.',
        yes: 'Send this bill',
        result: 'Sent Tuesday. Paid Friday.',
        on: 'off',
      },
    },
    {
      say: 'Three months without a wrong reminder. So the teacher made Ledger a Senior on reminders.',
      show: { kind: 'worker', who: 'Ledger', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now Ledger sends them and tells the teacher after. Bill changes stay with the teacher.',
      show: {
        kind: 'worker',
        who: 'Ledger',
        level: 'Senior',
        updates: [
          { time: 'Fri 9:00', text: 'Sent 4 reminders for January.', status: 'sent', on: 'sends' },
          { time: 'Fri 9:02', text: 'One family missed a week. Change their bill?', status: 'needs-you', on: 'Bill' },
        ],
      },
    },
    {
      say: 'Who checks before you ask for money?',
      show: { kind: 'title', text: 'Who checks before you ask for money?', hl: 'Who checks' },
      tone: 'marker',
    },
    {
      say: 'Get Ledger on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Ledger on your team.', hl: 'Ledger' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Six families haven’t paid for December’s piano lessons. The new term starts Monday.',
    more: 'An example: a piano teacher who works alone. Ledger, the books and invoices worker on Chief’s AI team, drafted five reminders and held the sixth, because that family’s question about a canceled lesson had never been answered. After a third month without a wrong reminder, the teacher made Ledger a Senior on reminders. Changing a bill is still the teacher’s call.',
    ask: 'Get Ledger on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a piano teacher who works alone and sends the bills between lessons.\n\nLedger, their AI employee for books and invoices, drafted five reminders and held the sixth. That family had asked whether they still owed for a lesson the teacher canceled, and nobody had answered. The teacher took it off the bill.\n\nIt was the third month without a wrong reminder. So the teacher made Ledger a Senior on reminders: Ledger sends them and tells the teacher after. Changing a bill is still the teacher’s call.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Ledger drafted five reminders and held the sixth, because that family’s question had never been answered. Now Ledger is a Senior on reminders. Bills stay with the teacher.',
    tags: ['smallbusiness', 'musicteacher', 'bookkeeping'],
  },
}
