<!--
Author: Claude Sonnet 5.5 High
Date: 2026-11-08
PURPOSE: Solo drafting round for the Team Turducken ARC-AGI-3 write-up, in Mark's voice, because the multi-agent run was
  blocked by the permission check. Contains: a plain answer to "are the feature and the better write-up two things",
  six angle openings, an editor's pick and self-check, a full Track A feature, and a Track B wrapper kit around the
  untouched technical article. Every [bracket] is a fact only Mark can supply. Facts come only from article-kaggle.md and
  the brief at /Volumes/Team 4TB/data/turducken-r15/BRIEF.md. Nothing in the article was edited.
SRP/DRY check: Pass - one drafts file; the earlier notes file stays as the reader-panel record.
-->

# Turducken storytelling drafts (solo round, 8 Nov)

## The plain answer: one story, two sizes

An editor at Time would ask for the feature: one story a stranger can read cold, about a chicken farmer, a machine that talks itself out of winning, and a ragtag team. The better write-up is the same story with the technical article folded inside it. So they are one story at two sizes. Build the feature first (Track A). Then lift its best paragraphs into the wrapper (Track B) so the two never tell the same joke twice. The wrapper is what goes on Kaggle; the feature can stand alone on your site or as the top of the post.

## Six angles, each as an opening

**1. Farmer (the nut graf).**
I raise chickens. I also, for reasons I'm still working out, raise Kaggle scores. Most tests of artificial intelligence only mean something if you're already an expert; you'd need to be a software engineer to see what the model got wrong. This one you can judge from the porch. A little game appears on the screen, nobody hands over a rulebook, and a machine has to work out the rules by playing. When it fails, you can see exactly how. It is very often funny.

**2. Blooper (the scene).**
A machine is playing a little game it has never seen. After a long stretch of poking around it announces, in capital letters, "OH!!! WAIT. I think I've got it!!!" And it has. A few lines later it reads its own idea back and doesn't trust it: "Hmm, so the HUD cannot be a literal goal." It moves on, and loses.

**3. Ragtag (the people).**
Two of us had been poking at the same puzzle for a long time. We'd sharpened up on a few other Kaggle competitions, and when this one opened it was only natural to wade in. Months later there were seven of us, from [places and walks of life, Mark], plus two armored Yorkies in the family portrait. Nobody would have picked us for this.

**4. Lie (the mystery).**
For three weeks the number only went up. Then it only went down, nine times in ten days, and nothing we did could change it. The culprit turned out to be our own practice exam, which had been telling us what we wanted to hear.

**5. Race car (the adventure).**
One graphics card. Nine hours. A hundred and ten brand-new games, and a machine that writes a thousand-plus chunks of text to itself before every single move. The arithmetic doesn't work. So we made it work, and in the process learned how to make a model fly without knocking out too much of its brains.

**6. Relay (the thank-you).**
Nobody in this contest started from zero. Somebody built the harness, somebody published the notebook, and every week another stranger gave away something good. We took all of it, stuffed in our own work, and roasted the whole thing. That's the name.

### Editor's pick, and what I checked

Cut it as a feature this way: **scene (2) → nut graf (1) → people (3) → adventure (5) → mystery (4) → honest landing → what carries over → thanks (6) → back to the scene.** The scene is the hook, the farmer line is the reason to care, the team is the warmth, the speed work is the chase, the lie in the scoreboard is the twist, and the thanks are the earned ending.

I read each of my drafts three ways, as a lay editor (am I ever lost), as a skeptical data scientist (did a technical claim change), and as you (does it sound like you and thank no one up front). This was one writer checking, not a panel of judges. Fixes made: removed an invented claim about the order the squares go on the skewer, removed the "no instructions" claim from the facts I state flatly, kept the fourth-place line bracketed, and tied every number to the article.

---

# TRACK A: the feature (about 1,100 words)

## The Machine That Talked Itself Out of Winning

*Seven people, one graphics card, and an AI that kept having the right idea and throwing it away.*

A machine is playing a little video game it has never seen. After a long stretch of poking around, it announces, in capital letters: "OH!!! WAIT. I think I've got it!!!"

And it has. The game is called Skewer Kebabs. The colored squares are chunks of meat, and the job is to get them onto a skewer. The machine has landed on exactly the right idea, that the strip along the bottom of the screen is the goal. Then it reads its own idea back and does not trust it. "Hmm, so the HUD cannot be a literal goal." It moves on, and loses.

That was a real line from one of our later runs. I have read a lot of these transcripts, and I never get tired of them.

I raise chickens. I also, for reasons I'm still working out, raise Kaggle scores. I'm a video game producer, I live in rural Connecticut, and I keep chickens and turkeys in a coop I call Birdcatraz [Mark: confirm how you want this said]. I'm telling you this because it's the whole point. Most tests of artificial intelligence only mean something if you're already an expert. You would need to be a software engineer to see what a model got wrong on a coding test. This test, called ARC-AGI-3, is different. It is a set of little games, and you can watch the machine fail at them. You do not need a degree to see it. When a machine has the right answer in its hand and talks itself out of it, anybody can follow that.

I have been watching since the preview came out in July 2025 [Mark: one line on what grabbed you]. Son Pham and I had been working on it together for a long time, and had practiced on a few other Kaggle competitions first. When the real contest opened, it was only natural to wade in. [Optional, quiet: On September 21 the two of us, on our own, were sitting in fourth place. Mark to confirm.] Before long we merged with another team, and there were seven of us: [one true line about each person, Mark]. Son led. Keith worked on teaching the machine through practice. A few of us built games to train and test on. The group portrait has two armored Yorkies in it, and I think that tells you what kind of team this was.

Here was the challenge. The final test was a hundred and ten brand-new games, played start to finish in nine hours, on a single graphics card. For every move, the machine writes more than a thousand chunks of text to itself. The arithmetic does not work. So the real contest became a race to make the machine fast enough to finish, without making it stupid.

We started from a public notebook by Daniel Franzen, built on a harness from a lab called Tufa Labs. A harness is everything around the machine's brain: what it is told, the notebook it keeps, and the rules for when to stop and start over with fresh eyes. We had no business making it faster than the people who built it. We did anyway, for most of October.

The best trick was the one that excited us most. The model is built like a hospital, a big building of specialists, with each word it reads sent to only a few of them. Most of the specialists sit idle most of the day. We found the least-used third and sent them home. The building got lighter by about twenty gigabytes, and every gigabyte went to one thing: letting more games be played at once. We went from ten games at a time to thirty-two, and from 605 to 2,150 chunks of text a second.

And it worked. Our best score climbed from 7.36 to 41.97 in three weeks, then to 52.82 when we improved the harness, then to 56.02. That is where I thought the story would end: the pair that wasn't supposed to be there, climbing the board.

Then nothing we shipped beat it. Nine tries in ten days, every one lower.

The reason was a small, embarrassing one. Our practice exam, the offline test we ran before spending one of our precious daily submissions, had been flattering us. It liked twelve of our ideas. The real leaderboard agreed with three. Several of our speed tricks had made the machine a little bit dumber, too little for the practice exam to notice, and the real contest, a hundred and ten games over nine hours, added it all up. We even trained one version to think half as long. It did. Its score fell off a cliff. One squeezed blank line, a one-character bug, quietly cost us eight percent of our speed. And the night we spent trying to restore a shrunken model with eight powerful graphics cards? We checked afterward, in the layers we looked at, and not one number had changed.

We kept stuffing after the bird was full.

We finished fifth [Mark: confirm final standing]. As I read the other write-ups, a lot of us did similar things, and the teams ahead of us did them a little better. [Mark: one line on how far the strongest frontier systems got on the same games.] I'm fine with that. A contest is how you find out what you actually know, and what we know now is useful well beyond a leaderboard. Most people who run AI do it on somebody else's computers. A lot of the world can't: a hospital, a factory, a company that won't send its data out the door. We found a way to make a model roar, like a race car at full throttle, on one box, without losing too much of its intelligence. We also learned the hard part, which is how to tell when faster has started to make the model quietly worse. That second lesson cost us the most, and it travels.

None of this happens without other people. Tufa Labs shared a harness that ended up at the heart of our entry. Daniel Franzen published a notebook for the rest of us to build on. [Then the thanks, in short groups.] I'll say it plainly: we were wrapping our work around the work of some real legends. That's the name. A turducken is a real dish, a chicken stuffed inside a duck stuffed inside a turkey, and I keep chickens and turkeys as pets [Mark: your words], every default Kaggle avatar is a goose, and Tufa had just released something they called the Duck Harness. The name wrote itself.

I think about that machine in the little game. It had the right idea, said so out loud, and didn't trust itself. We were not so different. We had the right instinct, a better score within reach, and a practice exam we trusted too much.

I'd do it again. See everyone in ARC-4.

---

# TRACK B: the wrapper kit (the technical article stays untouched)

Insertion points are named by what is already in the article so nothing has to be renumbered.

### Title (replace "# Stuffing the Turducken")

Keep **Stuffing the Turducken** as the title and add a deck line beneath it in italics: *Seven people, one graphics card, and a machine that kept having the right idea and throwing it away.* Alternates: "We Kept Stuffing After the Bird Was Full"; "The Chicken Farmer and the Machine That Talked Itself Out of Winning".

### REPLACE the paragraphs that start "Hi everyone!" and "Our team name is a tribute..." (they thank everyone before the story starts)

*A machine is playing a little game it has never seen. After a long stretch of poking around, it announces, in capital letters: "OH!!! WAIT. I think I've got it!!!" And it has. It has found the right idea, that the strip along the bottom of the screen is the goal. A few lines later it reads its own idea back and doesn't trust it: "Hmm, so the HUD cannot be a literal goal." It moves on, and loses. (A real line from one of our later runs.)*

*I raise chickens. I also, for reasons I'm still working out, raise Kaggle scores. I'm here because this is the one AI test an ordinary person can follow: little games, a machine working out the rules by playing, and mistakes you can see. This is the story of seven people who had no particular business being in this contest, one graphics card, nine hours to play a hundred and ten brand-new games, and a model we taught to run like a race car. We finished fifth [confirm]. We stood on a lot of shoulders, and I'll thank them properly at the end. First, the ride.*

### INSERT NEXT: how the team came together (Mark's voice)

*I've been in the ARC-3 world longer than anyone on this team. [I watched the preview come out in July 2025 and haven't looked away since. One line on what grabbed you.] Son Pham and I had been working on it together for a long time, and we'd sharpened up on a few other Kaggle competitions first. So when the real contest opened, it was only natural to wade in. [Optional, quiet: On September 21 the two of us, on our own, were sitting in fourth place. Confirm date and place.]*

*It was never just the two of us up there. The race at the top ran on open source: the harness from Tufa Labs, the notebook from Daniel Franzen, new ideas handed out almost every week. Then another team joined us, and there were seven: [one true line each]. Son led. Keith worked on teaching the model through practice. Some of us built games to train and test on. That mix of people is the real reason this entry was any good.*

### REPLACE the paragraph that starts "Why a turducken?" (loosen the bird mapping; the harness and its credits are already explained in 1.1)

*A turducken is a real American Thanksgiving dish: a deboned chicken inside a deboned duck inside a deboned turkey, roasted as one. When our two teams combined we needed a name, and the birds kept showing up. I keep chickens and turkeys as pets [Mark: your line, Birdcatraz?]. Every default avatar on Kaggle is a goose. And Tufa Labs had just released something they called the Duck Harness. The name fit. We were wrapping our work around, and stuffing it inside, the work of some real legends, and none of this would exist without them. Somewhere in October we realized what the contest had turned into: stuffing as much engineering into the bird as possible.*

(Keep the sentence about stuffing; it pays off in Part 4. Part 1.1 carries the harness explanation, so nothing more is said here.)

### INSERT BEFORE "### TL;DR": a story-first lead

*The short version: we made a very large model fast enough to play a hundred and ten new games in nine hours on a single graphics card. Most of the speed came from making the model lighter and smarter about what it reads: sending a third of its specialist "experts" home, shrinking its numbers, and fitting more games on the card at once. Then, near the end, we learned that faster is not always better, and that our own practice exam had been telling us what we wanted to hear. Everything below is the detail, for the specialists.*

(The existing bullets stay exactly as they are.)

### INSERT AT THE START OF PART 1 ("The Harness")

*Think of the harness as everything except the brain: what the machine is told, the notebook it keeps, and the rules for when to stop and start again with fresh eyes. It sounds dull. It was the part that told us the most about how the model thinks, and the place where the funniest mistakes live.*

### FIGURE caption (the "One turn of the harness" figure)

Use the callout version of the figure (the model's wavering words highlighted as it decides whether it has won) and call the game LS20, not its nickname. Replace the italic caption with: *The model walks the block to the locked box with its last six steps of budget. Nothing happens. On the next turn it spends its final step on one more move up, and the level clears.* Drop the sentence about prompt text, the run's file name, and what the legend and captions are.

### INSERT AT THE START OF PART 2 ("Inference Optimization")

*Every second, the card is doing one of three things: writing, reading or waiting. Our job for most of October was to make it do less of the second and third, and to fit more games on the card at once. Some speedups were free: they gave the same answers, bit for bit. Some were loans: they changed what the model said, and no speed test could tell us whether it had come out a little worse. Keep that difference in mind. It is the plot.*

### INSERT BEFORE "Fit more games on the card": the pruning interlude

*Picture the model as a hospital: a big building full of specialists, with each word it reads sent to only a few of them. Most of the specialists sit idle most of the day. We looked at who was called the least and sent the least-used third home. The building got a good deal lighter, and every gigabyte we freed went to one place: letting more games be played at the same time. This was the part that excited us most. The hospital is a loose picture; the table below is the exact version.*

### INSERT AT THE START OF "RL"

*We also tried teaching the model with practice, which is called reinforcement learning. We tried it many ways. None of them beat the model we started with, and one of them taught the model to think half as long, which it was very good at, and its score fell off a cliff.*

### INSERT AT THE START OF "When speed no longer matters"

*For weeks, every change we made helped, and we got used to it. Then nothing we shipped beat our best score, and we couldn't see why. It took a while to learn that our practice exam had been flattering us: it liked twelve of our ideas, and the real leaderboard agreed with three. Here is how that came apart.*

### INSERT BEFORE "### Thanks again": the closing

*It is easy to laugh at a machine that talks itself out of the right answer. We did a smaller version of the same thing with our own practice exam. I think that is why I like this contest: it makes everybody, machines and people, look a little human.*

*Here is who made it possible.*

(Then the existing "Thanks again" section, with one fix below. After it, return to the opening: one line, *The machine in that game had the right idea and didn't trust it. Next time, we will measure the thing that matters.* Then "See everyone in ARC-4.")

### Two fixes in the article itself (not storytelling)

1. In the thanks, the sentence that begins "Our solution would not have existed without the generous sharing of" stops mid-sentence. It needs its ending.
2. The figure caption still calls LS20 by its internal nickname, and the caption has editor-style notes ("Real trace, not a mock-up") that read as notes to ourselves.

---

## What only you can supply

1. What grabbed you about the July 2025 preview, in a sentence or two.
2. Whether the fourth-place line stays, and the exact date and place.
3. One true line about each teammate, and how the second team joined.
4. Your Birdcatraz or turkey line, and how you want the farm and the day job said.
5. The final standing, if not fifth.
6. How far the strongest frontier systems got on the same games, if you want that line.
7. Whether "nobody hands over a rulebook" is how you would say it.
