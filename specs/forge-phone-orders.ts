import type { ReelSpec } from '../engine/types'

// Job-story: Forge (engineer) fixes a cake-order form whose Order button hid behind the phone
// keyboard, for a made-up example business, a two-person bakery. Beacon logs the customer's note,
// Forge finds the cause, fixes the layout and writes the test steps (type, hide the keyboard, scroll,
// edit), and, with no real phone to test on, doesn't call it fixed: the device check is left for the
// owner. Retold from the blog post "Mobile forms: test with the keyboard open" (a written test flow is
// not a device test; "device check pending", not "looks good") and Forge's line in VOICE.md (never
// ships without a check). Names, times and numbers are the example's, not results.
// Tests the hint in LEARNED.md (a customer waiting in the hook). Experiment: the first C2 reel to
// open on a `people` scene (the shoppers who gave up).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'On phones, the keyboard hid the Order button, and customers gave up.',
      show: { kind: 'people', head: 'Started a cake order on a phone', total: 12, cut: 7, label: '7 gave up', on: 'gave' },
    },
    {
      say: 'An example: a two-person bakery, with holiday orders due Friday.',
      show: { kind: 'title', text: 'An example: a two-person bakery.', hl: 'bakery.' },
    },
    {
      say: 'Beacon logged a customer’s note. Forge found the cause by ten.',
      show: {
        kind: 'worker',
        who: 'Forge',
        updates: [{ time: '10:00 am', text: 'Found it: the phone keyboard covers the Order button.', status: 'done', on: 'found' }],
      },
    },
    {
      say: 'Forge fixed it and wrote the test: type, hide the keyboard, scroll.',
      show: {
        kind: 'missing',
        head: 'The phone test, step by step',
        items: [
          { label: 'Type a name', on: 'type' },
          { label: 'Hide the keyboard', on: 'hide' },
          { label: 'Scroll to Order', on: 'scroll' },
        ],
        mark: 'tick',
      },
    },
    {
      say: 'Forge had no real phone to test on, so they didn’t call it fixed.',
      show: {
        kind: 'worker',
        who: 'Forge',
        level: 'Junior',
        updates: [
          { time: '10:00 am', text: 'Found it: the phone keyboard covers the Order button.', status: 'done', on: 0.05 },
          { time: '11:20 am', text: 'Couldn’t test on a real phone. That check is yours.', status: 'needs-you', on: 'real' },
        ],
      },
      tone: 'ink',
      drop: 'didn',
    },
    {
      say: 'The owner ran the steps on their phone, then said ship it.',
      show: { kind: 'approve', label: 'Forge · for the owner', title: 'Ship the order form fix', yes: 'Ship it', no: 'Not yet', result: 'Live. The Order button stays on screen', on: 'ship' },
    },
    {
      say: 'By Friday, eighteen orders came in from phones. None got stuck.',
      show: { kind: 'count', head: 'Phone orders by Friday', from: 0, to: 18, suffix: ' orders', line: 'none stuck behind the keyboard', tone: 'down', on: 'eighteen' },
    },
    {
      say: 'Who checks your order form on phones?',
      show: { kind: 'title', text: 'Who checks your order form on phones?', hl: 'on phones?' },
      tone: 'marker',
    },
    {
      say: 'Get Forge on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Forge on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'On phones, the keyboard hid the Order button, and customers gave up.',
    more: 'An example: a two-person bakery. Beacon logged a customer’s note, and Forge, the engineer on Chief’s AI team, fixed the form and wrote the phone test. With no real phone to test on, Forge left that check for the owner.',
    ask: 'Grow your business without hiring. Get your team at letchief.work. The setup call is free.',
    linkedin:
      'On phones, the keyboard hid the Order button, and customers gave up.\n\nAn example: a two-person bakery, with holiday cake orders due Friday. Beacon, the AI employee on support, logged a customer’s note. Forge, the engineer, found the cause by ten, fixed the layout and wrote the test: type, hide the keyboard, scroll, edit.\n\nForge had no real phone to test on, so they didn’t call it fixed. That check went to the owner, who ran the steps in two minutes and said ship it.\n\nBy Friday, eighteen cake orders came in from phones. Forge is one of 15 workers on Chief’s ready-made team, set up with you on a free 30-minute call:',
    x: 'On phones, the keyboard hid the Order button, and customers gave up. An example: Forge fixed a bakery’s form, had no real phone to test on, and left that check for the owner instead of calling it fixed.',
    tags: ['smallbusiness', 'bakery', 'ecommerce'],
  },
}
