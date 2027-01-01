import type { ReelSpec } from '../engine/types'

// Job story: Weaver (design and websites, Projects & engineering) for a made-up small hair salon (an
// example). On New Year's Day a customer books a haircut with Dana, who left the salon on December 19.
// Weaver finds Dana in three places on the website and gets the new pages ready. The turn: three more
// customers had already booked Dana, so taking a name off a page doesn't settle it. Weaver, a Junior,
// shows the owner the pages and asks: offer all four Priya at the same time, or a new day? The owner
// picks Priya. Beacon (customer support) writes to the four; three say yes and one hasn't answered,
// and the reel says so. From Weaver's and Beacon's lines in VOICE.md (the eye for detail; a handoff
// across the crew) and the homepage's Junior level (shows you before it goes out). The salon, Dana,
// Priya, the customers and the dates are the example's, not results.
//
// The story in four lines:
//   Hook: a customer booked a haircut with Dana, and Dana left the salon in December.
//   Open loop: Dana was still on the website, in three places.
//   Turn (drop): three more customers had booked Dana too.
//   What changed: the website shows who works there now, and three of the four kept their time.
//
// Keeps a customer in the hook and the December 28 review (the owner's concrete choice, the unknown
// left unknown). New on purpose: the cause is a person who left, and the end is not tidy (one customer
// still hasn't answered). Not gauge-old-address (an old address on a listing) or weaver-menu-junior
// (a soup still on the menu).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A customer booked a haircut with Dana. Dana left the salon in December.',
      show: {
        kind: 'timeline',
        from: { label: 'December 19', sub: 'Dana’s last day' },
        to: { label: 'January 1', sub: 'booked with Dana' },
        count: 13,
        unit: 'days',
        slam: { text: 'Dana left', on: 'left' },
      },
    },
    {
      say: 'An example: a small hair salon. Weaver looks after the website.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        head: 'An example: a small hair salon',
        hl: 'hair salon',
        level: 'Junior',
        updates: [{ time: 'Sat 8:10', text: 'Looking for Dana on every page.', on: 'Weaver' }],
      },
    },
    {
      say: 'Dana was still on the booking page, the price list and the team photo.',
      show: {
        kind: 'missing',
        head: 'Where Dana still was',
        mark: 'cross',
        items: [
          { label: 'Booking page', on: 'booking' },
          { label: 'Price list', on: 'price' },
          { label: 'Team photo', on: 'team' },
        ],
      },
    },
    {
      say: 'And three more customers had booked Dana too.',
      show: { kind: 'count', head: 'Booked with Dana', from: 1, to: 4, line: 'customers, all for next week', tone: 'up', on: 'three' },
      tone: 'ink',
      drop: 'three',
    },
    {
      say: 'Weaver got new pages ready, and asked the owner: offer them Priya, or a new day?',
      show: {
        kind: 'worker',
        who: 'Weaver',
        level: 'Junior',
        updates: [
          { time: 'Sat 8:50', text: 'New pages are ready. Not live yet.', status: 'done', on: 'pages' },
          { time: 'Sat 8:52', text: 'Offer all four Priya, or a new day?', status: 'needs-you', on: 'offer' },
        ],
      },
    },
    {
      say: 'The owner picked Priya, at the same times. Then the pages went live.',
      show: {
        kind: 'approve',
        label: 'Website · for the owner',
        title: 'Take Dana off 3 pages',
        body: 'Offer all four customers Priya, same time.',
        yes: 'Go ahead',
        no: 'Not yet',
        result: 'Live Saturday at 9:15.',
        on: 'picked',
      },
    },
    {
      say: 'Beacon wrote to all four. Three said yes, and the last hasn’t answered yet.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        updates: [
          { time: 'Sat 9:20', text: 'Wrote to all four customers.', status: 'sent', on: 'wrote' },
          { time: 'Sat 2:00', text: 'Three said yes to Priya. No answer from one.', status: 'done', on: 'said' },
        ],
      },
    },
    {
      say: 'Who’s still on your website?',
      show: { kind: 'title', text: 'Who’s still on your website?', hl: 'your website?' },
      tone: 'marker',
    },
    {
      say: 'Get Weaver on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Weaver on your team.', hl: 'Weaver' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A customer booked a haircut with Dana. Dana left the salon in December.',
    more: 'An example: a small hair salon. Dana was still in three places on the website, and four customers had booked. Weaver, the design and websites worker on Chief’s AI team, got the new pages ready and asked the owner: offer them Priya, or a new day? The owner picked Priya. Three said yes, and one hasn’t answered yet.',
    ask: 'Get Weaver on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small hair salon, where the website hadn’t caught up.\n\nWeaver, their AI employee for design and websites, found Dana on the booking page, the price list and the team photo. Three more customers had already booked with Dana too.\n\nWeaver is a Junior there, so nothing goes live before the owner sees it. The new pages were ready before nine, with one choice left for the owner: offer all four customers Priya at the same time, or a new day?\n\nThe owner picked Priya. Beacon, who answers their customers, wrote to all four. Three said yes. One hasn’t answered yet.\n\nMeet the team:',
    x: 'An example: three more customers had booked Dana too. Weaver got the new pages ready and asked the owner: offer them Priya, or a new day? The owner picked Priya. Three said yes. One hasn’t answered yet.',
    tags: ['smallbusiness', 'hairsalon', 'website'],
  },
}
