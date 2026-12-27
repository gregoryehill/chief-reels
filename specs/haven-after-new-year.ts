import type { ReelSpec } from '../engine/types'

// Job story: Haven (customer success & sales, Customers) for a made-up two-person house painting
// company (an example). In October a customer answered a porch quote with "call me after New Year's",
// and nobody wrote it down. Haven reads the fall's fourteen quotes: four booked, nine said no, and one
// asked for a call. The nine are left alone. The quote's price was only good for thirty days, so before
// the note goes out Haven asks: the same $2,400, or a new price? The owner keeps the old price, and the
// note is set for January 4, the first Monday after New Year's. From Haven's lines in VOICE.md (never lets a quote go
// cold; never pushes, discounts without asking or chases a no). The company, the customer, the quotes
// and the price are the example's, not results.
//
// The story in four lines:
//   Hook: a customer said to call after New Year's. That was in October.
//   Open loop: Haven found it among the old quotes; it was on nobody's list.
//   Turn (drop): the price on that quote was only good for thirty days.
//   What changed: the owner kept the price, and the note is set to go out when the customer asked.
//
// Keeps the customer-and-clock habit under test and the December 21 review (the owner's concrete choice,
// the exclusion kept: nobody who said no hears from Haven). New on purpose: the customer set the clock
// themselves, months ago, and isn't waiting or upset. Not haven-who-owes-reply (the owner owed a price)
// or haven-cold-quotes (a nudge the next day). The end is a note scheduled, not a sale claimed.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/customer-follow-ups',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A customer said to call after New Year’s. That was in October.',
      show: {
        kind: 'timeline',
        from: { label: 'October 6', sub: '“Call me later”' },
        to: { label: 'New Year’s', sub: 'time to call' },
        count: 87,
        unit: 'days',
        slam: { text: 'On no list', on: 'October' },
      },
    },
    {
      say: 'An example: a two-person house painting company.',
      show: { kind: 'title', text: 'An example: a two-person house painting company.', hl: 'house painting' },
    },
    {
      say: 'Haven read every quote from the fall, and found it. It wasn’t on anyone’s list.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Junior',
        updates: [
          { time: 'Mon 8:40', text: 'Read all 14 quotes from the fall.', status: 'done', on: 'every' },
          { time: 'Mon 8:42', text: 'The porch job asked for a call after New Year’s.', status: 'done', on: 'found' },
        ],
      },
    },
    {
      say: 'Most of the others had said no. Haven doesn’t chase a no, and left them alone.',
      show: {
        kind: 'bars',
        head: '14 quotes',
        bars: [
          { label: 'Said no', value: 9, text: '9', tone: 'plain', on: 'Most' },
          { label: 'Booked', value: 4, text: '4', tone: 'plain', on: 'others' },
          { label: 'Call later', value: 1, text: '1', tone: 'down', on: 'said' },
        ],
      },
    },
    {
      say: 'But the price on that porch quote was only good for thirty days.',
      show: {
        kind: 'doc',
        source: 'Quote · October 5',
        title: 'Front porch and trim',
        text: '$2,400, paint included. This price is good for 30 days.',
        hl: 'good for 30 days.',
        on: 'good',
      },
      tone: 'ink',
      drop: 'thirty',
    },
    {
      say: 'Haven wrote the note, and left the price to the owner.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Junior',
        updates: [
          { time: 'Mon 9:05', text: 'The note is written.', status: 'done', on: 'wrote' },
          { time: 'Mon 9:06', text: 'Same $2,400, or a new price?', status: 'needs-you', on: 'price' },
        ],
      },
    },
    {
      say: 'The owner kept the old price. The note goes out the first Monday in January.',
      show: {
        kind: 'chat',
        where: 'Haven · Monday',
        messages: [
          { who: 'The owner', text: 'Keep it at $2,400. They asked nicely.', on: 'kept' },
          { who: 'Haven', agent: true, text: 'It’s set for January 4. I’ll tell you what they say.', on: 'goes' },
        ],
      },
    },
    {
      say: 'Who told you to call later?',
      show: { kind: 'title', text: 'Who told you to call later?', hl: 'call later?' },
      tone: 'marker',
    },
    {
      say: 'Get Haven on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Haven on your team.', hl: 'Haven' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A customer said to call after New Year’s. That was in October.',
    more: 'An example: a two-person house painting company. Haven, the customer success and sales worker on Chief’s AI team, read the fall’s fourteen quotes and found the one that asked for a call later. The nine that said no were left alone. The old price was only good for thirty days, so Haven asked the owner, who kept it. The note is set for January 4.',
    ask: 'Get Haven on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person house painting company.\n\nNobody had written it down. Haven, their AI employee for customers and sales, found it while reading the fall’s fourteen quotes. Four had booked and nine had said no. Haven doesn’t chase a no, so those nine were left alone.\n\nThe last one was a porch, quoted at $2,400, and that price was only good for thirty days. Haven wrote the note and asked the owner: the same price, or a new one?\n\nThe owner kept it. The note goes out January 4, when the customer asked to hear back.\n\nSee how Haven follows up:',
    x: 'An example: Haven found it in a painting company’s old quotes. The nine who said no were left alone. The old price had run out, so Haven asked the owner, who kept it. The note goes out January 4.',
    tags: ['smallbusiness', 'housepainting', 'followup'],
  },
}
