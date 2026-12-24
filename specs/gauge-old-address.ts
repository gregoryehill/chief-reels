import type { ReelSpec } from '../engine/types'

// Job story: Gauge (search and your website, Marketing) for a made-up small bakery that has just moved
// (an example). Three customers drove to the old address, and Saturday's cake pickups start at eight.
// Gauge, a Junior, checks the places online that list the shop and finds the old address in three of
// them: the website, the order page and the map. The fixes wait for the owner's OK. The map also wants
// Sunday hours, which are written nowhere, so Gauge leaves the blank for the owner instead of guessing.
// From Gauge's role and lines in VOICE.md (measured; fixes the page that loses visitors) and the
// homepage's levels (Junior: shows you before it goes out). The bakery, customers, times and counts are
// the example's, not results.
//
// The story in four lines:
//   Hook: three customers drove to the old address; Saturday's cake pickups start at eight.
//   Open loop: Gauge checked every place that lists the shop, and three were wrong.
//   Turn (drop): the map wanted Sunday hours nobody had written down; Gauge left that to the owner.
//   What changed: the right address everywhere before Saturday, with the owner's Sunday hours on it.
//
// Keeps the customer-and-clock habit under test and the December 21 review (the owner's choice, an
// unknown kept unknown). New on purpose: the trouble happens on the street, away from any screen.
// Gauge's first job-story. Not gauge-workshop-page (last year's page) or crier-holiday-hours (posts).
// Copy: `linkedin` and `x` follow the opening and do not repeat it (the engine prepends it).
export const reel: ReelSpec = {
  format: 'Story',
  article: 'https://letchief.work/',
  test: { exp: 'C2', arm: 'job-story' },
  beats: [
    {
      say: 'Three customers drove to the bakery’s old address. Saturday’s cake pickups start at eight.',
      show: {
        kind: 'chat',
        where: 'Texts · Friday 3:40 pm',
        messages: [
          { who: 'A customer', text: 'I’m outside. Why is the shop empty?', on: 'drove' },
          { who: 'Another customer', text: 'Where do I get my cake tomorrow?', on: 'Saturday’s' },
        ],
      },
    },
    {
      say: 'An example: a small bakery that just moved.',
      show: { kind: 'title', text: 'An example: a small bakery that just moved.', hl: 'just moved.' },
    },
    {
      say: 'Gauge checked everywhere online that lists the shop.',
      show: {
        kind: 'worker',
        who: 'Gauge',
        level: 'Junior',
        updates: [{ time: 'Fri 4:05', text: 'Checked six places. Three still show the old address.', status: 'done', on: 'everywhere' }],
      },
    },
    {
      say: 'The website, the order page and the map were all still wrong.',
      show: {
        kind: 'missing',
        head: 'Still the old address',
        items: [
          { label: 'The website', on: 'website' },
          { label: 'The order page', on: 'order' },
          { label: 'The map', on: 'map' },
        ],
      },
    },
    {
      say: 'Gauge had the fixes ready. The owner read them and said yes.',
      show: {
        kind: 'approve',
        label: 'Gauge · for the owner',
        title: 'Fix the address',
        body: 'All three: 12 Mill Street.',
        yes: 'Approve',
        result: 'Updated at 4:50.',
        on: 'read',
      },
    },
    {
      say: 'But the map also wanted Sunday hours. Nobody had written those down, so Gauge asked the owner.',
      show: {
        kind: 'worker',
        who: 'Gauge',
        level: 'Junior',
        updates: [
          { time: 'Fri 4:52', text: 'The map has a blank for Sunday hours. I left it blank.', status: 'done', on: 'Sunday' },
          { time: 'Fri 4:53', text: 'Are you open Sundays at the new shop?', status: 'needs-you', on: 'asked' },
        ],
      },
      tone: 'ink',
      drop: 'asked',
    },
    {
      say: 'Closed until spring, the owner said. On Saturday, the cakes went out from the new shop.',
      show: {
        kind: 'chat',
        where: 'Gauge · Friday 5:10 pm',
        messages: [
          { who: 'The owner', text: 'Closed Sundays until spring.', on: 'Closed' },
          { who: 'Gauge', agent: true, text: 'It’s on the map and the website now.', on: 'Saturday' },
        ],
      },
    },
    {
      say: 'Where does the map send your customers?',
      show: { kind: 'title', text: 'Where does the map send your customers?', hl: 'your customers?' },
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
    opening: 'Three customers drove to the bakery’s old address. Saturday’s cake pickups start at eight.',
    more: 'An example: a small bakery that just moved. Gauge, the search and website worker on Chief’s AI team, found the old address in three places online and had the fixes ready for the owner’s OK. The map also wanted Sunday hours nobody had written down, so Gauge asked instead of guessing.',
    ask: 'Get Gauge on your team. Book a free 30-minute setup call at letchief.work.',
    linkedin:
      'An example: a small bakery that just moved.\n\nGauge, their AI employee for search and the website, checked six places online that list the shop. Three still had the old address: the website, the order page and the map. Gauge is a Junior there, so the fixes waited for the owner’s OK. They were in before five on Friday.\n\nThe map also had a blank for Sunday hours, and nobody had written those down. Gauge left it blank and asked. Closed until spring, the owner said.\n\nTell us which job nobody at your business has time for, on a free 30-minute setup call:',
    x: 'An example: Gauge found the old address in three places online, and the owner approved the fixes. The map also wanted Sunday hours nobody had written down, so Gauge asked.',
    tags: ['smallbusiness', 'bakery', 'website'],
  },
}
