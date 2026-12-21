import type { ReelSpec } from '../engine/types'

// Staffing: Chief as a staffing agency, for a made-up neighborhood barbershop (an example). Twelve
// customers called about holiday hours; the shop closes early on Christmas Eve. On the setup call we
// staffed Crier (social media, Marketing) on the shop's posts, as a Trainee: every post waits for the
// owner's OK. Crier drafted the holiday hours for every account in the shop's own words. The owner's
// note also mentioned gift cards on sale, with no price set: Crier left that one for the owner (Crier
// never hypes or posts an offer nobody set). The owner set the deal and said yes; it went out Monday.
// Calls about hours dropped, and we watched that first week with them. From the homepage (we staff
// your team, set each level, watch the first week with you), Crier's lines in VOICE.md (quick,
// upbeat, posts on schedule; never hype) and the Chief blog post "AI promotion drafts: keep the
// exclusions with the offer". The shop, the calls, the hours and the discount are the example's,
// not results.
//
// The story in four lines:
//   Hook: twelve customers called about holiday hours; the shop closes early on Christmas Eve.
//   Open loop: on the setup call we staffed Crier on posts, as a Trainee.
//   Turn (drop): the note mentioned a gift card sale with no price; Crier left that one for the owner.
//   What changed: it all went out Monday; calls about hours dropped; we watched the first week.
//
// Staffing: one of the review's two best Facebook medians, last written December 18. Keeps the
// customer-and-clock rule. Something new on purpose: a seasonal hook tied to the week it posts
// (Christmas Eve hours), and a new made-up business (a barbershop). Crier last starred December 14
// (crier-launch-posts, a startup's launch); Marketing last starred December 18 (Gauge).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Twelve customers called about holiday hours. The shop closes early on Christmas Eve.',
      show: {
        kind: 'chat',
        where: 'Messages · Saturday',
        messages: [
          { who: 'A customer', text: 'Are you open Christmas Eve?', on: 'called' },
          { who: 'Another customer', text: 'What time do you close on the 24th?', on: 'early' },
        ],
      },
    },
    {
      say: 'An example: a neighborhood barber shop.',
      show: { kind: 'title', text: 'An example: a neighborhood barber shop.', hl: 'barber shop.' },
    },
    {
      say: 'On the setup call, we staffed Crier on their posts, as a Trainee.',
      show: {
        kind: 'worker',
        who: 'Crier',
        level: 'Trainee',
        updates: [{ time: 'Sat 3:00 pm', text: 'Staffed on your posts. As a Trainee, I run every post by you.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Crier drafted the holiday hours for every account, in the shop’s own words.',
      show: {
        kind: 'doc',
        source: 'Draft post',
        title: 'Holiday hours',
        text: 'Christmas Eve: open 9 to 2. Closed Christmas Day. Back Saturday at 9.',
        hl: 'open 9 to 2',
        on: 'hours',
      },
    },
    {
      say: 'The note also mentioned a gift card sale. Crier left that one for the owner.',
      show: {
        kind: 'worker',
        who: 'Crier',
        level: 'Trainee',
        updates: [
          { time: 'Sun 4:00 pm', text: 'Drafted holiday hours for 3 accounts.', status: 'done', on: 'note' },
          { time: 'Sun 4:01 pm', text: 'Your note says gift cards are on sale. No price set, so that one’s yours.', status: 'needs-you', on: 'left' },
        ],
      },
      tone: 'ink',
      drop: 'left',
    },
    {
      say: 'The owner set the deal and said yes. It all went out Monday.',
      show: {
        kind: 'approve',
        label: 'Post · holiday hours',
        title: 'Christmas Eve: open 9 to 2',
        body: 'Gift cards 10% off through Sunday, set by the owner.',
        yes: 'Post',
        result: 'Posted Monday on all 3 accounts.',
        on: 'yes',
      },
    },
    {
      say: 'Calls about hours dropped to two. We watched that first week with them.',
      show: {
        kind: 'bars',
        head: 'Calls about hours',
        bars: [
          { label: 'Last week', value: 12, text: '12', on: 'Calls' },
          { label: 'This week', value: 2, text: '2', on: 'two' },
        ],
      },
    },
    {
      say: 'Who posts your holiday hours?',
      show: { kind: 'title', text: 'Who posts your holiday hours?', hl: 'holiday hours?' },
      tone: 'marker',
    },
    {
      say: 'Book the free setup call. Let chief dot work.',
      show: { kind: 'title', text: 'Book the free setup call.', hl: 'setup call.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Twelve customers called about holiday hours. The shop closes early on Christmas Eve.',
    more: 'An example: a neighborhood barbershop. On the setup call we staffed Crier, the social media worker on Chief’s AI team, as a Trainee. Crier drafted the holiday hours for every account and left the gift card sale, with no price set, for the owner.',
    ask: 'Tell us which job nobody has time for on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a neighborhood barbershop whose phone rings all December with the same question.\n\nOn the free setup call, we staffed Crier, the social media worker, on the shop’s posts, as a Trainee: every post waits for the owner’s OK.\n\nCrier drafted the holiday hours for every account, in the shop’s own words. The owner’s note also mentioned a gift card sale, with no price set, so Crier left that one for the owner. The owner set the deal, said yes, and it all went out Monday. We watched that first week with them.\n\nTell us the job nobody on your team has time for, on a free 30-minute call:',
    x: 'An example: Crier drafted a barbershop’s Christmas Eve hours for every account, as a Trainee. A gift card sale had no price set, so Crier left that one for the owner.',
    tags: ['smallbusiness', 'barbershop', 'socialmedia'],
  },
}
