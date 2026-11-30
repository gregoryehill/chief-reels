import type { ReelSpec } from '../engine/types'

// A story from Gregory's own AI team: the November 30 reel review for the golf site, written up on
// the Chief blog ("AI social media reports: watching isn't sharing"). Instagram figures from that review:
// Lookout Mountain's 11th held 69% of its length on average and drew 1.579 shares per 1,000 reached;
// Cypress Point's 16th drew 3.359.
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/blog/ai-social-media-reports-watching-isn-t-sharing',
  test: { exp: 'C1', arm: 'story' },
  beats: [
    {
      say: 'People watched sixty-nine percent of one of my golf videos.',
      show: { kind: 'count', from: 0, to: 69, suffix: '%', line: 'of the video, watched on average', on: 'sixty', tone: 'down' },
    },
    {
      say: 'My AI team reviews every video each morning. This one came with a catch.',
      show: { kind: 'title', text: 'This one came with a catch.', hl: 'a catch.' },
      tone: 'ink',
    },
    {
      say: 'The review said it held attention. Almost nobody shared it.',
      show: {
        kind: 'chat',
        where: '# reels · morning review',
        messages: [
          { who: 'Reviewer', agent: true, text: 'Held attention well: 69% watched.' },
          { who: 'Reviewer', agent: true, text: 'Sharing was weak: 1.6 per 1,000 people reached.', on: 'nobody' },
        ],
      },
    },
    {
      say: 'Another video, a hole over the Pacific, got shared twice as often.',
      show: {
        kind: 'bars',
        head: 'Shares per 1,000 reached',
        bars: [
          { label: 'Bunker you can’t see', value: 1.6, text: '1.6', tone: 'plain', on: 'Another' },
          { label: 'Over the Pacific', value: 3.4, text: '3.4', tone: 'up', on: 'twice' },
        ],
      },
      drop: 'twice',
    },
    {
      say: 'Watching and sharing are different jobs.',
      show: { kind: 'title', text: 'Watching and sharing are different jobs.', hl: 'different jobs.' },
      tone: 'ink',
      pause: 0.3,
    },
    {
      say: 'So tomorrow’s brief names the one result we want.',
      show: { kind: 'board', title: 'Brief for tomorrow’s videos', who: 'Writer agent · from the review', steps: ['Review', 'Brief', 'Written', 'Posted'], from: 0, on: ['brief'] },
    },
    {
      say: 'Asking AI for your best posts?',
      show: { kind: 'title', text: 'Asking AI for your best posts?', hl: 'best posts?' },
      tone: 'marker',
    },
    {
      say: 'Say best at what.',
      show: { kind: 'title', text: 'Say best at what.', hl: 'at what.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'People watched 69% of one of my golf videos. Almost nobody shared it.',
    more: 'My AI team reviews every video each morning. Another one, a hole over the Pacific, got shared twice as often. Watching and sharing are different jobs, so the next brief names the one result we want.',
    ask: 'Asking AI for your best posts? Say best at what.',
    linkedin:
      'My AI team reviews our golf site’s videos every morning. One held people for 69% of its length on Instagram and drew 1.6 shares per 1,000 people reached. Another drew 3.4. Those are readings from one review, and they don’t prove why. They did make one thing plain: watching and sharing are different jobs. "Find our best posts" is an unfinished assignment until it says best at what. I wrote up the whole review on our blog.',
    x: 'Another, a hole over the Pacific, got shared twice as often. Watching and sharing are different jobs.',
    tags: ['smallbusiness', 'aiagents', 'socialmedia'],
  },
}
