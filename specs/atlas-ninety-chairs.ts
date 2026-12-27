import type { ReelSpec } from '../engine/types'

// Promotion: Atlas (operations, Operations) moves from Junior to Senior on one job, the return list,
// for a made-up small party rental shop (an example). Ninety chairs come back Sunday and a school needs
// ninety at eight on Monday. Atlas writes the list, the crew counts, and six chairs are missing. Atlas
// tells the owner that night and asks about six white ones in the back; the owner says send them. It is
// the tenth weekend with every count right, so the owner makes Atlas a Senior on the return list: Atlas
// sends it to the crew and tells the owner after. Charging a customer for lost chairs stays with the
// owner. From Atlas's lines in VOICE.md (turns "how we do it" into a checklist that runs itself) and
// the homepage's levels. The shop, the school, the chairs and the counts are the example's, not results.
//
// The story in four lines:
//   Hook: ninety chairs come back Sunday; a school needs them at eight on Monday.
//   Open loop: only eighty-four came back, and there is one night left.
//   Turn (drop): ten weekends of right counts, so the owner makes Atlas a Senior on the return list.
//   What changed: the list goes out without waiting for the owner; charging for chairs is still theirs.
//
// Keeps the customer-and-clock habit under test and the December 21 review (the owner's concrete
// choice, the limit kept). New on purpose: the open loop is a count that comes up short, shown as two
// bars. Not atlas-order-check (a supplier's late vases) or atlas-packing-checklist (how to pack). People
// do the counting; Atlas writes the list and reads what they wrote.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Ninety chairs come back Sunday. A school needs them at eight on Monday.',
      show: {
        kind: 'doc',
        source: 'Next order · a school',
        title: '90 folding chairs',
        text: 'Back from a wedding Sunday. Out to the school Monday, 8:00 am.',
        hl: 'Monday, 8:00 am.',
        on: 'school',
        slam: { text: 'One night between', on: 'eight' },
      },
    },
    {
      say: 'An example: a party rental shop. Atlas drafts the return list.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        head: 'An example: a party rental shop',
        hl: 'party rental shop',
        level: 'Junior',
        updates: [{ time: 'Sun 2:00', text: 'Tonight’s return list is ready. OK to send to the crew?', status: 'needs-you', on: 'drafts' }],
      },
    },
    {
      say: 'The crew counted the chairs back in. Six were missing.',
      show: {
        kind: 'bars',
        head: 'Folding chairs, Sunday',
        bars: [
          { label: 'Back', value: 84, text: '84', tone: 'plain', on: 'counted' },
          { label: 'Needed', value: 90, text: '90', tone: 'plain', on: 'chairs' },
        ],
        gap: { text: '6 short', on: 'Six' },
      },
    },
    {
      say: 'Atlas told the owner that night, while there was still time.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Junior',
        updates: [
          { time: 'Sun 8:10', text: '84 chairs are back. We’re 6 short for the school.', status: 'done', on: 'told' },
          { time: 'Sun 8:11', text: 'There are 6 white ones in the back. Send those?', status: 'needs-you', on: 'night' },
        ],
      },
    },
    {
      say: 'The owner sent spares, and the school had every chair on time.',
      show: {
        kind: 'chat',
        where: 'Atlas · Sunday night',
        messages: [
          { who: 'The owner', text: 'Yes, send the white ones.', on: 'spares' },
          { who: 'Atlas', agent: true, text: 'Added to the crew’s list for 7:00.', on: 'school' },
        ],
      },
    },
    {
      say: 'Ten weekends, and every count was right. So the owner made Atlas a Senior on returns.',
      show: { kind: 'worker', who: 'Atlas', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now Atlas sends the list and tells the owner after. Charging for lost chairs is still theirs.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Senior',
        updates: [
          { time: 'Sun 2:00', text: 'Sent the crew tonight’s return list.', status: 'sent', on: 'sends' },
          { time: 'Sun 2:01', text: 'Last week’s 6 chairs never came back. Charge for them?', status: 'needs-you', on: 'Charging' },
        ],
      },
    },
    {
      say: 'Who counts what comes back?',
      show: { kind: 'title', text: 'Who counts what comes back?', hl: 'comes back?' },
      tone: 'marker',
    },
    {
      say: 'Get Atlas on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Atlas on your team.', hl: 'Atlas' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Ninety chairs come back Sunday. A school needs them at eight on Monday.',
    more: 'An example: a small party rental shop. Atlas, the operations worker on Chief’s AI team, writes the return list and the crew does the counting. Six chairs were missing, and the owner knew that night. After ten weekends with every count right, the owner made Atlas a Senior on returns. Charging a customer for lost chairs is still the owner’s call.',
    ask: 'Get Atlas on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small party rental shop with one night between two orders.\n\nAtlas, their AI employee for operations, writes the return list. The crew counts. On Sunday, eighty-four chairs came back and six didn’t. Atlas told the owner that night and asked about six white ones in the back. The owner said to send them.\n\nIt was the tenth weekend with every count right. So the owner made Atlas a Senior on returns: Atlas sends the list and tells the owner after. Charging a customer for lost chairs is still the owner’s call.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: a party rental shop came up six chairs short, and Atlas told the owner that night. Ten weekends of right counts later, Atlas is a Senior on returns. Charging for lost chairs stays with the owner.',
    tags: ['smallbusiness', 'partyrentals', 'operations'],
  },
}
