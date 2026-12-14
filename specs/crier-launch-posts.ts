import type { ReelSpec } from '../engine/types'

// Promotion: Crier (social media, Marketing) moves from Junior to Senior on one job, launch posts, for
// the homepage's four-person software startup (an example). Customers had asked for months for a way
// to export their reports; it shipped on Tuesday. As a Junior, Crier wrote the post and the clips and
// showed the founders first, and every version kept the one limit: spreadsheet export only, PDF not
// out yet. After twelve launch posts the founders didn't change, they made Crier a Senior on launch
// posts. Now a post goes out when a feature ships and the founders hear after; anything about pricing
// still waits for them. From Crier's lines in VOICE.md (one video becomes five posts, on schedule;
// never hype) and the weekly playbook (keep exceptions in every version; don't call what isn't out
// yet done). The startup, features and counts are the example's, not results.
//
// The story in four lines:
//   Hook: customers asked for an export button for months; it shipped Tuesday, and nobody said so.
//   Open loop: Crier, a Junior on launch posts, wrote it up and showed the founders first.
//   Turn (drop): twelve launch posts unchanged, so the founders make Crier a Senior on them.
//   What changed: posts go out when a feature ships, customers hear the same day; pricing still waits.
//
// Follows the working default in LEARNED.md (customers and a clock in the hook) and the weekly review
// (one labeled job, a named worker, the owner's choice; the exception kept: PDF isn't out yet, and
// pricing still waits). Crier last starred December 7, the longest wait in the crew; the playbook asks
// to keep startup examples in rotation. Not crier-promoted's owner-side backlog hook.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Customers asked for an export button for months. It shipped Tuesday, and nobody said so.',
      show: {
        kind: 'chat',
        where: 'Support inbox · this fall',
        messages: [
          { who: 'A customer', text: 'Any news on exporting reports to a spreadsheet?', on: 'export' },
          { who: 'Another customer', text: 'Still no export? We need it for month-end.', on: 'months' },
        ],
      },
    },
    {
      say: 'An example: a four-person software startup. Crier, a Junior on launch posts, wrote it up.',
      show: {
        kind: 'worker',
        who: 'Crier',
        head: 'An example: a software startup',
        hl: 'software startup',
        level: 'Junior',
        updates: [{ time: 'Tue 10:05', text: 'Wrote the launch post and two clips. Ready for your OK.', status: 'needs-you', on: 'wrote' }],
      },
    },
    {
      say: 'Every version kept one line. PDF isn’t out yet.',
      show: {
        kind: 'doc',
        source: 'Launch post · draft',
        title: 'Export is here',
        text: 'Export any report to a spreadsheet. PDF export isn’t out yet.',
        hl: 'PDF export isn’t out yet.',
        on: 'PDF',
      },
    },
    {
      say: 'Twelve launch posts in two months. The founders changed none.',
      show: { kind: 'count', head: 'Launch posts, shown first', from: 0, to: 12, suffix: ' of 12', line: 'the founders didn’t change', tone: 'plain', on: 'Twelve' },
    },
    {
      say: 'So they made Crier a Senior on launch posts.',
      show: { kind: 'worker', who: 'Crier', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now a post goes out when a feature ships. Pricing still waits for the founders.',
      show: {
        kind: 'worker',
        who: 'Crier',
        level: 'Senior',
        updates: [
          { time: 'Thu 2:10', text: 'Posted calendar sync, ten minutes after it shipped.', status: 'posted', on: 'ships' },
          { time: 'Thu 2:11', text: 'The post about the new plan waits for you.', status: 'needs-you', on: 'Pricing' },
        ],
      },
    },
    {
      say: 'And customers heard the same day.',
      show: {
        kind: 'chat',
        where: 'Comments · Thursday',
        messages: [{ who: 'A customer', text: 'Calendar sync. Turning it on now.', on: 'customers' }],
      },
    },
    {
      say: 'Who tells customers what you shipped?',
      show: { kind: 'title', text: 'Who tells customers what you shipped?', hl: 'you shipped?' },
      tone: 'marker',
    },
    {
      say: 'Get Crier on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Crier on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Customers asked for an export button for months. It shipped Tuesday, and nobody said so.',
    more: 'An example: a four-person software startup. Crier, the social media worker on Chief’s AI team, was a Junior on launch posts, so the founders saw each one first. After twelve they didn’t change, they made Crier a Senior on launch posts. Pricing posts still wait for them.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a four-person software startup. Crier, their AI employee for social media, was a Junior on launch posts, so the founders saw every post before it went out.\n\nThe export launch kept one line in every version, the post and both clips: PDF export isn’t out yet.\n\nAfter twelve launch posts in two months that the founders didn’t change, they made Crier a Senior on that job. Now a post goes out when a feature ships, and the founders hear after. Anything about pricing still waits for them.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Crier wrote a startup’s launch posts as a Junior, each saying PDF wasn’t out yet. After twelve the founders didn’t change, Crier was made a Senior on launch posts.',
    tags: ['startup', 'socialmedia', 'smallbusiness'],
  },
}
