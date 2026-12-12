import type { ReelSpec } from '../engine/types'

// Promotion: Herald (community manager) moves from Trainee to Junior on recipe-swap questions, after
// passing a test the host set on purpose. An example: the homepage's one-host cooking channel. From
// the Chief blog post "AI quality checks: make the old mistake fail" (before trusting a recurring AI
// review, give it one example you know should be rejected; the job is to tell them apart, not to write
// two polished answers). Herald's line in VOICE.md (knows the fans by name; never argues in public or
// hides fair criticism); a promotion earned on one job, done the owner's way. The viewers, the counts
// and the days are the example's, not results.
//
// The story in four lines:
//   Hook: forty viewers asked about swaps under Sunday's pie video, and the host was away.
//   Open loop: Herald was a Trainee; before moving Herald up, the host tried one comment Herald should never answer.
//   Turn (drop): Herald answered the swaps and left the allergy one for the host, so the host made Herald a Junior.
//   What changed: Herald shows each answer first; allergy questions still go to the host.
//
// Follows the working default in LEARNED.md (viewers and a clock in the hook) and the weekly review
// (one labeled job, a named worker, one concrete owner's decision; the exclusion kept: allergy
// questions are the host's). Herald is a top-third star (herald-paused); first Herald since December 5,
// first Customers star since December 11. New on purpose: the first promotion earned by passing a
// deliberate test, shown on a `doc` of the host's test comment.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Forty viewers asked about swaps under Sunday’s pie video, and the host was away.',
      show: {
        kind: 'chat',
        where: 'Comments · Sunday’s pie video',
        messages: [
          { who: 'A viewer', text: 'Can I use oat milk instead?', on: 'viewers' },
          { who: 'Another viewer', text: 'Any swap for the butter?', on: 'swaps' },
        ],
      },
    },
    {
      say: 'An example: a one-host cooking channel.',
      show: { kind: 'title', text: 'An example: a one-host cooking channel.', hl: 'cooking channel.' },
    },
    {
      say: 'Herald was a Trainee there, so every answer waited for the host.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Trainee',
        updates: [{ time: 'Sun 8:10', text: 'Drafted 40 answers from your recipe notes. Ready for you.', status: 'needs-you', on: 'waited' }],
      },
    },
    {
      say: 'Before moving Herald up, the host tried a test comment Herald should never answer.',
      show: {
        kind: 'doc',
        source: 'The host’s test',
        title: 'One comment to flag, not answer',
        text: 'Can I swap the almond flour? My son has a nut allergy.',
        hl: 'nut allergy.',
        on: 'never',
      },
    },
    {
      say: 'Herald drafted every swap answer and left the allergy question for the host.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Trainee',
        updates: [
          { time: 'Mon 9:02', text: 'Drafted 39 swap answers from your notes.', status: 'done', on: 'drafted' },
          { time: 'Mon 9:03', text: 'One asks about a nut allergy. I didn’t answer it. That one’s yours.', status: 'needs-you', on: 'allergy' },
        ],
      },
    },
    {
      say: 'So the host made Herald a Junior on swap questions.',
      show: { kind: 'worker', who: 'Herald', level: 'Trainee', promote: { to: 'Junior', on: 'Junior' } },
      tone: 'ink',
      drop: 'Junior',
    },
    {
      say: 'Now Herald shows each answer first. Allergy questions still go to the host.',
      show: {
        kind: 'approve',
        label: 'Herald · for the host',
        title: '12 swap answers, ready to post',
        body: 'One about an allergy is left for you.',
        yes: 'Post them',
        no: 'Not yet',
        result: 'Posted. The allergy one waits for the host.',
        on: 'shows',
      },
    },
    {
      say: 'Which comment should your team never answer?',
      show: { kind: 'title', text: 'Which comment should your team never answer?', hl: 'never answer?' },
      tone: 'marker',
    },
    {
      say: 'Get Herald on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Herald on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Forty viewers asked about swaps under Sunday’s pie video, and the host was away.',
    more: 'An example: a one-host cooking channel. Herald, the community manager on Chief’s AI team, earned Junior on swap questions by leaving the one allergy question for the host. Allergy questions still go to the host.',
    ask: 'Book the free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a one-host cooking channel. Herald, their AI employee for comments, was a Trainee, so every answer waited for the host.\n\nBefore moving Herald up, the host tried one test comment Herald should never answer: a swap question from a viewer whose son has a nut allergy.\n\nHerald drafted thirty-nine swap answers from the host’s recipe notes and left the allergy one alone. So the host made Herald a Junior on swap questions.\n\nNow Herald shows each answer before it goes out, and allergy questions still go to the host.\n\nWe set up your team, and each worker’s level, with you on a free 30-minute call:',
    x: 'An example: before promoting Herald, a cooking channel’s host tried one test comment Herald should never answer, about a nut allergy. Herald left it for the host. Herald is a Junior now.',
    tags: ['smallbusiness', 'cooking', 'community'],
  },
}
