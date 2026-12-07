import type { ReelSpec } from '../engine/types'

// Job-story: Crier (social media, Marketing) writes the sale posts for the homepage's example
// business, a one-host cooking channel, and keeps the terms in every post. The job comes from the
// Chief blog post "AI promotion drafts: keep the exclusions with the offer": the worker drafts from
// the offer and its exclusions, a person checks the claims and terms, and when two sources disagree
// the worker stops and asks one specific question. Crier never does hype, so the posts say who the
// sale is for and when it ends. Names, dates and numbers are the example's, not results.
//
// The story in four lines:
//   Hook: last sale, the post skipped the fine print, and viewers' codes failed all weekend.
//   Open loop: this time Crier wrote the posts, with the terms in each.
//   Turn (drop): one question for the host: the sale page says Sunday, the email says Monday.
//   What changed: the host picked Sunday, read each post, and nobody had to ask what the code covered.
//
// Follows the rule in LEARNED.md (customers in the hook) and tries the hint (a clock beside them:
// all weekend). Opens on a viewers' `chat`.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Last sale, the post skipped the fine print, and viewers’ codes failed all weekend.',
      show: {
        kind: 'chat',
        where: 'Comments · the last sale',
        messages: [
          { who: 'A viewer', text: 'My code didn’t work on the pasta class.', on: 'skipped' },
          { who: 'Another viewer', text: 'Same here. Is it only for bread?', on: 'codes' },
        ],
      },
    },
    {
      say: 'An example: a one-host cooking channel.',
      show: { kind: 'title', text: 'An example: a one-host cooking channel.', hl: 'cooking channel.' },
    },
    {
      say: 'This time, Crier wrote the sale posts, with the terms in each post.',
      show: {
        kind: 'worker',
        who: 'Crier',
        updates: [{ time: 'Mon 9:00 am', text: 'Wrote 3 posts for the winter sale. Each says who it’s for and when it ends.', status: 'done', on: 'wrote' }],
      },
    },
    {
      say: 'Twenty percent off the bread class. New students only.',
      show: { kind: 'doc', source: 'Sale post · draft', title: 'Winter sale', text: '20% off the bread class. New students only. Ends Sunday night.', hl: 'New students only.', on: 'New' },
      tone: 'ink',
    },
    {
      say: 'Then a question went to the host. The sale page said Sunday, and the email said Monday.',
      show: {
        kind: 'worker',
        who: 'Crier',
        updates: [
          { time: 'Mon 9:02 am', text: 'Three posts are ready for you to read.', status: 'done', on: 0.05 },
          { time: 'Mon 9:03 am', text: 'The sale page says it ends Sunday. Your email says Monday. Which is right?', status: 'needs-you', on: 'page' },
        ],
      },
      drop: 'question',
    },
    {
      say: 'The host picked Sunday, and read each post before it went out.',
      show: { kind: 'approve', label: 'The sale ends', title: 'Sunday night', yes: 'Sunday', no: 'Monday', result: 'Sunday', on: 'picked' },
    },
    {
      say: 'That weekend, nobody had to ask what the code covered.',
      show: {
        kind: 'worker',
        who: 'Crier',
        updates: [
          { time: 'Wed 10:00 am', text: 'Posted the first sale post, terms included.', status: 'posted', on: 'weekend' },
          { time: 'Sun 9:00 pm', text: 'The sale ended. No one wrote in about a code.', status: 'done', on: 'ask' },
        ],
      },
      tone: 'ink',
    },
    {
      say: 'Do your sale posts carry the terms?',
      show: { kind: 'title', text: 'Do your sale posts carry the terms?', hl: 'the terms?' },
      tone: 'marker',
    },
    {
      say: 'Get Crier on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Crier on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Last sale, the post skipped the fine print, and viewers’ codes failed all weekend.',
    more: 'An example: a one-host cooking channel. Crier, the social media worker on Chief’s AI team, wrote the next sale’s posts with the terms in each: new students only, ends Sunday. The sale page and the email disagreed on the end date, so that question went to the host.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'Last sale, the post skipped the fine print, and viewers’ codes failed all weekend.\n\nAn example: a one-host cooking channel. This time Crier, their AI employee for social media, wrote the three sale posts with the terms in each: twenty percent off the bread class, new students only, ends Sunday night.\n\nThen Crier stopped on a detail. The sale page said the sale ended Sunday, and the host’s email said Monday. Crier didn’t pick a date. The question went to the host, who chose Sunday and read each post before it went out.\n\nThat weekend, nobody had to ask what the code covered. We set up your team with you on a free 30-minute call:',
    x: 'Last sale, the post skipped the fine print, and viewers’ codes failed all weekend. An example: this time Crier wrote the posts with the terms in each, and asked the host which end date was right.',
    tags: ['creators', 'socialmedia', 'smallbusiness'],
  },
}
