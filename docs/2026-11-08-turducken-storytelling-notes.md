<!--
Author: Claude Sonnet 5.5 Low
Date: 2026-11-08
PURPOSE: Storytelling suggestions for the Team Turducken ARC-AGI-3 write-up (client/public/specials/arc3-solution-draft/article-kaggle.md),
  for the Boss. Suggestions only: no technical detail, number or finding is changed, and the article itself is untouched.
  Built from a cold read by three lay readers (a lawyer, a non-tech CEO, a public-radio listener) and a feature editor, plus
  the Boss's notes of 8 Nov. Draft passages are marked DRAFT and carry [brackets] where only Mark can supply the fact.
SRP/DRY check: Pass - one notes file; reader/editor raw notes are in /Volumes/Team 4TB/data/turducken-r14/storytelling/.
-->

# Storytelling notes for "Stuffing the Turducken"

Audience for the rewrite: a university-educated reader who is not a data scientist (a lawyer, a CEO, a public-radio listener) must be able to follow it, while the specialists keep every number and table.

## What the three cold readers said (they agreed on almost everything)

- After one screen all three thought it was **a thank-you letter from a team that came fifth in some AI contest**. None could say what the contest is, what 56.02 is out of, or why fifth is good.
- All three kept reading **only because of the turducken joke**, and all three named "we kept stuffing after the bird was full" as the best sentence in the piece.
- All three would have **quit** at the same four places: the TL;DR bullets, the context-management section, the long Part 2 tables, and the reinforcement-learning table.
- What actually grabbed them: the turducken name, "one tool: python", **the practice exam liked twelve ideas and Kaggle liked three**, and the **squeezed blank line that cost eight percent of the speed**.
- The one real scene in the article, the LS20 turn, sits in small italic type, and none of them were told what the player is trying to do.
- Questions the piece never answers: what ARC-AGI-3 is, what 56.02 is out of and who is first, what was at stake, why one card and nine hours is the whole sport, who the seven people are and how two teams merged, and what the AI's thinking looks like.

## UPDATE (8 Nov, Claude Sonnet 5.5 Low): Mark's own threads, woven

This supersedes the "spine" and the "thank-you letter" fix below wherever they disagree. Mark's notes change the job. The piece is **not a technical journey** (the other write-ups do that, and we are not claiming a new discovery). It is a **feel-good, public-radio-quality story about why this team was special**, written to thank people, make friends and give Kaggle something warm. The technical sections stay, intact, as the proof that we did real work. The story wraps them.

### The threads, and the one idea that ties them

The tie: **ARC-3 is the one benchmark an ordinary person can judge.** You do not need to be a software engineer to watch a little game and see where the AI went wrong, and the wrong turns are funny. Everything else hangs off that.

1. **Why a chicken farmer is here.** Other benchmarks (the coding one) only mean something if you are already an expert. ARC-3 you can read like a ballgame. This is also the honest answer to "why us?"
2. **Failure modes are the fun part.** The model shouting "I've got it!!!" and then talking itself out of the right answer. This is the entertainment and the reason a lay reader stays.
3. **A ragtag team with no business being there.** Diverse backgrounds, strangers who merged, a huge learning experience. The team is the feel-good for Kaggle. [Mark: one or two true details per person we can use, with their say-so.]
4. **Honesty about fifth.** Everyone else did roughly the same things, a little better. We are not claiming a breakthrough, and we are not pretending the winners' frontier model did not go further with other tricks. Saying so plainly is what makes the rest believable.
5. **The payoff that is ours: speed on small hardware.** We made a model roar, like a race car at full throttle, without losing too much intelligence. That is useful beyond this contest, for running models on devices and on-premises hardware (the jargon is "edge deployment"; say it once, explain it in a clause, move on). This is the single "so what" for a CEO.
6. **Thank-yous later, and earned.** The opening does not thank anyone. It takes the reader on the ride first.
7. **Mark's own line:** one hobby is raising chickens, the other is raising Kaggle scores.

### Revised shape

1. **Hook (the first paragraph does all the work).** Who we are, why we should not be here, what the reader is about to see: frontier AI failing at a children's game, in public, in ways you can follow. Draft below.
2. **The scene.** The LS20 turn, right after the hook. Show the model almost winning, then doubting itself.
3. **Why this benchmark is different** (thread 1), in Mark's voice, short.
4. **The team** (thread 3), a few sentences, no thanks yet.
5. **Turducken name story** (loose, as drafted below).
6. **Where we ended up, plainly** (thread 4): fifth, a little behind people who did much the same, and what that taught us.
7. **The technical write-up, Parts 1 to 4,** with the ease-in fixes below. The Slippery Seven and the "I've got it!!!" quote live here as the failure-mode showcase.
8. **What carries over** (thread 5): the race-car paragraph, written for the person deploying models on their own machines.
9. **Thanks,** in short groups. Closing line returns to the opening scene.

### DRAFT hook (Mark's voice, rough; facts in brackets are Mark's to confirm)

> I raise chickens. I also, for reasons I am still working out, raise Kaggle scores.
>
> This fall a team of seven people who had no business being there finished [fifth] out of [more than five thousand] teams in one of the hardest AI contests in the world. We did it on a single graphics card, with nine hours to play a hundred and ten brand-new video games the AI had never seen. And the reason I could not look away is that you do not need a degree to watch it happen. You just watch a little game, and you watch the smartest machine on the planet get it wrong, sometimes in ways that are hard to tell apart from being human.
>
> This is a story about that, and about the people who made it a joy.

Notes on the draft: the second paragraph carries three facts from the article (one card, nine hours, a hundred and ten games) so a skeptic can see it is real. The last line is the promise of the thanks, without doing the thanks. Cut the "[fifth] out of [...]" brackets once the final standing is settled.

### DRAFT: the honest-fifth paragraph (thread 4)

> I should be straight about where we landed. Fifth place, in a contest where the teams ahead of us mostly did the same things we did, only a little better. We did not find a secret. Meanwhile the strongest systems in the world, with far more engineering behind them, got further than any of us. What we did get was the best seat in the house, and one trick that I think matters more than the ranking: we learned how to make a model run like a race car without losing much of its brains.

### DRAFT: the "what carries over" paragraph (thread 5)

> Here is the part that outlives the contest. Most people who run AI do it on someone else's computers. A lot of the world cannot: a hospital, a factory, a phone, a company that will not send its data out the door. Running a model on your own hardware is slow and it forgets things unless you are careful. We spent a summer finding out how to make that model fly, and just as important, how to tell when going faster had started to make it quietly worse. That second lesson cost us a lot, and it transfers.

(Every claim here restates the article's own finding about speed and the practice exam. Mark: tell me if "hospital, factory, phone" is the picture you want, or a different one.)

### Voice rules distilled from Mark's notes

Plain, a little self-mocking, funny about failure, generous about others. Short sentences. Jokes that are about the team, never at a competitor. Never jargon without a clause of explanation. No numbers unless they are the point.

### Desloppifier

Mark's raw text now exists, so the tool has material. I held it back only because the shape above should be agreed first; the hook is the first thing to run through it (five takes, Mark picks lines).

## The story in one paragraph (the spine)

Seven people from two teams that merged try to teach an AI to play little games it has never seen, on one graphics card, with nine hours for a hundred and ten of them. For weeks the plan is simple: make it faster, and it works. Then nothing they ship beats their best score. Their practice exam had been flattering them, and a faster model turned out to be a quietly worse one. The villain is not the other teams but their own success and their own measuring stick. The ending is humble: they got to fifth by stuffing, learned when to stop, and will see everyone in ARC-4. Everything above is already in the article; it is just buried in the second half.

## Suggested order (every technical section stays)

1. **Opening scene**, short: the LS20 turn (the model's last moves, nothing happens, one more UP clears the level). It is the figure you already have.
2. **What this is, in two plain sentences**, with the result in human terms (fifth; what 56.02 is out of) [need: scale, and who is first].
3. **Mark's beat**: following since the preview in mid-July 2025, then the quiet September mention.
4. **Why a turducken**, moved up from paragraph four and loosened (draft below). Thanks to Tufa Labs and Daniel Franzen can start here, in the telling; the full thanks stay at the end.
5. **The short version** (new, about four sentences), then the existing TL;DR retitled "For the specialists", every bullet kept.
6. Part 1 to Part 4 as they are, with the fixes below.
7. Thanks, broken into short paragraphs by group, then a closing line that returns to the opening scene, then "See everyone in ARC-4."

## Where Mark's voice goes

Short first-person beats, a few sentences each, at the joints. Only you can supply these; I have put the question beside each.

- Near the top: why you cared in July 2025. What did you see in the preview? [Mark]
- In the turducken passage: the chickens, turkeys and goose avatars, in your words. [Mark]
- Right after the turn figure: what it is like to read hundreds of transcripts where the model says "I've got it!!!" and is wrong. [Mark]
- Around the 0.00 from the scorecard that closed itself: who noticed, what was said. [Mark]
- At the stall in Part 4: what nine lower scores in a row feel like with one submission a day. [Mark]
- Close: one line on what you took from it, and whose "I" speaks in the last note about checking the numbers (the rest is "we").

## DRAFT passages

**Turducken name (DRAFT, loose, no rigid chicken/duck/turkey mapping)**

> A turducken is a real Thanksgiving dish: a deboned chicken inside a deboned duck inside a deboned turkey, roasted as one. When our two teams merged we needed a name, and the birds kept showing up. [Mark keeps chickens and turkeys as pets.] [Every default Kaggle avatar is a goose.] And Tufa Labs had just released their Duck Harness. But the real reason was the shape of the thing: everything we built was wrapped around, or stuffed inside, work that legends in this field had already done and shared. Tufa Labs' harness is at the heart of our entry, and Daniel Franzen's public notebook is what we built on. Nothing here was made from scratch, and we would rather say thank you for that now than only at the end.

Keep the existing line about stuffing as much engineering into the bird as possible, because it pays off in Part 4.

**The quiet mention (DRAFT; do not use until proven)**

> One thing, once, and quietly. On September 21, before we had a name or a harness, Mark and Son were sitting in fourth place. [one honest sentence about what it really was and what happened next.]

Proof needed: a leaderboard screenshot or Kaggle history entry for that day, with the score and how many teams had submitted. The only board snapshot I can reach starts in early October and shows the pair far down the list before they merged and climbed, so the line has to be dated and exact. If the field was thin that early, saying so is funnier and safer than the plain brag.

**The Slippery Seven (DRAFT; place in Part 4.1, at "the next point lives somewhere else: in the levels the model never cleared")**

> In mid-September we ran our first big batch of attempts on the public games. Seven of them came back with a zero, every time: not one level cleared. We nicknamed them the Slippery Seven. One of them is Skewer Kebabs. The colored squares are chunks of meat, and the job is to get them onto a skewer in the order shown on the strip at the bottom of the screen. In one later run the model announced "OH!!! WAIT. I think I've got it!!!" and a few lines on it had landed on exactly the right idea, that the strip at the bottom was the goal. Then it wrote: "Hmm, so the HUD cannot be a literal goal." and talked itself out of it.

The quotes are word for word from a saved offline-evaluation run (log step 24 of run 20261030_032400_daniel-c53p1-a). That run is from 30 October; say "a later run", not "the 56.02 run". [Need: whether any of the seven were cleared later.]

## The LS20 figure

Keep Son's design; do not rebuild it around another game. A preview is built with the words called out as the model works out what counts as winning ("If the win triggers, great", "No win", the new theory that the matching glyph unlocks the box, "If it's blocked, we're at 0"), the name changed to LS20, the run id removed, and the italic notes replaced by a short story caption. [Check my caption's claims: "the model is never told its rules" and "one of the public games".] The stored-transcript caveat was removed from the figure; decide whether it goes in a footnote.

## Ease a lay reader in without cutting anything

- Put **one plain sentence above each Part 2 table** saying what to take from it ("these six changes are about fitting more games on the card"). Table contents untouched.
- Open Part 2 with the three jobs the card does, in plain words: **writing, reading, waiting** (decode, prefill, overhead in brackets). The existing sentence "Every second of a run, the GPU is doing one of three things" is already the right bones.
- Give the number-led subheads a plain heading above them ("Writing faster", "Reading faster", "Waiting less") and keep the numbers as the subtitle.
- Seed one example from "What didn't make it" near the top of Part 2 (the vocab trim that lost three times out of three is the funniest, most human part).
- Lead the TL;DR with a three-sentence plain version; keep every bullet underneath.
- Bring the single sentence on the climb and stall (the score from the start to 56.02, then nine lower submissions in ten days) up near the top.
- **Plain-English boxes**, two or three sentences each, from facts already in the article: what ARC-AGI-3 is, what a harness is, what a token is, what "exact" and "lossy" mean (the article's own definition, lifted out), what 4-bit means (a loose analogy only), why a practice exam matters.
- Introduce each person at first mention with a half-sentence (Keith appears in Part 3 before anyone says who he is; Yi-Chia Chen and the NVARC and XZ teams the same).
- Fix the part numbering (there is a "Part 2" and "Part 4" but no visible "Part 3").
- Two-layer captions: one plain sentence first, provenance in small type after it.

## Sentences to try (all facts are the article's)

- "Think of the harness as everything except the brain: what the machine is told, the notebook it keeps, and the rules for when to stop and start again with fresh eyes."
- "Some speedups were free, and some were loans. A free one gave the same answers, bit for bit. A loan changed what the model said, and no speed test could tell us whether it had come out slightly worse."
- "Our practice exam was flattering us: of twelve ideas it liked, the real leaderboard agreed with three."
- "The most expensive mistake in our run was a blank line." (then the squeezed-newline story)
- "For most of October, more tokens meant more score, and that taught us to treat every token as the same token. Then it stopped being true, and we did not notice."

Working titles, if wanted: "We Kept Stuffing After the Bird Was Full"; "Stuffing the Turducken: What Speed Cost Us".

## What I need from you

1. What 56.02 is a score out of, who is first, and a plain line on public versus hidden games.
2. Proof of fourth place on September 21.
3. Confirmation of the chickens, turkeys and goose avatars, and that the Duck Harness is Tufa's harness.
4. Your own beats (July 2025, the transcripts, the 0.00, the stall).
5. Whether any of the Slippery Seven were cleared later.
6. Where this will be published (Kaggle's editor, the arc.markbarney.net page, or both), since that decides what formatting tricks are available.

## About the desloppifier

I did not run it yet. It polishes wording into a chosen voice and keeps every fact, so it needs text in your own words to work on, and the beats above do not exist until you supply the raw material (rambling notes are fine). Its existing setup aims at Son's voice. Once your beats exist, it is the right tool to give you five takes on each.
