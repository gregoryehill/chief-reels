import type { ReelSpec } from '../engine/types'

// Promotion: Forge (engineer, Projects & engineering) moves from Junior to Senior on one job, fixing
// the shop's website, for the homepage's example three-person ceramics shop. On Sunday evening three
// customers couldn't use the sale code at checkout, and the sale ended at midnight. Beacon logged it.
// Before fixing anything, Forge checked which version actually failed: the checkout customers were
// sent on Saturday, not today's test copy, which worked. Forge fixed it, tested it on a test order and,
// as a Junior, showed the owner before it went live. After a month of fixes, each checked on the
// version that broke and tested first, the owner made Forge a Senior on site fixes: Forge fixes and
// tells after. Extending the sale for the customers who missed it stays with the owner. From the Chief
// blog post "AI troubleshooting: check which version actually failed" (make sure the evidence belongs
// to the thing that failed; a fix to the wrong version is still the wrong fix) and Forge's lines in
// VOICE.md (quiet, ships the fix the same day; fixes what Beacon logged; never ships without a check).
// The shop, customers, times and counts are the example's, not results.
//
// The story in four lines:
//   Hook: three customers couldn't check out on Sunday; the sale ended at midnight.
//   Open loop: Forge, a Junior, first checks which version customers actually saw.
//   Turn (drop): a month of fixes, each checked and tested first, so the owner makes Forge a Senior.
//   What changed: Forge fixes and tells after; the sale decision stays with the owner.
//
// Follows the working default in LEARNED.md (customers and a clock in the hook) and the weekly review
// (one labeled job, a named worker, one owner's decision: extend the sale or not; the limit kept:
// tested on a test order before going live). New on purpose: Forge's first promotion. About 34
// seconds, under the long-promotion watch's 37–38. Projects & engineering hadn't starred since December 15.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Three customers couldn’t check out on Sunday. The sale ended at midnight.',
      show: {
        kind: 'chat',
        where: 'Shop email · Sunday 6:40 pm',
        messages: [{ who: 'A customer', text: 'Your sale code won’t work at checkout. Is it still on?', on: 'check' }],
      },
    },
    {
      say: 'An example: a three-person ceramics shop. Beacon logged it, and Forge took it.',
      show: {
        kind: 'worker',
        who: 'Forge',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        level: 'Junior',
        updates: [{ time: 'Sun 6:52 pm', text: 'Taking Beacon’s log: three customers, same checkout error.', status: 'scheduled', on: 'Forge' }],
      },
    },
    {
      say: 'First, Forge checked the checkout customers actually saw, not today’s test copy.',
      show: {
        kind: 'doc',
        source: 'Checkout · Sat',
        title: 'The version that failed',
        text: 'The sale code field rejects lowercase letters. Today’s test copy works fine.',
        hl: 'rejects lowercase letters.',
        on: 'actually',
      },
    },
    {
      say: 'Fixed, tested on a test order, and shown to the owner first.',
      show: {
        kind: 'worker',
        who: 'Forge',
        level: 'Junior',
        updates: [{ time: 'Sun 7:30 pm', text: 'Fixed. A test order went through. Ready for your OK.', status: 'needs-you', on: 'shown' }],
      },
    },
    {
      say: 'A month later, nine fixes, each tested first.',
      show: { kind: 'count', head: 'Site fixes', from: 0, to: 9, suffix: ' of 9', line: 'tested before going live', tone: 'plain', on: 'nine' },
    },
    {
      say: 'So the owner made Forge a Senior on site fixes.',
      show: { kind: 'worker', who: 'Forge', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now Forge fixes and tells after. Extending the sale stays with the owner.',
      show: {
        kind: 'worker',
        who: 'Forge',
        level: 'Senior',
        updates: [
          { time: 'Mon 9:05', text: 'Fixed the cart button on phones. Tested. It’s live.', status: 'done', on: 'tells' },
          { time: 'Mon 9:06', text: 'Two customers missed the sale. Extend it for them? That’s yours.', status: 'needs-you', on: 'Extending' },
        ],
      },
    },
    {
      say: 'Who fixes your site on Sunday?',
      show: { kind: 'title', text: 'Who fixes your site on Sunday?', hl: 'on Sunday?' },
      tone: 'marker',
    },
    {
      say: 'Get Forge on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Forge on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Three customers couldn’t check out on Sunday. The sale ended at midnight.',
    more: 'An example: a three-person ceramics shop. Forge, the engineer on Chief’s AI team, checked which version of the checkout actually failed, fixed it, tested it and showed the owner first. After a month of fixes done that way, the owner made Forge a Senior on site fixes. Extending the sale stays with the owner.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a three-person ceramics shop. Beacon, their AI employee for customer emails, logged the error. Forge, their AI engineer, took it.\n\nBefore fixing anything, Forge checked which version failed: the checkout customers saw on Saturday, not the test copy, which worked fine. Forge fixed it, tested it on a test order and, as a Junior, showed the owner before it went live.\n\nA month later, nine fixes, each checked and tested first. The owner made Forge a Senior on site fixes: Forge fixes and tells after. Whether to extend the sale for the customers who missed it stays with the owner.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Forge checked which version of a ceramics shop’s checkout actually failed, fixed it and tested it first. After nine fixes done that way, the owner made Forge a Senior on site fixes.',
    tags: ['smallbusiness', 'ecommerce', 'ceramics'],
  },
}
