import type { ReelSpec } from '../engine/types'

// Promotion: Herald (community manager, Customers) for a made-up small charity run (an example). Forty
// runners ask where to park, and the race is Saturday at seven. Herald is a Junior there, so the answers
// wait for the organizer, who sends all forty without changing a word and makes Herald a Senior on
// race-day questions. Then a runner asks to give their spot to a friend. No rule covers that, so Herald
// asks. The organizer says yes, until Friday noon, and the next runners who ask get that same answer.
// From the homepage's levels (Junior shows you before it goes out; Senior handles it, tells you after) and
// Herald's lines in VOICE.md (the regular in your comments). The run, the runners and the numbers are the
// example's, not results.
//
// The story in four lines:
//   Hook: forty runners asked the same question, and the race starts Saturday at seven.
//   Open loop: every answer is waiting for the organizer.
//   Turn (drop): now a Senior, Herald gets a question no rule covers, and asks.
//   What changed: one decision from the organizer answered the next runners too.
//
// Keeps the customer-and-clock habit under test and the December 28 review (the owner's concrete choice).
// New on purpose: the promotion comes before the turn, and the owner's one choice becomes a rule that
// answers the next customers. Not herald-made-senior (restock questions, a complaint left over) or
// herald-allergy-test (a Trainee tested with a comment it should never answer).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Forty runners asked the same question. The race starts Saturday at seven.',
      show: {
        kind: 'chat',
        where: 'Comments · Wednesday',
        messages: [
          { who: 'A runner', text: 'Where do we park on Saturday?', on: 0 },
          { who: 'Another runner', text: 'Same question. Is there a lot?', on: 'question' },
        ],
      },
    },
    {
      say: 'An example: a small charity run. Herald was a Junior, so every answer waited for the organizer.',
      show: {
        kind: 'worker',
        who: 'Herald',
        head: 'An example: a small charity run',
        hl: 'charity run',
        level: 'Junior',
        updates: [{ time: 'Wed 4:10', text: 'Drafted 40 parking answers from your race guide.', status: 'needs-you', on: 'answer' }],
      },
    },
    {
      say: 'The organizer read them all, and sent them without changing a word.',
      show: {
        kind: 'approve',
        label: 'Replies · for the organizer',
        title: '40 parking answers',
        body: 'The school lot opens at 5:45.',
        yes: 'Send them',
        result: 'Sent, word for word.',
        on: 'sent',
      },
    },
    {
      say: 'So they made Herald a Senior on race-day questions.',
      show: { kind: 'worker', who: 'Herald', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
    },
    {
      say: 'Then a runner wanted to give their spot to a friend. No rule covered that, so Herald asked.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Senior',
        updates: [
          { time: 'Thu 9:15', text: 'Answered 12 about start times.', status: 'done', on: 'friend' },
          { time: 'Thu 9:20', text: 'Can a runner give their spot to a friend?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'Yes, the organizer said, until Friday at noon.',
      show: {
        kind: 'chat',
        where: 'Herald · Thursday',
        messages: [
          { who: 'The organizer', text: 'Yes, until Friday at noon.', on: 0 },
          { who: 'Herald', agent: true, text: 'Told them. I’ll use that for anyone else who asks.', on: 'until' },
        ],
      },
    },
    {
      say: 'Two more runners asked that night. Herald already had their answer.',
      show: {
        kind: 'worker',
        who: 'Herald',
        level: 'Senior',
        updates: [
          { time: 'Thu 8:40', text: 'Two more asked about a friend. Told them Friday at noon.', status: 'sent', on: 'asked' },
          { time: 'Thu 8:45', text: 'Every race question has an answer.', status: 'done', on: 'already' },
        ],
      },
    },
    {
      say: 'Which question do you keep answering?',
      show: { kind: 'title', text: 'Which question do you keep answering?', hl: 'keep answering?' },
      tone: 'marker',
    },
    {
      say: 'Get Herald on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Herald on your team.', hl: 'Herald' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Forty runners asked the same question. The race starts Saturday at seven.',
    more: 'An example: a small charity run. Herald, the community manager on Chief’s AI team, drafted every parking answer, and the organizer sent them without changing a word. That made Herald a Senior on race-day questions. When a runner wanted to give their spot to a friend, no rule covered it, so Herald asked first.',
    ask: 'Get Herald on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small charity run, three days out, with everyone asking where to park.\n\nHerald, their AI employee for the community, was a Junior, so the organizer read each answer before it went out. All forty went out without a word changed, and the organizer made Herald a Senior on race-day questions.\n\nThen a runner wanted to give their spot to a friend. The race guide didn’t cover that, so Herald asked. The organizer said yes, until Friday at noon. Two more runners asked that night, and Herald already had their answer.\n\nTell us which question you keep answering, on a free 30-minute setup call:',
    x: 'An example: Herald’s parking answers went out unchanged, and Herald became a Senior. Then a runner wanted to give a friend their spot. No rule covered it, so Herald asked.',
    tags: ['smallbusiness', 'charityrun', 'raceday'],
  },
}
