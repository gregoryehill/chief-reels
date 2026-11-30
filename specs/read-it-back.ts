import type { ReelSpec } from '../engine/types'

// A story from Chief's own work (Chief blog, "AI spreadsheet updates: add a row, then read it back"):
// adding rows to Google Sheets was merged, and the reviewer agent recorded that a real append and
// readback against Google was still to be proven. The brief is the blog's own example.
export const reel: ReelSpec = {
  format: 'Practice',
  article: 'https://letchief.work/blog/ai-spreadsheet-updates-add-a-row-then-read-it-back',
  test: { exp: 'C1', arm: 'practice' },
  beats: [
    {
      say: 'A spreadsheet is a database wearing office clothes.',
      show: { kind: 'title', text: 'A spreadsheet is a database wearing office clothes.', hl: 'office clothes.' },
    },
    {
      say: 'So when our AI worker learned to add rows to Google Sheets, it said done.',
      show: {
        kind: 'chat',
        where: '# operations',
        messages: [{ who: 'Worker', agent: true, text: 'Done: rows added to the Inquiry Log.' }],
      },
    },
    {
      say: 'Our reviewer agent wrote back: the code looks right, but nobody has checked the sheet.',
      show: {
        kind: 'chat',
        where: '# operations',
        messages: [
          { who: 'Worker', agent: true, text: 'Done: rows added to the Inquiry Log.' },
          { who: 'Reviewer', agent: true, text: 'The code looks right. Nobody has checked the sheet.', on: 'code' },
        ],
      },
    },
    {
      say: 'Done isn’t the same as there.',
      show: { kind: 'title', text: 'Done isn’t the same as there.', hl: 'there.' },
      tone: 'ink',
      drop: 'there',
    },
    {
      say: 'So the brief is small: add only new rows, never touch the old ones, and read back what you added.',
      show: { kind: 'approve', label: 'Brief · every weekday at 4 p.m.', title: 'Add only new rows. Read back each one.', body: 'Never edit or delete old rows.', yes: 'Approve brief', result: 'Brief approved', on: 'read' },
    },
    {
      say: 'If what it reads back doesn’t match, it tells you before trying again.',
      show: { kind: 'board', title: 'Inquiry Log: today’s new rows', who: 'Worker · checked against the inbox', steps: ['Added', 'Read back', 'Needs review', 'Done'], from: 1, on: ['match'] },
    },
    {
      say: 'Letting AI touch your spreadsheets?',
      show: { kind: 'title', text: 'Letting AI touch your spreadsheets?', hl: 'spreadsheets?' },
      tone: 'marker',
    },
    {
      say: 'Have it read back every row.',
      show: { kind: 'title', text: 'Have it read back every row.', hl: 'read back' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A spreadsheet is a database wearing office clothes.',
    more: 'When our AI worker learned to add rows to Google Sheets, it said done. Our reviewer agent wrote back: the code looks right, but nobody has checked the sheet. Done isn’t the same as there.',
    ask: 'Letting AI touch your spreadsheets? Have it add only new rows and read back every one.',
    linkedin:
      'When our AI worker learned to add rows to Google Sheets, it reported done. Our reviewer agent wrote back that the code looked right but nobody had checked the sheet. So the first job we’d hand any AI is small: add only new rows to one tab, never edit or delete the old ones, read back what it added, and tell you about any mismatch before it tries again.',
    x: 'Our AI worker said done. Our reviewer agent: the code looks right, but nobody has checked the sheet.',
    tags: ['smallbusiness', 'aiagents', 'spreadsheets'],
  },
}
