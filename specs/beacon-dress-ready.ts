import type { ReelSpec } from '../engine/types'

// Promotion: Beacon (customer support, Customers) moves from Junior to Senior on one job, pickup
// questions, for a made-up two-person tailor shop (an example). A bride asks if her dress is ready; the
// wedding is Saturday. The work list says the hem is done and the sleeves aren't started. Beacon writes
// the reply, leaves the date blank and asks the owner, who picks Friday at noon. Fifty pickup replies
// have matched the list, so the owner makes Beacon a Senior on them: Beacon answers when the work is
// marked done and tells the owner after. Setting a date stays with the owner. From Beacon's lines in
// VOICE.md (nobody waits; never promises what you haven't set) and the homepage's levels. The shop, the
// customers, the dates and the counts are the example's, not results.
//
// The story in four lines:
//   Hook: a bride asks if her dress is ready; the wedding is Saturday.
//   Open loop: the hem is done, the sleeves aren't started.
//   Turn (drop): fifty replies that matched the list, so the owner makes Beacon a Senior on pickup questions.
//   What changed: finished work gets an answer without waiting; a new date is still the owner's.
//
// Keeps the customer-and-clock habit under test and the weekly reviews' ask (the owner's concrete
// choice, the unknown date kept unknown). New on purpose: the draft has a hole in it, a blank where the
// date goes. Not beacon-promoted (every reply, Trainee to Junior) or beacon-howto-senior (how-to
// questions): here the answer depends on work a person hasn't finished.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/answer-customer-emails',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A bride asked if her dress was ready. The wedding is Saturday.',
      show: {
        kind: 'chat',
        where: 'Email · Wednesday, 8:10 am',
        messages: [
          { who: 'A customer', text: 'Is my dress ready to pick up?', on: 0 },
          { who: 'A customer', text: 'The wedding is Saturday.', on: 'wedding' },
        ],
      },
    },
    {
      say: 'An example: a two-person tailor shop. Beacon checked the work list.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        head: 'An example: a two-person tailor shop',
        hl: 'tailor shop',
        level: 'Junior',
        updates: [{ time: 'Wed 8:12', text: 'Found her dress on the work list.', status: 'done', on: 'checked' }],
      },
    },
    {
      say: 'The hem was done. Nobody had started the sleeves.',
      show: {
        kind: 'doc',
        source: 'Work list · Wednesday',
        title: 'Wedding dress',
        text: 'Hem: done. Sleeves: not started.',
        hl: 'not started.',
        on: 'started',
      },
    },
    {
      say: 'So Beacon wrote the reply, left the date blank, and asked the owner.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Junior',
        updates: [
          { time: 'Wed 8:15', text: 'Her reply is written. The date is blank.', status: 'done', on: 'wrote' },
          { time: 'Wed 8:16', text: 'What day can she pick it up?', status: 'needs-you', on: 'asked' },
        ],
      },
    },
    {
      say: 'The owner picked Friday at noon, and the reply went out.',
      show: {
        kind: 'approve',
        label: 'Beacon · reply to a customer',
        title: 'Your dress will be ready Friday at noon.',
        body: 'The sleeves are next.',
        result: 'Sent at 8:40 am',
        on: 'reply',
      },
    },
    {
      say: 'After fifty good pickup replies, the owner made Beacon a Senior on those.',
      show: { kind: 'worker', who: 'Beacon', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now, when the work is done, Beacon tells the customer. Setting a date is still the owner’s.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        level: 'Senior',
        updates: [
          { time: 'Thu 9:05', text: 'Told a customer the gray suit is ready.', status: 'sent', on: 'tells' },
          { time: 'Thu 9:06', text: 'The blue coat isn’t started. What day?', status: 'needs-you', on: 'Setting' },
        ],
      },
    },
    {
      say: 'Who tells them it’s ready?',
      show: { kind: 'title', text: 'Who tells them it’s ready?', hl: 'it’s ready?' },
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
    opening: 'A bride asked if her dress was ready. The wedding is Saturday.',
    more: 'An example: a two-person tailor shop. Beacon, the customer support worker on Chief’s AI team, saw that the sleeves weren’t started, left the date blank and asked the owner. After fifty pickup replies that matched the work list, the owner made Beacon a Senior on those. Setting a date is still the owner’s call.',
    ask: 'Get Beacon on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person tailor shop on a Wednesday morning.\n\nBeacon, their AI employee for customer support, checked the work list. The hem was done. The sleeves weren’t started. So Beacon wrote the reply, left the date blank and asked the owner, who picked Friday at noon.\n\nFifty pickup replies had matched the list by then, and the owner made Beacon a Senior on those. When the work is marked done, Beacon tells the customer and lets the owner know after. Setting a date is still the owner’s call.\n\nSee how Beacon answers customer emails:',
    x: 'An example: at a tailor shop, Beacon saw the sleeves weren’t started, left the date blank and asked the owner. Fifty good replies in, Beacon is a Senior on pickup questions. Dates stay with the owner.',
    tags: ['smallbusiness', 'tailor', 'customerservice'],
  },
}
