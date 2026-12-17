import type { ReelSpec } from '../engine/types'

// Staffing: Chief as a staffing agency. The homepage's four-person software startup (an example) had
// a customer asking for a yearly price by Friday, and had never set one. Nobody had time to research
// it, so on the free setup call we staffed Scout (market research, Marketing). Scout read the public
// pricing pages of six tools like theirs: three take two months off a yearly plan, one takes one
// month, and two don't publish a yearly price. Scout left those two blank instead of guessing and
// contacted no one. The founders set the price, and we watched that first week with them. From the
// homepage (we staff your team and watch the first week with you), Scout's lines in VOICE.md (comes
// back with a short list; knows what competitors charge; never contacts anyone for you or guesses
// when a source is missing) and the weekly review (keep the unknown in what's said and shown). The
// startup, the tools and the numbers are the example's, not results.
//
// The story in four lines:
//   Hook: a customer wanted a yearly price by Friday; the startup had never set one.
//   Open loop: nobody had time, so on the setup call we staffed Scout on the research.
//   Turn (drop): two tools don't publish a yearly price; Scout left them blank and contacted no one.
//   What changed: the founders set the price; we watched the first week with them.
//
// Staffing has the review's best Facebook day2 median (67) and is still a thin arm (8 written). A
// pricing job, not a supplier comparison, so it keeps the playbook's distance from recent Scout
// supplier films; Scout's measured bottom reel (scout-box-makers-senior) was a 38-second promotion
// with a ceramics hook, and this is a shorter staffing cut with a startup. The startup example is
// back in rotation as the playbook asks. Marketing last starred December 16 (Mercury).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/compare-supplier-quotes',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'A customer wanted a yearly price by Friday. The startup had never set one.',
      show: {
        kind: 'chat',
        where: 'Sales email · Tuesday 2:15',
        messages: [{ who: 'A customer', text: 'Do you have a yearly plan? We decide Friday.', on: 'yearly' }],
      },
    },
    {
      say: 'An example: a four-person software startup.',
      show: { kind: 'title', text: 'An example: a four-person software startup.', hl: 'software startup.' },
    },
    {
      say: 'Nobody had time for it. On the setup call, we staffed Scout.',
      show: {
        kind: 'worker',
        who: 'Scout',
        level: 'Senior',
        updates: [{ time: 'Tue 3:00', text: 'Staffed on pricing research. I’ll come back with a short list.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Scout checked tools like theirs, from their public pricing pages.',
      show: { kind: 'count', head: 'Tools like yours', from: 0, to: 6, line: 'public pricing pages checked', tone: 'plain', on: 'tools' },
    },
    {
      say: 'Half of them take two months off a yearly plan.',
      show: {
        kind: 'bars',
        head: 'Off a yearly plan',
        bars: [
          { label: 'Two months off', value: 3, text: '3 tools', on: 'half' },
          { label: 'One month off', value: 1, text: '1 tool', on: 'yearly' },
        ],
      },
    },
    {
      say: 'A couple didn’t publish a yearly price. Scout left them blank and contacted no one.',
      show: {
        kind: 'worker',
        who: 'Scout',
        level: 'Senior',
        updates: [
          { time: 'Wed 11:20', text: 'Three of six take two months off yearly. One takes one.', status: 'done', on: 'couple' },
          { time: 'Wed 11:21', text: 'Two don’t publish one. Left blank, not guessed. Your price to set.', status: 'needs-you', on: 'blank' },
        ],
      },
      tone: 'ink',
      drop: 'blank',
    },
    {
      say: 'The founders set the price themselves. We watched that first week with them.',
      show: {
        kind: 'approve',
        label: 'Reply · the customer',
        title: 'Yearly plan: twelve months for the price of ten',
        yes: 'Send',
        result: 'Sent Thursday.',
        on: 'set',
      },
    },
    {
      say: 'Who researches your prices?',
      show: { kind: 'title', text: 'Who researches your prices?', hl: 'prices?' },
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
    opening: 'A customer wanted a yearly price by Friday. The startup had never set one.',
    more: 'An example: a four-person software startup. On the setup call we staffed Scout, the market research worker on Chief’s AI team. Scout checked six tools’ public pricing pages, left the two with no yearly price blank and contacted no one. The founders set the price.',
    ask: 'Tell us the job nobody has time for on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a four-person software startup. Nobody had time to research a yearly price, so on the free setup call we staffed Scout, the market research worker.\n\nScout checked the public pricing pages of six tools like theirs. Three take two months off a yearly plan. One takes one month.\n\nTwo don’t publish a yearly price. Scout left them blank instead of guessing, and contacted no one.\n\nThe founders set the price, and we watched that first week with them.\n\nTell us the job nobody on your team has time for, on a free 30-minute call:',
    x: 'An example: Scout checked six tools’ public pricing pages for a startup. Three take two months off yearly, one takes one. Two publish no yearly price, so Scout left them blank. The founders set the price.',
    tags: ['startup', 'pricing', 'smallbusiness'],
  },
}
