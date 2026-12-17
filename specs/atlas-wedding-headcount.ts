import type { ReelSpec } from '../engine/types'

// Job-story: a named worker does one job for an example business, and what it changed. A made-up
// two-person catering company (an example) had a wedding dinner on Saturday. Atlas (operations,
// Operations) had turned the owner's prep notes into a checklist, each step with a name and a day.
// The couple's final headcount came Wednesday night: ninety-two guests, six vegan now, not four. Atlas
// updated the checklist but didn't change the supplier order alone: four mains were ordered, six
// needed, so Atlas asked. The owner said yes, and the change went on the checklist in writing. From
// Atlas's lines in VOICE.md (turns "how we do it" into a checklist; never changes a process without
// writing it down) and the weekly review (one labeled job ending on an owner's choice; keep the
// exception in what's said and shown). The company, the couple and the numbers are the example's.
//
// The story in four lines:
//   Hook: a couple's wedding dinner was Saturday; their final headcount came Wednesday night.
//   Open loop: Atlas had the prep as a checklist; then the email said six vegan guests, not four.
//   Turn (drop): Atlas didn't change the order alone; Atlas asked the owner.
//   What changed: the owner said yes, and the change went on the checklist, in writing.
//
// Tests the Atlas watch in LEARNED.md (three Atlas reels in a row with a top Facebook count, each a
// customers-and-a-clock hook) with a new job and a new, plainly made-up business (a catering
// company), which is the experiment on purpose. Keeps the working default (a customer and a clock).
// Not a repeat of atlas-packing-checklist (bottom third): that hook was the owner's own backlog and
// opened on a title; this opens on the couple's email. Operations last starred December 16 (Charter).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A couple’s wedding dinner was Saturday. Their final headcount came Wednesday night.',
      show: {
        kind: 'chat',
        where: 'Email · Wednesday 10:40 pm',
        messages: [{ who: 'The couple', text: 'Final headcount: 92. Six vegan now, not four. Sorry it’s late.', on: 'headcount' }],
      },
    },
    {
      say: 'An example: a two-person catering company.',
      show: { kind: 'title', text: 'An example: a two-person catering company.', hl: 'catering company.' },
    },
    {
      say: 'Atlas, their operations worker, had already turned the prep into a checklist.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        updates: [{ time: 'Mon 9:10', text: 'Wrote your wedding prep as a checklist. Twelve steps, each with a name and a day.', status: 'done', on: 'checklist' }],
      },
    },
    {
      say: 'Order Thursday. Prep Friday. Pack Saturday at noon. Every step has a name on it.',
      show: {
        kind: 'board',
        title: 'Wedding dinner · Saturday · 92 guests',
        who: 'Atlas',
        steps: ['Order', 'Prep', 'Pack', 'Serve'],
        on: ['prep', 'pack'],
      },
    },
    {
      say: 'But the email said six vegan guests now. The order sheet still said four.',
      show: {
        kind: 'missing',
        head: 'Order sheet vs. the email',
        items: [{ label: 'Vegan mains: 4 ordered, 6 needed', on: 'four' }],
        mark: 'ask',
      },
    },
    {
      say: 'Atlas didn’t change the order alone. Atlas asked the owner first.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        updates: [
          { time: 'Thu 7:02', text: 'Headcount is 92. Checklist updated.', status: 'done', on: 'change' },
          { time: 'Thu 7:03', text: 'Six vegan now, four ordered. Order two more mains?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The owner said yes before breakfast, and the change went on the checklist.',
      show: {
        kind: 'approve',
        label: 'Supplier order · Thursday',
        title: 'Two more vegan mains',
        body: 'Vegan mains: from four to six.',
        yes: 'Order',
        result: 'Ordered. Written on the checklist.',
        on: 'yes',
      },
    },
    {
      say: 'Who keeps your checklists?',
      show: { kind: 'title', text: 'Who keeps your checklists?', hl: 'checklists?' },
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
    opening: 'A couple’s wedding dinner was Saturday. Their final headcount came Wednesday night.',
    more: 'An example: a made-up two-person catering company. Atlas, the operations worker on Chief’s AI team, had the prep as a checklist. The new headcount meant six vegan mains, not four, and Atlas asked the owner before changing the order.',
    ask: 'Get Atlas on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a two-person catering company. Atlas, their operations worker, had turned the owner’s wedding prep into a checklist: twelve steps, each with a name and a day.\n\nThe couple’s email said ninety-two guests, six of them vegan now, not four. Atlas updated the checklist.\n\nThe supplier order still said four vegan mains. Atlas didn’t change it alone. Atlas asked the owner first.\n\nThe owner said yes before breakfast, and the change went on the checklist in writing.\n\nMeet the team and book a free setup call:',
    x: 'An example: a catering company’s order sheet said four vegan mains. The couple now needed six. Atlas updated the checklist, then asked the owner before changing the order. The owner said yes.',
    tags: ['catering', 'smallbusiness', 'operations'],
  },
}
