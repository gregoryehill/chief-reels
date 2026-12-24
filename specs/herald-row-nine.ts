import type { ReelSpec } from '../engine/types'

// Job story: Herald (community manager, Customers) for a made-up small knitting channel (an example).
// Sixty knitters start the same pattern tonight, and one comment near the bottom says row nine is
// wrong. Herald, a Senior on comments, reads them all, leaves the complaint up, and finds other
// knitters with the same leftover stitches. The pattern is the host's, so Herald doesn't guess at a
// fix: fix it before seven, or move the start? The host finds the mistake, fixes the row and keeps the
// time. From Herald's lines in VOICE.md (the regular in your comments; never hides fair criticism;
// never argues in public). The channel, the knitters, the counts and the times are the example's, not
// results.
//
// The story in four lines:
//   Hook: sixty knitters start the same pattern tonight; one comment says row nine is wrong.
//   Open loop: Herald found it near the bottom, and others had the same leftover stitches.
//   Turn (drop): the pattern is the host's, so Herald left the call to them.
//   What changed: the row was fixed before the start, and the knitter who caught it was thanked.
//
// Keeps the customer-and-clock habit under test and the December 21 review (the owner's concrete
// choice). New on purpose: the hook is a single critical comment that turns out to be right, and the
// worker's job is noticing it. Herald's first job-story. Not herald-paused (the mistake was already
// known and the fact was pausing a worker) or herald-top-fan (a fan's question on a busy video).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Sixty knitters start the same pattern tonight. One comment says row nine is wrong.',
      show: {
        kind: 'doc',
        source: 'Comment 97 of 112',
        title: 'Tonight’s pattern',
        text: 'Row nine is off. Two stitches left over.',
        hl: 'Two stitches left over.',
        on: 'comment',
        slam: { text: 'Starts at 7:00', on: 'wrong' },
      },
    },
    {
      say: 'An example: a small knitting channel.',
      show: { kind: 'title', text: 'An example: a small knitting channel.', hl: 'knitting channel.' },
    },
    {
      say: 'Herald read every comment that afternoon, and found it near the bottom.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Senior',
        updates: [
          { time: '2:10', text: 'Read all 112. Answered 30 about yarn.', status: 'done', on: 'read' },
          { time: '2:14', text: 'Row nine may be off. I left that comment up.', status: 'done', on: 'found' },
        ],
      },
    },
    {
      say: 'Other knitters had the same leftover stitches.',
      show: {
        kind: 'chat',
        where: 'Comments · this afternoon',
        messages: [
          { who: 'A knitter', text: 'Same here. Two left over.', on: 'knitters' },
          { who: 'Another knitter', text: 'I thought it was me.', on: 'leftover' },
        ],
      },
    },
    {
      say: 'Herald didn’t guess at a fix. The pattern belongs to the host, so Herald asked them.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Senior',
        updates: [
          { time: '2:19', text: 'It’s your pattern, so I posted no fix.', status: 'done', on: 'guess' },
          { time: '2:20', text: 'Fix row nine before 7:00, or move the start?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The comment was right. The host fixed the row and kept the start time.',
      show: {
        kind: 'approve',
        label: 'Pattern · from the host',
        title: 'Row nine, corrected',
        body: 'We still start at 7:00.',
        yes: 'Post the fix',
        result: 'Posted at 5:30.',
        on: 'fixed',
      },
    },
    {
      say: 'Herald pinned the fix and thanked the knitter who caught it. That night, they all started together.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Senior',
        updates: [
          { time: '5:32', text: 'Pinned the new row nine.', status: 'posted', on: 'pinned' },
          { time: '5:35', text: 'Thanked the knitter who caught it.', status: 'sent', on: 'thanked' },
        ],
      },
    },
    {
      say: 'What are your comments telling you?',
      show: { kind: 'title', text: 'What are your comments telling you?', hl: 'telling you?' },
      tone: 'marker',
    },
    {
      say: 'Get Herald on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Herald on your team.', hl: 'Herald' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Sixty knitters start the same pattern tonight. One comment says row nine is wrong.',
    more: 'An example: a small knitting channel. Herald, the community manager on Chief’s AI team, read all 112 comments, left the complaint up and found others with the same leftover stitches. Whether to fix the pattern or move the start was the host’s call. The host fixed it before seven.',
    ask: 'Get Herald on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small knitting channel with 112 comments under tonight’s pattern.\n\nHerald, their AI employee for the community, read them all. The complaint was near the bottom, and two more knitters had the same leftover stitches. Herald left it up and didn’t guess at a fix.\n\nThe pattern belongs to the host, so Herald asked: fix it before seven, or move the start? The host found the mistake, fixed the row and kept the time. Herald pinned the correction and thanked the knitter who caught it.\n\nTell us who reads your comments today, on a free 30-minute setup call:',
    x: 'An example: Herald read all 112 comments, found others with the same problem and asked the host: fix it, or move the start? The host fixed the row in time.',
    tags: ['creators', 'knitting', 'communitymanager'],
  },
}
