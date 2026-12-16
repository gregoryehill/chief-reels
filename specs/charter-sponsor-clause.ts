import type { ReelSpec } from '../engine/types'

// Job-story: Charter (legal, Operations) reads a sponsor's contract for the homepage's example
// one-host cooking channel. A pan brand wants a sponsored video live by Thursday. Page 6 says the
// host can't feature any other cookware brand for twelve months, and the host already promised a
// knife maker a video in January. Charter flags it and signs nothing (Charter never gives a final
// legal opinion or signs anything). The owner's one decision: ask the brand to narrow the line to
// pans, for three months. The brand says yes, the video goes live Thursday and January's video
// stays on. From Charter's lines in VOICE.md (careful, plain-spoken, reads the fine print) and the
// weekly review (one labeled job ending on an owner's choice; keep the limits in what's said). The
// channel, the brands, the pages and the days are the example's, not results.
//
// The story in four lines:
//   Hook: a pan brand wants a sponsored video by Thursday; the contract came Monday.
//   Open loop: page 6 bars every other cookware brand for a year, and January's knife video is promised.
//   Turn (drop): the host asks for pans only, for three months.
//   What changed: the brand said yes, the video went live Thursday, and January's video is still on.
//
// Follows the working default (a customer and a clock in the hook) and the weekly review's ask. The
// creator example (the one-host cooking channel) is back in rotation, as the playbook asks; the
// consulting-firm hint has three reels on the shelf still unmeasured. Not charter-unread-pages's
// story (unreadable pages) or opening order: Charter is on screen by beat 2 and the clause is a
// conflict with a promise already made. Charter last starred December 8.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A pan brand wants a sponsored video by Thursday. The contract came Monday.',
      show: {
        kind: 'chat',
        where: 'Sponsor email · Monday',
        messages: [{ who: 'The pan brand', text: 'Contract attached. Can the video go live Thursday?', on: 'sponsored' }],
      },
    },
    {
      say: 'An example: a cooking channel with one host. Charter read all nine pages.',
      show: {
        kind: 'worker',
        who: 'Charter',
        head: 'An example: a cooking channel',
        hl: 'cooking channel',
        level: 'Trainee',
        updates: [{ time: 'Mon 2:10', text: 'Read all 9 pages. One line on page 6 needs you.', status: 'needs-you', on: 'nine' }],
      },
    },
    {
      say: 'Page six. No other cookware brand on the channel for a whole year.',
      show: {
        kind: 'doc',
        source: 'Contract · page 6',
        title: 'Other brands',
        text: 'Host will feature no other cookware brand for twelve months.',
        hl: 'no other cookware brand',
        on: 'other',
      },
    },
    {
      say: 'But the host already promised a knife maker a video in January.',
      show: {
        kind: 'chat',
        where: 'Knife maker email · November',
        messages: [{ who: 'The knife maker', text: 'Looking forward to the January video.', on: 'knife' }],
      },
    },
    {
      say: 'Charter flagged it. Signing stays with the host.',
      show: { kind: 'quote', text: 'Page 6 clashes with January. Signing is your call.', hl: 'your call.', who: 'Charter, legal' },
    },
    {
      say: 'So the host asked for pans only, for three months.',
      show: {
        kind: 'approve',
        label: 'Reply · to the pan brand',
        title: 'Can page 6 cover pans only, for 3 months?',
        yes: 'Send',
        no: 'Edit',
        result: 'Sent',
        on: 'pans',
      },
      tone: 'ink',
      drop: 'pans',
    },
    {
      say: 'The brand said yes. It went live Thursday, and January’s still on.',
      show: { kind: 'board', title: 'Pan brand sponsorship', who: 'Charter', steps: ['Asked', 'Signed', 'Live'], from: 0, on: ['yes', 'live'] },
    },
    {
      say: 'Who reads your sponsor contracts?',
      show: { kind: 'title', text: 'Who reads your sponsor contracts?', hl: 'sponsor contracts?' },
      tone: 'marker',
    },
    {
      say: 'Get Charter on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Charter on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A pan brand wants a sponsored video by Thursday. The contract came Monday.',
    more: 'An example: a one-host cooking channel. Charter, the legal worker on Chief’s AI team, read all nine pages and flagged page 6: no other cookware brand for a year, with a knife maker’s video already promised for January. Charter signs nothing; the host asked for pans only, for three months.',
    ask: 'Meet the team and book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a one-host cooking channel. Charter, their AI employee for legal reading, read all nine pages the same afternoon.\n\nPage 6 said the host couldn’t feature any other cookware brand for twelve months. The host had already promised a knife maker a video in January. Charter flagged the clash and left the signing with the host.\n\nThe host made one call: ask the brand to cover pans only, for three months. The brand said yes. The video went live Thursday, and January’s video is still on.\n\nWe staff your team, and set each worker’s level, with you on a free 30-minute setup call:',
    x: 'An example: Charter read a cooking channel’s sponsor contract and flagged page 6, no other cookware brand for a year, with a January video already promised. The host asked for pans only, for three months.',
    tags: ['creators', 'sponsorships', 'smallbusiness'],
  },
}
