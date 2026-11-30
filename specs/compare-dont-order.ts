import type { ReelSpec } from '../engine/types'

// A practice from the Chief blog ("AI supplier comparison: research isn't a purchase order") and the
// homepage's supplier row: compare the sources you provide against your criteria, flag what remains
// unconfirmed; no outreach, purchase or contract. The brief is the blog's illustrative example.
export const reel: ReelSpec = {
  format: 'Practice',
  article: 'https://letchief.work/blog/ai-supplier-comparison-research-isn-t-a-purchase-order',
  test: { exp: 'C1', arm: 'practice' },
  beats: [
    {
      say: 'I’d let an AI compare our suppliers. I wouldn’t let it order.',
      show: { kind: 'title', text: 'Compare, yes. Order, no.', hl: 'Order, no.' },
    },
    {
      say: 'Find us something cheaper leaves a lot unsaid.',
      show: { kind: 'title', text: '“Find us something cheaper” leaves a lot unsaid.', hl: 'unsaid.' },
      tone: 'ink',
    },
    {
      say: 'Cheaper at what quantity? With delivery? And may it call the supplier you already have?',
      show: {
        kind: 'missing',
        mark: 'ask',
        head: 'Cheaper how?',
        items: [
          { label: 'At what quantity?', on: 'quantity' },
          { label: 'With delivery?', on: 'delivery' },
          { label: 'May it call them?', on: 'call' },
        ],
      },
    },
    {
      say: 'So the brief draws a line: compare the sources I give you, and contact no one.',
      show: {
        kind: 'chat',
        where: 'DM · Researcher',
        messages: [
          { who: 'You', text: 'Compare our three suppliers on these price sheets. Contact no one.' },
          { who: 'Researcher', agent: true, text: 'Table attached. One delivery charge isn’t listed, so it’s marked unknown, not free.', on: 'contact' },
        ],
      },
      drop: 'line',
    },
    {
      say: 'Research and buying are different jobs.',
      show: { kind: 'title', text: 'Research and buying are different jobs.', hl: 'different jobs.' },
      tone: 'ink',
    },
    {
      say: 'You get a table, with what’s still unconfirmed. A person checks the terms and picks.',
      show: { kind: 'approve', label: 'Supplier comparison · monthly', title: 'Three suppliers, same item, same quantity', body: 'One delivery charge unconfirmed.', yes: 'Choose supplier', no: 'Ask a question', result: 'Chosen by you', on: 'picks' },
    },
    {
      say: 'Shopping for a new supplier?',
      show: { kind: 'title', text: 'Shopping for a new supplier?', hl: 'new supplier?' },
      tone: 'marker',
    },
    {
      say: 'Let the AI compare. You decide.',
      show: { kind: 'title', text: 'Let the AI compare. You decide.', hl: 'You decide.' },
      tone: 'marker',
    },
    { say: '', show: { kind: 'end' }, tone: 'ink' },
  ],
  copy: {
    opening: 'I’d let an AI compare our suppliers. I wouldn’t let it order.',
    more: '“Find us something cheaper” leaves a lot unsaid: at what quantity, with delivery, and may it call the supplier you have? So the brief draws a line: compare the sources I give you, contact no one, and mark what’s unconfirmed.',
    ask: 'Shopping for a new supplier? Let the AI compare. You decide.',
    linkedin:
      '“Find us something cheaper” leaves a lot unsaid. Cheaper at what quantity? With what delivery charge? And is anyone allowed to contact the supplier you already have? The brief I’d give an AI compares only the sources you provide, uses the same item and quantity throughout, marks a missing delivery charge as unknown rather than free, and contacts no one. A person checks the terms and chooses.',
    x: 'The brief: compare the price sheets I give you, mark what’s unconfirmed, contact no one. A person picks.',
    tags: ['smallbusiness', 'aiagents', 'purchasing'],
  },
}
