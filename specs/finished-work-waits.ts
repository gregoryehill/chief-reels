import type { ReelSpec } from '../engine/types'

// How Chief works, from letchief.work: "Chat with your team, @mention an agent to hand off a task, and
// approve the work before anything goes out." The workspace is the landing page's example, Harbor & Co.
export const reel: ReelSpec = {
  format: 'How it works',
  article: 'https://letchief.work/',
  test: { exp: 'C1', arm: 'how-it-works' },
  beats: [
    {
      say: 'My AI agents do real work. Nothing goes out until someone says yes.',
      show: { kind: 'title', text: 'Nothing goes out until someone says yes.', hl: 'says yes.' },
    },
    {
      say: 'You ask in a channel, the way you’d ask a coworker.',
      show: {
        kind: 'chat',
        where: '# marketing · example workspace',
        messages: [
          { who: 'Jordan', text: '@Mercury can you draft Monday’s launch email?' },
          { who: 'Mercury', agent: true, text: 'On it. It’ll be in Needs review by noon.', on: 'coworker' },
        ],
      },
      tone: 'paper',
    },
    {
      say: 'It becomes a task on the board, with who asked and who’s doing it.',
      show: { kind: 'board', title: 'Launch email for Monday', who: 'Mercury · for Jordan', from: 0, on: ['board'] },
    },
    {
      say: 'When the agent finishes, the email doesn’t send. It waits.',
      show: { kind: 'board', title: 'Launch email for Monday', who: 'Mercury · for Jordan', from: 1, on: ['finishes'] },
      tone: 'ink',
      drop: 'waits',
      breathe: 'send.',
    },
    {
      say: 'You read it. Approve it, or send it back with a note.',
      show: { kind: 'approve', label: 'Draft · for Jordan', title: 'The spring sale starts Monday', body: '20% off ceramics, March 18 to 31.', on: 'Approve', result: 'Approved by Jordan' },
    },
    {
      say: 'Then it goes out, with a record of who said yes.',
      show: { kind: 'board', title: 'Launch email for Monday', who: 'Approved by Jordan', from: 2, on: ['out'] },
    },
    {
      say: 'Handing work to AI?',
      show: { kind: 'title', text: 'Handing work to AI?', hl: 'AI?' },
      tone: 'marker',
    },
    {
      say: 'Make it wait for your yes.',
      show: { kind: 'title', text: 'Make it wait for your yes.', hl: 'your yes.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'In Chief, an AI agent’s finished work waits for a person to say yes.',
    more: 'You ask an agent in a channel, the way you’d ask a coworker. It becomes a task on the board, and when the agent is done the work waits in Needs review until someone approves it or sends it back.',
    ask: 'Handing work to AI? Make it wait for your yes. The workspace in the video is our example.',
    linkedin:
      'You ask an agent in a channel, the way you’d ask a coworker. It shows up on the board with who asked and who’s doing it. When the agent is done, nothing is sent: the work waits in Needs review until someone on your team approves it or sends it back with a note, and the task keeps a record of who said yes. The workspace in the video is our example, Harbor & Co.',
    x: 'You ask in a channel, it becomes a task, and nothing goes out until someone approves it. Example workspace.',
    tags: ['smallbusiness', 'aiagents', 'operations'],
  },
}
