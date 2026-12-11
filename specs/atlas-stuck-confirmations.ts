import type { ReelSpec } from '../engine/types'

// Job-story: Atlas (operations, Operations) investigates a stuck job for the homepage's example
// three-person ceramics shop. Six customers ordered on Sunday and none got a confirmation email. The
// first guess was the email password. Atlas was asked to find out why and to change nothing: Atlas
// read the six failed records and found they all failed the same way, big orders whose email was too
// large to send, so the password was fine. The owner's one decision: approve the repair that keeps
// every item listed (not a shorter email that drops items). Forge made the fix (the crew's handoff),
// and Atlas checked the next big order's confirmation arrived. From the Chief blog post "How can AI
// help my small business? Start with the stuck job" (give it the failure records and a limit on what
// it may change; the guess about a missing key was wrong; the repair must keep the complete message;
// say what proves the next one worked) and Atlas's line in VOICE.md (changes a process without
// writing it down). The shop, orders and days are the example's, not results.
//
// The story in four lines:
//   Hook: six customers ordered on Sunday, and none of them got a confirmation.
//   Open loop: Atlas was asked to find out why, and to change nothing.
//   Turn (drop): the password was fine; all six were big orders, too big to send. The owner's call:
//     fix it, and keep every item listed.
//   What changed: the next big order's confirmation arrived, every item on it.
//
// Follows the working default in LEARNED.md (customers and a clock in the hook) and the weekly review
// (one labeled job, a named worker, one concrete owner's decision, the exclusion kept: Atlas changes
// no settings and contacts no customers). Opens on customers' `chat`, not a bottom reel's title or
// count opening; Atlas's last reel (atlas-returns-made-junior) is a promotion, this a job-story from
// today's blog post. Copy: `linkedin` and `x` follow the opening and do not repeat it.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Six customers ordered on Sunday, and none of them got a confirmation.',
      show: {
        kind: 'chat',
        where: 'Shop email · Sunday',
        messages: [
          { who: 'A customer', text: 'Ordered this morning. No confirmation. Did it go through?', on: 'customers' },
          { who: 'Another customer', text: 'Same here. Was I charged?', on: 'none' },
        ],
      },
    },
    {
      say: 'An example: a three-person ceramics shop. Atlas was asked to find out why, and to change nothing.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        level: 'Junior',
        updates: [{ time: 'Mon 8:10', text: 'Reading the six failed confirmations. Not changing any settings.', status: 'scheduled', on: 'find' }],
      },
    },
    {
      say: 'The first guess was the email password. Atlas read the records instead.',
      show: {
        kind: 'doc',
        source: 'Failed confirmation · Sunday',
        title: 'Order of 24 items',
        text: 'Message too large to send. Not sent.',
        hl: 'too large',
        on: 'records',
      },
    },
    {
      say: 'All six failed the same way. Big orders, too big to send.',
      show: { kind: 'count', head: 'Failed the same way', from: 0, to: 6, suffix: ' of 6', line: 'orders over twenty items', tone: 'plain', on: 'six' },
    },
    {
      say: 'The password was fine. The owner’s one call: fix it, and keep every item listed.',
      show: {
        kind: 'approve',
        label: 'Repair · order confirmations',
        title: 'Send big orders in full. Keep every item listed.',
        yes: 'Approve',
        no: 'Not yet',
        result: 'Approved',
        on: 'fix',
      },
      tone: 'ink',
      drop: 'fix',
    },
    {
      say: 'Forge made the fix. Atlas checked the next big order’s confirmation arrived.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Junior',
        updates: [{ time: 'Tue 11:02', text: 'Forge’s fix is in. Order of 31 items: confirmation arrived, every item listed.', status: 'done', on: 'checked' }],
      },
    },
    {
      say: 'Who finds out why it broke?',
      show: { kind: 'title', text: 'Who finds out why it broke?', hl: 'why it broke?' },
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
    opening: 'Six customers ordered on Sunday, and none of them got a confirmation.',
    more: 'An example: a three-person ceramics shop. Atlas, the operations worker on Chief’s AI team, read the six failed records without changing a setting: the password was fine, the big orders were too large to send. The owner approved a fix that keeps every item listed.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a three-person ceramics shop. The first guess was the email password. Atlas, their AI employee for operations, was asked to find out why, and to change nothing while looking.\n\nAtlas read the six failed records. All six failed the same way: big orders, an email too large to send. Resetting the password would have sent the owner after the wrong problem.\n\nThe owner made one call: fix it, and keep every item listed. Forge made the fix, and Atlas checked that the next big order’s confirmation arrived in full.\n\nWe staff your team for jobs like this on a free 30-minute call:',
    x: 'An example: the first guess was the email password. Atlas read the six failed records instead: big orders, too large to send. The owner approved a fix that keeps every item listed.',
    tags: ['smallbusiness', 'ecommerce', 'operations'],
  },
}
