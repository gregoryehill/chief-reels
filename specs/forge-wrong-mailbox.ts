import type { ReelSpec } from '../engine/types'

// Job-story: Forge (engineer, Projects & engineering) does one job for the homepage's three-person
// ceramics shop: finds why customers never got the replies Beacon sent, and fixes it. From the Chief
// blog post "Can ChatGPT send emails for me? Check the sending step" (check which account actually
// sends; a draft on screen isn't the check, the email arriving from the right address is; if a
// result is unclear, check Sent before trying again, so nobody gets two copies). The handoff is the
// crew's running bit (Beacon logs it, Forge fixes it); Forge never ships without a check. Customers,
// times and counts are the example's, not results.
//
// The story in four lines:
//   Hook: four customers said they never got a reply, on a Saturday morning.
//   Open loop: Beacon had answered all four. So where did the replies go?
//   Turn (drop): Forge fixed the sending address and tested it, but won't resend the four alone.
//   What changed: the owner said yes; all four had answers by nine, from the shop's own address.
//
// Follows the working default in LEARNED.md (customers and a clock in the hook) and the weekly
// review (one labeled job, a named worker, one concrete owner's decision: resend the four). Forge
// stars forge-signin-fix, a top-third reel; first Projects & engineering star since December 8.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Four customers said they never got a reply. It was Saturday morning.',
      show: {
        kind: 'chat',
        where: 'Shop inbox · Saturday 8:10',
        messages: [
          { who: 'A customer', text: 'Still no answer about my order.', on: 'never' },
          { who: 'Another customer', text: 'I emailed twice. Nothing back.', on: 'Saturday' },
        ],
      },
    },
    {
      say: 'An example: a three-person ceramics shop. Their support worker had answered them all.',
      show: { kind: 'title', text: 'An example: a three-person ceramics shop.', hl: 'ceramics shop.' },
    },
    {
      say: 'Beacon logged it. Forge, their engineer, went looking for the replies.',
      show: {
        kind: 'worker',
        who: 'Forge',
        updates: [
          { time: 'Sat 8:20', text: 'Beacon logged it: four replies sent, none arrived.', status: 'done', on: 'Beacon' },
          { time: 'Sat 8:30', text: 'Checking the Sent folder first.', status: 'scheduled', on: 'looking' },
        ],
      },
    },
    {
      say: 'They were all in Sent. They’d gone out from the shop’s old address.',
      show: {
        kind: 'doc',
        source: 'Sent folder',
        title: 'Four replies, Friday evening',
        text: 'From: the old shop address. Sent Friday, 6:40 PM.',
        hl: 'the old shop address.',
        on: 'old',
      },
    },
    {
      say: 'Forge switched replies to the shop’s own mailbox, then sent the owner a test.',
      show: {
        kind: 'worker',
        who: 'Forge',
        updates: [
          { time: 'Sat 8:45', text: 'Replies now go from the shop’s own mailbox.', status: 'done', on: 'switched' },
          { time: 'Sat 8:47', text: 'Sent you a test. It arrived, from the right address.', status: 'sent', on: 'test' },
        ],
      },
    },
    {
      say: 'One thing Forge won’t do alone: send those replies again.',
      show: {
        kind: 'approve',
        label: 'Forge · for the owner',
        title: 'Resend the four replies from the shop’s address?',
        body: 'Checked Sent first. No one gets two copies.',
        yes: 'Resend',
        no: 'I’ll write them',
        result: 'Resent from the shop’s address.',
        on: 'again',
      },
      tone: 'ink',
      drop: 'alone',
    },
    {
      say: 'The owner said yes. By nine, every customer had an answer.',
      show: { kind: 'quote', text: 'Fixed means it lands in their inbox, from your address.', hl: 'lands in their inbox,', who: 'Forge, engineer' },
    },
    {
      say: 'Do your replies actually arrive?',
      show: { kind: 'title', text: 'Do your replies actually arrive?', hl: 'actually arrive?' },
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
    opening: 'Four customers said they never got a reply. It was Saturday morning.',
    more: 'An example: a three-person ceramics shop. Beacon had answered all four, and Forge, the engineer on Chief’s AI team, found the replies going out from an old address, fixed it, tested it, and left the owner one yes: resend the four.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a three-person ceramics shop. Beacon, their support worker, had answered all four. Forge, their AI engineer, checked the Sent folder first: the replies had gone out from the shop’s old address.\n\nForge switched replies to the shop’s own mailbox and sent the owner a test before anything else. Resending the four was the owner’s call, so Forge asked. By nine, all four customers had their answers.\n\nWe set up your team with you on a free 30-minute call:',
    x: 'An example: Forge found a ceramics shop’s replies going out from an old address, fixed it, tested it on the owner first, and asked before resending the four.',
    tags: ['smallbusiness', 'customerservice', 'email'],
  },
}
