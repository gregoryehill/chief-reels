import type { ReelSpec } from '../engine/types'

// Promotion: Mercury (head of marketing, Marketing) moves from Trainee to Junior on one job, the
// welcome emails a new trial user gets, for the homepage's four-person software startup (an example).
// Forty people started a free trial on Tuesday and nobody had written what they'd hear next. Mercury
// drafted three welcome emails as a Trainee, so every draft waited for the founders. Mercury wrote
// only what ships today (the PDF export isn't out, so no promise about it) and asked before offering
// a discount. After six weeks of drafts the founders sent unchanged, they moved Mercury to Junior on
// welcome emails. Pricing questions still go to the founders. From Mercury's lines in VOICE.md (the
// planner who keeps everyone on brand; never spends money without your yes, never claims a number
// nobody measured) and the weekly review (keep exceptions in what's said and shown). The startup, the
// trial count, the drafts and the discount are the example's, not results.
//
// The story in four lines:
//   Hook: forty people started a free trial Tuesday; nobody had written what they'd hear next.
//   Open loop: Mercury, a Trainee, drafts three welcome emails, the first due Thursday.
//   Turn (drop): twelve drafts sent unchanged, so the founders move Mercury to Junior.
//   What changed: new trials hear back the next morning; pricing stays with the founders.
//
// Mercury has had the longest wait in the crew (last starred December 9), brought back on purpose
// with a customers-and-a-clock hook, as Atlas, Ledger and Gauge were, to tell the hook from the star
// (mercury-opens-not-quotes opened on an owner-side count and a `people` scene; this opens on a trial
// user's `chat`). Promotion has the review's second-best Facebook median; kept near 32 seconds after
// the long-promotion watch. Copy: `linkedin` and `x` follow the opening and do not repeat it.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Forty people started a free trial Tuesday. Nobody had written what they’d hear next.',
      show: {
        kind: 'chat',
        where: 'Trial signup · Tuesday 9:20',
        messages: [{ who: 'A new trial user', text: 'Just signed up. Where do I start?', on: 'trial' }],
      },
    },
    {
      say: 'An example: a four-person software startup. Mercury, their head of marketing, took the welcome emails.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        head: 'An example: a software startup',
        hl: 'software startup',
        level: 'Trainee',
        updates: [{ time: 'Tue 2:00', text: 'Drafting three welcome emails. The first is due Thursday.', status: 'scheduled', on: 'welcome' }],
      },
    },
    {
      say: 'As a Trainee, every draft waited for the founders. Mercury wrote only what works today.',
      show: {
        kind: 'doc',
        source: 'Welcome email 1',
        title: 'Draft for your OK',
        text: 'Export to a spreadsheet works today. PDF export is coming, with no date yet.',
        hl: 'with no date yet.',
        on: 'today',
      },
    },
    {
      say: 'No promise about the PDF export. And no discount without asking.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        level: 'Trainee',
        updates: [
          { time: 'Wed 4:10', text: 'Left out the PDF export. It isn’t out yet.', status: 'done', on: 'PDF' },
          { time: 'Wed 4:12', text: 'Twenty percent off a year’s plan? That one’s your call.', status: 'needs-you', on: 'discount' },
        ],
      },
    },
    {
      say: 'Weeks later, twelve drafts. The founders sent all of them unchanged.',
      show: { kind: 'count', head: 'Drafts sent unchanged', from: 0, to: 12, suffix: ' of 12', line: 'in six weeks', tone: 'plain', on: 'twelve' },
    },
    {
      say: 'So they moved Mercury to Junior on welcome emails.',
      show: { kind: 'worker', who: 'Mercury', level: 'Trainee', promote: { to: 'Junior', on: 'Junior' } },
      tone: 'ink',
      drop: 'Junior',
    },
    {
      say: 'Now new trials hear back the next morning. Pricing questions still go to the founders.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        level: 'Junior',
        updates: [
          { time: 'Wed 8:30', text: 'Welcome email ready for 22 new trials. Take a look before nine.', status: 'scheduled', on: 'morning' },
          { time: 'Wed 8:31', text: 'Three asked about pricing. Those are yours.', status: 'needs-you', on: 'Pricing' },
        ],
      },
    },
    {
      say: 'Who writes to your new customers?',
      show: { kind: 'title', text: 'Who writes to your new customers?', hl: 'new customers?' },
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
    opening: 'Forty people started a free trial Tuesday. Nobody had written what they’d hear next.',
    more: 'An example: a four-person software startup. Mercury, the head of marketing on Chief’s AI team, drafted the welcome emails as a Trainee: only what works today, no discount without asking. After twelve drafts the founders sent unchanged, they moved Mercury to Junior. Pricing questions still go to the founders.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a four-person software startup, and a first welcome email due Thursday.\n\nMercury, their AI head of marketing, drafted three welcome emails as a Trainee, so every draft waited for the founders. Mercury wrote only what works today: the PDF export isn’t out yet, so the emails don’t promise it. A discount for annual plans was left for the founders to decide.\n\nSix weeks and twelve drafts later, the founders had sent every one unchanged. They moved Mercury to Junior on welcome emails. Pricing questions still go to them.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Mercury drafted a startup’s welcome emails as a Trainee. Only what works today, no discount without asking. After twelve drafts sent unchanged, Mercury was moved to Junior.',
    tags: ['startup', 'smallbusiness', 'marketing'],
  },
}
