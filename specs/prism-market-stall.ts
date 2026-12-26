import type { ReelSpec } from '../engine/types'

// Job story: Prism (data analyst, Finance) for a made-up hot sauce maker who works alone (an example).
// Two weekend markets want their stall fee by Wednesday and the owner can only do one. Saturday sells
// more, $620 a day against $480. But Saturday's stall costs $200 a day and Sunday's costs $40, so after
// the fee it is $420 against $440. That is close, and what the owner spends on gas isn't in the sheet,
// so Prism says both and leaves the choice to the owner, who picks the shorter drive and pays the fee.
// From Prism's lines in VOICE.md (explains in plain words; never false precision, or a number with no
// source). The maker, the markets, the sales and the fees are the example's, not results.
//
// The story in four lines:
//   Hook: two markets want a stall fee by Wednesday; the hot sauce maker can pick one.
//   Open loop: on sales alone, Saturday wins.
//   Turn (drop): Saturday's stall costs five times as much, so after fees Sunday is ahead.
//   What changed: the owner picked Sunday and paid the fee a day early.
//
// Keeps the clock in the hook and the December 21 review (the owner's concrete choice, an unknown kept
// unknown). New on purpose: the same two bars shown twice, and the second time the other one is taller.
// Not scout-jar-quotes (a supplier's missing delivery charge) or prism-class-counts (weeks with no count).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/google-sheets-weekly-report',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Two markets want a stall fee by Wednesday. The hot sauce maker can pick one.',
      show: {
        kind: 'chat',
        where: 'Email · Monday 9:15 am',
        messages: [
          { who: 'Saturday market', text: 'Keep your stall? $200 a day.', on: 'markets' },
          { who: 'Sunday market', text: 'Keep your stall? $40 a day.', on: 'Wednesday' },
        ],
      },
    },
    {
      say: 'An example: a hot sauce maker who works alone.',
      show: { kind: 'title', text: 'An example: a hot sauce maker who works alone.', hl: 'hot sauce maker' },
    },
    {
      say: 'Prism, their data analyst, read the sales sheet from the fall.',
      show: {
        kind: 'worker',
        who: 'Prism',
        updates: [{ time: 'Mon 9:40', text: 'Read the sales from 24 market days.', status: 'done', on: 'read' }],
      },
    },
    {
      say: 'On sales alone, Saturday wins.',
      show: {
        kind: 'bars',
        head: 'Sales a day',
        bars: [
          { label: 'Saturday', value: 620, text: '$620', tone: 'plain', on: 'sales' },
          { label: 'Sunday', value: 480, text: '$480', tone: 'plain', on: 'alone' },
        ],
      },
    },
    {
      say: 'But Saturday’s stall costs five times as much. After the fee, Sunday comes out ahead.',
      show: {
        kind: 'bars',
        head: 'After the stall fee',
        bars: [
          { label: 'Saturday', value: 420, text: '$420', tone: 'plain', on: 'costs' },
          { label: 'Sunday', value: 440, text: '$440', tone: 'down', on: 'Sunday' },
        ],
      },
      tone: 'ink',
      drop: 'Sunday',
    },
    {
      say: 'It was close, and gas wasn’t in the sheet. Prism said so, and asked the owner.',
      show: {
        kind: 'worker',
        who: 'Prism',
        updates: [
          { time: 'Mon 10:05', text: 'Sunday is $20 a day ahead, before gas.', status: 'done', on: 'close' },
          { time: 'Mon 10:06', text: 'Gas isn’t in the sheet. Which market?', status: 'needs-you', on: 'asked' },
        ],
      },
    },
    {
      say: 'Sunday is the shorter drive. The owner picked it, and paid the fee on Tuesday.',
      show: {
        kind: 'chat',
        where: 'Prism · Tuesday',
        messages: [
          { who: 'The owner', text: 'Sunday. It’s ten minutes away, and I paid the fee.', on: 'shorter' },
          { who: 'Prism', agent: true, text: 'Added it to the sheet, with a column for gas.', on: 'paid' },
        ],
      },
    },
    {
      say: 'Which of your days pays best?',
      show: { kind: 'title', text: 'Which of your days pays best?', hl: 'pays best?' },
      tone: 'marker',
    },
    {
      say: 'Get Prism on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Prism on your team.', hl: 'Prism' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Two markets want a stall fee by Wednesday. The hot sauce maker can pick one.',
    more: 'An example: a hot sauce maker who works alone. Saturday sold more, but its stall costs five times as much. Prism, the data analyst on Chief’s AI team, compared the two after fees, and Sunday came out $20 a day ahead. Gas wasn’t in the sheet, so Prism said so and asked. The owner picked Sunday, the shorter drive.',
    ask: 'Get Prism on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a hot sauce maker who works alone.\n\nOn sales alone, Saturday wins: $620 a day against $480. Prism, their AI employee for the numbers, took out the stall fees too. Saturday costs $200 a day and Sunday costs $40, so Sunday came out $20 a day ahead.\n\nThat’s close, and what the owner spends on gas wasn’t in the sheet. Prism said both things and left the choice to the owner, who picked Sunday, the shorter drive, and paid the fee a day early.\n\nSee how Prism works from a sheet you already keep:',
    x: 'An example: Saturday sold more, but its stall costs five times as much. After fees, Prism had Sunday $20 a day ahead, with gas still unknown. The owner picked Sunday.',
    tags: ['smallbusiness', 'farmersmarket', 'hotsauce'],
  },
}
