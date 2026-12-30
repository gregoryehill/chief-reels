import type { ReelSpec } from '../engine/types'

// Promotion: Mercury (head of marketing, Marketing) for a made-up small dance studio (an example). The
// open house is Saturday and three families have signed up. Mercury, a Trainee there, sees that the
// invitation never said the class was free, fixes it, and the owner says send. By Friday fourteen
// families are coming: three from before, seven from the email, and four who phoned, whom Mercury won't
// claim. The owner makes Mercury a Junior on invitations. Then the room is too small, and Mercury asks:
// a second class, or a waiting list? From Mercury's lines in VOICE.md (never claims a number nobody
// measured) and the homepage's levels (Trainee runs everything by you; Junior shows you before it goes
// out). The studio, the families and the counts are the example's, not results.
//
// The story in four lines:
//   Hook: the dance studio's open house is Saturday, and only three families have signed up.
//   Open loop: the invitation never said the class was free.
//   Turn (drop): now too many families are coming for the room, so Mercury asks the owner.
//   What changed: a second class at eleven, and every family has a place.
//
// Keeps the clock in the hook and the December 28 review (the owner's concrete choice, the unknown
// left unknown). New on purpose: the promotion is earned by saying "I can't tell", and the problem flips,
// from too few to too many. Not mercury-monday-plan or mercury-trial-emails (Mercury's other promotions).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'The dance studio’s open house is Saturday. Only three families have signed up.',
      show: {
        kind: 'doc',
        source: 'Sign-up sheet · Wednesday',
        title: 'Open house, Saturday',
        text: '3 families so far. Room for 12.',
        hl: '3 families',
        on: 'three',
      },
    },
    {
      say: 'An example: a small dance studio. Mercury started there as a Trainee.',
      show: {
        kind: 'worker',
        who: 'Mercury',
        head: 'An example: a small dance studio',
        hl: 'dance studio',
        level: 'Trainee',
        updates: [{ time: 'Wed 9:05', text: 'The invitation never says the class is free.', status: 'needs-you', on: 'started' }],
      },
    },
    {
      say: 'The invitation never said it was free. Mercury fixed that, and the owner said send.',
      show: {
        kind: 'approve',
        label: 'Email · for the owner',
        title: 'Free dance class',
        body: 'Saturday at 10. Wear anything.',
        yes: 'Send it',
        result: 'Sent Wednesday.',
        on: 'owner',
      },
    },
    {
      say: 'By Friday, fourteen were coming. Mercury said which ones the email brought, and which nobody could tell.',
      show: {
        kind: 'bars',
        head: '14 families',
        bars: [
          { label: 'Before', value: 3, text: '3', tone: 'plain', on: 'fourteen' },
          { label: 'The email', value: 7, text: '7', tone: 'down', on: 'email' },
          { label: 'Can’t tell', value: 4, text: '4', tone: 'up', on: 'nobody' },
        ],
      },
    },
    {
      say: 'So the owner made Mercury a Junior on invitations.',
      show: { kind: 'worker', who: 'Mercury', level: 'Trainee', promote: { to: 'Junior', on: 'Junior' } },
    },
    {
      say: 'But the room holds twelve. Mercury asked: another class, or a waiting list?',
      show: {
        kind: 'worker',
        who: 'Mercury',
        level: 'Junior',
        updates: [
          { time: 'Fri 10:00', text: '14 families, and room for 12.', status: 'done', on: 'room' },
          { time: 'Fri 10:01', text: 'Add another class, or start a waiting list?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'The owner added a class at eleven. Everyone has a place.',
      show: {
        kind: 'chat',
        where: 'Mercury · Friday',
        messages: [
          { who: 'The owner', text: 'Add one at 11. I’ll teach it.', on: 'added' },
          { who: 'Mercury', agent: true, text: 'The note to all 14 is ready for you to read.', on: 'Every' },
        ],
      },
    },
    {
      say: 'Does your invitation say enough?',
      show: { kind: 'title', text: 'Does your invitation say enough?', hl: 'say enough?' },
      tone: 'marker',
    },
    {
      say: 'Get Mercury on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Mercury on your team.', hl: 'Mercury' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'The dance studio’s open house is Saturday. Only three families have signed up.',
    more: 'An example: a small dance studio. Mercury, the head of marketing on Chief’s AI team, saw that the invitation never said the class was free. The owner approved a new one, and fourteen families were coming by Friday. Mercury said which ones the email brought and which ones nobody could tell, and became a Junior on invitations.',
    ask: 'Get Mercury on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small dance studio, three days before its open house.\n\nMercury, their AI employee for marketing, was a Trainee, so everything went by the owner first. The invitation never said the class was free. Mercury fixed it, and the owner said send.\n\nBy Friday, fourteen families were coming. Seven came from the email. Four had phoned, and Mercury said nobody could tell what brought them. The owner made Mercury a Junior on invitations.\n\nThe room holds twelve, so there was one more question: another class, or a waiting list? The owner added a class at eleven.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: the invitation never said the class was free. Mercury fixed it, and fourteen families signed up. The room holds twelve, so Mercury asked. The owner added a class.',
    tags: ['smallbusiness', 'dancestudio', 'openhouse'],
  },
}
