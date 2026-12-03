import type { ReelSpec } from '../engine/types'

// Promotion: Mercury (head of marketing, Marketing, usually a Junior) writes the weekly marketing
// plan for the homepage's example business, a one-person consulting firm. As a Junior, every Monday
// plan waited for the consultant's yes, which often came days late. After eight Mondays approved
// without a change, the consultant promotes Mercury to Senior on one job, the Monday plan: now it
// goes out Monday and Mercury tells the consultant after. Mercury never spends money without a yes
// (VOICE.md), so anything that costs money still waits. Names and numbers are the example's.
//
// The story in four lines:
//   Hook: every Monday, the marketing plan sat waiting until the consultant found time.
//   Open loop: Mercury, a Junior, showed every plan first and waited for a yes.
//   Turn (drop): eight Mondays without a change, so Mercury is promoted to Senior on the plan.
//   What changed: the plan goes out on Monday; only what costs money still waits.
//
// Opens on a `board` (the plan stuck at "Waiting for you"), the first board opening.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Every Monday, the marketing plan sat waiting until the consultant found time.',
      show: { kind: 'board', title: 'Monday’s marketing plan', who: 'Mercury', steps: ['Drafted', 'Waiting for you', 'Out'], from: 0, on: ['sat'] },
    },
    {
      say: 'An example: a one-person consulting firm. Mercury runs their marketing, and started as a Junior.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        head: 'An example: a consulting firm',
        hl: 'consulting firm',
        level: 'Junior',
        updates: [{ time: 'Mon 8:00 am', text: 'This week: two emails and one post. Ready for your OK.', status: 'needs-you', on: 'marketing' }],
      },
      tone: 'ink',
    },
    {
      say: 'So Mercury showed every plan first, and waited for a yes.',
      show: { kind: 'approve', label: 'Mercury · for the consultant', title: 'This week: 2 emails, 1 post', yes: 'Go ahead', no: 'Not yet', result: 'Approved Wednesday', on: 'yes' },
    },
    {
      say: 'Eight Mondays in a row, the plan was approved without a change.',
      show: { kind: 'count', head: 'Mondays in a row', from: 0, to: 8, line: 'approved without a change', tone: 'plain', on: 'Eight' },
    },
    {
      say: 'So the consultant promoted Mercury to Senior, on the Monday plan.',
      show: { kind: 'worker', who: 'Mercury', level: 'Junior', promote: { to: 'Senior', on: 'promoted' } },
      tone: 'ink',
      drop: 'promoted',
    },
    {
      say: 'Now the plan goes out on Monday, and Mercury tells the consultant after.',
      show: {
        kind: 'chat',
        where: 'Mercury · the example firm',
        messages: [
          { who: 'Mercury', agent: true, text: 'This week’s plan went out to the team. Two emails, one post.', on: 'goes' },
          { who: 'The consultant', text: 'Saw it. Looks right.', on: 'after' },
        ],
      },
    },
    {
      say: 'Anything that costs money still waits for a yes.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        level: 'Senior',
        updates: [{ time: 'Mon 8:05 am', text: 'The workshop ad would cost $150. That one’s yours.', status: 'needs-you', on: 'money' }],
      },
      tone: 'ink',
    },
    {
      say: 'Who writes your Monday plan?',
      show: { kind: 'title', text: 'Who writes your Monday plan?', hl: 'Monday plan?' },
      tone: 'marker',
    },
    {
      say: 'Get Mercury on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Mercury on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Every Monday, the marketing plan sat waiting until the consultant found time.',
    more: 'An example: a one-person consulting firm. Mercury, the head of marketing on Chief’s AI team, started as a Junior: every weekly plan waited for a yes. After eight Mondays approved without a change, the consultant promoted Mercury to Senior on the Monday plan. Anything that costs money still waits.',
    ask: 'Start your AI employees as trainees and promote them as they earn it. The setup call is free at letchief.work.',
    linkedin:
      'An example: a one-person consulting firm. Mercury, the AI employee who runs their marketing, started as a Junior, so every weekly plan waited for the owner’s yes.\n\nEight Mondays in a row it was approved without a change. So the consultant promoted Mercury to Senior on that one job. Now the plan goes out Monday and Mercury tells the owner after.\n\nMercury never spends money without a yes. The $150 workshop ad still waits.\n\nEvery worker on Chief has a level you set. We set up your team with you on a free 30-minute call:',
    x: 'An example: after eight Mondays approved without a change, Mercury moved up to Senior on the plan. Anything that costs money still waits.',
    tags: ['marketing', 'smallbusiness', 'consulting'],
  },
}
