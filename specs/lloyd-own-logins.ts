import type { ReelSpec } from '../engine/types'

// Product fact: you connect your own logins, and your workers do the job inside your own accounts.
// Told through Lloyd (assistant, Operations; set to Senior on scheduling here: handles it, tells you
// after) at the homepage's one-person consulting firm. From the Chief blog post "Is it safe to
// connect ChatGPT to Gmail?" (start with the access the job needs; approve the material as well as
// the destination: who gets it, which attachment, which part of the old thread). Lloyd's lines in
// VOICE.md: moves the meeting and tells you; never accepts anything you haven't OK'd. Clients,
// times and the flight are the example's, not results.
//
// The story in four lines:
//   Hook: three clients asked to move Friday's calls, and the owner was on a flight.
//   Open loop: Lloyd works in the owner's own email and calendar, the logins the owner connected.
//   Turn (drop): one client wants the proposal sent to a new partner; Lloyd asks first.
//   What changed: all three clients heard back before lunch, and the partner got the proposal only.
//
// Follows the working default in LEARNED.md (clients and a clock in the hook) and the weekly review
// (one labeled job, a named worker, one concrete owner's decision, the exclusion kept: the proposal,
// not the old emails). Something new on purpose: the first reel on the homepage fact of connecting
// your own logins. Product-fact is the thinnest measured arm after founder (no founder source yet).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'product-fact' },
  beats: [
    {
      say: 'Three clients asked to move Friday’s calls. The owner was on a flight.',
      show: {
        kind: 'chat',
        where: 'Client email · Thursday 7:00',
        messages: [
          { who: 'A client', text: 'Can we push Friday’s call to Monday?', on: 'move' },
          { who: 'Another client', text: 'Friday doesn’t work anymore. Next week?', on: 'flight' },
        ],
      },
    },
    {
      say: 'An example: a one-person consulting firm.',
      show: { kind: 'title', text: 'An example: a one-person consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'Lloyd, their assistant, read them all in the owner’s own inbox.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Senior',
        updates: [{ time: 'Thu 7:05', text: 'Read the three emails about Friday.', status: 'done', on: 'read' }],
      },
    },
    {
      say: 'On Chief, you connect your own logins. Workers do the job in your accounts.',
      show: { kind: 'title', text: 'You connect your own logins.', hl: 'your own logins.' },
      tone: 'ink',
    },
    {
      say: 'Lloyd moved two calls to Monday on the owner’s calendar, and told both.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Senior',
        updates: [
          { time: 'Thu 7:12', text: 'Moved two calls to Monday. It’s on your calendar.', status: 'done', on: 'moved' },
          { time: 'Thu 7:13', text: 'Told both clients.', status: 'sent', on: 'told' },
        ],
      },
    },
    {
      say: 'The last client wanted the proposal sent to a new partner. Lloyd asked first.',
      show: {
        kind: 'approve',
        label: 'Lloyd · for the owner',
        title: 'Send the proposal to their new partner?',
        body: 'The proposal only, not the old emails.',
        yes: 'Send it',
        no: 'Not yet',
        result: 'Sent. The proposal only.',
        on: 'asked',
      },
      tone: 'paper',
      drop: 'asked',
    },
    {
      say: 'The owner said yes from the airport. Every client heard back before lunch.',
      show: {
        kind: 'chat',
        where: 'Client email · Thursday 11:40',
        messages: [
          { who: 'A client', text: 'Monday at ten works. Thanks.', on: 'yes' },
          { who: 'Lloyd', text: 'Sent the proposal to your partner. Just the proposal.', on: 'heard' },
        ],
      },
    },
    {
      say: 'Who answers your clients when you’re away?',
      show: { kind: 'title', text: 'Who answers your clients when you’re away?', hl: 'when you’re away?' },
      tone: 'marker',
    },
    {
      say: 'Get Lloyd on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Lloyd on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Three clients asked to move Friday’s calls. The owner was on a flight.',
    more: 'An example: a one-person consulting firm. On Chief you connect your own logins, so Lloyd, the assistant, moved two calls on the owner’s own calendar, told both clients, and asked before sending a proposal to someone new.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a one-person consulting firm. On Chief, you connect your own logins, and your AI employees do the job in your accounts.\n\nLloyd, the assistant, read the three emails in the owner’s own inbox, moved two calls to Monday on the owner’s calendar, and told both clients.\n\nThe third client wanted the proposal sent to a new partner. Lloyd asked first. The owner said yes from the airport, and the partner got the proposal, not the old emails.\n\nWe set up your team with you on a free 30-minute call:',
    x: 'An example: Lloyd moved two calls on the owner’s own calendar, told both clients, and asked before sending a proposal to a new partner. The proposal only, not the old emails.',
    tags: ['consulting', 'smallbusiness', 'productivity'],
  },
}
