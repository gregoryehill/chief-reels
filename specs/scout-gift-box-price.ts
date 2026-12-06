import type { ReelSpec } from '../engine/types'

// Staffing: the free setup call and the first week watched with you, told through one job no one at
// the shop had time for: pricing a holiday gift box customers keep asking about. An example: the
// homepage's three-person ceramics shop. We staff Scout (market research) as a Trainee. Scout's
// running bit (knows what others charge) and their lines they'd never cross (contacting anyone,
// guessing when a source is missing). The turn: the price is the owner's. Shops, prices and the box
// are the example's, not results. Follows the rule in LEARNED.md (customers in the hook); opens on a
// `chat` of customers asking, not atlas-packing-checklist's title opening or owner's-backlog hook.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/compare-supplier-quotes',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Customers kept asking for a gift box, and nobody knew what to charge.',
      show: {
        kind: 'chat',
        where: 'Shop messages',
        messages: [
          { who: 'A customer', text: 'Do you sell these as a gift box?', on: 'asking' },
          { who: 'Another', text: 'Any gift sets before the holidays?', on: 'gift' },
        ],
      },
    },
    {
      say: 'An example: a three-person ceramics shop.',
      show: { kind: 'title', text: 'An example: a three-person ceramics shop.', hl: 'ceramics shop.' },
    },
    {
      say: 'On the free setup call, they named that job. We staffed Scout for it.',
      show: {
        kind: 'worker',
        who: 'Scout',
        level: 'Trainee',
        updates: [{ time: 'Mon', text: 'Staffed to research gift box prices. Starting as a Trainee.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Scout found five shops like theirs, and what they all charge.',
      show: {
        kind: 'bars',
        head: 'Gift boxes like theirs',
        bars: [
          { label: 'Lowest', value: 38, text: '$38', tone: 'plain', on: 'five' },
          { label: 'Most shops', value: 48, text: '$42–55', tone: 'plain', on: 'what' },
          { label: 'Highest', value: 55, text: '$55', tone: 'plain', on: 'charge' },
        ],
      },
    },
    {
      say: 'A shop showed no price, so Scout didn’t guess.',
      show: {
        kind: 'worker',
        who: 'Scout',
        level: 'Trainee',
        updates: [
          { time: 'Tue 10:20', text: 'Five shops sell boxes like yours. Most charge $42 to $55.', status: 'done', on: 0.05 },
          { time: 'Tue 10:20', text: 'One lists no price, so I left it out.', status: 'done', on: 'guess' },
        ],
      },
    },
    {
      say: 'We watched the first week with them. The price itself was the owner’s call.',
      show: {
        kind: 'worker',
        who: 'Scout',
        level: 'Trainee',
        updates: [{ time: 'Tue 10:21', text: 'I didn’t contact anyone. The price is yours to set.', status: 'needs-you', on: 'call' }],
      },
      tone: 'ink',
      drop: 'call',
    },
    {
      say: 'The owner set the price, and the box was listed that week.',
      show: {
        kind: 'approve',
        label: 'Scout · for the owner',
        title: 'Gift box price',
        body: 'A mug and two bowls, $48.',
        yes: 'Set it',
        no: 'Change',
        result: 'Listed for the holidays',
        on: 'price',
      },
    },
    {
      say: 'What job is nobody doing for you?',
      show: { kind: 'title', text: 'What job is nobody doing for you?', hl: 'nobody' },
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
    opening: 'Customers kept asking for a gift box, and nobody knew what to charge.',
    more: 'An example: a three-person ceramics shop. On the free setup call the owner named the job nobody had time for. We staffed Scout, the market researcher on Chief’s AI team, as a Trainee and watched the first week with them.',
    ask: 'Tell us your jobs on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'Customers kept asking for a gift box, and nobody knew what to charge.\n\nAn example: a three-person ceramics shop, all three busy at the wheel before the holidays. On the free setup call, the owner named that job. We staffed Scout, the market researcher, as a Trainee and watched the first week with them.\n\nScout found five shops selling boxes like theirs. Most charge $42 to $55. One showed no price, so Scout left it out instead of guessing, and didn’t contact anyone.\n\nThe price was the owner’s call. They set $48, and the box was listed that week. We set up your team the same way, on a free 30-minute call:',
    x: 'Customers kept asking for a gift box, and nobody knew what to charge. An example: we staffed Scout for a three-person ceramics shop. Five shops compared by Tuesday; the price stayed the owner’s call.',
    tags: ['smallbusiness', 'ceramics', 'pricing'],
  },
}
