import type { ReelSpec } from '../engine/types'

// Staffing: Chief as a staffing agency, for a made-up two-person massage studio (an example). The
// studio sold eighty gift cards for Christmas and January's calendar is nearly empty. On the setup
// call the owner told us, and we staffed Mercury (head of marketing, Marketing) as a Junior: Mercury
// shows the owner before anything goes out. Fifty buyers left an email address and the rest paid at
// the counter. The owner approves one email. Reaching the others could cost money, so Mercury asks:
// a paid ad or a free sign? From the homepage (we staff your team, set each level, watch the first week
// with you) and Mercury's lines in VOICE.md (the planner; never spends money without your yes). The
// studio, the cards, the bookings and the prices are the example's, not results.
//
// The story in four lines:
//   Hook: a studio sold eighty gift cards for Christmas; January's calendar is nearly empty.
//   Open loop: we staffed Mercury, who found that only fifty buyers could be emailed.
//   Turn (drop): an ad for the rest would cost money, so Mercury asked the owner first.
//   What changed: the email is out, the sign is up, and January went from 6 bookings to 14.
//
// Mercury's first staffing reel. Keeps a clock and customers in the hook and the December 21 review
// (the owner's concrete choice, the limit kept). New on purpose: the hook is good news, a sale, with the
// trouble behind it; nobody has complained or asked for anything. Not mercury-trial-emails (what new
// trials hear next) or mercury-opens-not-quotes (an offer nobody answered).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'A massage studio sold eighty gift cards for Christmas. January’s calendar is nearly empty.',
      show: {
        kind: 'count',
        head: 'Gift cards sold',
        to: 80,
        on: 'eighty',
        slam: { text: 'January: 6 booked', on: 'nearly' },
      },
    },
    {
      say: 'An example: a two-person studio.',
      show: { kind: 'title', text: 'An example: a two-person massage studio.', hl: 'massage studio.' },
    },
    {
      say: 'The owner told us on the setup call. We staffed Mercury, as a Junior.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        level: 'Junior',
        updates: [{ time: 'Mon 9:00', text: 'I’m on January. You’ll see everything before it goes out.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Mercury checked the sales. Fifty buyers left an email address. The rest paid at the counter.',
      show: {
        kind: 'bars',
        head: '80 buyers',
        bars: [
          { label: 'Left an email', value: 50, text: '50', tone: 'plain', on: 'Fifty' },
          { label: 'Paid at the counter', value: 30, text: '30', tone: 'up', on: 'rest' },
        ],
      },
    },
    {
      say: 'Mercury wrote those buyers a short reminder. The owner read it and said send.',
      show: {
        kind: 'approve',
        label: 'Email · 50 buyers',
        title: 'Gift booked yet?',
        body: 'January weekdays are open.',
        yes: 'Send it',
        result: 'Sent Monday at 2:00.',
        on: 'read',
      },
    },
    {
      say: 'An ad could reach the rest, but it costs money. So Mercury asked the owner first.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        level: 'Junior',
        updates: [
          { time: 'Mon 2:10', text: 'No email for the other 30.', status: 'done', on: 'reach' },
          { time: 'Mon 2:11', text: 'A $60 ad, or a free sign at the desk?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The owner picked the sign. We watched the first week with them.',
      show: {
        kind: 'chat',
        where: 'Mercury · that week',
        messages: [
          { who: 'The owner', text: 'The sign. Save the $60.', on: 'picked' },
          { who: 'Mercury', agent: true, text: 'The sign is up. January is at 14 bookings.', on: 'watched' },
        ],
      },
    },
    {
      say: 'What’s your plan for January?',
      show: { kind: 'title', text: 'What’s your plan for January?', hl: 'January?' },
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
    opening: 'A massage studio sold eighty gift cards for Christmas. January’s calendar is nearly empty.',
    more: 'An example: a two-person massage studio. On the setup call we staffed Mercury, the head of marketing on Chief’s AI team, as a Junior. Mercury wrote a reminder to the fifty buyers who left an email, and the owner approved it. An ad for the rest would cost money, so Mercury asked first. The owner picked a free sign.',
    ask: 'Tell us what January looks like for your business, on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a two-person massage studio. On the free setup call, the owner told us about January. We staffed Mercury, the head of marketing, as a Junior: Mercury shows the owner before anything goes out.\n\nFifty of the buyers had left an email address. Mercury wrote them a short reminder, and the owner read it and said send.\n\nThe other thirty had paid at the counter. An ad might reach them, but Mercury doesn’t spend money without a yes. A $60 ad, or a free sign at the desk? The owner picked the sign.\n\nTell us what your January looks like, on a free 30-minute call:',
    x: 'An example: we staffed Mercury there. Fifty buyers got a reminder the owner approved. An ad for the rest cost money, so Mercury asked first. The owner picked a free sign.',
    tags: ['smallbusiness', 'giftcards', 'massagestudio'],
  },
}
