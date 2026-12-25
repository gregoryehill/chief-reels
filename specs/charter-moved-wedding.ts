import type { ReelSpec } from '../engine/types'

// Job story: Charter (legal, Operations) for a made-up wedding photographer who works alone (an
// example). A couple moves their wedding and wants the deposit back by Monday. Charter, a Trainee,
// reads the photographer's own contract: it covers canceling and says nothing about moving a date.
// Charter doesn't guess what that means and leaves the choice to the photographer, who holds the
// deposit for the new date. The missing line goes to a lawyer. From Charter's lines in VOICE.md
// (reads the fine print; flags what needs a real lawyer; never gives a final legal opinion) and the
// homepage's levels (Trainee: runs everything by you). The photographer, the couple, the contract and
// the dates are the example's, not results.
//
// The story in four lines:
//   Hook: a couple moved their wedding; they want their deposit back by Monday.
//   Open loop: the contract covers canceling, and this couple hadn't canceled.
//   Turn (drop): it says nothing about moving a date, so Charter asked the photographer.
//   What changed: the couple has a new date and an answer, and the missing line is with a lawyer.
//
// Keeps the customer-and-clock habit under test and the December 21 review (the owner's concrete
// choice, an unknown kept unknown). New on purpose: the contract is the business's own and what matters
// is what it leaves out; every earlier Charter reel reads somebody else's contract or a renewal date.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A couple moved their wedding. They want their deposit back by Monday.',
      show: {
        kind: 'chat',
        where: 'Email · Thursday 1:40 pm',
        messages: [
          { who: 'The couple', text: 'We’re moving the wedding to spring.', on: 'couple' },
          { who: 'The couple', text: 'Can we get our deposit back by Monday?', on: 'deposit' },
        ],
      },
    },
    {
      say: 'An example: a wedding photographer who works alone.',
      show: { kind: 'title', text: 'An example: a wedding photographer who works alone.', hl: 'wedding photographer' },
    },
    {
      say: 'Charter, a Trainee, read the photographer’s own contract that afternoon.',
      show: {
        kind: 'worker',
        who: 'Charter',
        level: 'Trainee',
        updates: [
          { time: 'Thu 2:10', text: 'Read all four pages.', status: 'done', on: 'read' },
          { time: 'Thu 2:12', text: 'The deposit is on page 3.', status: 'done', on: 'contract' },
        ],
      },
    },
    {
      say: 'If a couple cancels, the deposit stays. But this couple hadn’t canceled.',
      show: {
        kind: 'doc',
        source: 'Contract · page 3',
        title: 'Deposit',
        text: 'If the client cancels, the deposit is not returned.',
        hl: 'cancels,',
        on: 'cancels',
        slam: { text: 'Moved, not canceled', on: 'hadn’t' },
      },
    },
    {
      say: 'The contract says nothing about moving a date. Charter didn’t guess, and asked the photographer.',
      show: {
        kind: 'worker',
        who: 'Charter',
        level: 'Trainee',
        updates: [
          { time: 'Thu 2:20', text: 'Moving a date isn’t covered. A lawyer can say what that means.', status: 'done', on: 'nothing' },
          { time: 'Thu 2:21', text: 'Return it, or hold it for the new date?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The photographer chose to hold it, and sent the reply Charter drafted.',
      show: {
        kind: 'approve',
        label: 'Reply · for the photographer',
        title: 'Deposit held',
        body: 'Good for your new date.',
        yes: 'Send it',
        result: 'Sent Thursday at 4:15.',
        on: 'sent',
      },
    },
    {
      say: 'The couple picked a Saturday in May. The missing line is going to a lawyer.',
      show: {
        kind: 'worker',
        who: 'Charter',
        level: 'Trainee',
        updates: [
          { time: 'Fri 9:30', text: 'They said yes, and picked May 8.', status: 'done', on: 'picked' },
          { time: 'Fri 9:40', text: 'Drafted a line on moved dates. Your lawyer should read it.', status: 'needs-you', on: 'missing' },
        ],
      },
    },
    {
      say: 'What does your contract leave out?',
      show: { kind: 'title', text: 'What does your contract leave out?', hl: 'leave out?' },
      tone: 'marker',
    },
    {
      say: 'Get Charter on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Charter on your team.', hl: 'Charter' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A couple moved their wedding. They want their deposit back by Monday.',
    more: 'An example: a wedding photographer who works alone. Charter, the legal worker on Chief’s AI team, read the photographer’s own contract. It covered canceling and said nothing about moving a date, so Charter asked instead of guessing. The photographer held the deposit for the new date, and a lawyer will check the missing line.',
    ask: 'Get Charter on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a wedding photographer who works alone.\n\nCharter, their AI employee for contracts, read the photographer’s own agreement that afternoon. If a couple cancels, the deposit stays. This couple hadn’t canceled, and the contract said nothing about moving a date.\n\nCharter is a Trainee there and doesn’t give a final legal opinion, so the choice went to the photographer: return the deposit, or hold it for the new date? The photographer held it, and the couple picked a Saturday in May.\n\nCharter also drafted the missing line, for a lawyer to read before it goes in the contract.\n\nTell us which paperwork waits on you, on a free 30-minute setup call:',
    x: 'An example: Charter read the photographer’s contract. It covered canceling, not moving a date. So Charter asked: return the deposit, or hold it? The photographer held it.',
    tags: ['smallbusiness', 'weddingphotographer', 'contracts'],
  },
}
