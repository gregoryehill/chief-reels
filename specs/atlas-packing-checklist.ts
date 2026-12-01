import type { ReelSpec } from '../engine/types'

// Staffing: the free setup call, told through one job. An example: a three-person ceramics shop
// whose wholesale orders are packed from memory. On the setup call the owner names the job; we staff
// Atlas (operations) for it as a Trainee and watch the first week with the owner. Atlas's homepage
// line: "Wrote down how you pack wholesale orders. It's a checklist now, every Friday." Names, days
// and the one broken box are the example's, not results.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Only one person knew how to pack the wholesale orders.',
      show: { kind: 'title', text: 'Only one person knew how to pack them.', hl: 'one person' },
    },
    {
      say: 'This is an example: a small ceramics shop. When she was out, boxes broke.',
      show: { kind: 'count', head: 'An example: a ceramics shop', from: 0, to: 4, suffix: ' broken boxes', line: 'the week she was out', tone: 'up', on: 'boxes' },
    },
    {
      say: 'On the free setup call, the owner named that job. We staffed Atlas for it.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Trainee',
        updates: [{ time: 'Mon', text: 'Staffed for wholesale packing. Starting as a Trainee.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Atlas started as a Trainee, watched how she packed, and wrote every step down.',
      show: {
        kind: 'worker',
        who: 'Atlas',
        level: 'Trainee',
        updates: [
          { time: 'Tue', text: 'Wrote down how you pack wholesale orders. Twelve steps.', status: 'done', on: 'wrote' },
          { time: 'Wed', text: 'One question for you.', status: 'needs-you', on: 'step' },
        ],
      },
    },
    {
      say: 'Then a question only the owner could answer: how much paper?',
      show: {
        kind: 'approve',
        label: 'Atlas · for the owner',
        title: 'Wholesale packing checklist',
        body: 'How much paper goes in each box?',
        yes: 'More',
        no: 'The same',
        result: 'Checklist saved',
        on: 'paper',
      },
      tone: 'ink',
      drop: 'question',
    },
    {
      say: 'By Friday, anyone in the shop could pack from the checklist.',
      show: {
        kind: 'chat',
        where: 'Atlas · the example shop',
        messages: [
          { who: 'Atlas', agent: true, text: 'It’s a checklist now, every Friday.', on: 'Friday' },
          { who: 'The owner', text: 'Packed the big order from it. Nothing broke.', on: 'pack' },
        ],
      },
    },
    {
      say: 'Which job lives in one head?',
      show: { kind: 'title', text: 'Which job lives in one head?', hl: 'one head?' },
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
    opening: 'Only one person knew how to pack the wholesale orders.',
    more: 'An example: a three-person ceramics shop. On the free setup call the owner named the job, we staffed Atlas, the operations worker on Chief’s AI team, as a Trainee, and by Friday the packing was a checklist anyone could follow.',
    ask: 'Tell us your jobs on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'Only one person knew how to pack the wholesale orders.\n\nAn example: a three-person ceramics shop. When she was out, boxes broke. On the free setup call, the owner told us that job first.\n\nWe staffed Atlas, the operations worker, as a Trainee. Atlas watched how she packed, wrote down every step and asked the owner one question before saving it.\n\nBy Friday it was a checklist anyone could follow. We set up your team the same way, on a free 30-minute call:',
    x: 'Only one person knew how to pack the wholesale orders. An example: on the setup call the owner named the job, Atlas wrote every step down, and by Friday anyone could follow the checklist.',
    tags: ['smallbusiness', 'operations', 'ecommerce'],
  },
}
