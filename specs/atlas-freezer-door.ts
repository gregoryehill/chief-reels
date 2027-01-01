import type { ReelSpec } from '../engine/types'

// Staffing: Atlas (operations, Operations) for a made-up small ice cream shop (an example). Two people
// closed on Tuesday, and each thought the other had shut the freezer. On the setup call we staff Atlas
// as a Junior, starting with how the shop closes. Atlas writes the nine steps down and asks the owner:
// a name on each step, or whoever's free? The owner wants names. On Friday the freezer box is still
// empty at closing, so Atlas asks Ben, who goes back to look: it was shut, and nobody had ticked it.
// From the homepage (the setup call, staffing your team, each worker's level, the first week watched with
// you) and Atlas's lines in VOICE.md (turns "how we do it" into a checklist; never changes a process
// without writing it down). The shop, its people and the times are the example's, not results.
//
// The story in four lines:
//   Hook: two people closed the shop, and both thought the other had shut the freezer.
//   Open loop: closing takes nine steps, and none were written down.
//   Turn (drop): on Friday, the freezer box is still empty at closing.
//   What changed: every step has a name, and an empty box gets asked about the same night.
//
// Keeps the December 28 review (one job, the owner's concrete choice). New on purpose: no customer and
// no deadline in the hook, only two people who each thought the other did it; and the turn is a false
// alarm. Not atlas-packing-checklist (only one person knew how) or atlas-ninety-chairs (a count that
// must be right by Monday).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Two people closed the ice cream shop. Both thought the other shut the freezer.',
      show: {
        kind: 'chat',
        where: 'Shop chat · Wed 9:10',
        messages: [
          { who: 'Maya', text: 'The freezer was open all night. I thought you shut it.', on: 'Two' },
          { who: 'Ben', text: 'I thought you did.', on: 'Both' },
        ],
      },
    },
    {
      say: 'An example: a small ice cream shop. On the setup call, we staffed Atlas.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        head: 'An example: a small ice cream shop',
        hl: 'ice cream shop',
        level: 'Junior',
        updates: [{ time: 'Thu 10:00', text: 'Starting with how you close.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Closing took nine steps, and none written down.',
      show: { kind: 'count', head: 'To close the shop', to: 9, line: 'steps, none written down', on: 'nine' },
    },
    {
      say: 'Atlas wrote the list, then asked: a name on each step, or whoever’s free?',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Junior',
        updates: [
          { time: 'Thu 2:00', text: 'Nine steps, in the order you do them.', status: 'done', on: 'wrote' },
          { time: 'Thu 2:01', text: 'A name on each step, or whoever’s free?', status: 'needs-you', on: 'name' },
        ],
      },
    },
    {
      say: 'A name on each, the owner said. Friday, the freezer was Ben’s.',
      show: {
        kind: 'approve',
        label: 'Closing list · for the owner',
        title: 'A name on each step',
        body: 'Friday: Maya has the till, Ben has the freezer.',
        yes: 'Use it',
        no: 'Not yet',
        result: 'In use from Friday.',
        on: 'said',
      },
    },
    {
      say: 'At closing, one box was empty. The freezer.',
      show: {
        kind: 'missing',
        head: 'Friday’s closing list',
        mark: 'tick',
        items: [
          { label: 'Till counted', on: 'closing' },
          { label: 'Back door locked', on: 'box' },
        ],
        slam: { text: 'Freezer not ticked', on: 'empty' },
      },
      tone: 'ink',
      drop: 'empty',
    },
    {
      say: 'So Atlas asked Ben, who went back. It was shut. We watched that first week with the owner.',
      show: {
        kind: 'chat',
        where: 'Atlas · Friday',
        messages: [
          { who: 'Atlas', agent: true, text: 'The freezer box is empty. Is it shut?', on: 'Atlas' },
          { who: 'Ben', text: 'Went back. It’s shut. Box ticked.', on: 'shut' },
          { who: 'The owner', text: 'Good. Keep asking.', on: 'watched' },
        ],
      },
    },
    {
      say: 'Who shut the freezer last night?',
      show: { kind: 'title', text: 'Who shut the freezer last night?', hl: 'last night?' },
      tone: 'marker',
    },
    {
      say: 'Book the free setup call. Let chief dot work.',
      show: { kind: 'title', text: 'Book the free setup call.', hl: 'setup call.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Two people closed the ice cream shop. Both thought the other shut the freezer.',
    more: 'An example: a small ice cream shop where closing took nine steps and none were written down. On the setup call, we staffed Atlas, the operations worker on Chief’s AI team. Atlas wrote the list and asked the owner: a name on each step, or whoever’s free? The owner wanted names. On Friday the freezer box was empty, so Atlas asked.',
    ask: 'Book a free 30-minute setup call at letchief.work, and we’ll staff your team with you.',
    linkedin:
      'An example: a small ice cream shop, where closing took nine steps and none of them were written down.\n\nOn the setup call, we staffed Atlas, their AI employee for operations, as a Junior. Atlas wrote the nine steps in the order the shop does them, then left the owner one choice: a name on each step, or whoever’s free?\n\nThe owner wanted names. On Friday, the freezer was Ben’s, and at closing time its box was still empty. Atlas asked. Ben went back to look, found it shut, and ticked the box.\n\nWe watch the first week with you. Tell us which job falls between two people, on a free 30-minute setup call:',
    x: 'An example: closing took nine steps, and none were written down. Atlas wrote the list and asked the owner: a name on each step, or whoever’s free? Now each step has a name.',
    tags: ['smallbusiness', 'icecreamshop', 'operations'],
  },
}
