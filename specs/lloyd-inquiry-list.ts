import type { ReelSpec } from '../engine/types'

// Promotion: Lloyd (assistant, Operations) moves from Junior to Senior on one job, the inquiry list,
// for the homepage's one-person consulting firm (an example). A new client wrote in on Tuesday and
// never made the list, so nobody called back by Friday. Lloyd took over the list with three rules:
// add only new inquiries, read every row back against the inbox, delete nothing. As a Junior, Lloyd
// showed the owner each day's rows first, and when two rows looked like the same client, asked
// instead of deleting one. After a month of sixty rows that all matched the inbox, the owner made
// Lloyd a Senior on the list. Calling clients back stays with the owner. From the Chief blog post
// "AI spreadsheet updates: add a row, then read it back" (one source, one destination, one rule for
// duplicates; read back what you added; ask about ambiguous duplicates, never delete) and Lloyd's
// lines in VOICE.md (a step ahead; never accepts anything you haven't OK'd). The firm, the client and
// the counts are the example's, not results.
//
// The story in four lines:
//   Hook: a new client wrote in Tuesday; nobody called back by Friday.
//   Open loop: Lloyd, a Junior, takes over the inquiry list with three rules.
//   Turn (drop): sixty rows in a month, all matching, so the owner makes Lloyd a Senior on the list.
//   What changed: every inquiry is on the list by four; calling back stays with the owner.
//
// Tests the consulting-firm hint (LEARNED.md, December 14) in the promotion arm, with a client and a
// clock in the hook and the owner's one job kept at the end. Operations hadn't starred since
// December 13 (Atlas); Lloyd last starred December 12.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A new client wrote in Tuesday. Nobody called back by Friday.',
      show: {
        kind: 'chat',
        where: 'Client email · Tuesday 8:15',
        messages: [{ who: 'A new client', text: 'Looking for help with our hiring plan. Free to talk next week?', on: 'wrote' }],
      },
    },
    {
      say: 'An example: a one-person consulting firm. Lloyd, their assistant, took over the inquiry list.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        head: 'An example: a consulting firm',
        hl: 'consulting firm',
        level: 'Junior',
        updates: [{ time: 'Mon 4:00', text: 'Three new inquiries today. Ready for your OK.', status: 'needs-you', on: 'took' }],
      },
    },
    {
      say: 'Three rules. Add only new ones. Read each row back. Delete nothing.',
      show: {
        kind: 'doc',
        source: 'Inquiry list',
        title: 'Every weekday at 4',
        text: 'Add only new inquiries. Read back every row you add. Delete nothing.',
        hl: 'Read back every row you add.',
        on: 'Read',
      },
    },
    {
      say: 'As a Junior, Lloyd showed each day’s rows first. Two looked alike, so Lloyd asked.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Junior',
        updates: [
          { time: 'Thu 4:02', text: 'Added two. Read them back. Both match the inbox.', status: 'done', on: 'showed' },
          { time: 'Thu 4:03', text: 'Two rows look like the same client. Which one stays?', status: 'needs-you', on: 'asked' },
        ],
      },
    },
    {
      say: 'A month later, sixty rows. All matched the inbox.',
      show: { kind: 'count', head: 'Rows read back', from: 0, to: 60, suffix: ' of 60', line: 'matched the inbox', tone: 'plain', on: 'sixty' },
    },
    {
      say: 'So the owner made Lloyd a Senior on the list.',
      show: { kind: 'worker', who: 'Lloyd', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now every inquiry is on the list by four. Calling back stays with the owner.',
      show: {
        kind: 'worker',
        who: 'Lloyd',
        level: 'Senior',
        updates: [
          { time: 'Mon 4:05', text: 'Added four new inquiries. All four match the inbox.', status: 'done', on: 'every' },
          { time: 'Mon 4:06', text: 'One wants to start next week. That call is yours.', status: 'needs-you', on: 'Calling' },
        ],
      },
    },
    {
      say: 'Who keeps your inquiry list?',
      show: { kind: 'title', text: 'Who keeps your inquiry list?', hl: 'inquiry list?' },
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
    opening: 'A new client wrote in Tuesday. Nobody called back by Friday.',
    more: 'An example: a one-person consulting firm. Lloyd, the assistant on Chief’s AI team, took over the inquiry list as a Junior: add only new inquiries, read every row back, delete nothing. After a month of rows that all matched, the owner made Lloyd a Senior on the list. Calling back stays with the owner.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a one-person consulting firm. The email never made it onto the inquiry list.\n\nLloyd, their AI assistant, took over the list as a Junior, with three rules: add only new inquiries, read every row back against the inbox, delete nothing. Each afternoon the owner saw the day’s rows first. When two rows looked like the same client, Lloyd asked instead of deleting one.\n\nA month later, sixty rows, all matching the inbox. The owner made Lloyd a Senior on the list. Calling clients back stays with the owner.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Lloyd took over a consulting firm’s inquiry list. Add only new ones, read each row back, delete nothing. After sixty rows that all matched, Lloyd was made a Senior on it.',
    tags: ['consulting', 'smallbusiness', 'productivity'],
  },
}
