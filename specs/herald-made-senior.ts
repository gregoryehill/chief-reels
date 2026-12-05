import type { ReelSpec } from '../engine/types'

// Promotion: Herald (community manager, usually Senior) moves from Junior to Senior on restock
// questions in the comments, for the homepage's example business, a three-person ceramics shop. As a
// Junior every answer waited for the owner to read it, and customers waited with it; after two weeks
// of answers posted as written, the owner made Herald a Senior on restock questions. A complaint
// still goes to the owner (Herald never hides fair criticism). Names and numbers are the example's,
// not results. Follows the rule in LEARNED.md (customers waiting in the hook); opens on a `chat` of
// customers' comments, like forge-signin-fix.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Thirty customers asked when the blue mugs were back, and nobody answered for a day.',
      show: {
        kind: 'chat',
        where: 'Comments on the restock video',
        messages: [
          { who: 'A customer', text: 'When are the blue mugs back?', on: 'customers' },
          { who: 'Another customer', text: 'Still waiting to hear on the blue ones.', on: 'nobody' },
        ],
      },
    },
    {
      say: 'This is an example: a small ceramics shop, packing orders all week.',
      show: { kind: 'title', text: 'An example: a ceramics shop.', hl: 'ceramics shop.' },
    },
    {
      say: 'Herald was a Junior, so every answer waited for the owner to read it.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Junior',
        updates: [{ time: 'Mon 9:05', text: 'Drafted 30 answers. Ready for you to read.', status: 'needs-you', on: 'waited' }],
      },
    },
    {
      say: 'The owner looked back at her drafts. Fifty-eight of sixty went out unchanged.',
      show: { kind: 'count', head: 'Posted as Herald wrote them', from: 0, to: 58, suffix: ' of 60', line: 'two weeks of answers', tone: 'plain', on: 'Fifty' },
    },
    {
      say: 'So she made Herald a Senior on restock questions.',
      show: { kind: 'worker', who: 'Herald', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now customers hear back the same hour. A complaint still goes to her.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Senior',
        updates: [
          { time: 'Tue 11:20', text: 'Answered 41 restock questions. Blue mugs are back Friday.', status: 'posted', on: 'hear' },
          { time: 'Tue 11:24', text: 'One says a mug arrived cracked. That one’s yours.', status: 'needs-you', on: 'complaint' },
        ],
      },
    },
    {
      say: 'How long do your comments wait?',
      show: { kind: 'title', text: 'How long do your comments wait?', hl: 'wait?' },
      tone: 'marker',
    },
    {
      say: 'Get Herald on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Herald on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Thirty customers asked when the blue mugs were back, and nobody answered for a day.',
    more: 'An example: a three-person ceramics shop. Herald, the community manager on Chief’s AI team, earned Senior on restock questions after two weeks of answers posted as written. A complaint still goes to the owner.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'Thirty customers asked when the blue mugs were back, and nobody answered for a day.\n\nAn example: a three-person ceramics shop, packing orders all week. Herald, their AI employee for comments, was a Junior, so every answer waited for the owner to read it.\n\nThe owner looked back over two weeks of Herald’s answers. Fifty-eight of sixty had gone out unchanged. So she made Herald a Senior on restock questions: customers hear back the same hour now, and she hears after.\n\nA complaint still goes to her. We set up your team, and each worker’s level, with you on a free 30-minute call:',
    x: 'Thirty customers asked when the blue mugs were back, and nobody answered for a day. An example: after two weeks of answers posted as written, the owner made Herald a Senior on restock questions.',
    tags: ['smallbusiness', 'ceramics', 'community'],
  },
}
