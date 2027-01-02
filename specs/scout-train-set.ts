import type { ReelSpec } from '../engine/types'

// Promotion: Scout (market research, Marketing) moves from Junior to Senior on finding hard-to-get toys
// at a made-up small toy shop (an example). A boy wants a train set for his birthday on Saturday, and it
// isn't made anymore. Scout finds two sellers. The cheaper listing doesn't say if any pieces are missing,
// and Scout says so instead of guessing. The owner buys the complete set. After a month of lists like
// that, the owner makes Scout a Senior on toy searches: the list goes straight to the staff, and the
// owner hears after. Buying stays with the owner: the last new dollhouse, or a used one missing a chair?
// From the homepage's levels and Scout's lines in VOICE.md (comes back with a short list; never contacts
// anyone for you, never guesses when a source is missing). The shop and the prices are the example's.
//
// The story in four lines:
//   Hook: a boy's birthday is Saturday, and the train set he wants isn't made anymore.
//   Open loop: two sellers still have it, and the cheaper one leaves something out.
//   Turn (drop): after a month of saying what the listings don't, the owner makes Scout a Senior.
//   What changed: the staff get each list right away, and the owner only picks what to buy.
//
// Keeps a customer and a clock in the hook and the December 28 review (the owner's concrete choice, the
// unknown left unknown). New on purpose: the thing the customer wants can't be ordered at all. Not
// scout-box-makers-senior (boxes for the shop itself) or scout-jar-quotes (quotes compared).
// The promotion's cue is never the beat's last word: the engine's layout check then leaves the old level
// chip showing over every earlier scene.
// Film hold (January 2): the voice ran at 2.67 words a second and the film 42.5 s, so sentences are joined
// and longer words swapped for short ones; the story, the prices and the copy are unchanged.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/use-cases/compare-supplier-quotes',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A boy’s birthday is Saturday, and the train set he wants isn’t made anymore.',
      show: {
        kind: 'doc',
        source: 'Email · Mon 9:10',
        title: 'For Saturday',
        text: 'He only wants the red train set.',
        hl: 'red train set.',
        on: 'train',
        slam: { text: 'No longer made', on: 'made' },
      },
    },
    {
      say: 'An example: a small toy shop. Scout went looking anyway.',
      show: {
        kind: 'worker',
        who: 'Scout',
        head: 'An example: a small toy shop',
        hl: 'toy shop',
        level: 'Junior',
        updates: [{ time: 'Mon 9:40', text: 'Looking for anyone who still has it.', on: 'looking' }],
      },
    },
    {
      say: 'Two sellers had it, but the cheap one didn’t say if it was complete.',
      show: {
        kind: 'bars',
        head: 'The same train set',
        hl: 'train set',
        bars: [
          { label: 'All pieces', value: 60, text: '$60', on: 'sellers' },
          { label: 'Doesn’t say', value: 35, text: '$35', on: 'cheap' },
        ],
      },
    },
    {
      say: 'Scout said so, and the owner bought the full set.',
      show: {
        kind: 'chat',
        where: 'Scout · Monday',
        messages: [
          { who: 'Scout', agent: true, text: 'The $35 one doesn’t say if it’s complete. I can’t tell.', on: 'said' },
          { who: 'The owner', text: 'I’ll order the $60 one. It gets here Thursday.', on: 'bought' },
        ],
      },
    },
    {
      say: 'A month later, the owner made Scout a Senior on toy searches.',
      show: { kind: 'worker', who: 'Scout', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now Scout sends the staff each list, then tells the owner.',
      show: {
        kind: 'worker',
        who: 'Scout',
        level: 'Senior',
        updates: [
          { time: 'Tue 10:05', text: 'Sent the staff two dollhouses.', status: 'sent', on: 'sends' },
          { time: 'Tue 10:06', text: 'New or used? You pick.', status: 'needs-you', on: 'owner' },
        ],
      },
    },
    {
      say: 'The owner still picks what to buy: a new dollhouse, or a used one.',
      show: {
        kind: 'approve',
        label: 'Dollhouse · for the owner',
        title: 'Buy the last new one?',
        body: 'New, $90. Used, $45, one chair missing.',
        yes: 'Buy new',
        no: 'Buy used',
        result: 'The owner picked new.',
        on: 'used',
      },
    },
    {
      say: 'Who finds what your customers ask for?',
      show: { kind: 'title', text: 'Who finds what your customers ask for?', hl: 'ask for?' },
      tone: 'marker',
    },
    {
      say: 'Get Scout on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Scout on your team.', hl: 'Scout' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A boy’s birthday is Saturday. The train set he wants isn’t made anymore.',
    more: 'An example: a small toy shop. Scout, the market research worker on Chief’s AI team, found two sellers who still had it, and said the cheaper listing didn’t say if any pieces were missing. After a month of lists like that, the owner made Scout a Senior on toy searches. What to buy is still the owner’s choice.',
    ask: 'Get Scout on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small toy shop, with a parent asking on Monday.\n\nScout, their AI employee for market research, found two sellers who still had it: one at $60 with every piece, and one at $35 that didn’t say. Scout told the owner exactly that, and the owner ordered the $60 set.\n\nScout was a Junior there, so the owner saw each list first. After a month of lists that said what the sellers left out, the owner made Scout a Senior on toy searches.\n\nNow the staff get each list right away, and the owner hears after. Buying is still the owner’s choice: the last new dollhouse at $90, or a used one at $45 with a chair missing?\n\nSee how Scout compares suppliers:',
    x: 'An example: a small toy shop. Scout found two sellers, and one didn’t say if pieces were missing. Scout said so. After a month of that, the owner made Scout a Senior. What to buy is still the owner’s choice.',
    tags: ['smallbusiness', 'toyshop', 'retail'],
  },
}
