import type { ReelSpec } from '../engine/types'

// Product-fact: the team keeps going nights and weekends, so customers hear back when you're off
// (the homepage). Haven (customer success & sales, Customers) for a two-person wedding photo studio,
// a new example, plainly made up. On Saturday night, with both owners shooting a wedding, a couple
// asked whether their date was free; they were choosing a photographer by Monday. Haven, a Senior on
// first replies, checked the owners' calendar and wrote back that night with the date open and the
// studio's packages. On Sunday the couple asked for a smaller package for less. Haven doesn't set
// prices or discount without asking (VOICE.md), so that one waited for the owners. On Monday morning
// the owners set the price and the couple booked a call. The studio, the couple and the dates are
// the example's, not results.
//
// The story in four lines:
//   Hook: a couple asked Saturday night if their date was free; they'd choose by Monday.
//   Open loop: both owners were shooting a wedding; Haven wrote back that night.
//   Turn (drop): a smaller package for less is a price, so it waited for the owners.
//   What changed: the owners set it Monday at nine, and the couple booked a call.
//
// Follows the working default (customers and a clock in the hook) and the weekly review (one labeled
// job, a named worker, the owner's one decision). New on purpose: a new example business (a wedding
// photo studio) and the first reel on the homepage's nights-and-weekends line. Haven (a top-third
// star) last starred December 11; Customers last starred December 14.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/customer-follow-ups',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'A couple asked Saturday night if their wedding date was free. They’d choose by Monday.',
      show: {
        kind: 'chat',
        where: 'Studio inbox · Saturday 9:40 pm',
        messages: [{ who: 'A couple', text: 'Are you free on June 6? We’re choosing a photographer by Monday.', on: 'asked' }],
      },
    },
    {
      say: 'An example: a two-person wedding photo studio, out shooting a wedding.',
      show: { kind: 'title', text: 'An example: a two-person wedding photo studio.', hl: 'photo studio.' },
    },
    {
      say: 'Haven, their sales worker, checked the calendar and wrote back that night.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Senior',
        updates: [{ time: 'Sat 9:52 pm', text: 'June 6 is open on your calendar. Sent them your packages.', status: 'sent', on: 'wrote' }],
      },
    },
    {
      say: 'On Chief, the team keeps going nights and weekends, so customers hear back.',
      show: { kind: 'title', text: 'The team keeps going nights and weekends.', hl: 'nights and weekends.' },
      tone: 'ink',
    },
    {
      say: 'Sunday, they asked for a smaller package, for less.',
      show: {
        kind: 'chat',
        where: 'Studio inbox · Sunday 10:15',
        messages: [{ who: 'A couple', text: 'Could you do a smaller package for less?', on: 'smaller' }],
      },
    },
    {
      say: 'Haven doesn’t set prices. That one waited for the owners.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Senior',
        updates: [{ time: 'Sun 10:20', text: 'They asked for a lower price. Prices are yours, so this one waits for you.', status: 'needs-you', on: 'waited' }],
      },
      tone: 'paper',
      drop: 'waited',
    },
    {
      say: 'Monday at nine, the owners set a price. The couple booked a call.',
      show: {
        kind: 'chat',
        where: 'Studio inbox · Monday 9:30',
        messages: [{ who: 'A couple', text: 'That works for us. We booked a call for Tuesday.', on: 'booked' }],
      },
    },
    {
      say: 'Who writes back on your weekends?',
      show: { kind: 'title', text: 'Who writes back on your weekends?', hl: 'your weekends?' },
      tone: 'marker',
    },
    {
      say: 'Get Haven on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Haven on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A couple asked Saturday night if their wedding date was free. They’d choose by Monday.',
    more: 'An example: a two-person wedding photo studio, both owners out shooting a wedding. Haven, the sales worker on Chief’s AI team, checked the calendar and wrote back that night. The couple’s ask for a lower price waited for the owners.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person wedding photo studio. Both owners were out shooting a wedding.\n\nHaven, their AI employee for sales, checked the calendar that night, saw the date was open, and sent the couple the studio’s packages.\n\nOn Sunday the couple asked for a smaller package for less. Haven doesn’t set prices, so that one waited. On Monday at nine the owners set it, and the couple booked a call.\n\nYour team keeps going nights and weekends, so customers hear back when you’re off. We set it up with you on a free 30-minute call:',
    x: 'An example: Haven checked a photo studio’s calendar and wrote back that night. The couple’s ask for a lower price waited for the owners, who set it Monday at nine.',
    tags: ['weddings', 'smallbusiness', 'photography'],
  },
}
