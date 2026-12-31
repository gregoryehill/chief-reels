import type { ReelSpec } from '../engine/types'

// Promotion: Crier (social media, Marketing) moves from Junior to Senior on new-arrival posts at a made-up
// small record shop (an example). A customer drove an hour for a record that had sold that morning; the
// post was still up. Crier starts checking the day's sales before every post. Over a month of posts, two had already sold and were left out, and the owner makes Crier a Senior on new arrivals. A
// rare record still comes to the owner first: post it, or call the regular who wants it? The owner calls.
// From the homepage's levels and Crier's lines in VOICE.md (posts on schedule every week; never hype).
// The shop, the records and the counts are the example's, not results.
//
// The story in four lines:
//   Hook: a customer drove an hour for a record, and it had sold that morning.
//   Open loop: the post was still up, so what should happen before the next one?
//   Turn (drop): after a month of checking the sales first, the owner makes Crier a Senior.
//   What changed: posts match the shelf, and the rare ones still wait for the owner's choice.
//
// Keeps a customer and a clock in the hook and the December 28 review (the owner's concrete choice).
// New on purpose: the owner's last choice is who hears first, not whether the post is right. Not crier-promoted (clips waiting a day for an OK), crier-sale-terms (fine
// print left off) or crier-burst-pipe (a post paused).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A customer drove an hour for a record. It had sold that morning.',
      show: {
        kind: 'doc',
        source: 'Shop post · Sat 8:00',
        title: 'New in the shop',
        text: 'First pressing. Only 1 copy.',
        hl: 'Only 1 copy.',
        on: 'record',
        slam: { text: 'Sold at 9:10', on: 'sold' },
      },
    },
    {
      say: 'An example: a small record shop. Crier’s post was still up.',
      show: {
        kind: 'worker',
        who: 'Crier',
        head: 'An example: a small record shop',
        hl: 'record shop',
        level: 'Junior',
        updates: [{ time: 'Sat 1:15', text: 'It sold at 9:10. I’ve marked the post sold.', status: 'done', on: 'post' }],
      },
    },
    {
      say: 'So now Crier checks the day’s sales before every post.',
      show: { kind: 'title', text: 'So now Crier checks the day’s sales before every post.', hl: 'before every post.' },
    },
    {
      say: 'In a month of posts, two of the records had already sold. Crier left them out.',
      show: {
        kind: 'missing',
        head: 'Already sold, so not posted',
        mark: 'cross',
        items: [
          { label: 'The live album', on: 'two' },
          { label: 'The soul single', on: 'sold' },
        ],
      },
    },
    {
      say: 'So the owner made Crier a Senior on new arrivals.',
      show: { kind: 'worker', who: 'Crier', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Now Crier posts them and tells the owner after. A rare one still waits for a yes.',
      show: {
        kind: 'worker',
        who: 'Crier',
        level: 'Senior',
        updates: [
          { time: 'Tue 10:05', text: 'Posted four new arrivals. All on the shelf.', status: 'posted', on: 'posts' },
          { time: 'Tue 10:10', text: 'One is rare. Post it, or call your regular?', status: 'needs-you', on: 'rare' },
        ],
      },
    },
    {
      say: 'The owner called the regular, who had wanted it since spring.',
      show: {
        kind: 'chat',
        where: 'Crier · Tuesday',
        messages: [
          { who: 'The owner', text: 'I called. They want it, so don’t post it.', on: 'called' },
          { who: 'Crier', agent: true, text: 'Left out. The other four are up.', on: 'wanted' },
        ],
      },
    },
    {
      say: 'Who checks the shelf before you post?',
      show: { kind: 'title', text: 'Who checks the shelf before you post?', hl: 'before you post?' },
      tone: 'marker',
    },
    {
      say: 'Get Crier on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Crier on your team.', hl: 'Crier' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A customer drove an hour for a record. It had sold that morning.',
    more: 'An example: a small record shop. The post was still up. So Crier, the social media worker on Chief’s AI team, started checking the day’s sales before every post. After a month of that, the owner made Crier a Senior on new arrivals. A rare record still waits for the owner: post it, or call the regular who wants it?',
    ask: 'Get Crier on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small record shop, where the post about that record was still up at lunch.\n\nCrier, their AI employee for social media, marked it sold and started checking the day’s sales before every post. Crier was a Junior there, so the owner still saw each one before it went out.\n\nOver a month of posts, two of the records had already sold, and Crier left them out. The owner made Crier a Senior on new arrivals.\n\nNow Crier posts them and tells the owner after. A rare record still waits for a choice: post it, or call the regular who has wanted it since spring? The owner called.\n\nMeet the team:',
    x: 'An example: the post was still up. So Crier started checking the day’s sales before every post. A month later, Crier is a Senior on new arrivals. A rare record still waits for the owner.',
    tags: ['smallbusiness', 'recordshop', 'socialmedia'],
  },
}
