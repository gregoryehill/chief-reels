import type { ReelSpec } from '../engine/types'

// Job-story: Weaver (design and websites) stops a page refresh when the page changes underneath it.
// An example: the homepage's three-person ceramics shop, with Maria, one of the shop's people, who fixes
// the holiday shipping date by hand while Weaver is redoing the page. From the Chief blog post "AI
// document updates: stop when the source changes" (a rewrite built on a version that no longer exists
// can quietly erase a correction; if the source changed after it was read, apply nothing; the owner
// approves the redone draft). Weaver's line in VOICE.md (everything looks like one brand; the eye for
// detail). The customer, Maria, the dates and the page are the example's, not results.
//
// The story in four lines:
//   Hook: a customer wanted a gift by Christmas; the shipping page had last year's date.
//   Open loop: Weaver was already redoing that page, and Maria fixed the date by hand.
//   Turn (drop): Weaver's draft was built on the old page, so Weaver stopped and published nothing.
//   What changed: Weaver redid it on Maria's version; the owner checked the date and said yes.
//
// Follows the working default in LEARNED.md (a customer and a clock in the hook) and the weekly
// review (one labeled job, a named worker, one concrete owner's decision; the exclusion kept: Weaver
// published nothing until the owner said yes). Opens on the customer's `chat`. First Weaver since
// December 10, and Weaver's first job-story since December 5.
// Held once (film, 2026-12-13): the narration check heard "Joe" for Jo and "18th" for "eighteenth";
// Jo is now Maria, and the date is shown on the doc, not said.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'A customer wanted a gift by Christmas. The shipping page still had last year’s date.',
      show: {
        kind: 'chat',
        where: 'Shop inbox · Monday',
        messages: [{ who: 'A customer', text: 'If I order today, will the gift arrive by Christmas?', on: 'Christmas' }],
      },
    },
    {
      say: 'An example: a three-person ceramics shop.',
      show: { kind: 'title', text: 'An example: a three-person ceramics shop.', hl: 'ceramics shop.' },
    },
    {
      say: 'Weaver does the shop’s design and website, and was already redoing that page for the holidays.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        level: 'Junior',
        updates: [{ time: 'Mon 9:00', text: 'Started the holiday shipping page, from this morning’s version.', status: 'done', on: 'redoing' }],
      },
    },
    {
      say: 'Then Maria, at the shop, fixed the date by hand.',
      show: {
        kind: 'doc',
        source: 'Edited by Maria · Mon 10:12',
        title: 'Holiday shipping',
        text: 'Order by December 18 for delivery before Christmas.',
        hl: 'December 18',
        on: 'hand',
      },
    },
    {
      say: 'Weaver’s draft was built on the old page. So Weaver stopped, and published nothing.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        level: 'Junior',
        updates: [
          { time: 'Mon 10:20', text: 'The page changed after I read it. Stopped. Published nothing.', status: 'done', on: 'stopped' },
          { time: 'Mon 10:40', text: 'Redid the new look on Maria’s version. Ready for you.', status: 'needs-you', on: 'nothing' },
        ],
      },
      tone: 'ink',
      drop: 'stopped',
    },
    {
      say: 'Weaver redid it on Maria’s version. The owner checked the date, and said yes.',
      show: {
        kind: 'approve',
        label: 'Weaver · for the owner',
        title: 'Publish the new shipping page',
        body: 'Built on Maria’s 10:12 version. Order by December 18.',
        yes: 'Publish',
        no: 'Not yet',
        result: 'Live. Maria’s date kept, in the shop’s new look.',
        on: 'yes',
      },
    },
    {
      say: 'Who else edits your pages?',
      show: { kind: 'title', text: 'Who else edits your pages?', hl: 'your pages?' },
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
    opening: 'A customer wanted a gift by Christmas. The shipping page still had last year’s date.',
    more: 'An example: a three-person ceramics shop. Weaver, the design and website worker on Chief’s AI team, was redoing the shipping page when Maria fixed the date by hand. The page had changed, so Weaver stopped, published nothing, and redid it on Maria’s version for the owner to approve.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a three-person ceramics shop, where Weaver, their AI design and website worker, was redoing the shipping page for the holidays.\n\nWhile Weaver worked, Maria, one of the shop’s people, fixed the date by hand: order by December 18.\n\nWeaver’s draft was built on the old page. Publishing it would have quietly put last year’s date back. So Weaver stopped and published nothing.\n\nWeaver redid the new look on Maria’s version, and left one thing for the owner: check the date and say yes.\n\nMeet the team, and book a free 30-minute setup call:',
    x: 'An example: Maria fixed the date while Weaver redid the page. The draft was built on the old page, so Weaver stopped, published nothing and redid it on Maria’s version. The owner said yes.',
    tags: ['smallbusiness', 'webdesign', 'ceramics'],
  },
}
