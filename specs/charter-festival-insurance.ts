import type { ReelSpec } from '../engine/types'

// Job story: Charter (legal, Operations) for a made-up small taco truck (an example). The truck has a
// festival on Saturday and its insurance runs out on Friday. Charter, a Trainee there, finds the rule in
// the festival's paperwork, checks the truck's other papers, and brings the owners one question: renew
// for the year, or cover just Saturday? The one-day price isn't listed anywhere, so Charter says so. The
// owners call their insurer and renew for the year, and the proof goes to the festival on Thursday. From
// Charter's lines in VOICE.md (reads the fine print; never signs anything) and the homepage's Trainee
// level (runs everything by you). The truck, the festival and the dates are the example's, not results.
//
// The story in four lines:
//   Hook: the food truck has a festival on Saturday, and its insurance runs out Friday.
//   Open loop: the festival turns away any truck that isn't covered that day.
//   Turn (drop): Charter doesn't sign or buy anything, so the choice goes to the owners.
//   What changed: the proof was in on Thursday, and the truck opens Saturday.
//
// Keeps the December 28 review (the owner's concrete choice, the unknown price left unknown).
// New on purpose: the hook is two dates that miss each other by a day, with nobody waiting on a
// reply. Not charter-renewals (contracts that renew on their own).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'The food truck has a festival on Saturday. Its insurance runs out Friday.',
      show: {
        kind: 'title',
        text: 'Festival Saturday. Insurance runs out Friday.',
        hl: 'out Friday.',
      },
    },
    {
      say: 'An example: a small taco truck. Charter reads their paperwork, as a Trainee.',
      show: {
        kind: 'worker',
        who: 'Charter',
        head: 'An example: a small taco truck',
        hl: 'taco truck',
        level: 'Trainee',
        updates: [{ time: 'Tue 9:10', text: 'Reading the festival’s rules, all 8 pages.', on: 'reads' }],
      },
    },
    {
      say: 'Page six had the catch. Every truck has to be insured on the day.',
      show: {
        kind: 'doc',
        source: 'Festival rules, page 6',
        title: 'Food trucks',
        text: 'Show us insurance that covers Saturday, or you can’t open.',
        hl: 'covers Saturday,',
        on: 'insured',
      },
    },
    {
      say: 'The truck’s other papers are good until spring.',
      show: {
        kind: 'missing',
        head: 'The truck’s other papers',
        mark: 'tick',
        items: [
          { label: 'Food permit: good to May', on: 'other' },
          { label: 'Fire check: good to April', on: 'good' },
        ],
      },
    },
    {
      say: 'Charter doesn’t buy or sign anything. So the owners got a question: the whole year, or just Saturday?',
      show: {
        kind: 'worker',
        who: 'Charter',
        level: 'Trainee',
        updates: [
          { time: 'Tue 10:30', text: 'No one-day price is listed. Your insurer can tell you.', status: 'done', on: 'sign' },
          { time: 'Tue 10:31', text: 'Renew for the year, or cover just Saturday?', status: 'needs-you', on: 'question' },
        ],
      },
      tone: 'ink',
      drop: 'question',
    },
    {
      say: 'They called their insurer, and renewed for the year.',
      show: {
        kind: 'chat',
        where: 'Charter · Wednesday',
        messages: [
          { who: 'The owners', text: 'Renewed for the year. New papers attached.', on: 'called' },
          { who: 'Charter', agent: true, text: 'Read them. Saturday is covered.', on: 'renewed' },
        ],
      },
    },
    {
      say: 'The proof went in on Thursday. The truck opens Saturday at noon.',
      show: {
        kind: 'approve',
        label: 'Email · to the festival',
        title: 'Proof of insurance',
        body: 'Covers Saturday. New dates on page 1.',
        yes: 'Send it',
        result: 'Sent Thursday.',
        on: 'proof',
      },
    },
    {
      say: 'Who checks the dates on your paperwork?',
      show: { kind: 'title', text: 'Who checks the dates on your paperwork?', hl: 'your paperwork?' },
      tone: 'marker',
    },
    {
      say: 'Get Charter on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Charter on your team.', hl: 'Charter' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'The food truck has a festival on Saturday. Its insurance runs out Friday.',
    more: 'An example: a small taco truck. Charter, the legal worker on Chief’s AI team, found the rule on page 6 of the festival’s paperwork: no cover on the day, no opening. Charter doesn’t buy or sign anything, so the owners got one question: renew for the year, or cover just Saturday? They renewed, and the proof went in on Thursday.',
    ask: 'Get Charter on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small taco truck, four days before a festival.\n\nCharter, their AI employee for legal, read all eight pages of the festival’s rules. Page 6 says a truck has to show insurance that covers the day, or it can’t open. The food permit and the fire check were good until spring.\n\nCharter doesn’t buy or sign anything. The owners got one question: renew for the year, or cover just Saturday? No one-day price was listed, and Charter said so.\n\nThey called their insurer and renewed for the year. The proof went to the festival on Thursday.\n\nMeet the team:',
    x: 'An example: Charter found the rule on page 6 of the festival’s paperwork, then asked the taco truck’s owners: renew for the year, or cover just Saturday? The proof went in Thursday.',
    tags: ['smallbusiness', 'foodtruck', 'insurance'],
  },
}
