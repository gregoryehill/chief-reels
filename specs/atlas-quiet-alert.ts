import type { ReelSpec } from '../engine/types'

// Product-fact: everything the workers do is written down. Atlas (operations, Operations) runs a weekly
// check of a late-job alert with a test-only job, and the written record shows the alert has stopped
// working. An example: a made-up small plumbing company. Two customers' repairs were overdue and the
// alert had said nothing; Atlas's Monday check expected a warning for the test job and got none, wrote
// down what it checked and what happened, changed nothing, contacted no one, and put the two late jobs
// in front of the owner. The owner's one decision: call both customers this morning, then have the alert
// repaired. From the Chief blog post "AI monitoring: check that the alarm still works" (an empty report
// can mean nothing went wrong or that nothing arrived; check the checker with a known, test-only signal,
// never a real customer's job; record the source, time, expected and actual result; change nothing;
// escalate a missing warning to a named owner) and Atlas's lines in VOICE.md (turns "how we do it" into
// a checklist that runs itself; never changes a process without writing it down). The company, jobs
// and times are the example's, not results.
//
// The story in four lines:
//   Hook: two customers' repairs were overdue on Monday, and the late-job alert said nothing.
//   Open loop: every Monday, Atlas tests the alert with a test job; what did the record say?
//   Turn (drop): expected a warning, got nothing, so the quiet weeks weren't good news.
//   What changed: the owner called both customers that morning; Atlas checks again next Monday.
//
// Follows the working default in LEARNED.md (customers and a clock in the hook) and the weekly review
// (one labeled job, a named worker, one owner's decision; the exclusions kept: a test job, never a real
// customer, and Atlas changes nothing and calls no one). Product-fact is the thinnest measured arm with a
// source (founder has none in inputs/blog). Experiment on purpose: the first reel on a worker checking
// that a check still works, and the first with a `missing` list as the turn.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'Two customers’ repairs were overdue on Monday, and the late-job alert said nothing.',
      show: {
        kind: 'chat',
        where: 'Customer texts · Monday',
        messages: [
          { who: 'A customer', text: 'You said Friday for the leak. Still waiting.', on: 'overdue' },
          { who: 'Another customer', text: 'Is anyone coming for the water heater?', on: 'nothing' },
        ],
      },
    },
    {
      say: 'An example: a small plumbing company. Each Monday, Atlas tests the alert with a test job.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        head: 'An example: a plumbing company',
        hl: 'plumbing company',
        level: 'Junior',
        updates: [{ time: 'Mon 7:00', text: 'Weekly check: added a test job, marked overdue. Test only, no real customer.', status: 'done', on: 'tests' }],
      },
    },
    {
      say: 'Everything Atlas does is written down. Expected a warning. Got nothing.',
      show: {
        kind: 'doc',
        source: 'Atlas’s check · Mon 7:05',
        title: 'Late-job alert',
        text: 'Expected: a warning for the test job. Got: nothing.',
        hl: 'Got: nothing.',
        on: 'nothing',
      },
    },
    {
      say: 'So the quiet weeks weren’t good news. Two real jobs were late, and nobody was warned.',
      show: {
        kind: 'missing',
        head: 'Late, and no warning',
        items: [
          { label: 'Kitchen leak, due Friday', on: 'Two' },
          { label: 'Water heater, due Saturday', on: 'warned' },
        ],
        mark: 'cross',
      },
      tone: 'ink',
      drop: 'news',
    },
    {
      say: 'Atlas changed nothing and called no one. The late jobs went to the owner.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Junior',
        updates: [{ time: 'Mon 7:10', text: 'Changed nothing. Contacted no one. Two late jobs and the record are on your board.', status: 'needs-you', on: 'owner' }],
      },
    },
    {
      say: 'The owner called both that morning. Next Monday, Atlas checks again.',
      show: {
        kind: 'approve',
        label: 'Atlas · for the owner',
        title: 'Call both customers this morning',
        body: 'Then have the alert repaired. Atlas checks it again next Monday.',
        yes: 'Calling now',
        no: 'Later',
        result: 'Both booked for today.',
        on: 'called',
      },
    },
    {
      say: 'When did your alert last work?',
      show: { kind: 'title', text: 'When did your alert last work?', hl: 'last work?' },
      tone: 'marker',
    },
    {
      say: 'Get Atlas on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Atlas on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Two customers’ repairs were overdue on Monday, and the late-job alert said nothing.',
    more: 'An example: a small plumbing company. Every Monday, Atlas, the operations worker on Chief’s AI team, tests the late-job alert with a test job, never a real customer, and writes down what happened. This Monday it expected a warning and got nothing, so the two late jobs went straight to the owner.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small plumbing company. A quiet alert can mean nothing is late. It can also mean the alert stopped working.\n\nEvery Monday, Atlas, their AI employee for operations, adds a test job marked overdue (never a real customer) and checks that the warning fires. Everything Atlas does is written down: what was checked, when, what should have happened, what did.\n\nThis Monday: expected a warning, got nothing. Atlas changed nothing and contacted no one, and put the two late jobs in front of the owner, who called both customers that morning.\n\nWe set up your team with you on a free 30-minute call:',
    x: 'An example: every Monday, Atlas tests a plumber’s late-job alert with a test job and writes down what happened. Expected a warning, got nothing. The owner called both customers that morning.',
    tags: ['smallbusiness', 'plumbing', 'operations'],
  },
}
