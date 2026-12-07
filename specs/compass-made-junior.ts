import type { ReelSpec } from '../engine/types'

// Promotion: Compass (project manager) moves from Trainee to Junior on one job, the Friday client
// updates, for the homepage's example business, a one-person consulting firm. As a Trainee, Compass
// checked every date with the owner before writing a word, so clients wrote in first. What earned
// the promotion is Compass's line they'd never cross (hiding a slip): a report ran two days behind
// and the update said so in its first line; after a month of updates sent as written, the owner
// made Compass a Junior on client updates. A Junior shows you before it goes out, so the owner
// still reads each one. Clients, dates and counts are the example's, not results. Follows the rule
// in LEARNED.md (customers in the hook); opens on a `chat` of clients asking, not
// compass-late-menus's timeline or its owner-side hook.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Every Friday, three clients wrote in to ask where their projects stood.',
      show: {
        kind: 'chat',
        where: 'Client email · Friday',
        messages: [
          { who: 'A client', text: 'Any update on the report?', on: 'clients' },
          { who: 'Another client', text: 'Are we still on for the 15th?', on: 'projects' },
        ],
      },
    },
    {
      say: 'An example: a one-person consulting firm.',
      show: { kind: 'title', text: 'An example: a one-person consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'Compass started as a Trainee, checking every date with the owner before writing a word.',
      show: {
        kind: 'worker',
        who: 'Compass',
        level: 'Trainee',
        updates: [{ time: 'Thu 4:00 pm', text: 'Three client updates are due Friday. Checking each date with you first.', status: 'needs-you', on: 'checking' }],
      },
    },
    {
      say: 'Then a report slipped by two days. Compass put that in the first line.',
      show: { kind: 'quote', text: 'The report is two days behind. The new date is Thursday.', hl: 'two days behind.', who: 'Compass · Project manager' },
    },
    {
      say: 'A month of updates went out the way Compass wrote them.',
      show: { kind: 'count', head: 'Sent as Compass wrote them', from: 0, to: 12, suffix: ' of 12', line: 'a month of client updates', tone: 'plain', on: 'went' },
    },
    {
      say: 'So the owner made Compass a Junior on client updates.',
      show: { kind: 'worker', who: 'Compass', level: 'Trainee', promote: { to: 'Junior', on: 'Junior' } },
      tone: 'ink',
      drop: 'Junior',
    },
    {
      say: 'Now clients hear on Friday morning, before they ask. The owner reads each update first.',
      show: {
        kind: 'worker',
        who: 'Compass',
        level: 'Junior',
        updates: [
          { time: 'Fri 8:30', text: 'Wrote 3 client updates, each with its next date.', status: 'done', on: 'hear' },
          { time: 'Fri 8:31', text: 'One date moved, and the update says so. Ready for you to read.', status: 'needs-you', on: 'reads' },
        ],
      },
    },
    {
      say: 'Who tells your clients where things stand?',
      show: { kind: 'title', text: 'Who tells your clients where things stand?', hl: 'where things stand?' },
      tone: 'marker',
    },
    {
      say: 'Get Compass on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Compass on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Every Friday, three clients wrote in to ask where their projects stood.',
    more: 'An example: a one-person consulting firm. Compass, the project manager on Chief’s AI team, earned Junior on client updates after a month of updates sent as written, including the one that said a report was two days behind.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'Every Friday, three clients wrote in to ask where their projects stood.\n\nAn example: a one-person consulting firm. Compass, their AI employee for project management, started as a Trainee, checking every date with the owner before writing a word.\n\nThen a report slipped by two days. Compass put that in the first line of the update, with the new date. After a month of updates sent the way Compass wrote them, the owner made Compass a Junior on client updates.\n\nNow the updates are written by Friday morning, the owner reads each one, and clients hear before they ask. We set up your team, and each worker’s level, with you on a free 30-minute call:',
    x: 'Every Friday, three clients wrote in to ask where their projects stood. An example: after a month of updates sent as written, late report included, the owner made Compass a Junior on client updates.',
    tags: ['smallbusiness', 'consulting', 'projectmanagement'],
  },
}
