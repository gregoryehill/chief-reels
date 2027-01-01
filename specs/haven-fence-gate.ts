import type { ReelSpec } from '../engine/types'

// Job story: Haven (customer success & sales, Customers) for a made-up two-person fence company (an
// example). A customer answered a $6,400 quote with "too much for us", and nobody wrote back for a
// week. Haven goes through the quote and finds the gate is $1,500 of it. Haven is a Junior and never
// discounts without asking, so the choice goes to the owner: keep the quote whole, or offer the fence
// now and the gate later? The owner picks the fence now. Nobody knows the gate's price in spring, and
// Haven tells the customer so. The customer says yes to the fence. From Haven's lines in VOICE.md
// (never lets a quote go cold; never pushes, discounts without asking or chases a no) and the
// homepage's "follows up on every lead". The company, the customer and the prices are the example's.
//
// The story in four lines:
//   Hook: a customer said the fence cost too much, and nobody wrote back for a week.
//   Open loop: the gate alone is $1,500 of the quote.
//   Turn (drop): keep the quote whole, or offer the fence now and the gate later? The owner decides.
//   What changed: the fence is booked, and the gate has a date to be asked about.
//
// Keeps a customer in the hook and the December 28 review (the owner's concrete choice, the unknown
// price left unknown). New on purpose: the hook is an objection to the price, and the answer is a
// smaller job, never a discount. Not haven-cold-quotes (quotes with no answer), haven-who-owes-reply (a
// revised quote owed) or scout-tune-up-price (a cheaper rival).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/customer-follow-ups',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A customer said the fence cost too much. Then nobody wrote back for a week.',
      show: {
        kind: 'doc',
        source: 'Email · Mon 7:30',
        title: 'Re: Your fence quote',
        text: 'Thanks, but $6,400 is too much for us.',
        hl: 'too much for us.',
        on: 'much',
        slam: { text: 'No reply for 7 days', on: 'nobody' },
      },
    },
    {
      say: 'An example: a two-person fence company. Haven follows up on quotes.',
      show: {
        kind: 'worker',
        who: 'Haven',
        head: 'An example: a two-person fence company',
        hl: 'fence company',
        level: 'Junior',
        updates: [{ time: 'Mon 8:05', text: 'This one never got an answer.', on: 'Haven' }],
      },
    },
    {
      say: 'Haven went through the quote. The gate was fifteen hundred dollars.',
      show: {
        kind: 'bars',
        head: 'What’s in the quote',
        hl: 'the quote',
        bars: [
          { label: 'Fence', value: 4900, text: '$4,900', on: 'quote' },
          { label: 'Gate', value: 1500, text: '$1,500', on: 'gate' },
        ],
      },
    },
    {
      say: 'So Haven asked the owner: the whole quote, or the fence now and the gate later?',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Junior',
        updates: [
          { time: 'Mon 8:20', text: 'Wrote the reply. Not sent yet.', status: 'done', on: 'asked' },
          { time: 'Mon 8:21', text: 'Whole quote, or fence now and gate later?', status: 'needs-you', on: 'fence' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'Fence now, the owner said. What the gate costs in spring, nobody knows yet.',
      show: {
        kind: 'approve',
        label: 'Reply · for the owner',
        title: 'Offer the fence now',
        body: 'Fence, $4,900. Gate later, price not set.',
        yes: 'Send it',
        no: 'Not yet',
        result: 'Sent Monday at 9:10.',
        on: 'said',
      },
    },
    {
      say: 'Haven told the customer that. By lunch, they said yes.',
      show: {
        kind: 'chat',
        where: 'Email · Monday',
        messages: [
          { who: 'Haven', agent: true, text: 'We can build the fence now. The gate’s spring price isn’t set yet.', on: 'told' },
          { who: 'The customer', text: 'Yes to the fence. Ask us about the gate in April.', on: 'yes' },
        ],
      },
    },
    {
      say: 'The fence is booked. Haven asks about the gate in April.',
      show: {
        kind: 'worker',
        who: 'Haven',
        updates: [
          { time: 'Mon 12:15', text: 'Fence booked, $4,900.', status: 'done', on: 'booked' },
          { time: 'April', text: 'Ask about the gate.', status: 'scheduled', on: 'asks' },
        ],
      },
    },
    {
      say: 'Which quote never got an answer?',
      show: { kind: 'title', text: 'Which quote never got an answer?', hl: 'an answer?' },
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
    opening: 'A customer said the fence cost too much. Then nobody wrote back for a week.',
    more: 'An example: a two-person fence company. Haven, the customer success and sales worker on Chief’s AI team, went through the quote and saw that the gate was $1,500 of it. Haven asked the owner: keep the quote whole, or offer the fence now and the gate later? The owner picked the fence now, and the customer said yes.',
    ask: 'Get Haven on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person fence company, with a $6,400 quote and a customer who couldn’t spend that much.\n\nHaven, their AI employee for customer success and sales, went through the quote. The gate alone was $1,500.\n\nHaven is a Junior there and never changes an offer without asking. So the reply was written, and the owner had one choice: keep the quote whole, or offer the fence now and the gate later?\n\nThe owner picked the fence now. Nobody knows yet what the gate will cost in spring, and Haven told the customer so. They said yes to the fence by lunch and asked to hear about the gate in April.\n\nSee how Haven follows up:',
    x: 'An example: Haven saw the gate was $1,500 of the quote and asked the owner: keep it whole, or offer the fence now and the gate later? The owner picked the fence. The customer said yes.',
    tags: ['smallbusiness', 'contractors', 'sales'],
  },
}
