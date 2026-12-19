import type { ReelSpec } from '../engine/types'

// Product-fact: everything the workers do is written down. Compass (project manager, Projects &
// engineering) keeps the record for the homepage's one-person consulting firm (an example). A client
// asks why the launch date moved, twenty minutes before a call. Compass pulls the record: three
// changes, each with who asked, who said yes and when. The turn: the last move was for the pricing
// page the client asked for on November 28. The owner's one decision: keep the 19th with the page, or
// drop the page for the old date. The owner keeps the 19th and sends the record before the call. The
// firm, the client, the dates and the counts are the example's, not results.
//
// The story in four lines:
//   Hook: a client asked why the launch date moved; the call was in twenty minutes.
//   Open loop: Compass pulled the record: every change, who asked, who said yes, when.
//   Turn (drop): the move was for the pricing page the client asked for; keep the 19th? The owner's.
//   What changed: the owner kept the 19th and sent the record; the call took five minutes.
//
// Follows the working default (a client and a clock in the hook) and the December 14 consulting-firm
// hint; the weekly review's ask (one labeled job ending on the owner's one choice). Product-fact is the
// thinnest of the written arms this week (last on December 15). Compass hasn't starred since December
// 14 and doesn't follow Weaver's team's story (a new job: the project record). Opens on the client's
// `chat`. Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'A client asked why the launch date moved. The call was in twenty minutes.',
      show: {
        kind: 'chat',
        where: 'Client email · Thursday 2:40',
        messages: [{ who: 'A client', text: 'Why did the launch move to the 19th? Talk at 3.', on: 'moved' }],
      },
    },
    {
      say: 'An example: a one-person consulting firm. Compass, their project manager, pulled the record.',
      show: {
        kind: 'worker',
        who: 'Compass',
        head: 'An example: a consulting firm',
        hl: 'consulting firm',
        updates: [{ time: 'Thu 2:42', text: 'Pulled every change to the launch date.', status: 'done', on: 'pulled' }],
      },
    },
    {
      say: 'Everything Compass does is written down. Who asked, who said yes, and when.',
      show: {
        kind: 'doc',
        source: 'Project record',
        title: 'Launch date changes',
        text: 'Nov 28: client asked for a pricing page. Dec 2: owner said yes to two more days.',
        hl: 'client asked for a pricing page.',
        on: 'written',
      },
    },
    {
      say: 'Three changes, each with a name and a date.',
      show: { kind: 'count', head: 'Changes to the launch date', from: 0, to: 3, line: 'each with who and when', tone: 'plain', on: 'Three' },
    },
    {
      say: 'The last move was for the pricing page the client asked for. Keeping the date was the owner’s call.',
      show: {
        kind: 'worker',
        who: 'Compass',
        updates: [{ time: 'Thu 2:45', text: 'Moved for the pricing page they asked for. Keep the 19th?', status: 'needs-you', on: 'pricing' }],
      },
      tone: 'ink',
      drop: 'pricing',
    },
    {
      say: 'The owner kept the nineteenth and sent the record before the call.',
      show: {
        kind: 'approve',
        label: 'Compass · for the owner',
        title: 'Launch stays the 19th, with the pricing page',
        yes: 'Approve',
        result: 'Record sent at 2:50.',
        on: 'kept',
      },
    },
    {
      say: 'The call took five minutes.',
      show: {
        kind: 'chat',
        where: 'Client email · Thursday 2:55',
        messages: [{ who: 'A client', text: 'Right, the pricing page. The 19th works.', on: 'five' }],
      },
    },
    {
      say: 'Why did your last date move?',
      show: { kind: 'title', text: 'Why did your last date move?', hl: 'date move?' },
      tone: 'marker',
    },
    {
      say: 'Get Compass on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Compass on your team.', hl: 'Compass' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A client asked why the launch date moved. The call was in twenty minutes.',
    more: 'An example: a one-person consulting firm. Everything Compass, the project manager on Chief’s AI team, does is written down: who asked, who said yes, and when. The last move was for a page the client asked for, and keeping the date was the owner’s call.',
    ask: 'Get Compass on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a one-person consulting firm, with a client call at three and a launch date that had moved.\n\nCompass, their AI employee for projects, pulled the record. Everything Compass does is written down: three changes to the date, each with who asked, who said yes, and when.\n\nThe last move was for a pricing page the client had asked for on November 28. Whether to keep the new date or drop the page was the owner’s call. The owner kept the date and sent the record before the call, which took five minutes.\n\nWe staff your team with you on a free 30-minute setup call:',
    x: 'An example: Compass pulled a consulting firm’s project record. Three changes to the launch date, each with who asked and who said yes. Keeping the new date stayed the owner’s call.',
    tags: ['consulting', 'smallbusiness', 'projectmanagement'],
  },
}
