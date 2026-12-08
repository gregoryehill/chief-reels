import type { ReelSpec } from '../engine/types'

// Job-story: Haven (customer success & sales, Customers) follows up on a proposal for the homepage's
// example one-person consulting firm. The client's contact has left, the follow-up bounces, and
// Haven won't guess who should get it: they stop and ask the owner, who names the client's finance
// lead from the first call. Haven sends it in the same conversation, proposal attached, and the
// client answers. From the Chief blog post "AI email follow-up: check who gets the reply" (keep the
// follow-up in its conversation, send it to the right person, stop instead of guessing when the
// recipient is unclear) and Haven's line in VOICE.md (never pushes or chases a no). Names, days and
// replies are the example's, not results.
//
// The story in four lines:
//   Hook: a client wanted the proposal by Friday, and their contact had just left.
//   Open loop: the follow-up bounced, and Haven won't guess who gets it.
//   Turn (drop): the owner names Sam, the finance lead from the first call. One decision, the owner's.
//   What changed: the proposal reached the person who could say yes, and the client wrote back.
//
// Follows the working default in LEARNED.md (a customer in the hook, with a clock: by Friday) and the
// weekly review (one labeled job, a named worker, one concrete owner's decision). Opens on a `chat`.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/customer-follow-ups',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A client wanted the proposal by Friday, and their contact had just left.',
      show: {
        kind: 'chat',
        where: 'Client email · Thursday',
        messages: [
          { who: 'The client', text: 'Can we see the proposal by Friday?', on: 'proposal' },
          { who: 'Auto-reply', text: 'Dana no longer works here.', on: 'left' },
        ],
      },
    },
    {
      say: 'An example: a one-person consulting firm. Haven follows up on every proposal.',
      show: {
        kind: 'worker',
        who: 'Haven',
        head: 'An example: a consulting firm',
        hl: 'consulting firm',
        level: 'Junior',
        updates: [{ time: 'Thu 9:10', text: 'Your proposal follow-up bounced. Dana left the client last week.', status: 'needs-you', on: 'Haven' }],
      },
    },
    {
      say: 'Haven won’t guess who gets it. So Haven asked the owner one thing.',
      show: { kind: 'quote', text: 'I won’t guess who gets it. Who took over from Dana?', hl: 'Who took over', who: 'Haven, customer success & sales' },
    },
    {
      say: 'The owner knew. Sam, their finance lead, had been on the first call.',
      show: {
        kind: 'approve',
        label: 'Follow-up · to Sam, finance lead',
        title: 'Same conversation, proposal attached.',
        yes: 'Send',
        no: 'Edit',
        result: 'Sent',
        on: 'Sam',
      },
      tone: 'ink',
      drop: 'Sam',
    },
    {
      say: 'Haven sent it in the same thread, so Sam saw the whole history.',
      show: {
        kind: 'worker',
        who: 'Haven',
        level: 'Junior',
        updates: [{ time: 'Thu 9:40', text: 'Sent to Sam in the same thread, proposal attached. I’ll check in Monday if it’s quiet.', status: 'sent', on: 'thread' }],
      },
    },
    {
      say: 'Friday morning, Sam wrote back, ready to start in January.',
      show: {
        kind: 'chat',
        where: 'Client email · Friday',
        messages: [{ who: 'Sam, the client', text: 'Looks good. Can we start January 6?', on: 'wrote' }],
      },
    },
    {
      say: 'The proposal reached the one person who could say yes.',
      show: { kind: 'board', title: 'Proposal · consulting client', who: 'Haven', steps: ['Sent', 'Bounced', 'Answered'], from: 1, on: ['yes'] },
    },
    {
      say: 'Who follows up when your contact leaves?',
      show: { kind: 'title', text: 'Who follows up when your contact leaves?', hl: 'contact leaves?' },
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
    opening: 'A client wanted the proposal by Friday, and their contact had just left.',
    more: 'An example: a one-person consulting firm. Haven, the follow-up worker on Chief’s AI team, found the follow-up had bounced and asked the owner who should get it instead of guessing. The owner named the client’s finance lead, and Haven sent it in the same conversation.',
    ask: 'Meet the team and book the free 30-minute setup call at letchief.work.',
    linkedin:
      'A client wanted the proposal by Friday, and their contact had just left.\n\nAn example: a one-person consulting firm. Haven, their AI employee for follow-ups, sent the usual check-in on Thursday. It bounced: the contact no longer worked there.\n\nHaven didn’t guess who should get it. Haven asked the owner one thing: who took over? The owner knew. The client’s finance lead had been on the first call.\n\nHaven sent the follow-up to the finance lead in the same conversation, proposal attached, so the whole history came with it. Friday morning the client wrote back, ready to start in January.\n\nWe staff your team, and set each worker’s level, with you on a free 30-minute call:',
    x: 'A client wanted the proposal by Friday, and their contact had just left. An example: Haven’s follow-up bounced, so Haven asked the owner who took over instead of guessing, then sent it in the same thread.',
    tags: ['smallbusiness', 'sales', 'consulting'],
  },
}
