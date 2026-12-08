import type { ReelSpec } from '../engine/types'

// Job-story: Charter (legal, Operations) reads a new client's contract for the homepage's example
// one-person consulting firm. The last eight pages are scans Charter can't read, and Charter won't
// call a contract clean from part of it. The owner's one decision: ask the client for a readable
// copy and let Friday slip. Page 38 turns out to let the client cancel without paying for finished
// work; Charter flags it for a lawyer (Charter never gives a final legal opinion or signs). From the
// Chief blog post "AI document review: ask what was left out" (say what was read and what wasn't;
// never conclude "no changes" from a partial read) and Charter's lines in VOICE.md. Names, pages and
// days are the example's, not results.
//
// The story in four lines:
//   Hook: a new client sent a forty-page contract and wanted it signed by Friday.
//   Open loop: Charter read thirty-two pages; the last eight can't be read.
//   Turn (drop): the owner asks the client for a readable copy and lets Friday slip.
//   What changed: page 38 was caught, a lawyer changed one line, and it was signed with every page read.
//
// Follows the working default in LEARNED.md (a customer and a clock in the hook) and the weekly
// review (one labeled job, a named worker, one concrete owner's decision). Opens on a `chat`.
// First Operations star since December 5.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A new client sent a forty-page contract, and wanted it signed by Friday.',
      show: {
        kind: 'chat',
        where: 'Client email · Wednesday',
        messages: [{ who: 'The new client', text: 'Contract attached, 40 pages. Can you sign by Friday?', on: 'contract' }],
      },
    },
    {
      say: 'An example: a solo consulting firm. Charter reads the fine print first.',
      show: { kind: 'title', text: 'An example: a solo consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'Charter read most of it. The last pages were unreadable scans.',
      show: {
        kind: 'worker',
        who: 'Charter',
        level: 'Trainee',
        updates: [{ time: 'Wed 11:20', text: 'Read pages 1 to 32. Pages 33 to 40 are scans I can’t read.', status: 'needs-you', on: 'scans' }],
      },
    },
    {
      say: 'And Charter won’t call a contract clean from part of it.',
      show: { kind: 'quote', text: 'I read 32 of 40 pages. I won’t call it clean.', hl: 'I won’t call it clean.', who: 'Charter, legal' },
    },
    {
      say: 'So the owner asked for a readable copy, and let Friday slip.',
      show: {
        kind: 'approve',
        label: 'Reply · to the client',
        title: 'Could you send pages 33 to 40 as text?',
        yes: 'Send',
        no: 'Edit',
        result: 'Sent',
        on: 'readable',
      },
      tone: 'ink',
      drop: 'readable',
    },
    {
      say: 'Those pages came back Thursday. One let the client skip paying for finished work.',
      show: { kind: 'doc', source: 'Contract · page 38', title: 'Ending the agreement', text: 'Client may end this agreement at any time, without payment for work completed.', hl: 'without payment', on: 'One' },
    },
    {
      say: 'A lawyer changed that line. It was signed Monday, every page read.',
      show: { kind: 'board', title: 'Client contract · consulting', who: 'Charter', steps: ['Read', 'Lawyer', 'Signed'], from: 0, on: ['lawyer', 'signed'] },
    },
    {
      say: 'Who reads every page of your contracts?',
      show: { kind: 'title', text: 'Who reads every page of your contracts?', hl: 'every page' },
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
    opening: 'A new client sent a forty-page contract, and wanted it signed by Friday.',
    more: 'An example: a one-person consulting firm. Charter, the legal worker on Chief’s AI team, read 32 of 40 pages, said the last 8 couldn’t be read, and wouldn’t call the contract clean. The owner asked for a readable copy, and page 38 went to a lawyer.',
    ask: 'Meet the team and book the free 30-minute setup call at letchief.work.',
    linkedin:
      'A new client sent a forty-page contract, and wanted it signed by Friday.\n\nAn example: a one-person consulting firm. Charter, their AI employee for legal reading, read pages 1 to 32. Pages 33 to 40 were scans Charter couldn’t read, and Charter said so instead of calling the contract clean.\n\nThe owner made one call: ask the client for a readable copy and let Friday slip. The pages came back Thursday. Page 38 let the client end the agreement without paying for finished work.\n\nCharter flagged it for a lawyer, who changed that one line. The contract was signed Monday, every page read.\n\nWe staff your team, and set each worker’s level, with you on a free 30-minute call:',
    x: 'A new client sent a forty-page contract, and wanted it signed by Friday. An example: Charter read 32 pages, said the last 8 were unreadable, and wouldn’t call it clean. Page 38 needed a lawyer.',
    tags: ['smallbusiness', 'consulting', 'contracts'],
  },
}
