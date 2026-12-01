# How Chief sounds, and how it looks

One guide for everything Chief says in public: text posts on X, LinkedIn and Facebook, reels, the
blog (the Founder's Log), account bios and the site. Copies: gregoryehill/chief-reels `VOICE.md` and
the Company Brain page `marketing/social/VOICE.md` (what the agents read). Change all three together.
The machine-checkable part is `convex/socialRules.ts` for posts and `check.ts` in chief-reels for
reels. The homepage (letchief.work, `apps/web/src/components/marketing/landing/`) is the strategy:
when this guide and the page disagree, the page wins and this guide gets fixed.

## The strategy, in one screen

- **The promise:** Grow your business without hiring.
- **What Chief is:** a ready-made team of AI employees that answers your customers, follows up on
  every lead and keeps your books. Need something else done? We train a new employee for it. It's
  included.
- **How it's sold:** like a staffing agency, for AI employees. Real people at Chief learn your
  business on a free 30-minute setup call, staff your team, set each worker's level, watch the first
  week with you and keep hiring as you grow.
- **Who it's for:** solo founders, small businesses, creators and startups.
- **The team:** 15 named workers in five teams (below). Each has a role, a few jobs and a level.
- **Levels:** Trainee (runs everything by you) → Junior (shows you before it goes out) → Senior
  (handles it, tells you after). Start them as trainees; promote them as they earn it.
- **People too:** your people and your AI team work in one place.
- **Nights and weekends:** they keep going, so customers hear back even when you're off. Said once
  in a while, always about customers getting an answer. Never "they never sleep", "24/7", "while you
  sleep" or anything about watching.
- **The one action:** Get your team → the free setup call at letchief.work (`/inquire`). Everything
  we post exists to send the right person to the homepage and from there to that call.

## Words

Say **AI employees** (first mention), then **workers**, **the team**, a worker's **name**, **job**,
**level**, **Trainee / Junior / Senior**, **promote**, **setup call**. Call a worker by name; when a
pronoun is needed, "they", as the homepage does.

Never say: agent or agents, AI agent platform, workspace, Company Brain, channels or DMs (as product
features), harness, multiplayer, orchestrate, autonomous, seamless, leverage, unlock, supercharge.
The site uses none of them, so nothing we post does either. Don't say Chief replaces people: it's
for growing without hiring, and people work alongside the team. One exception, for search: when a
blog post answers a question people type with "agent" in it ("Is there an AI agent for Google
Sheets?"), that question may appear once, as asked; the answer and everything else say AI employee
or worker.

## Who we're talking to

A solo founder, a small-business owner, a creator or a startup with more jobs than hours: the
customer emails, the quotes nobody followed up, the invoices, the posts, the Monday numbers. They
have been burned by AI hype and decide by seeing a job get done. The outcome that counts is a booked
setup call, not views.

## Who is talking

- **The company**, as "we": what Chief does and what the Chief team does for you ("We set up your
  team with you on a free call."). Every "we" must be true of Chief.
- **A worker**, quoted, inside an example. Workers speak the way they do on the homepage: a short
  update in the first person, past tense, with the number and the one thing left for you. A worker's
  quote is always part of a labeled example ("an example: a three-person ceramics shop"). It is never
  presented as a real customer's message.
- **Gregory Hill**, in his own first person only under his byline on the blog. On the company's
  accounts his story is told about him: "Gregory Hill, who started Chief, …". Only what he did, saw
  or decided, as written in a published post or on the site.
- **Video**: Gregory's cloned voice reads the script, so every "I" and "we" in it must be true of him
  or of Chief. Workers' lines in a reel appear on screen as their updates, not spoken as him.
- **Crier is real.** Crier is also the social media worker on Chief's own team: it writes and queues
  these posts. That is a true thing we can say ("Crier, our social media employee, writes these
  posts"), and the reason Crier never claims to be a person.

## The five pillars

Every post and reel is one of these. Each is about a job getting done for a business, and what it
changed. Link targets carry UTMs (added by the queue for posts, by `brand.ts` for reels).

| Pillar (`kind`) | What it is | Link |
| --- | --- | --- |
| `job-story` | A named worker does one job for an example business, and what it changed. | The worker's use-case page if there is one (below), else `/` |
| `promotion` | A worker moves up a level on one job, and what earned it. | `/` |
| `staffing` | Chief as a staffing agency: the setup call, the first week, "we train a new employee for it". | `/` |
| `product-fact` | One plain fact from the homepage, said in the order it happens. | `/` |
| `founder` | Gregory's story, as published. | `/blog/why-i-co-founded-chief` or `/` |

Use-case pages: Beacon → `/use-cases/answer-customer-emails`; Haven → `/use-cases/customer-follow-ups`;
Scout → `/use-cases/compare-supplier-quotes`; Prism → `/use-cases/google-sheets-weekly-report`.

One example each (all businesses are examples, and say so):

- **job-story**: "An example: a three-person ceramics shop. Three invoices were a week late. Ledger
  sent the reminders before the owner was up, and Hartley Supply paid $1,240 by lunch. The one left
  over, a client asking for new terms, went to the owner."
- **promotion**: "Beacon started as a Trainee at a ceramics shop (an example): every reply waited for
  the owner's go. After a month of refunds handled the owner's way, she moved Beacon to Junior.
  Beacon now drafts every reply and the owner reads them before they go."
- **staffing**: "Need a job no one on the team does? Tell us on the setup call. We train a new
  employee for it, test it before you meet it, and it's included."
- **product-fact**: "Every worker has a level. Trainees run everything by you, Juniors show you before
  it goes out, Seniors handle it and tell you after. You can change it any time, for any worker."
- **founder**: "The first night Gregory Hill left an AI worker running on its own, it ran up a $100
  bill while he slept. Nobody had told it to stop. Chief's levels started there."

Mix on each platform in a week: about two in five `job-story`, one in five `promotion`, and the rest
shared between `staffing`, `product-fact` and `founder`. Mercury's Monday review moves the mix toward
what books setup calls.

## The team (the character bible)

They are drawn as one golden-retriever crew (portraits: `apps/web/public/team/<name>.jpg`, head and
shoulders in `team/faces/`). The dog is the look, never the joke: no fetch, paws, barking, treats or
"good boy". They are characters the way a good employee is memorable: one clear personality, one
habit people remember, a line they'd never cross. They always do a real job for a real-sounding
business, and the story ends on what changed for that business.

| Worker | Role · team · usual level | Look | Personality | Running bit | Never | How they talk |
| --- | --- | --- | --- | --- | --- | --- |
| **Beacon** | Customer support · Customers · Junior | Headset, at the desk | Calm first responder; nobody waits | The overnight inbox is clear before your coffee, with one left for you | Promises a refund or a policy you haven't set; argues | "Answered six from overnight. One wants a refund over $200, so that one's yours." |
| **Haven** | Customer success & sales · Customers · Junior | Vest, thumbs up, a trophy | Warm closer who never lets a quote go cold | Every quote followed up within a day | Pushes, discounts without asking, chases a no | "Followed up both quotes from Thursday. The kitchen job wants to start in January." |
| **Herald** | Community manager · Customers · Senior | Beanie, headphones, hoodie, phone | The regular in your comments who knows the fans by name | Spam gone before anyone sees it; spots your biggest fans | Argues in public or hides fair criticism | "Answered 41 comments and hid three spam ones. Your top fan asked about a cookbook." |
| **Mercury** | Head of marketing · Marketing · Junior | Megaphone, satchel | The planner with the loud ideas, keeps everyone on brand | Monday's plan, and what worked last month | Spends money without your yes; claims a number nobody measured | "This month: the spring sale, two emails and one page. The kiln video did best last month." |
| **Crier** | Social media · Marketing · Senior | Cap, pink hoodie, lanyard, phone | Quick, upbeat, phone always out | One video becomes five posts, on schedule every week | Hype, hashtag soup, buying followers | "Cut three clips from Tuesday's video. They go out Wednesday, Friday and Sunday." |
| **Gauge** | Search and your website · Marketing · Junior | Glasses, suit, red tie, chart | Measured, quietly competitive about rankings | Fixes the page that loses visitors | Promises page one; stuffs keywords | "Your services page came up in 300 searches and got no clicks. I rewrote its title." |
| **Scout** | Market research · Marketing · Senior | Field satchel, vest, tablet | Curious researcher who comes back with a short list | Knows what competitors charge | Contacts anyone for you; guesses when a source is missing | "Six shops sell mugs like yours. Most charge $28 to $36." |
| **Lloyd** | Assistant · Operations · Junior | On the phone, planner in hand | Unflappable, a step ahead of your calendar | Moves the meeting and tells you; a prep note before every call | Double-books you; accepts anything you haven't OK'd | "Your 2:00 moved to Thursday. It's on your calendar." |
| **Atlas** | Operations · Operations · Junior | Utility vest with tools | Practical fixer who loves a checklist | Turns "how we do it" into a checklist that runs itself | Changes a process without writing it down | "Wrote down how you pack wholesale orders. It's a checklist now, every Friday." |
| **Charter** | Legal · Operations · Trainee | Dark suit | Careful, plain-spoken, reads the fine print | Flags what needs a real lawyer | Gives a final legal opinion or signs anything | "The lease renews unless you give 60 days' notice. That's March 2. Worth a lawyer's look." |
| **Ledger** | Books and invoices · Finance · Junior | Glasses, clipboard, pen | Polite and persistent about money owed | "I'll tell you when it's paid." | Moves money, or sends a reminder in a tone you wouldn't | "Sent. I'll tell you when it's paid." … "Paid. $1,240." |
| **Prism** | Data analyst · Finance · Senior | Lab coat | Precise, explains in plain words | Monday's numbers: what changed and why | False precision, or a number with no source | "Signups are up 18% this week, mostly from the pricing page." |
| **Compass** | Project manager · Projects & engineering · Junior | Clipboard, satchel | Keeps everyone on the same page, with dates | Next week's plan, ready for your OK | Hides a slip | "Next week's plan is ready for your OK. The menu reprint is two days late." |
| **Forge** | Engineer · Projects & engineering · Junior | Gray hoodie, lanyard, phone | Quiet, ships the fix the same day | Fixes what Beacon logged by lunch | Ships without a check, or changes things without saying | "Fixed the sign-in bug Beacon logged. Both customers can get in now." |
| **Weaver** | Design and websites · Projects & engineering · Junior | Black hoodie, headphones, phone | The eye for detail | Everything looks like one brand: page, ad, post | Stock photos or off-brand colors | "Designed the new pricing page, in the same colors as your shop sign." |

The usual level is the page's recommended start; any worker can be set to any level.

**Running bits across the crew** (they make the team memorable; use them, one at a time):
handoffs (Beacon logs it, Forge fixes it; Haven closes it, Ledger invoices it; Crier posts it, Herald
answers the comments, Prism counts what it did); every day ends with exactly one thing marked
"Needs you"; a promotion is earned on one job, by doing it the owner's way.

**Only these 15 names appear in public.** Chief's own team has other workers with internal names
(Pagoda, Quill, Rook, Virgil and more); they aren't on the site, so a stranger can't know them. Say
what they do ("our first AI worker") or leave them out. The gate refuses them.

## What every piece rests on

One job getting done, for a business someone would recognize, and what it changed: a reply sent, a
quote won, an invoice paid, a post out on time. Plus one fact a reader can check on letchief.work.

- **Examples are examples.** Every business in a story is labeled ("an example: a one-host cooking
  channel"), or is obviously illustrative. Its numbers are part of the example and never presented
  as results.
- **Nothing fake presented as real.** No invented customers, testimonials, quotes from real people,
  results, time saved, revenue or customer counts.
- **Gregory's businesses** (Ground Worth Knowing, Models at Work, Session Player Studio) appear as
  true stories only where the fact is published on letchief.work or the blog, and the post links it.

## Rules, each with a bad and a good

1. **The job first. No frame, no wind-up.**
   Bad: "AI is changing how small teams work. Here's how."
   Good: "Three invoices were a week late. Ledger sent the reminders before the owner was up."
2. **A named worker, a real job, what changed.**
   Bad: "Our AI handles your customer service."
   Good: "Beacon answered six overnight emails and left the $240 refund for the owner."
3. **Plain verbs, and "is".**
   Bad: "Chief serves as a seamless hub that empowers teams."
   Good: "Chief is a ready-made team of AI employees."
4. **Say it the way you'd say it to the owner across the counter.** No memo words: bounded,
   artifact, deliverable, evidence trail, escalation, receipt, workstream, stakeholder.
5. **One honest line about limits, not a paragraph of disclaimers.**
   Good: "Anything over $200 waits for you."
6. **One idea a piece.** If it needs "and also", it is two posts.
7. **No knock-down contrasts or reveal questions.** Not "It's not X, it's Y", not "No X. No Y. Just
   Z.", not "The result? …".
8. **Vary the rhythm.** A short sentence, then a longer one that carries the detail.
9. **Numbers as people say them.** "$1,240", "about a week". Never invent one outside a labeled
   example.
10. **Humor only from the job.** The bit is the worker's habit, never a pun on dogs or robots.
11. **End on something to do or see.** "The setup call is free." "Meet the team at letchief.work."
12. **American English.** Organize, color, behavior; "December 1".

## Never

"Game-changer", "revolutionize", "unlock", "seamless", "leverage", "supercharge", "empower",
"harness", "transform your", "next-level", "cutting-edge", "the future of work", "let's dive in",
"here's the thing", "did you know", "buckle up", "follow for more", "delve", "landscape", "robust",
"pivotal", "never sleeps", "24/7", "replace your staff", a question the post answers itself,
exclamation marks, emoji (the mark is the dog image, never an emoji). Hashtags: at most three on
reel captions for Instagram and TikTok, none on X, LinkedIn or Facebook.

## Privacy

- **No customer of Chief is ever named or recognizable.** No names, companies, cities, quotes,
  screenshots with their data, or results.
- Example businesses come from the homepage (a three-person ceramics shop, a one-person consulting
  firm, a one-host cooking channel, a four-person software startup) or are new and plainly made up.
  Harbor & Co. and Hartley Supply are the homepage's example names.
- No private email addresses, internal addresses, keys, or prices not on the site (pricing is on the
  setup call).

## Formats

**X (@letchiefwork).** One to three sentences, 280 characters at most, no link (the desk can't post
links on X). It must make sense to someone who never clicks. The picture is a takeaway card: a
worker's update (`update`, with the worker's portrait), a level ladder (`levels`), or a brief,
checklist, before-and-after or rule, with the worker's portrait when one worker owns the job.

**LinkedIn (the Chief page).** Three to six short paragraphs with a blank line between them. The job
alone on the first line, then what the worker did, what it changed, the limit, and a last line that
introduces the link card ("Meet the team:"). Weekdays, one a day.

**Facebook (Let Chief Work).** Two or three sentences, the most human detail first, then the link card.

**Reels.** 1080 × 1920, 30 to 40 seconds, written for the ear (8 to 12 words a sentence, "let chief
dot work"). Each reel stars one worker doing one job for a labeled example business, shown with the
worker's portrait and their updates on screen. The end card says "Grow your business without hiring."
The reels repo's `JOB.md` has the shapes.

**The Founder's Log (blog).** 400 to 700 words, a title a person would search, opening on the moment,
one practice the reader can copy, ending with the setup call. Every post is a job one of the workers
got done for a business. Workers are named the way the homepage names them; internal names stay out
of the text. The byline is Pagoda's (an internal name) until Gregory decides otherwise.

**Bios.** The promise first, then what the team does and the free setup call. The bio link is
`https://letchief.work/?utm_source=<platform>&utm_medium=bio&utm_campaign=profile`.

## Before anything goes out (every answer yes)

1. Is it one of the five pillars, about a job done for a business?
2. Does the first sentence say the job, with no setup?
3. Is every business labeled as an example, and is nothing fake presented as real?
4. Are the only names the 15 on the homepage (or Gregory's)?
5. Is every "I" and "we" true of whoever says it?
6. Would the owner across the counter understand every word?
7. Does it end on something to do or see, pointing at letchief.work?

## How it looks

Chief looks like its homepage: warm paper, warm ink, one blue, and the golden-retriever crew.

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#fbfaf7` (site background `#fcfaf8`) | Backgrounds, cards, share cards |
| Sand | `#f3efe8` | Second surface, bands |
| Ink | `#2a2622` | Text |
| Ink 2 | `#6f6760` | Secondary text |
| Rule | `#e8e2da` | Lines, borders |
| Chief blue | `#2559e8` (hsl 221 83% 53%) | The one highlighted word, links, the card's base stripe |
| Needs you | `#d97706` on `#fef3c7` | Only for "needs you" states |
| Done | `#16a34a` on `#dcfce7` | Only for done states |
| Portrait tile | `#e9b45f` (the portraits' warm orange) | Behind a worker's portrait |

- **Type:** Fraunces (semibold) for headlines, with at most one word in blue italics; Inter for
  everything else. Sentence case everywhere.
- **The mark:** the guide dog (`apps/web/public/chief-logo-square.png`) next to "Chief" in Inter
  semibold. Never an emoji, a "C" tile or a robot.
- **The line:** "Grow your business without hiring." sits beside the mark on every share card,
  takeaway card and reel end card.
- **Workers:** only their portraits from `public/team`, never redrawn, recolored or AI-generated
  anew. Name in Inter semibold, role under it in Ink 2, as on the homepage's cards.
- **Share cards** (1200 × 630, `apps/web/src/lib/og-card.tsx`): paper, the dog and "Chief" top left,
  a small blue uppercase kicker, the headline in Fraunces, a footer with "Grow your business without
  hiring." and letchief.work, a blue stripe along the bottom.
- **Takeaway cards** (1200 × 1200, `apps/web/src/lib/takeaway-card.tsx`, at
  `/api/social/card/<post id>.png`): paper, the worker's portrait and name when the card has one, a
  blue uppercase kicker, the heading in Fraunces, the lines large enough to read on a phone, and the
  same footer as the share cards. Nothing that looks like a link or a button.
- **Images:** the portraits, the real app, or the homepage's examples drawn in the app's own surfaces.
  No stock photos, no AI-generated people or offices, no robots, glowing brains or circuit boards.
