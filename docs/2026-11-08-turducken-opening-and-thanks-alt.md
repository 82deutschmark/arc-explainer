<!--
Author: Claude Sonnet 5.5 Low
Date: 2026-11-08
PURPOSE: Second version of the drop-in text for the Team Turducken ARC-AGI-3 write-up (replaces the first version of this file).
  The article now OPENS with Son's own "how the model plays" explanation and the one-turn figure, instead of bolting the figure
  onto the top. Son's technical body (Part 1's list of what the harness keeps, Parts 2 to 4, tables, numbers) is untouched.
  Facts come only from Son's article, the saved LS20 transcript inside the figure, and the public leaderboard snapshot of
  8 Nov 2026 (/Volumes/Team 4TB/data/turducken-r14/lb-history): Team Turducken 5th of 4,926 teams, 56.02; first place 75.56.
  The page itself is NOT edited.
SRP/DRY check: Pass - text only; the page stays the single source until Mark approves this.
-->

# Stuffing the Turducken
*(byline line stays exactly as it is)*

## A. THE OPENING (replaces "Hi everyone!", "Our team name is a tribute...", and "Why a turducken?")

Here is an AI model playing a puzzle game, thinking out loud.

**[THE LS20 FIGURE]**

*LS20, a public ARC-AGI-3 game (our team calls it Locksmith). The model walks the block to the locked box with its last six steps of budget. Nothing happens. On the next turn it spends its final step on one more UP, and the level clears.*

*(small type, as now: the run, step numbers, and the "verbatim, cut only where … shows" provenance sentence, without the opening words "Real trace, not a mock-up")*

That is one real turn from our run, played back fast: what the model was told, what it saw, what it thought, the code it ran, and what its moves did to the game. Each of our hundred and ten games was a conversation like this one, and the model played by writing code.

**Did you know?** Every public ARC-AGI-3 game has a name and a written guide on my site: [all the public games](https://arc.markbarney.net/arc3/games), and [LS20](https://arc.markbarney.net/arc3/games/ls20).

This is why ARC is my favorite benchmark. Most AI tests only mean something if you are already an expert. With ARC-AGI-3 I can watch the little game, read what the AI was thinking, and see exactly where it went wrong. A lot of the time it is very funny.

Seven of us played a hundred and ten games like this one, each in its own conversation with the model, on one graphics card, in nine hours. We finished fifth on the public leaderboard with 56.02. Nearly five thousand teams entered, and the winner scored 75.56. A lot of what we did, the teams ahead of us did too, a little better, and their write-ups are fantastic. We did not find a secret. We did learn a great deal, and this is the story of it.

**Why a turducken?** I keep a hobby farm, with a variety of exotic chickens and turkeys. Kaggle is a hobby too, and so is AI benchmarking. When our merged team needed a name, I introduced Son to the turducken: a chicken stuffed inside a duck, stuffed inside a turkey. With all the inference and harness engineering we were cramming in, it seemed somehow fitting.

**[OPENING ILLUSTRATION, as now]**

*Son drew these illustrations for fun, and we hope you enjoy them. Each has a line under it saying what is going on.*

*A mechanical turkey with a duck and a chicken stuffed inside it, while the team packs in more engineering. The turkey is not thrilled.*

*(then the TL;DR, exactly as it is)*

## B. PART 1 (a move, not a rewrite)

Part 1 begins where it does now, with the garage illustration, but 1.1 now starts with the paragraph about how each game is a conversation and the model plays by writing code with one tool, and the four-step list "One turn goes like this." Put one sentence after that list: *"That is the turn you watched at the top."* Delete the sentence "Here is one real turn from a saved run, played back fast..." and the second copy of the figure, since the figure now lives in the opening. Everything after (what the harness keeps for the model, context management and the rest) stays as it is.

## C. LINES UNDER THE OTHER ILLUSTRATIONS (plain, no who's-who)

- **Garage (Part 1):** *The harness, drawn as a garage. The harness is everything around the model except the model itself, and every tagged part is something we bolted on: checking the goal, notes for each game, the history kept word for word, fresh eyes.*
- **Inside the turkey (Part 2):** *We took out the least-used third of the model's specialist parts, called experts, to make room for more games on the card at once.*
- **Practice room (Part 3):** *Teaching by practice: play, reward, learn. The team prints practice games on a conveyor belt and the turkey sits the exam. The turkey looks nervous for good reason; none of our training attempts beat the model we started with.*
- **Airship (Part 4):** *The turkey at full throttle on the day our score stopped moving. The speed gauge is in the red, and the other teams' airships keep climbing. The red gauge was the problem.*
- **Family portrait (end):** Son's *"Thank you for an amazing competition!"* stays.

## D. THANKS (replaces "Thanks again"; every name and sentence of Son's kept, reordered into short groups)

### Thanks

**The people we built on.** Thank you to Tufa Labs, whose harness sits at the heart of our entry. They shared it openly and were generous with what they know, and it was an honor to compete alongside them and to meet Dries and Michal, who were friendly and kind. Thank you also to the ARChitects, and to Daniel Franzen in particular, who published his Milestone 2 notebook for the rest of us to build on; as newcomers we found them welcoming and easy to reach. Our solution would not have existed without the generous sharing of both teams.

**The people we raced.** Thank you for a fierce and friendly race to Tufa Labs, Yi-Chia Chen (and Sanbei and Pochi, the rabbits), NVARC, XZ and all the other competitors.

**The people who looked after us.** Thank you to Simon Strandgaard, the original librarian and bastion of the ARC-like community, for all of his encouragement and help along the way. Thank you to Dr. Tim Scarfe and the entire MLST community for their amazing mentorship and support in navigating the complex and ever-evolving AI landscape. Thank you to OpenMind and Jack Cole for their friendship and encouragement along the way.

**The people who run the contest.** A big thank you to the ARC Prize team, and to François Chollet and Mike Knoop, who created ARC and founded ARC Prize and gave all of us something worth chasing. Getting to attend the event in Boston was fantastic. Greg Kamradt, thank you for all that you do to keep the ARC Prize Foundation running; it doesn't run without you, and we're so grateful. A smaller but heartfelt shout-out to Permaximum, the Discord moderator, and to all the great community members on the ARC Discord server. Thank you to Kaggle for the infrastructure and a great competition.

**And the crew.** Team Turducken is seven people, and none of this happens without every one of them:

- **Son Pham**: team lead.
- **Son Pham and Slow∞Loop**: harness iteration and inference optimization.
- **Keith Tyser**: reinforcement learning.
- **Mark Barney**: manager.
- **Mark Barney, NT, ngyzly and Ronen Dunlea**: game makers. The games gave us so much to train and test on.

Thanks for reading. It was a wild ride, and we'd do it again.

**See everyone in ARC-4.**

*(family portrait, then the note that the post was written with help from Claude, as now)*
