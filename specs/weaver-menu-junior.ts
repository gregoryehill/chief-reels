import type { ReelSpec } from '../engine/types'

// Promotion: Weaver (design and websites) moves from Trainee to Junior on one job, the menu, for a
// made-up two-person sandwich shop (an example). Customers keep ordering a soup the kitchen stopped
// making, and new menus print at five. Weaver has the new menu ready by noon and, as a Trainee, shows
// the owner every change. The recipe doesn't say whether the new soup has nuts, so Weaver leaves it
// blank and asks. The owner confirms it does, and sends the menu to print. It is the third menu done the
// owner's way, so the owner makes Weaver a Junior on menus: Weaver makes the changes and shows the
// finished menu before it prints. From the homepage's levels and Weaver's lines in VOICE.md (the eye for
// detail; everything in the shop's own colors). The shop, the soups and the times are the example's.
//
// The story in four lines:
//   Hook: customers keep ordering a soup the kitchen stopped making; new menus print at five.
//   Open loop: the menu is ready by noon, but one thing is missing.
//   Turn (drop): the third menu done the owner's way, so Weaver makes Junior.
//   What changed: Weaver makes the changes; the owner sees the menu once, before it prints.
//
// Keeps the customer-and-clock habit under test, and the December 21 review (one labeled job, an unknown
// kept unknown, the owner's choice). First promotion for Weaver. New on purpose: a clock measured in
// hours, and a hook on the business's own out-of-date page (`doc`). Not compass-late-menus (a late
// reprint) or herald-allergy-test (a viewer's question).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Customers kept ordering a soup the kitchen stopped making. New menus print at five.',
      show: {
        kind: 'doc',
        source: 'The menu on the counter',
        title: 'Today’s soups',
        text: 'Tomato basil. Corn chowder. Chicken noodle.',
        hl: 'Corn chowder.',
        on: 'soup',
        slam: { text: 'Prints at 5:00', on: 'print' },
      },
    },
    {
      say: 'An example: a two-person sandwich shop. Weaver had the menu ready by noon.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        head: 'An example: a sandwich shop',
        hl: 'sandwich shop',
        level: 'Trainee',
        updates: [{ time: 'Wed 11:50', text: 'The new menu’s ready for you to check.', status: 'needs-you', on: 'ready' }],
      },
    },
    {
      say: 'As a Trainee, Weaver showed the owner every change first.',
      show: {
        kind: 'missing',
        head: 'What changed',
        mark: 'tick',
        items: [
          { label: 'Corn chowder is off', on: 'Trainee' },
          { label: 'Minestrone is on', on: 'owner' },
          { label: 'Colors match the sign', on: 'change' },
        ],
      },
    },
    {
      say: 'One thing was missing. The recipe didn’t mention nuts, so Weaver asked.',
      show: {
        kind: 'chat',
        where: 'Weaver · Wednesday 11:52 am',
        messages: [
          { who: 'Weaver', agent: true, text: 'Does the minestrone have nuts? The recipe doesn’t say, so I left it blank.', on: 'missing' },
          { who: 'The owner', text: 'It does. There’s pesto in it.', on: 'nuts' },
        ],
      },
    },
    {
      say: 'It has nuts. The menu says so, and the owner sent it to print.',
      show: {
        kind: 'approve',
        label: 'Menu · final',
        title: 'Minestrone. Contains nuts.',
        body: 'Printer closes at 5:00.',
        yes: 'Print',
        result: 'Sent at 2:10.',
        on: 'sent',
      },
    },
    {
      say: 'So Weaver made Junior, after three menus done the owner’s way.',
      show: { kind: 'worker', who: 'Weaver', level: 'Trainee', promote: { to: 'Junior', on: 'Junior' } },
      tone: 'ink',
      drop: 'Junior',
    },
    {
      say: 'Now Weaver makes the changes. The owner looks once, before it prints.',
      show: {
        kind: 'worker',
        who: 'Weaver',
        level: 'Junior',
        updates: [
          { time: 'Mon 9:15', text: 'Added Friday’s special and its price from your list.', status: 'done', on: 'makes' },
          { time: 'Mon 9:20', text: 'The menu’s finished. OK to print?', status: 'needs-you', on: 'looks' },
        ],
      },
    },
    {
      say: 'Who checks yours before it prints?',
      show: { kind: 'title', text: 'Who checks yours before it prints?', hl: 'before it prints?' },
      tone: 'marker',
    },
    {
      say: 'Get Weaver on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Weaver on your team.', hl: 'Weaver' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Customers kept ordering a soup the kitchen stopped making. New menus print at five.',
    more: 'An example: a two-person sandwich shop. Weaver, the designer on Chief’s AI team, had the new menu ready by noon and asked about the one thing the recipe left out: nuts. Three menus done the owner’s way, and Weaver moved up from Trainee to Junior.',
    ask: 'Start your workers as Trainees and promote them as they earn it. We set the levels with you on a free 30-minute setup call. letchief.work',
    linkedin:
      'An example: a two-person sandwich shop. Weaver, who handles design, had the new menu ready by noon. As a Trainee, Weaver showed the owner every change.\n\nOne thing was missing. The recipe didn’t say whether the new soup has nuts, so Weaver left it blank and asked. It does, and the menu says so.\n\nIt was the third menu done the owner’s way, so Weaver moved up to Junior. Now Weaver makes the changes, and the owner sees the finished menu before it prints.\n\nWe set each worker’s level with you on a free 30-minute call:',
    x: 'An example: a sandwich shop’s new menu was ready by noon, with one blank. Weaver asked if the soup has nuts. Three menus done right, and Weaver went from Trainee to Junior.',
    tags: ['smallbusiness', 'restaurantowner', 'design'],
  },
}
