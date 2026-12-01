import type { ReelSpec } from '../engine/types'

// Promotion: Gauge (search and your website) is a Junior at the homepage's one-person consulting
// firm, so every page title Gauge rewrites waits for the consultant's OK. After six rewrites she
// never changed, she moves Gauge to Senior on that one job: Gauge fixes titles and tells her after.
// A new page still waits. Gauge's homepage line: "Your services page came up in 300 searches and got
// no clicks. I rewrote its title." Every number is the example's, not a result.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'Her services page came up in three hundred searches. Nobody clicked.',
      show: { kind: 'count', head: 'Searches, no clicks', from: 0, to: 300, line: 'and nobody clicked', tone: 'up', on: 'three' },
    },
    {
      say: 'This is an example: a one-person consulting firm. Gauge looks after her website.',
      show: {
        kind: 'worker',
        who: 'Gauge',
        head: 'An example: a consulting firm',
        hl: 'consulting firm',
        level: 'Junior',
        updates: [{ time: 'Mon', text: 'Your services page got no clicks. I rewrote its title.', status: 'needs-you', on: 'Gauge' }],
      },
    },
    {
      say: 'Gauge is a Junior, so every new title waited for her OK.',
      show: { kind: 'approve', label: 'Gauge · for the consultant', title: 'New title: Pricing help for small shops', yes: 'Use it', no: 'Not yet', result: 'Live', on: 'OK' },
    },
    {
      say: 'Six titles in a row, she didn’t change a word.',
      show: { kind: 'title', text: 'Six titles. Not one word changed.', hl: 'Not one word' },
    },
    {
      say: 'So she promoted Gauge to Senior, for page titles.',
      show: { kind: 'worker', who: 'Gauge', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'promoted',
    },
    {
      say: 'Now Gauge fixes a title and tells her after. A brand new page still waits.',
      show: {
        kind: 'chat',
        where: 'Gauge · the example firm',
        messages: [
          { who: 'Gauge', agent: true, text: 'Rewrote the workshop page title. It’s live.', on: 'fixes' },
          { who: 'Gauge', agent: true, text: 'The new about page is drafted. That one’s yours.', on: 'new' },
        ],
      },
    },
    {
      say: 'Who fixes the page nobody clicks?',
      show: { kind: 'title', text: 'Who fixes the page nobody clicks?', hl: 'nobody clicks?' },
      tone: 'marker',
    },
    {
      say: 'Get Gauge on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Gauge on your team.', hl: 'your team.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'Her services page came up in 300 searches, and nobody clicked.',
    more: 'An example: a one-person consulting firm. As a Junior, Gauge, the search and website worker on Chief’s AI team, showed her every new page title first. After six she never changed, she moved Gauge to Senior on titles. A brand new page still waits for her.',
    ask: 'Start your AI employees where you’re comfortable and promote them as they earn it. The setup call is free at letchief.work.',
    linkedin:
      'Her services page came up in 300 searches, and nobody clicked.\n\nAn example: a one-person consulting firm. Gauge, the AI employee who looks after search and the website, rewrote the title. Gauge started as a Junior, so every new title waited for her OK.\n\nSix titles in a row, she didn’t change a word. So she promoted Gauge to Senior, for page titles. Now Gauge fixes a title and tells her after. A brand new page still waits.\n\nEvery worker on Chief has a level you set. We set up your team with you on a free 30-minute call:',
    x: 'Her services page came up in 300 searches, and nobody clicked. An example: Gauge rewrote six titles she never changed, so she promoted Gauge to Senior on titles. New pages still wait for her.',
    tags: ['smallbusiness', 'seo', 'consulting'],
  },
}
