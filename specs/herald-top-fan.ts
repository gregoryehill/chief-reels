import type { ReelSpec } from '../engine/types'

// Staffing: Chief as a staffing agency, for the homepage's example one-host cooking channel. Sunday's
// bread video had two hundred comments by noon, and the host was filming all day. On the setup call we
// staffed Herald (community manager, Customers) on comments, as a Junior: Herald shows the host before
// posting. Herald drafted the answers, hid the spam and left fair complaints up. One regular asked
// whether the host teaches in person: Herald left that one for the host. The host answered with a
// class date, and we watched that first week with them. From the homepage (we staff your team, set each
// level, watch the first week with you) and Herald's lines in VOICE.md (the regular in your comments;
// spam gone before anyone sees it; spots your biggest fans; never hides fair criticism). The channel,
// counts and date are the example's, not results.
//
// The story in four lines:
//   Hook: Sunday's bread video had two hundred comments by noon; the host was filming all day.
//   Open loop: on the setup call we staffed Herald on comments, as a Junior.
//   Turn (drop): a regular asked about an in-person class; Herald left that one for the host.
//   What changed: the host answered with a date; we watched the first week with them.
//
// Staffing: one of the review's two best Facebook medians and a thin written arm. Keeps the working
// default (viewers and a clock). New on purpose: the first turn that is an opportunity (a fan's
// question that could become business), not a problem, using Herald's "spots your biggest fans" bit;
// and a tighter cut, 86 words, about 30 seconds. Not herald-paused (a wrong recipe) or
// herald-allergy-test (a test comment). Customers last starred December 17 (Haven).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'staffing' },
  beats: [
    {
      say: 'Sunday’s bread video had two hundred comments by noon. The host was filming all day.',
      show: {
        kind: 'chat',
        where: 'Comments · Sunday 11:50 am',
        messages: [
          { who: 'A viewer', text: 'What flour is that?', on: 'comments' },
          { who: 'Another viewer', text: 'Mine came out flat. What did I do wrong?', on: 'host' },
        ],
      },
    },
    {
      say: 'An example: a one-host cooking channel.',
      show: { kind: 'title', text: 'An example: a one-host cooking channel.', hl: 'cooking channel.' },
    },
    {
      say: 'On the setup call, we staffed Herald on comments, as a Junior.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Junior',
        updates: [{ time: 'Sun 12:00', text: 'Staffed on your comments. As a Junior, I show you before I post.', status: 'scheduled', on: 'staffed' }],
      },
    },
    {
      say: 'Herald drafted the answers and hid the spam. Fair complaints stayed up.',
      show: {
        kind: 'bars',
        head: 'Sunday’s comments',
        bars: [
          { label: 'Answers drafted', value: 180, text: '180', on: 'drafted' },
          { label: 'Spam hidden', value: 12, text: '12', on: 'spam' },
        ],
      },
    },
    {
      say: 'One regular asked if the host teaches in person. Herald left that one for the host.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Junior',
        updates: [
          { time: 'Sun 6:40', text: 'Showed you 180 answers. Hid 12 spam. Left the complaints up.', status: 'done', on: 'regular' },
          { time: 'Sun 6:41', text: 'Your top fan asked about a bread class. That one’s yours.', status: 'needs-you', on: 'left' },
        ],
      },
      tone: 'ink',
      drop: 'left',
    },
    {
      say: 'The host answered with a date. We watched that first week with them.',
      show: {
        kind: 'approve',
        label: 'Reply · your top fan',
        title: 'Bread class: Saturday, January 9',
        yes: 'Post',
        result: 'Posted Sunday night.',
        on: 'date',
      },
    },
    {
      say: 'Who answers your comments?',
      show: { kind: 'title', text: 'Who answers your comments?', hl: 'comments?' },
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
    opening: 'Sunday’s bread video had two hundred comments by noon. The host was filming all day.',
    more: 'An example: a one-host cooking channel. On the setup call we staffed Herald, the community manager on Chief’s AI team, as a Junior. Herald drafted the answers, hid the spam, left fair complaints up, and left a top fan’s question about a class for the host.',
    ask: 'Tell us which job nobody has time for on a free 30-minute setup call. We staff your team and watch the first week with you. letchief.work',
    linkedin:
      'An example: a one-host cooking channel. On the free setup call, we staffed Herald, the community manager, on comments, as a Junior: Herald shows the host before posting.\n\nHerald drafted a hundred and eighty answers and hid twelve spam comments. Fair complaints stayed up.\n\nOne regular asked whether the host teaches in person. Herald left that one for the host, who answered with a class date. We watched that first week with them.\n\nTell us the job nobody on your team has time for, on a free 30-minute call:',
    x: 'An example: Herald drafted 180 answers for a cooking channel and hid 12 spam comments. Fair complaints stayed up. A top fan asked about an in-person class, and Herald left that one for the host.',
    tags: ['cooking', 'creators', 'smallbusiness'],
  },
}
