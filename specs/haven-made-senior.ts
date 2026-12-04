import type { ReelSpec } from '../engine/types'

// Promotion: Haven (customer success & sales, usually Junior) moves to Senior on quote follow-ups
// for a made-up example business, a two-person landscaping company. As a Junior every follow-up
// waited for the owner to read it, and customers waited with it; after a month of drafts sent as
// written, the owner made Haven a Senior on follow-ups, so they go out the same day and the owner
// hears after. A discount still goes to the owner (Haven never discounts without asking). Names and
// numbers are the example's, not results. Tests the hint in LEARNED.md (a customer waiting in the
// hook). Experiment: the first C2 reel to open on a `quote` card (Haven's own words).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/customer-follow-ups',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Three customers were ready to hire, and nobody followed up for a week.',
      show: { kind: 'quote', text: 'Three follow-ups drafted Monday. All three still need your OK.', hl: 'still need your OK.', who: 'Haven · Customer success & sales' },
    },
    {
      say: 'An example: a small landscaping company, out on jobs all day.',
      show: { kind: 'title', text: 'An example: a landscaping company.', hl: 'landscaping company.' },
    },
    {
      say: 'Haven was a Junior, so every follow-up waited for the owner to read it.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Junior',
        updates: [{ time: 'Mon 9:10', text: 'Drafted 3 follow-ups. Ready for you to read.', status: 'needs-you', on: 'waited' }],
      },
    },
    {
      say: 'By Friday, a customer had booked someone else.',
      show: { kind: 'missing', head: 'Follow-ups sent this week', items: [{ label: 'Patio job', on: 'Friday' }, { label: 'Fence job', on: 'customer' }, { label: 'Spring cleanup', on: 'booked' }], mark: 'cross' },
    },
    {
      say: 'The owner went back over a month of drafts. Twenty-eight of thirty went out word for word.',
      show: { kind: 'count', head: 'Sent as Haven wrote them', from: 0, to: 28, suffix: ' of 30', line: 'a month of follow-ups', tone: 'plain', on: 'Twenty' },
    },
    {
      say: 'So the owner made Haven a Senior on follow-ups.',
      show: { kind: 'worker', who: 'Haven', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now they go out the same day. A discount still goes to the owner.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Senior',
        updates: [
          { time: 'Tue 4:30', text: 'Followed up both patio quotes. One wants to start in April.', status: 'sent', on: 'same' },
          { time: 'Tue 4:32', text: 'The fence job asked for 10% off. That one’s yours.', status: 'needs-you', on: 'discount' },
        ],
      },
    },
    {
      say: 'How long do your quotes wait?',
      show: { kind: 'title', text: 'How long do your quotes wait?', hl: 'wait?' },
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
    opening: 'Three customers were ready to hire, and nobody followed up for a week.',
    more: 'An example: a two-person landscaping company. Haven, the follow-up worker on Chief’s AI team, earned Senior on follow-ups after a month of drafts sent as written. A discount still goes to the owner.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'Three customers were ready to hire, and nobody followed up for a week.\n\nAn example: a two-person landscaping company, out on jobs all day. Haven, their AI employee for follow-ups, was a Junior, so every follow-up waited for the owner to read it. By Friday one of those customers had booked someone else.\n\nThe owner went back over a month of Haven’s drafts. Twenty-eight of thirty had gone out word for word. So the owner made Haven a Senior on follow-ups: they go out the same day now, and the owner hears after.\n\nA discount still goes to the owner. We set up your team, and each worker’s level, with you on a free 30-minute call:',
    x: 'Three customers were ready to hire, and nobody followed up for a week. An example: after a month of drafts sent as written, the owner made Haven a Senior on follow-ups. Discounts still go to the owner.',
    tags: ['smallbusiness', 'sales', 'landscaping'],
  },
}
