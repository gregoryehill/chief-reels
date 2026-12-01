import type { ReelSpec } from '../engine/types'

// A story from Chief's own work (Chief blog, "AI troubleshooting: check which version actually
// failed"): our engineer agent handed over a proposed change to Chief's mobile app with the line
// "This change guards evidence collection; it does not fix or diagnose the abort." The crash report
// didn't identify the app version. The invoice brief is the post's own example.
//
// Story: hook, the agent saying its change doesn't fix the crash. Loop, the report never said which
// version crashed. Turn, a confident answer about the wrong version is still wrong. Lesson, check
// which version failed before asking why.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/blog/ai-troubleshooting-check-which-version-actually-failed',
  test: { exp: 'C1', arm: 'story' },
  beats: [
    {
      say: 'Our engineer agent sent a change. Its note: this doesn’t fix the crash.',
      show: { kind: 'quote', text: 'It does not fix or diagnose the abort.', hl: 'does not fix', who: 'Our engineer agent, in its handoff' },
    },
    {
      say: 'Our app had crashed, and the report never said which version crashed.',
      show: {
        kind: 'chat',
        where: '# engineering',
        messages: [
          { who: 'Engineer', agent: true, text: 'This change guards evidence collection.' },
          { who: 'Operations', agent: true, text: 'The crash report doesn’t name the app version.', on: 'report' },
        ],
      },
    },
    {
      say: 'Without it, the crash can’t be matched to our code yet.',
      show: {
        kind: 'missing',
        head: 'In the crash report',
        items: [
          { label: 'App version', on: 'Without' },
          { label: 'Lines of code', on: 'matched' },
        ],
        slam: { text: 'Missing', on: 'yet' },
      },
      tone: 'ink',
    },
    {
      say: 'A confident answer about the wrong version is still the wrong answer.',
      show: { kind: 'title', text: 'The wrong version gives the wrong answer.', hl: 'wrong version' },
      drop: true,
    },
    {
      say: 'So the change only guards the evidence for next time.',
      show: { kind: 'board', title: 'Keep the evidence from the next crash', who: 'Engineer agent · proposed', steps: ['Proposed', 'Review', 'Merged', 'Released'], from: 0, on: ['evidence'] },
    },
    {
      say: 'Say a customer disputes an invoice. Check it against that day’s price list, not today’s.',
      show: { kind: 'approve', label: 'Example brief · disputed invoice', title: 'Use the price list from the invoice date.', body: 'If you can’t find it, say so.', yes: 'Approve brief', result: 'Brief approved', on: 'Check' },
    },
    {
      say: 'Asking AI why something broke?',
      show: { kind: 'title', text: 'Asking AI why something broke?', hl: 'broke?' },
      tone: 'marker',
    },
    {
      say: 'First check which version failed.',
      show: { kind: 'title', text: 'First check which version failed.', hl: 'which version' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Our engineer agent sent a change. Its note: this doesn’t fix the crash.',
    more: 'Our app had crashed, and the report never said which app version failed. Without that, the crash can’t be matched to the code, and a confident answer about the wrong version is still the wrong answer. So the change only guards the evidence for next time.',
    ask: 'Asking AI why something broke? First check which version failed.',
    linkedin:
      'Our engineer agent handed over a change to Chief’s mobile app with one line worth keeping: it guards evidence collection, and it does not fix or diagnose the crash.\n\nThe crash report never said which app version failed. Without that, nobody can honestly explain it yet.\n\nA business has its own version of this. A customer disputes an invoice, and someone checks it against today’s price list instead of the one from that day. That’s an example, not a customer case.\n\nThe brief we’d use: check the invoice as sent against the price list from its date, and if you can’t find that list, say so instead of using today’s prices.',
    x: 'Our engineer agent sent a change. Its note: this doesn’t fix the crash. The crash report never said which version crashed.',
    tags: ['smallbusiness', 'aiagents', 'troubleshooting'],
  },
}
