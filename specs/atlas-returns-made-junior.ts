import type { ReelSpec } from '../engine/types'

// Promotion: Atlas (operations, Operations) moves from Trainee to Junior on one job, returns, for a
// made-up two-person candle shop. Customers waited weeks for refunds because nobody owned returns.
// Atlas's running bit in VOICE.md (turns "how we do it" into a checklist that runs itself) and line
// they'd never cross (changes a process without writing it down). As a Trainee, Atlas wrote the
// shop's return rules down and ran each return by the owner; Atlas never sends money, the refund is
// left ready for the owner. What earned Junior: a month of returns done the owner's way. The one
// thing left for the owner: a return outside the shop's thirty days. Customers, counts and days are
// the example's, not results.
//
// The story in four lines:
//   Hook: three customers waited two weeks for a refund; nobody knew who handled returns.
//   Open loop: Atlas started as a Trainee, wrote down how the shop does returns, ran each by the owner.
//   Turn (drop): after eighteen returns done the owner's way, the owner makes Atlas a Junior.
//   What changed: refunds ready by the next morning, shown first; one late return left for the owner.
//
// Follows the working default in LEARNED.md (customers and a clock in the hook: two weeks) and the
// weekly review (one labeled job, a named worker, one concrete owner's decision). Atlas starred
// atlas-packing-checklist, a bottom-third reel that opened on a title and the owner's own backlog;
// this opens on customers' `chat`, to tell whether the hook or the star held that one back (as
// ledger-friday-invoice does for Ledger). First Atlas since December 1; first promotion for Atlas.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Three customers waited two weeks for a refund. Nobody knew who handled returns.',
      show: {
        kind: 'chat',
        where: 'Shop messages · two weeks',
        messages: [
          { who: 'A customer', text: 'Sent the candle back on the 2nd. Any news on my refund?', on: 'customers' },
          { who: 'Another customer', text: 'Still waiting. Who do I ask?', on: 'Nobody' },
        ],
      },
    },
    {
      say: 'An example: a two-person candle shop.',
      show: { kind: 'title', text: 'An example: a two-person candle shop.', hl: 'candle shop.' },
    },
    {
      say: 'Atlas started as a Trainee, writing down how the shop does returns.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Trainee',
        updates: [{ time: 'Mon 8:30', text: 'Wrote down how you handle returns. It’s a checklist now, every morning.', status: 'scheduled', on: 'wrote' }],
      },
    },
    {
      say: 'Every morning: check what came back, check the date, get the refund ready for the owner.',
      show: {
        kind: 'missing',
        head: 'Returns, every morning',
        mark: 'tick',
        items: [
          { label: 'What came back', on: 'came' },
          { label: 'Within 30 days', on: 'date' },
          { label: 'Refund ready for the owner', on: 'refund' },
        ],
      },
    },
    {
      say: 'Eighteen returns in a month, each done the owner’s way.',
      show: { kind: 'count', head: 'Done the owner’s way', from: 0, to: 18, suffix: ' of 18', line: 'returns in four weeks', tone: 'plain', on: 'Eighteen' },
    },
    {
      say: 'So the owner made Atlas a Junior on returns.',
      show: { kind: 'worker', who: 'Atlas', level: 'Trainee', promote: { to: 'Junior', on: 'Junior' } },
      tone: 'ink',
      drop: 'Junior',
    },
    {
      say: 'Now each refund is ready by the next morning, shown to the owner first. A late return is still theirs.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Junior',
        updates: [
          { time: 'Tue 8:40', text: 'Checked in 3 returns. Refunds ready for you to send.', status: 'done', on: 'ready' },
          { time: 'Tue 8:41', text: 'A jar came back after 40 days. Your rule says 30. Your call.', status: 'needs-you', on: 'late' },
        ],
      },
    },
    {
      say: 'Who handles your returns?',
      show: { kind: 'title', text: 'Who handles your returns?', hl: 'your returns?' },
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
    opening: 'Three customers waited two weeks for a refund. Nobody knew who handled returns.',
    more: 'An example: a two-person candle shop. Atlas, the operations worker on Chief’s AI team, wrote down how the shop handles returns, ran each one by the owner as a Trainee, and earned Junior on returns.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person candle shop. Atlas, their AI employee for operations, started as a Trainee and wrote down how the shop handles returns. It became a checklist that runs every morning: what came back, whether it’s within thirty days, and the refund ready for the owner to send.\n\nAfter eighteen returns done the owner’s way, the owner made Atlas a Junior on returns. Atlas now shows each refund before it goes, and leaves the owner one call: a jar that came back after forty days.\n\nWe set up your team, and each worker’s level, with you on a free 30-minute call:',
    x: 'An example: Atlas wrote down how a candle shop handles returns, ran each one by the owner, and after eighteen done their way, was made a Junior on returns. The late one still goes to the owner.',
    tags: ['smallbusiness', 'ecommerce', 'operations'],
  },
}
