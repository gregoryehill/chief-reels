import type { ReelSpec } from '../engine/types'

// Job-story: Weaver (design and websites, Projects & engineering) makes the homepage's example
// business, a three-person ceramics shop, look like one shop: the holiday sale's page, ad and post
// had come out in three different looks. Weaver's line on the homepage: "Designed the new pricing
// page, in the same colors as your shop sign." Weaver never uses stock photos, so the one thing left
// for the owner is a photo of the real mugs. Names, days and colors are the example's, not results.
//
// The story in four lines:
//   Hook: the holiday sale's page, ad and post looked like three different shops.
//   Open loop: Weaver took the job Monday, starting from the shop sign's colors.
//   Turn (drop): one thing left for the owner, a photo of the real mugs (no stock photos).
//   What changed: on Friday the sale went out looking like one shop.
//
// Experiment: the first reel to open on a `missing` list (the three pieces, crossed out), and to end
// the story on the same list ticked.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'The holiday sale page, the ad and the post looked like three different shops.',
      show: {
        kind: 'missing',
        head: 'One sale, three looks',
        items: [
          { label: 'The sale page', on: 'page' },
          { label: 'The ad', on: 'ad' },
          { label: 'The post', on: 'post' },
        ],
        mark: 'cross',
      },
    },
    {
      say: 'An example: a three-person ceramics shop. Weaver, their designer, took the job Monday.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        head: 'An example: a ceramics shop',
        hl: 'ceramics shop',
        updates: [{ time: 'Mon 9:05 am', text: 'Took the holiday sale: the page, the ad and the post.', status: 'scheduled', on: 'took' }],
      },
    },
    {
      say: 'Weaver started with the shop sign’s colors.',
      show: { kind: 'board', title: 'Holiday sale: page, ad, post', who: 'Weaver', steps: ['To do', 'Designing', 'Ready for you'], from: 0, on: ['started'] },
      tone: 'ink',
    },
    {
      say: 'By Tuesday, the page, the ad and the post all matched the sign.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        updates: [{ time: 'Tue 2:10 pm', text: 'Redid the page, the ad and the post in the colors of your shop sign.', status: 'done', on: 'matched' }],
      },
    },
    {
      say: 'The last thing went to the owner: a photo of the real mugs. Weaver doesn’t use stock photos.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        updates: [
          { time: 'Tue 2:12 pm', text: 'All three match the sign.', status: 'done', on: 0.05 },
          { time: 'Tue 2:14 pm', text: 'Needs a photo of your real mugs. I don’t use stock photos.', status: 'needs-you', on: 'photo' },
        ],
      },
      tone: 'ink',
      drop: 'photo',
    },
    {
      say: 'The owner sent it that afternoon.',
      show: {
        kind: 'chat',
        where: 'Weaver · the example shop',
        messages: [
          { who: 'The owner', text: 'Here are the mugs from this week’s kiln.', on: 'sent' },
          { who: 'Weaver', agent: true, text: 'Added to all three. Ready for Friday.', on: 'afternoon' },
        ],
      },
    },
    {
      say: 'On Friday, the sale went out looking like a single shop.',
      show: {
        kind: 'missing',
        head: 'One sale, one look',
        items: [
          { label: 'The sale page', on: 'sale' },
          { label: 'The ad', on: 'went' },
          { label: 'The post', on: 'single' },
        ],
        mark: 'tick',
      },
    },
    {
      say: 'Does your sale look like one shop?',
      show: { kind: 'title', text: 'Does your sale look like one shop?', hl: 'one shop?' },
      tone: 'marker',
    },
    {
      say: 'Get Weaver on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Weaver on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'The holiday sale page, the ad and the post looked like three different shops.',
    more: 'An example: a three-person ceramics shop. Weaver, the designer on Chief’s AI team, redid all three in the colors of the shop sign. Weaver doesn’t use stock photos, so the one thing left for the owner was a photo of the real mugs.',
    ask: 'Grow your business without hiring. Get your team at letchief.work. The setup call is free.',
    linkedin:
      'An example: a three-person ceramics shop. Weaver, the AI employee who handles design and the website, took the job on Monday and started from the colors of the shop sign.\n\nBy Tuesday all three matched. The last thing went to the owner: a photo of the real mugs, because Weaver doesn’t use stock photos. The owner sent it that afternoon.\n\nOn Friday the sale went out looking like one shop. Weaver is one of 15 workers on Chief’s ready-made team. We set it up with you on a free 30-minute call:',
    x: 'An example from a ceramics shop: Weaver matched all three to the shop sign. The last thing went to the owner, a photo of the real mugs.',
    tags: ['smallbusiness', 'design', 'branding'],
  },
}
