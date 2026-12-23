import type { ReelSpec } from '../engine/types'

// Staffing: Chief as a staffing agency, for a made-up small swim school (an example). Nineteen parents
// want into Monday's class and the waitlist is a sticky note. On the setup call the owner told us about
// the note, and we staffed Forge (engineer, Projects & engineering) to build a real waitlist, as a
// Junior: Forge shows the owner before anything goes live. Forge tested the page on a phone, the owner
// put it live, and then one spot opened with two fair claims to it. Forge left that to the owner, who
// made first in line the rule. From the homepage (we staff your team, set each level, watch the first
// week with you) and Forge's lines in VOICE.md (quiet; never ships without a check or changes things
// without saying). The school, the parents and the days are the example's, not results.
//
// The story in four lines:
//   Hook: nineteen parents want into Monday's swim class; the waitlist is a sticky note.
//   Open loop: on the setup call the owner told us about the note, and we staffed Forge.
//   Turn (drop): one spot opened and two families had a claim; Forge left that to the owner.
//   What changed: a real list, with the owner's rule on it; we watched the first week.
//
// Said as "waiting list" and "new page": the voice check can split "waitlist" and "sign-up".
//
// Staffing was last written December 20, Forge December 18. Keeps the customer-and-clock habit under
// test and the December 21 review (one labeled job ending in the owner's concrete choice). New on
// purpose: Forge builds something that never existed instead of fixing something broken (every earlier
// Forge reel is a repair), and the hook's picture is an everyday object, the note itself.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Nineteen parents want into Monday’s swim class. The waiting list is a sticky note.',
      show: {
        kind: 'doc',
        source: 'Stuck to the front desk',
        title: 'Swim waitlist',
        text: 'Leo. Ana, maybe. Leo again. The twins. Call back Tuesday?',
        hl: 'Leo again.',
        on: 'waiting',
        slam: { text: 'Starts Monday', on: 'sticky' },
      },
    },
    {
      say: 'An example: a small swim school.',
      show: { kind: 'title', text: 'An example: a small swim school.', hl: 'swim school.' },
    },
    {
      say: 'On the setup call, we staffed Forge to build a real list, as a Junior.',
      show: {
        kind: 'worker',
        who: 'Forge',
        level: 'Junior',
        updates: [{ time: 'Tue 10:30', text: 'Staffed on your waitlist. As a Junior, I show you before it goes live.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'By Wednesday, the new page was ready. Forge tested it on a phone.',
      show: {
        kind: 'missing',
        head: 'What Forge tested',
        mark: 'tick',
        items: [
          { label: 'Each child is listed once', on: 'Wednesday' },
          { label: 'The order holds', on: 'new' },
          { label: 'It works on a phone', on: 'phone' },
        ],
      },
    },
    {
      say: 'The owner put it live, and the sticky note came down.',
      show: {
        kind: 'approve',
        label: 'New page · for the owner',
        title: 'Join the swim waitlist',
        body: 'Tested with made-up names.',
        yes: 'Put it live',
        result: 'Live Wednesday at 4:00.',
        on: 'live',
      },
    },
    {
      say: 'Then a spot opened. Two families had a claim, so Forge asked the owner.',
      show: {
        kind: 'worker',
        who: 'Forge',
        level: 'Junior',
        updates: [
          { time: 'Thu 9:10', text: 'A spot opened in Monday’s class.', status: 'done', on: 'spot' },
          { time: 'Thu 9:11', text: 'First in line, or the sister of a swimmer you teach? That one’s yours.', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'First in line, the owner said. We watched that first week with them.',
      show: {
        kind: 'chat',
        where: 'Forge · Thursday 9:30 am',
        messages: [
          { who: 'The owner', text: 'First in line. Make that the rule.', on: 'First' },
          { who: 'Forge', agent: true, text: 'I’ll add it to the page and show you before it’s live.', on: 'watched' },
        ],
      },
    },
    {
      say: 'What are you keeping on sticky notes?',
      show: { kind: 'title', text: 'What are you keeping on sticky notes?', hl: 'sticky notes?' },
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
    opening: 'Nineteen parents want into Monday’s swim class. The waiting list is a sticky note.',
    more: 'An example: a small swim school. On the setup call we staffed Forge, the engineer on Chief’s AI team, as a Junior. Forge built and tested a waitlist page, and the owner put it live. When a spot opened and two families had a claim, Forge left that to the owner.',
    ask: 'Tell us what your business keeps on sticky notes, on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a small swim school. On the free setup call, the owner told us about the note. We staffed Forge, the engineer, to build a real waitlist, as a Junior: Forge shows the owner before anything goes live.\n\nForge tested the page on a phone with made-up names. The owner tried it and put it live on Wednesday.\n\nThen a spot opened, and two families had a fair claim: the first in line, and the sister of a swimmer already in class. Forge left that to the owner, who chose first in line and made it the rule.\n\nTell us the job your business keeps on a sticky note, on a free 30-minute call:',
    x: 'An example: we staffed Forge at a swim school to build a real waitlist. The owner put it live. When a spot opened and two families had a claim, Forge left that to the owner.',
    tags: ['smallbusiness', 'swimschool', 'waitlist'],
  },
}
