import type { ReelSpec } from '../engine/types'

// Staffing: Chief as a staffing agency, for a made-up furniture maker who works alone (an example). A
// couple wants to see past tables by Friday, and every photo is on the maker's phone. On the setup call
// the maker told us so, and we staffed Weaver (design and websites, Projects & engineering) to build a
// page of past work, as a Junior: Weaver shows the maker before anything goes live. Weaver picked twelve
// of two hundred photos and stopped at the best one, taken in a customer's dining room. The maker hadn't
// asked that customer, so it stayed off the page. From the homepage (we staff your team, set each level,
// watch the first week with you) and Weaver's lines in VOICE.md (the eye for detail; never stock photos).
// The maker, the couple, the photos and the days are the example's, not results.
//
// The story in four lines:
//   Hook: a couple wants to see past tables by Friday; the photos are all on one phone.
//   Open loop: on the setup call we staffed Weaver to build the page.
//   Turn (drop): the best photo was taken in a customer's home, so Weaver asked first.
//   What changed: a page of real work, up in time, without a photo nobody had cleared.
//
// Staffing was last written December 25, Weaver December 22. Keeps the customer-and-clock habit under
// test and the December 21 review (one labeled job ending in the owner's concrete choice). New on
// purpose: the choice is about someone else's privacy, not money or dates, and the couple's own message
// opens the reel. Not weaver-glaze-photos (product photos) or weaver-client-proposal (an old logo).
// The ending is the page going live and the link sent; the couple's answer is left unknown.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'A couple wants to see past tables by Friday. The photos are all on one phone.',
      show: {
        kind: 'chat',
        where: 'Email · Monday',
        messages: [
          { who: 'A couple', text: 'Can we see tables you’ve made? We’re choosing Friday.', on: 0 },
          { who: 'The owner', text: 'Yes. They’re all on my phone.', on: 'photos' },
        ],
      },
    },
    {
      say: 'An example: a furniture maker who works alone.',
      show: { kind: 'title', text: 'An example: a furniture maker who works alone.', hl: 'furniture maker' },
    },
    {
      say: 'On the setup call, we staffed Weaver to build a page of past work.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        level: 'Junior',
        updates: [{ time: 'Tue 10:00', text: 'Staffed on your past work page. I’ll show you before it goes live.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Weaver went through two hundred photos and picked twelve.',
      show: { kind: 'count', head: 'Photos for the page', from: 200, to: 12, line: 'every one a table the owner built', tone: 'plain', on: 'two' },
    },
    {
      say: 'The best one was taken in a customer’s dining room. So Weaver asked first.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        level: 'Junior',
        updates: [
          { time: 'Wed 2:00', text: 'The page is ready for you to check.', status: 'done', on: 'best' },
          { time: 'Wed 2:01', text: 'The oak table is in a customer’s home. Did they say yes?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'Nobody had asked them. The owner left it out and put the page live.',
      show: {
        kind: 'approve',
        label: 'New page · for the owner',
        title: 'Tables I’ve made',
        body: '11 photos. The oak table is out.',
        yes: 'Put it live',
        result: 'Live Thursday at 9:00.',
        on: 'put',
      },
    },
    {
      say: 'The couple got the link Thursday. We watched the first week with the owner.',
      show: {
        kind: 'missing',
        head: 'The first week',
        mark: 'tick',
        items: [
          { label: 'The page is live', on: 'couple' },
          { label: 'The couple has the link', on: 'link' },
          { label: 'We watched it with you', on: 'watched' },
        ],
      },
    },
    {
      say: 'Is your best work on your phone?',
      show: { kind: 'title', text: 'Is your best work on your phone?', hl: 'on your phone?' },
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
    opening: 'A couple wants to see past tables by Friday. The photos are all on one phone.',
    more: 'An example: a furniture maker who works alone. On the setup call, we staffed Weaver, the design and websites worker on Chief’s AI team, to build a page of past work. The best photo was taken in a customer’s dining room, so Weaver asked first. The owner left it out, and the page went live on Thursday.',
    ask: 'Book a free 30-minute setup call at letchief.work, and we’ll staff your team with you.',
    linkedin:
      'An example: a furniture maker who works alone, with years of tables and nowhere to show them.\n\nOn the setup call, we staffed Weaver, their AI employee for design and websites, to build one page of past work. As a Junior, Weaver shows the owner before anything goes live.\n\nWeaver picked twelve photos out of two hundred, then stopped at the best one. It was taken in a customer’s dining room, and nobody had asked that customer. The owner left it out and put the page live on Thursday.\n\nTell us the job on a free 30-minute setup call, and we’ll staff your team with you:',
    x: 'An example: we staffed Weaver to build a furniture maker’s page of past work. The best photo was taken in a customer’s home, so Weaver asked before using it. The owner left it out.',
    tags: ['smallbusiness', 'furnituremaker', 'woodworking'],
  },
}
