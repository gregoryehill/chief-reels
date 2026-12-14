import type { ReelSpec } from '../engine/types'

// Job-story: Beacon (customer support, Customers) brings the shop's reply guide up to date for the
// homepage's example three-person ceramics shop. On Saturday a customer was told last month's return
// policy: the new one sat in an email, not in the guide everyone answers from. The owner hands Beacon
// ten days of approved notes with one rule: add them by date and leave every earlier line exactly as
// it is. The notes arrive cut off partway through December 8, so Beacon changes nothing and asks for
// the rest. With the full notes, Beacon adds all ten days and removes nothing; the owner reads the
// guide and puts it in use, the wholesale exception still in it. From the Chief blog post "Can AI
// replace an office manager? Start with the records" (keep one shared set of instructions current;
// preserve the existing text exactly; if the supplied notes are cut off, stop and name the missing
// part; the owner decides which instructions are right and when the team uses them) and Beacon's
// lines in VOICE.md (calm, nobody waits; never promises a policy you haven't set). The shop, policy,
// days and times are the example's, not results.
//
// The story in four lines:
//   Hook: on Saturday, a customer was told last month's return policy.
//   Open loop: the new policy sat in an email, so the owner gave Beacon the reply guide.
//   Turn (drop): the notes stopped partway through December 8, so Beacon changed nothing and asked.
//   What changed: all ten days added, nothing removed; the owner checked it, and everyone answers from one guide.
//
// Follows the working default in LEARNED.md (a customer and a clock in the hook) and the weekly review
// (one labeled job, a named worker, one concrete owner's decision: read the finished guide and put it
// in use; the exclusion kept: Beacon removes nothing and changes nothing on a cut-off brief). Beacon
// last starred December 7 (written); Customers, after Herald on December 12. Opens on a customer's
// `chat`; the turn is a `missing` list.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/answer-customer-emails',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'On Saturday, a customer was told last month’s return policy.',
      show: {
        kind: 'chat',
        where: 'Shop email · Saturday',
        messages: [{ who: 'A customer', text: 'Your reply says 14 days to return it. Your site says 30.', on: 'policy' }],
      },
    },
    {
      say: 'An example: a three-person ceramics shop. The new policy sat in an email. So the owner called in Beacon.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        level: 'Junior',
        updates: [{ time: 'Mon 9:02', text: 'Adding ten days of your approved notes to the reply guide.', status: 'scheduled', on: 'Beacon' }],
      },
    },
    {
      say: 'One rule. Add the notes by date, and leave every old line as it is.',
      show: {
        kind: 'doc',
        source: 'Owner’s brief · Mon',
        title: 'Reply guide',
        text: 'Add the notes by date. Leave every earlier line exactly as it is.',
        hl: 'exactly as it is.',
        on: 'old',
      },
    },
    {
      say: 'The notes stopped halfway through December eighth. Beacon changed nothing.',
      show: {
        kind: 'missing',
        head: 'Not in what arrived',
        items: [
          { label: 'Dec 8, after the third line', on: 'halfway' },
          { label: 'Dec 9 and Dec 10', on: 'changed' },
        ],
        mark: 'cross',
      },
      tone: 'ink',
      drop: 'stopped',
    },
    {
      say: 'Beacon named the missing part, and asked for the rest.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Junior',
        updates: [{ time: 'Mon 9:06', text: 'Your notes stop partway through Dec 8. Guide unchanged. Can you send the rest?', status: 'needs-you', on: 'missing' }],
      },
    },
    {
      say: 'With the rest, Beacon added all ten days. Nothing removed.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Junior',
        updates: [{ time: 'Mon 11:40', text: 'Added all ten days. Removed nothing. Ready for your look.', status: 'done', on: 'added' }],
      },
    },
    {
      say: 'The owner read it, then put it in use. Wholesale rule and all.',
      show: {
        kind: 'approve',
        label: 'Reply guide · ten days added',
        title: 'Returns: 30 days. Wholesale exception kept.',
        yes: 'Use it',
        no: 'Edit',
        result: 'In use',
        on: 'use',
      },
      tone: 'ink',
    },
    {
      say: 'Where do your answers live?',
      show: { kind: 'title', text: 'Where do your answers live?', hl: 'your answers' },
      tone: 'marker',
    },
    {
      say: 'Get Beacon on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Beacon on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'On Saturday, a customer was told last month’s return policy.',
    more: 'An example: a three-person ceramics shop. The new policy sat in an email, so the owner gave Beacon, the customer support worker on Chief’s AI team, ten days of notes to add to the reply guide, with one rule: change nothing already there. The notes arrived cut off, so Beacon changed nothing and asked for the rest.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a three-person ceramics shop. The new return policy sat in an email, not in the guide everyone answers customers from.\n\nThe owner gave Beacon, their AI employee for customer emails, ten days of approved notes. One rule: add them by date, and leave every earlier line exactly as it is.\n\nThe notes stopped partway through December 8. Beacon changed nothing, said which part was missing and asked for the rest. With the full notes, Beacon added all ten days and removed nothing. The owner read the guide and put it in use, the wholesale exception still in it.\n\nWe staff your team, and set each worker’s level, with you on a free 30-minute call:',
    x: 'An example: Beacon added ten days of the owner’s notes to the reply guide, removed nothing, and stopped to ask when the notes arrived cut off. The owner read it before anyone used it.',
    tags: ['smallbusiness', 'customerservice', 'ceramics'],
  },
}
