import type { ReelSpec } from '../engine/types'

// Job-story: Mercury (head of marketing, Marketing), a Junior, plans the launch of a class for the
// homepage's one-host cooking channel (an example). Viewers wrote in asking for a knife class and the
// host wants it announced by Friday. Mercury's plan is a page, an email and a clip, each with a date;
// the host says yes; Weaver builds the page and Crier cuts the clip (the crew's handoff). A paid ad is
// the one thing left: Mercury never spends money without your yes, so the host decides, and says no.
// From Mercury's lines in VOICE.md and the homepage's team. The channel, viewers, dates and
// ad price are the example's, not results.
//
// The story in four lines:
//   Hook: thirty viewers asked for a knife class; the host wanted it announced by Friday.
//   Open loop: Mercury planned the launch, and showed the plan first.
//   Turn (drop): a paid ad would cost money, so Mercury asked before spending any.
//   What changed: no ad; the people who asked heard first, on Friday.
//
// Follows the customer-and-clock working default and the December 21 review (one labeled job ending in
// the owner's concrete choice). New on purpose: the owner's answer to the worker is no, and the job
// still gets done. mercury-opens-not-quotes opened on people who didn't ask; this opens on people who did.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Thirty viewers asked for a knife class. The host wanted it announced by Friday.',
      show: {
        kind: 'chat',
        where: 'Channel email · Monday',
        messages: [
          { who: 'A viewer', text: 'Would you ever teach a knife class?', on: 'asked' },
          { who: 'Another viewer', text: 'I’d sign up for a knife class today.', on: 'host' },
        ],
      },
    },
    {
      say: 'An example: a one-host cooking channel. Mercury planned the launch.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        head: 'An example: a cooking channel',
        hl: 'cooking channel',
        level: 'Junior',
        updates: [{ time: 'Mon 1:15', text: 'The knife class plan is ready for your OK.', status: 'needs-you', on: 'planned' }],
      },
    },
    {
      say: 'A page, an email and a clip, each with a date.',
      show: {
        kind: 'missing',
        head: 'The launch plan',
        mark: 'tick',
        items: [
          { label: 'Page · Wednesday', on: 'page' },
          { label: 'Clip · Thursday', on: 'clip' },
          { label: 'Email · Friday', on: 'date' },
        ],
      },
    },
    {
      say: 'The host said yes. Weaver built the page, and Crier cut the clip.',
      show: {
        kind: 'board',
        title: 'Knife class launch',
        who: 'Mercury · for the host',
        steps: ['Approved', 'Page built', 'Clip cut', 'Announced'],
        from: 0,
        on: ['Weaver', 'Crier'],
      },
    },
    {
      say: 'An ad could bring in more people. Mercury asked before spending a dollar.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        level: 'Junior',
        updates: [
          { time: 'Thu 3:00', text: 'The page and the clip are ready.', status: 'done', on: 'ad' },
          { time: 'Thu 3:02', text: 'An ad would cost $150. Nothing’s spent. That one’s yours.', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The host said no ad. Tell the people who asked first.',
      show: {
        kind: 'chat',
        where: 'Mercury · Thursday 3:20',
        messages: [
          { who: 'The host', text: 'Skip the ad. Tell the people who asked first.', on: 'said' },
          { who: 'Mercury', agent: true, text: 'No ad. They’ll hear first, Friday at 9.', on: 'people' },
        ],
      },
    },
    {
      say: 'So on Friday morning, all thirty heard about the class before anyone else.',
      show: {
        kind: 'doc',
        source: 'Email · Friday 9:00',
        title: 'The knife class is open',
        text: 'You asked for it, so you’re hearing first. Saturday, January 16.',
        hl: 'you’re hearing first.',
        on: 'heard',
      },
    },
    {
      say: 'Who plans your next launch?',
      show: { kind: 'title', text: 'Who plans your next launch?', hl: 'next launch?' },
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
    opening: 'Thirty viewers asked for a knife class. The host wanted it announced by Friday.',
    more: 'An example: a one-host cooking channel. Mercury, the head of marketing on Chief’s AI team, planned a page, an email and a clip, and asked before spending anything on an ad. The host skipped the ad and told the people who asked first.',
    ask: 'Tell us which job nobody has time for on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a one-host cooking channel. Mercury, the head of marketing, planned the launch: a page, a clip and an email, each with a date. The host said yes.\n\nWeaver built the page. Crier cut the clip.\n\nAn ad would have cost $150. Mercury never spends money without a yes, so that one went to the host, who skipped it and chose to tell the people who asked first.\n\nThey heard on Friday morning.\n\nTell us the job nobody on your team has time for, on a free 30-minute call:',
    x: 'An example: Mercury planned a cooking channel’s class launch and asked before spending $150 on an ad. The host said no ad, and the people who asked heard first.',
    tags: ['smallbusiness', 'cookingchannel', 'marketing'],
  },
}
