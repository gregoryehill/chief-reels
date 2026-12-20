import type { ReelSpec } from '../engine/types'

// Promotion: Charter (legal, Operations) moves from Trainee to Junior on contract notes for the
// homepage's three-person ceramics shop (an example). A restaurant sent a twelve-page supply contract
// on Monday and wanted it signed by Friday. As a Trainee, Charter read every page and flagged page 9
// (the shop pays for anything broken in transit) for a lawyer's look. That month Charter read five
// contracts, and every note said which pages were read; a blurry scan was flagged, not guessed. So the
// owner made Charter a Junior on contract notes: Charter now drafts the questions back, and the owner
// reads them before they go. Signing stays with the owner: Charter never signs anything or gives a
// final legal opinion (VOICE.md). From the Chief blog post "AI document review: ask what was left out"
// (a review should say what it read and what it left out), Charter's lines in VOICE.md (reads the fine
// print; flags what needs a real lawyer; never signs) and the homepage's levels. The shop, the
// restaurant, the pages and the counts are the example's, not results.
//
// The story in four lines:
//   Hook: a restaurant sent a twelve-page supply contract Monday and wanted it signed by Friday.
//   Open loop: Charter, a Trainee, read every page; page nine put breakage on the shop.
//   Turn (drop): every note said what was read, so the owner made Charter a Junior on contract notes.
//   What changed: the questions went back Tuesday; a lawyer checked page nine; signed Friday.
//
// Follows the customer-and-clock rule (a customer and a deadline in the hook) and the weekly review
// (one labeled job, the limit kept: signing is the owner's, page nine gets a lawyer). Charter last
// starred December 16 (job-story); this is Charter's first promotion. Not charter-sponsor-clause's
// story (a creator's sponsor contract) or business.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A restaurant sent a twelve-page supply contract on Monday. They wanted it signed by Friday.',
      show: {
        kind: 'chat',
        where: 'Email · Monday 9:10 am',
        messages: [{ who: 'A restaurant', text: 'Our supply contract is attached. Can you sign by Friday?', on: 'contract' }],
      },
    },
    {
      say: 'An example: a ceramics shop. Charter read every page, as a Trainee.',
      show: {
        kind: 'worker',
        who: 'Charter',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        level: 'Trainee',
        updates: [{ time: 'Mon 11:00', text: 'Read all 12 pages. Page 9 puts breakage on you. Worth a lawyer’s look.', status: 'needs-you', on: 'read' }],
      },
    },
    {
      say: 'Page nine said the shop pays for anything broken on the way.',
      show: {
        kind: 'doc',
        source: 'Contract, page 9',
        title: 'Damaged goods',
        text: 'Buyer may return goods damaged in transit. Seller pays all return shipping.',
        hl: 'Seller pays',
        on: 'pays',
      },
    },
    {
      say: 'Charter read five contracts that month. A blurry page got flagged, not guessed.',
      show: {
        kind: 'missing',
        head: 'What Charter couldn’t read',
        items: [{ label: 'Lease, page 6: a blurry scan', on: 'blurry' }],
        slam: { text: 'Flagged, not guessed', on: 'flagged' },
      },
    },
    {
      say: 'So the owner made Charter a Junior on contract notes.',
      show: { kind: 'worker', who: 'Charter', level: 'Trainee', promote: { to: 'Junior', on: 'Junior' } },
      tone: 'ink',
      drop: 'Junior',
    },
    {
      say: 'Now Charter drafts the questions back. Signing stays with the owner.',
      show: {
        kind: 'worker',
        who: 'Charter',
        level: 'Junior',
        updates: [
          { time: 'Tue 9:00', text: 'Drafted two questions on page 9. Ready for your OK.', status: 'needs-you', on: 'drafts' },
          { time: 'Tue 9:01', text: 'Signing is yours. I don’t sign anything.', status: 'needs-you', on: 'signing' },
        ],
      },
    },
    {
      say: 'Questions went back Tuesday. A lawyer checked page nine. Signed Friday.',
      show: {
        kind: 'approve',
        label: 'Reply · the restaurant',
        title: 'Two questions on page 9',
        body: 'Who pays return shipping on breakage?',
        yes: 'Send',
        result: 'Sent Tuesday. Signed Friday, after a lawyer’s look.',
        on: 'Tuesday',
      },
    },
    {
      say: 'Who reads your contracts?',
      show: { kind: 'title', text: 'Who reads your contracts?', hl: 'contracts?' },
      tone: 'marker',
    },
    {
      say: 'Get Charter on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Charter on your team.', hl: 'Charter' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A restaurant sent a twelve-page supply contract on Monday. They wanted it signed by Friday.',
    more: 'An example: a three-person ceramics shop. Charter, the legal worker on Chief’s AI team, read every page as a Trainee and flagged page 9 for a lawyer. Every note said what was read, so the owner made Charter a Junior on contract notes. Signing stays with the owner.',
    ask: 'Get Charter on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a three-person ceramics shop that sells to restaurants.\n\nCharter, their AI employee for legal, started as a Trainee. Charter read all twelve pages and flagged page 9: the shop would pay for anything broken on the way. Worth a lawyer’s look.\n\nThat month Charter read five contracts, and every note said which pages were read. A blurry scan was flagged, not guessed. So the owner made Charter a Junior on contract notes: Charter drafts the questions back, and the owner reads them first. Signing stays with the owner.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Charter read a ceramics shop’s contracts as a Trainee and always said which pages were read. Now Charter is a Junior on contract notes. Signing stays with the owner.',
    tags: ['smallbusiness', 'contracts', 'ceramics'],
  },
}
