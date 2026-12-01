import type { ReelSpec } from '../engine/types'

// Promotion: Beacon (customer support) starts as a Trainee at the homepage's example ceramics shop,
// running every reply by the owner (the homepage's $240 cracked-bowl refund), and is promoted to
// Junior once the owner stops changing the replies. Over $200 still waits. All of it an example.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/answer-customer-emails',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'On day one, Beacon couldn’t send a single reply alone.',
      show: { kind: 'title', text: 'Beacon couldn’t send a single reply.', hl: 'a single reply.' },
    },
    {
      say: 'This is an example: a ceramics shop. Beacon started as a Trainee, so every reply waited for the owner.',
      show: {
        kind: 'worker',
        who: 'Beacon',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        level: 'Trainee',
        updates: [{ time: '7:52 am', text: 'Cracked bowl, $240 refund. I’d send a new one. OK?', status: 'needs-you', on: 'Trainee' }],
      },
    },
    {
      say: 'Every morning, the owner read Beacon’s plan and said yes.',
      show: { kind: 'approve', label: 'Beacon · for the owner', title: 'Refund $240 and send a new bowl', yes: 'Go ahead', no: 'Not yet', result: 'Sent', on: 'plan' },
    },
    {
      say: 'A month in, the owner hadn’t changed a single reply.',
      show: { kind: 'count', head: 'Mornings in a row', from: 0, to: 30, line: 'and the owner changed nothing', tone: 'plain', on: 'month' },
    },
    {
      say: 'So the owner promoted Beacon to Junior.',
      show: { kind: 'worker', who: 'Beacon', level: 'Trainee', promote: { to: 'Junior', on: 'promoted' } },
      tone: 'ink',
      drop: 'promoted',
    },
    {
      say: 'Now Beacon drafts every reply, and anything over two hundred dollars still waits.',
      show: {
        kind: 'chat',
        where: 'Beacon · the example shop',
        messages: [
          { who: 'Beacon', agent: true, text: 'Drafted 6 replies from overnight. Ready for you.', on: 'drafts' },
          { who: 'Beacon', agent: true, text: 'One wants a refund over $200, so that one’s yours.', on: 'over' },
        ],
      },
    },
    {
      say: 'Who answers your customers?',
      show: { kind: 'title', text: 'Who answers your customers?', hl: 'your customers?' },
      tone: 'marker',
    },
    {
      say: 'Get Beacon on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Beacon on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Beacon started as a Trainee. A month later, the owner promoted Beacon to Junior.',
    more: 'An example: a three-person ceramics shop. As a Trainee, Beacon ran every customer reply by the owner first. After a month of replies she never had to change, she moved Beacon to Junior: now Beacon drafts every reply, and refunds over $200 still wait for her.',
    ask: 'Start your AI employees as trainees and promote them as they earn it. The setup call is free at letchief.work.',
    linkedin:
      'An example from a three-person ceramics shop. Beacon, the customer support worker on Chief’s AI team, started as a Trainee: every reply waited for the owner’s go. After a month in which she never had to change one, she promoted Beacon to Junior, so Beacon now drafts every reply and she checks it before it goes. Refunds over $200 still wait for her. Every worker on Chief has a level you set, and you can change it any time.',
    x: 'An example from a ceramics shop: every reply waited for the owner’s go, until a month of replies she never changed. Now Beacon drafts them all, and refunds over $200 still wait for her.',
    tags: ['smallbusiness', 'customersupport', 'customerservice'],
  },
}
