# NV Banana / NVARC3 — editor's feature handoff

**Status: prepared for another publishing assistant; not published or scheduled.** Mark liked the article draft and preferred the starry-avatar ARC-2 illustration. He asked for this handoff to be committed because another assistant may publish the story. Do not interpret this handoff as a publication or send receipt. Confirm the release instruction, select the publication time, and follow the existing newsroom and X posting rules.

## Correct accounts and tagging

Mark specifically asked that both competitors be tagged when the story is announced on X:

| Competitor | Kaggle | X | ARC Prize card |
|---|---|---|---|
| Jean-François Puget / CPMP | [cpmpml](https://www.kaggle.com/cpmpml) | [@JFPuget](https://x.com/JFPuget) | [Puget's card](https://arc.markbarney.net/news/cards/person-jean-francois-puget-2026) |
| Darragh Hanley | [darraghdog](https://www.kaggle.com/darraghdog) | [@gonedarragh](https://x.com/gonedarragh) | [Hanley's card](https://arc.markbarney.net/news/cards/person-darragh-hanley-2026) |

On October 31 at about 1:18 pm Eastern, the live HTML of each competitor's own Kaggle profile listed its corresponding X handle as `twitter:creator`; both are also in `content/news/people.json` and `social-watch.json`. Puget's [own GitHub profile](https://github.com/jfpuget) identifies him as CPMP and links to `cpmpml`; Hanley's [NVIDIA biography](https://developer.nvidia.com/blog/author/dhanley/) and [Kaggle profile](https://www.kaggle.com/darraghdog) support his identity. The rendered Kaggle pages were unavailable to the browser tool; the handles were read from the live profile HTML. Check the current profiles again if the announcement is delayed.

## Article

- [Full reviewed draft with sources and card links](feature.md).
- [Structured, sourced feature draft](feature-draft.json), ready for adaptation to a dispatch. Set the real publication ID and publication time only at release. The draft is not itself a published dispatch.
- Refresh the ARC-2 board, its roster, field size, ranks and all comparisons before release. The draft uses an October 31, 12:28 pm Eastern snapshot: nvbanana was third of 3,559. Public ranks and medal positions are provisional. Confirm all dated career statistics and time-sensitive claims.
- nvbanana is ARC-2 team `15486939`: `cpmpml` and `darraghdog`. NVARC3 is a separate, larger ARC-3 team `15770880`. The October 31 roster for the latter contained `cpmpml`, `darraghdog`, `eladsarafian`, `galkaplun`, `sorokin`, `titericz` and `yeyinzhu`. Recheck before publication; do not transfer the two-person roster or 2025 awards between teams.
- Puget and Ivan Sorokin won the **2025 high-score competition** as NVARC; the 2025 Grand Prize was unclaimed. Do not attribute that team result to Hanley.
- For a real announcement, include both exact X tags and links to both cards in the story. Follow `docs/newsroom/ART_DESK.md` and `X_POSTING.md` for the current image-delivery, approval and send-once process. This note does not authorize a separate extra post or a duplicate.

## Artwork

The two clean images and their native-generation prompts, input mappings and reviews are stored here, not yet installed as published artwork:

- **ARC-2 cover:** [NV Banana in the medal hall](art/arc2-nvbanana-hall.png) · [provenance](art/arc2-provenance.json). Mark preferred this version. Puget is the established mature character; Darragh is the opaque celestial figure adapted from his own starry Kaggle avatar, not a human likeness. Medals and equipment are fictional visual motifs. [Discord review](https://discord.com/channels/@me/1550165647911034940/1566133226446262495).
- **ARC-3 companion:** [NVARC3 juggernaut with CPMP pointing toward Tufa](art/arc3-nvarc3-juggernaut.png) · [provenance](art/arc3-provenance.json). This is the requested revision, delivered for review; do not assume final approval. The first image in that edit chain is [preserved](art/arc3-nvarc3-juggernaut-first-draft.png) with its [provenance](art/arc3-first-draft-provenance.json). CPMP is above, Gal is lower left, Darragh is the starry figure, Ivan is at the prism. The Tufa spider flag is a fictional editorial symbol. Helmeted background figures are anonymous, not a roster count. [Discord review](https://discord.com/channels/@me/1550165647911034940/1566137483677278311).
- To publish, copy the selected clean cover to a new versioned `client/public/news-images/` path and register its provenance and relevant use according to the art desk. Do not overwrite the references or reuse the ARC-2 two-person cast as the full ARC-3 roster. Refresh cast and leaderboard evidence first.

The complete article was sent to Discord as three messages starting [here](https://discord.com/channels/@me/1550165647911034940/1566132306190667903). Do not resend it as a new publication announcement; the preview is not a published article link. The earlier starry duo and original avatar were shown [here](https://discord.com/channels/@me/1550165647911034940/1566133066320318644).
