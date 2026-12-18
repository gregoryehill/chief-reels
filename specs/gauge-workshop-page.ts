import type { ReelSpec } from '../engine/types'

// Promotion: Gauge (search and your website, Marketing) moves from Junior to Senior on one job, page
// fixes, for the homepage's example one-person consulting firm. On Thursday a client searched for the
// firm's Monday workshop and landed on last year's page. Gauge, a Junior, had the fix ready (point last
// year's page to the new one, with this year's date) and showed the owner first. The owner said yes,
// and by Friday searches found the new page. It was the twelfth page fix the owner had approved without
// a change, so the owner made Gauge a Senior on page fixes: Gauge fixes and tells after. Prices stay
// with the owner. From Gauge's lines in VOICE.md (measured; fixes the page that loses visitors; never
// promises page one) and the weekly review (one labeled job, a named worker, one owner's decision;
// keep the limit in what's said and shown). The firm, client, dates and counts are the example's.
//
// The story in four lines:
//   Hook: a client searched for Monday's workshop and landed on last year's page.
//   Open loop: Gauge, a Junior, had the fix ready, waiting for the owner's OK.
//   Turn (drop): twelve fixes approved unchanged, so the owner makes Gauge a Senior on page fixes.
//   What changed: Gauge fixes pages and tells after; prices still go to the owner.
//
// Tests the December 14 hint in LEARNED.md (the homepage's one-person consulting firm, a client and a
// clock in the hook, the owner's one choice) a third time, with a new star and job. Promotion: one of
// the review's two best Facebook medians. Gauge (Marketing) last starred December 13; not a repeat of
// gauge-promoted (opened on a count, an owner-side hook). Opens on the client's `chat`. About 32
// seconds, 92 words, under the long-reel watch.
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'promotion' },
  beats: [
    {
      say: 'A client searched for Monday’s workshop and landed on last year’s page.',
      show: {
        kind: 'chat',
        where: 'Email · Thursday 4:10 pm',
        messages: [{ who: 'A client', text: 'Googled your workshop. The page says last year. Is Monday still on?', on: 'client' }],
      },
    },
    {
      say: 'An example: a one-person consulting firm.',
      show: { kind: 'title', text: 'An example: a one-person consulting firm.', hl: 'consulting firm.' },
    },
    {
      say: 'Gauge, their website worker, was a Junior. Every fix waited for the owner.',
      show: {
        kind: 'worker',
        who: 'Gauge',
        level: 'Junior',
        updates: [{ time: 'Thu 4:30', text: 'Last year’s workshop page comes up first. Fix ready for your OK.', status: 'needs-you', on: 'Junior' }],
      },
    },
    {
      say: 'The fix: point last year’s page to the new one.',
      show: {
        kind: 'doc',
        source: 'Gauge’s fix · Thu 4:30',
        title: 'Workshop page',
        text: 'Last year’s page points here. Strategy workshop, Monday, December 21.',
        hl: 'Monday, December 21.',
        on: 'point',
      },
    },
    {
      say: 'The owner said yes. By Friday, searches found the new page.',
      show: {
        kind: 'approve',
        label: 'Gauge · for the owner',
        title: 'Point last year’s page to this year’s',
        yes: 'Approve',
        result: 'Live Thursday. Searches find the new page.',
        on: 'yes',
      },
    },
    {
      say: 'That was the twelfth fix the owner approved unchanged.',
      show: { kind: 'count', head: 'Gauge’s page fixes', from: 0, to: 12, line: 'approved without a change', tone: 'plain', on: 'twelfth' },
    },
    {
      say: 'So the owner made Gauge a Senior on page fixes. Prices still go to them.',
      show: { kind: 'worker', who: 'Gauge', level: 'Junior', promote: { to: 'Senior', on: 'Senior' } },
      tone: 'ink',
      drop: 'Senior',
    },
    {
      say: 'Who fixes the page clients find?',
      show: { kind: 'title', text: 'Who fixes the page clients find?', hl: 'clients find?' },
      tone: 'marker',
    },
    {
      say: 'Get Gauge on your team. Let chief dot work.',
      show: { kind: 'title', text: 'Get Gauge on your team.', hl: 'Gauge' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'A client searched for Monday’s workshop and landed on last year’s page.',
    more: 'An example: a one-person consulting firm. Gauge, the search and website worker on Chief’s AI team, had the fix ready as a Junior and showed the owner first. After twelve fixes approved without a change, the owner made Gauge a Senior on page fixes. Prices still go to the owner.',
    ask: 'Get Gauge on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a one-person consulting firm. Gauge, their AI employee for search and the website, was a Junior: every fix waited for the owner’s OK.\n\nGauge had the fix ready the same afternoon: point last year’s page to the new one, with this year’s date in the title. The owner said yes, and by Friday searches found the new page.\n\nIt was the twelfth page fix the owner had approved without a change. So the owner made Gauge a Senior on page fixes: Gauge fixes them and tells the owner after. Prices still go to the owner.\n\nWe set each worker’s level with you on a free 30-minute setup call:',
    x: 'An example: Gauge fixed a consulting firm’s old workshop page. It was the twelfth fix the owner approved unchanged, so the owner made Gauge a Senior on page fixes. Prices still go to the owner.',
    tags: ['consulting', 'smallbusiness', 'website'],
  },
}
