/**
 * Author: Claude Opus 5.5 Medium
 * Date: 29-Nov-2026
 * PURPOSE: The Boss's showcase pages are open to search again: /elo ("Can You Spot Slop?", his favourite part of the
 *          site) and its leaderboard, and the ARC-AGI-2 hard set with its findings, which had been marked noindex as an
 *          "early experiment" and as "team research". Each now has a real title, description and crawlable summary.
 *          The other early-2025 experiments (discussion, model browser, explanation feedback) stay archived.
 *          /arc2/hard-set/lookalikes gets a (noindex) entry, so crawlers stop getting a 404 for a page that exists.
 * SRP/DRY check: Pass - same route table; the four pages moved from the hidden list to full entries.
 */
/**
 * Author: GPT-6 / Codex (reasoning effort not exposed); GPT-6.1 Sol / Codex; existing contributors credited below; Claude Sonnet 5.5; GPT-6 Astra Extra high; Claude Opus 5.5
 * Date: 14-Nov-2026; 09-November-2026
 * 14-Nov-2026 (Claude Opus 5.5, profiles-articles): removed the /news/competitors and /news/people route meta; both
 *          addresses redirect to /news/cards, so they no longer reach the sitemap or the discovery lists.
 * PURPOSE: Describe public routes and provide consistent gallery search/social metadata with the boss-selected authentic DZ01 preview.
 * SRP/DRY check: Pass — reuses the shared approval feed, mirror/player, content and metadata policy.
 */
/**
 * Author: GPT-6 / Codex; GPT-6.1 Sol / Codex; GPT-6 Sol / Codex
 * Date: 26-October-2026
 * PURPOSE: Registers the focused ARC-2 capped-output inspection page for successful server HTML.
 *          Centralized public route descriptions and indexing policy for server HTML,
 *          browser navigation, discovery links and the generated sitemap. Analytics archive
 *          copy reports dated source metadata and mixed-run provenance without assuming a publication stop.
 *          Retires the obsolete model/trustworthiness leaderboard from public discovery.
 *          2026-10-19 (Claude Opus 5.5 Low): /team/login and /team/arc2-runs, team-only and noindex.
 *          2026-10-21 (Claude Opus 5.5): /team/arc2-evals, the team-only eval runs, noindex.
 *          2026-10-11: the newsroom masthead and methods share one About the Paper page;
 *          metadata identifies the combined page at the existing staff URL.
 *          2026-10-09 (Claude Opus 5.5): /feedback description now matches the offer-framed
 *          page instead of the superseded October 8 audit wording.
 *          Same day: early 2025 experiments (discussion, model browser, Elo leaderboard,
 *          explanation feedback) are archived: noindex, out of the sitemap and the /home list,
 *          still served by direct link.
 *          Same day: /news/wire (the wire desk) and the front page's new description.
 *          2026-10-06: entries can now carry keywords, structured data (JSON-LD) and a
 *          crawlable HTML summary that is served inside #root until the app renders, so a
 *          crawler that does not run JavaScript still sees a real page. Added /analytics
 *          (ARC Prize links to it) and /kaggle-leaderboard; root copy follows the
 *          landing page's 05-Oct pivot to the leaderboard.
 *          08-Oct-2026 (Claude Opus 5.5): image size and Open Graph article fields; the two
 *          ARC Daily index routes use the newspaper's own share card. The front-page
 *          description now names both Kaggle contests and their linked results.
 *          10-Oct-2026 (Claude Sonnet 5.5): /arc-leaderboards, a hub for the generic "ARC leaderboards"
 *          search; the two Kaggle board titles lead with the leaderboard name; the home title and
 *          description name the leaderboards. Live standings reach crawlers through
 *          server/services/seo/leaderboardSeo.ts, not through this static copy. The hub and board pages
 *          unfurl with real ARC art (a puzzle card, an ARC-AGI-3 game frame) instead of the generic card.
 *          16-Oct-2026 (Claude Opus 5.5 Medium): root meta matches the final-stretch front page.
 * SRP/DRY check: Pass - Single source of truth for route meta tags
 */

import { SLIPPERY_SEVEN } from './arc3Games/slipperySeven';
import { NEWS_NAME, NEWS_BRAND, NEWS_ARCHIVE, NEWS_CARD_HEIGHT, NEWS_CARD_WIDTH, NEWS_SECTION_CARD_ALT, NEWS_SECTION_CARD_PATH } from './news';
import { NEWS_STAFF_PATH, NEWS_STAFF_TITLE, NEWS_STAFF_DESCRIPTION, NEWS_HUMAN_EDITOR } from './newsStaff';

export interface RouteMetaTags {
  title: string;
  /** Unlisted tools and transient sessions must not enter search indexes. */
  noindex?: boolean;
  imageAlt?: string;
  description: string;
  url: string;
  image?: string;
  type?: string;
  /** Comma-separated search keywords for this page. */
  keywords?: string;
  /** schema.org structured data, emitted as one application/ld+json script. */
  jsonLd?: Record<string, unknown>;
  /**
   * Plain, crawlable HTML for the page, served inside #root and replaced the moment the
   * app renders. Must describe what the page actually shows -- no figures that would go
   * stale, since nobody reviews this copy (see the ROOT_META note below).
   */
  bodyHtml?: string;
  /** Pixel size of `image`, when known; lets unfurlers lay the card out before fetching it. */
  imageWidth?: number;
  imageHeight?: number;
  /** Open Graph article fields (`og:type` article only). */
  publishedTime?: string;
  section?: string;
}

const SITE = 'https://arc.markbarney.net';
const WEBSITE_REF = { '@type': 'WebSite', name: 'ARC Explainer', url: `${SITE}/` };
function breadcrumb(name: string, path: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ARC Explainer', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name, item: `${SITE}${path}` },
    ],
  };
}

/** The ARC Daily Digest's own masthead card instead of the site-wide preview image. */
// The bare path is only a default: the server writes the versioned address (shared/news.ts sectionCardPath) into
// every ARC Daily page, and the browser does the same once the news archive has loaded (useNewsCardImage).
const NEWS_CARD = { image: `${SITE}${NEWS_SECTION_CARD_PATH}`, imageAlt: NEWS_SECTION_CARD_ALT, imageWidth: NEWS_CARD_WIDTH, imageHeight: NEWS_CARD_HEIGHT };

/**
 * Leaderboard pages unfurl with real ARC art rather than the site-wide blue card: an ARC-AGI-2 style puzzle
 * (colourful input and answer grids, drawn by ogImageService) and an official ARC-AGI-3 game frame
 * (arc3GameOgImageService). Both are 1200x630.
 */
const ARC_PUZZLE_CARD = { image: `${SITE}/api/og-image/1190bc91`, imageAlt: 'ARC puzzle 1190bc91: two training examples, each an input grid and its coloured answer grid', imageWidth: 1200, imageHeight: 630 };
const ARC3_GAME_CARD = { image: `${SITE}/api/arc3/og-image/r11l`, imageAlt: 'Opening frame of the official ARC-AGI-3 game r11l', imageWidth: 1200, imageHeight: 630 };

/**
 * Route meta tags for link unfurling (Discord, Twitter, Slack, etc.)
 * Organized by feature area - add new routes near related routes
 */
export const ROUTE_META_TAGS: Record<string, RouteMetaTags> = {
  '/news': { title: 'The ARC Daily Digest — ARC-AGI-3 and ARC-AGI-2 news', description: 'Daily coverage of both ARC Prize Kaggle contests: live standings and movers, wire stories, early and late editions, and sourced competitor profiles.', url: `${SITE}/news`, ...NEWS_CARD },
  '/news/wire': { title: 'The wire | The ARC Daily Digest', description: 'Short sourced stories on the ARC-AGI-3 and ARC-AGI-2 boards, filed by the ARC Daily Digest wire desk several times a day.', url: `${SITE}/news/wire`, ...NEWS_CARD },
  '/news/cards': { title: 'Kaggle card catalog | The ARC Daily Digest', description: 'Competition card sets for individual Kaggle competitors, teams and sponsors, with permanent editions, Kaggle medals, tiers and career records.', url: `${SITE}/news/cards`, ...NEWS_CARD },
  [NEWS_ARCHIVE.path]: { title: `${NEWS_ARCHIVE.heading} | ${NEWS_NAME}`, description: NEWS_ARCHIVE.description, url: SITE + NEWS_ARCHIVE.path, ...NEWS_CARD },
  [NEWS_STAFF_PATH]: { title: NEWS_STAFF_TITLE, description: NEWS_STAFF_DESCRIPTION, url: `${SITE}${NEWS_STAFF_PATH}`, image: `${SITE}${NEWS_HUMAN_EDITOR.portrait.src}`, imageAlt: NEWS_HUMAN_EDITOR.portrait.alt, imageWidth: 1024, imageHeight: 1024 },
  '/home': {
    title: 'ARC-AGI-3 Resource Hub — human reasoning, replays, games, papers',
    description: 'A guide to the human reasoning behind every public ARC-AGI-3 game with the replay to watch, games to play with no login, and the harnesses, winning write-ups, papers, datasets and tools.',
    url: `${SITE}/home`,
    type: 'website',
    bodyHtml: '<h1>ARC-AGI-3 Resource Hub</h1>',
  },
  // ==================== ARC-AGI-3 ====================
  // Both public hosts share the same landing page and preferred canonical origin.
  '/arc3/games': {
    title: 'ARC-AGI-3 Game Mechanics - every official game, explained',
    description:
      'Full mechanics for all 25 official ARC-AGI-3 games: what each one is, what every '
      + 'action does, how it is won. Traced from the game sources so you do not have to.',
    url: 'https://arc.markbarney.net/arc3/games',
    // r11l's opening frame: the busiest of the official set at a glance, and an official
    // game is the right picture here because this page is about the official games --
    // unlike /arc3/gallery below, which is ours and must not lead with somebody else's work.
    image: 'https://arc.markbarney.net/api/arc3/og-image/r11l',
    type: 'website',
  },

  '/arc3/slippery-seven': {
    title: 'The Slippery Seven — ARC-AGI-3 game guides',
    description: 'Seven games that resisted all four passes of the September 16, 2026 Qwen 27B run. Explore screenshots and the guide for each game.',
    url: `${SITE}/arc3/slippery-seven`,
    image: `${SITE}/api/arc3/og-image/sk48`,
    type: 'website',
    bodyHtml: '<h1>The Slippery Seven</h1><p>Seven games. Four passes each. No levels cleared in the September 16, 2026 Qwen 27B experiment. This name records that research run; other models have cleared levels on several of these games.</p>' + '<ul>' + SLIPPERY_SEVEN.map(({ gameId }) => `<li><a href="/arc3/games/${gameId}">${gameId}</a></li>`).join('') + '</ul>',
  },

  '/arc3/gallery': {
    title: 'ARC-AGI-3 Game Gallery — Play Original Games | ARC Explainer',
    description:
      'Explore our collection of human-reviewed original ARC-AGI-3 games. Pick a board, experiment with its controls and discover its rules. Play free in your browser.',
    url: 'https://arc.markbarney.net/arc3/gallery',
    // Boss-selected DZ01: committed opening board, nearest-neighbour on a wide share card.
    // Keep this stable instead of letting catalog ordering choose the public preview.
    image: 'https://arc.markbarney.net/arc3-dz01-share.png',
    imageAlt: 'DZ01 opening board — yellow playfield with pixel characters and a hearts display, from our original ARC-AGI-3 game collection',
    imageWidth: 1200, imageHeight: 630,
    type: 'website',
  },

  // ==================== RE-ARC Benchmark ====================
  '/re-arc': {
    title: 'RE-ARC Bench - Test Your ARC Solver',
    description: 'Generate fresh ARC puzzles and evaluate your solver with verifiable results',
    url: 'https://arc.markbarney.net/re-arc',
    type: 'website',
  },

  // ==================== ARC-AGI-1 / ARC-AGI-2 model results ====================
  // ARC Prize links straight to this page from arcprize.org, so it is the site's most
  // important search entry. Until 06-Oct-2026 it had no entry here and every crawler and
  // link preview saw the generic home-page title and description.
  // ARCHIVE: source APIs checked 07-Oct-2026 list 04-Jun-2026 as the last update.
  // Keep that observation dated; it does not establish a permanent publication stop.
  '/analytics': {
    title: 'ARC-AGI Model Analytics (Archive): LLM Results on ARC-AGI-1 & 2 | ARC Explainer',
    description:
      "Archive of ARC Prize's published LLM evaluation results on ARC-AGI-1 and ARC-AGI-2: "
      + 'accuracy, cost and reliability per model and puzzle. For ARC-AGI-3, see our live leaderboard and game guides.',
    url: `${SITE}/analytics`,
    type: 'website',
    keywords:
      'ARC-AGI, ARC-AGI-2, ARC-AGI-1, ARC Prize, LLM benchmark, model accuracy, AI reasoning '
      + 'benchmark, abstract reasoning, model comparison, cost per task, ARC Prize results',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE}/analytics`,
          url: `${SITE}/analytics`,
          name: 'ARC-AGI Model Analytics (archive)',
          description:
            "Archive of ARC Prize's published LLM evaluation results on ARC-AGI-1 and ARC-AGI-2: "
            + 'accuracy, cost and reliability per model and per puzzle.',
          isPartOf: WEBSITE_REF,
          isBasedOn: 'https://huggingface.co/arcprize',
          about: [
            { '@type': 'Thing', name: 'ARC-AGI', sameAs: 'https://arcprize.org/arc-agi' },
            { '@type': 'Thing', name: 'Large language model evaluation' },
          ],
          inLanguage: 'en',
        },
        breadcrumb('Model Analytics', '/analytics'),
      ],
    },
    bodyHtml: `
      <main>
        <h1>ARC-AGI Model Analytics</h1>
        <p>An interactive archive of the ARC Prize team's evaluation results for large language
        models on ARC-AGI-1 and ARC-AGI-2, as they were published at
        <a href="https://huggingface.co/arcprize">huggingface.co/arcprize</a>.</p>
        <p>When checked on October 7, 2026, the
        <a href="https://huggingface.co/api/datasets/arcprize/arc_agi_v1_public_eval">ARC-AGI-1</a>
        and <a href="https://huggingface.co/api/datasets/arcprize/arc_agi_v2_public_eval">ARC-AGI-2</a>
        Hugging Face result datasets both listed June 4, 2026 as their last update.
        This page explores imported records.</p>
        <p>Looking for ARC-AGI-3? See the live <a href="/kaggle-leaderboard">ARC Prize 2026
        Kaggle leaderboard</a>, the <a href="/arc3/games">mechanics of every official ARC-AGI-3
        game</a>, or <a href="/">what we are doing on ARC-AGI-3</a>.</p>
        <p>This archive combines official ARC Prize results imported from Hugging Face with community
        and local runs. Prompts, reasoning settings, available attempts and dataset coverage can differ;
        compare matching configurations and coverage. For ARC Prize’s evaluation and scoring code, see its
        <a href="https://github.com/arcprize/arc-agi-benchmarking">open-source benchmarking harness</a>.</p>
        <h2>What you can do here</h2>
        <ul>
          <li>Pick a model and a dataset (ARC-AGI-1, ARC-AGI-2 and others) and see which puzzles it solved, failed or skipped.</li>
          <li>Compare accuracy, cost per task and reliability across models.</li>
          <li>Open any puzzle to see the grids and every model's answer.</li>
        </ul>
        <p>Related: <a href="/model-comparison">head-to-head model comparison</a>,
        <a href="/scoring">official scoring</a>, <a href="/browser">browse every puzzle</a>.</p>
      </main>`,
  },

  // ==================== ARC leaderboards hub ====================
  // The generic "ARC leaderboards" / "ARC-AGI leaderboard" search lands here: one page that names every
  // ARC leaderboard we run or know, with the two live Kaggle boards on top. (/leaderboards is the retired
  // model-ranking address and stays a 410; this is a new, current page.)
  '/arc-leaderboards': {
    title: 'ARC Leaderboards: Live ARC-AGI-3 and ARC-AGI-2 Standings',
    description:
      'Live ARC Prize 2026 leaderboards for ARC-AGI-3 and ARC-AGI-2, saved every half hour, '
      + 'plus the official ARC Prize leaderboard and archived model results.',
    url: `${SITE}/arc-leaderboards`,
    type: 'website',
    ...ARC_PUZZLE_CARD,
    keywords: 'ARC leaderboard, ARC leaderboards, ARC-AGI leaderboard, ARC-AGI-3 leaderboard, ARC-AGI-2 leaderboard, ARC Prize leaderboard, ARC Prize 2026 leaderboard, Kaggle ARC leaderboard',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE}/arc-leaderboards`,
          url: `${SITE}/arc-leaderboards`,
          name: 'ARC leaderboards',
          description: 'Live ARC Prize 2026 leaderboards for ARC-AGI-3 and ARC-AGI-2, plus the official ARC Prize leaderboard and archived model results.',
          isPartOf: WEBSITE_REF,
          about: [{ '@type': 'Thing', name: 'ARC-AGI', sameAs: 'https://arcprize.org/arc-agi' }],
          inLanguage: 'en',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'ARC-AGI-3 Kaggle leaderboard', url: `${SITE}/kaggle-leaderboard` },
              { '@type': 'ListItem', position: 2, name: 'ARC-AGI-2 Kaggle leaderboard', url: `${SITE}/kaggle-leaderboard/arc-2` },
              { '@type': 'ListItem', position: 3, name: 'ARC-AGI model results archive', url: `${SITE}/analytics` },
            ],
          },
        },
        breadcrumb('ARC leaderboards', '/arc-leaderboards'),
      ],
    },
    bodyHtml: `
      <main>
        <h1>ARC leaderboards</h1>
        <p>Every ARC leaderboard in one place. The two live boards are the ARC Prize 2026 Kaggle competitions,
        ARC-AGI-3 and ARC-AGI-2: every team's rank and score, read from the public Kaggle leaderboard and saved
        every half hour, with medal lines, movers and score history.</p>
        <ul>
          <li><a href="/kaggle-leaderboard">ARC-AGI-3 leaderboard</a>: ARC Prize 2026 Kaggle standings, medal lines and history.</li>
          <li><a href="/kaggle-leaderboard/arc-2">ARC-AGI-2 leaderboard</a>: the separate ARC-AGI-2 Kaggle competition.</li>
          <li><a href="https://arcprize.org/leaderboard">ARC Prize leaderboard</a>: the official leaderboard at arcprize.org.</li>
          <li><a href="/analytics">ARC-AGI-1 and ARC-AGI-2 model results (archive)</a>: imported ARC Prize evaluation results, kept as a dated archive.</li>
          <li><a href="/news">The ARC Daily Digest</a>: daily reporting on both Kaggle boards.</li>
        </ul>
        <p>Public Kaggle standings are not final private results; medals are settled on the private board at the close.</p>
      </main>`,
  },

  // ==================== ARC-AGI-3 Kaggle competition ====================
  '/kaggle-leaderboard': {
    title: 'ARC-AGI-3 Leaderboard: ARC Prize 2026 Live Kaggle Standings',
    description:
      'The ARC-AGI-3 leaderboard for ARC Prize 2026 on Kaggle: every team\'s rank and score saved every '
      + 'half hour, with medal lines, movers and score history.',
    url: `${SITE}/kaggle-leaderboard`,
    type: 'website',
    ...ARC3_GAME_CARD,
    keywords: 'ARC-AGI-3 leaderboard, ARC leaderboard, ARC Prize 2026, ARC Prize leaderboard, Kaggle leaderboard, Kaggle competition standings',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE}/kaggle-leaderboard`,
          url: `${SITE}/kaggle-leaderboard`,
          name: 'ARC-AGI-3 Kaggle Leaderboard',
          isPartOf: WEBSITE_REF,
          isBasedOn: 'https://www.kaggle.com/competitions/arc-prize-2026-arc-agi-3/leaderboard',
          inLanguage: 'en',
        },
        breadcrumb('Kaggle Leaderboard', '/kaggle-leaderboard'),
      ],
    },
    bodyHtml: `
      <main>
        <h1>ARC-AGI-3 Kaggle leaderboard</h1>
        <p>Every team on the ARC Prize 2026 ARC-AGI-3 public Kaggle leaderboard, read every half
        hour: the gold, silver and bronze lines, who is rocketing up, who is sinking, score and
        rank history, and the full searchable table with links to each team on Kaggle.</p>
        <p>Source: <a href="https://www.kaggle.com/competitions/arc-prize-2026-arc-agi-3/leaderboard">Kaggle public leaderboard</a>.
        Medals are settled on the private board at the close.</p>
        <p><a href="/arc-leaderboards">All ARC leaderboards</a> · <a href="/news">The ARC Daily Digest</a></p>
      </main>`,
  },

  '/kaggle-leaderboard/arc-2': {
    title: 'ARC-AGI-2 Leaderboard: ARC Prize 2026 Live Kaggle Standings',
    description:
      'The ARC-AGI-2 leaderboard for ARC Prize 2026 on Kaggle: every team\'s rank and score saved every '
      + 'half hour, with medal lines, movers and score history.',
    url: `${SITE}/kaggle-leaderboard/arc-2`,
    type: 'website',
    ...ARC_PUZZLE_CARD,
    keywords: 'ARC-AGI-2 leaderboard, ARC leaderboard, ARC Prize 2026, ARC Prize leaderboard, Kaggle leaderboard, Kaggle competition standings',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE}/kaggle-leaderboard/arc-2`,
          url: `${SITE}/kaggle-leaderboard/arc-2`,
          name: 'ARC-AGI-2 Kaggle Leaderboard',
          isPartOf: WEBSITE_REF,
          isBasedOn: 'https://www.kaggle.com/competitions/arc-prize-2026-arc-agi-2/leaderboard',
          inLanguage: 'en',
        },
        breadcrumb('Kaggle Leaderboard', '/kaggle-leaderboard/arc-2'),
      ],
    },
    bodyHtml: `
      <main>
        <h1>ARC-AGI-2 Kaggle leaderboard</h1>
        <p>Every team on the ARC Prize 2026 ARC-AGI-2 public Kaggle leaderboard, read every half
        hour: the gold, silver and bronze lines, who is rocketing up, who is sinking, score and
        rank history, and the full searchable table with links to each team on Kaggle.</p>
        <p>Source: <a href="https://www.kaggle.com/competitions/arc-prize-2026-arc-agi-2/leaderboard">Kaggle public leaderboard</a>.
        Medals are settled on the private board at the close.</p>
        <p><a href="/arc-leaderboards">All ARC leaderboards</a> · <a href="/news">The ARC Daily Digest</a></p>
      </main>`,
  },

  // ==================== Future Routes ====================
  // Dynamic per-task meta (/arc3/play/:gameId) is generated in the injector so each
  // task unfurls with its own opening frame.
  // '/puzzle/:id': dynamic meta tags based on puzzle data
  // '/debate/:id': dynamic meta tags based on debate data
  // '/worm-arena/live/:id': dynamic meta tags for live matches
};


// The prepared rebrand shares one identity across crawler metadata and navigation.
if (NEWS_BRAND.goose) {
  const sections: Record<string, [string, string]> = {
    '/news': ['The sports tabloid of the Kaggleverse', 'Major Kaggle competitions, meaningful moves, public methods and the people behind the teams. Current standings remain at the linked original sources.'],
    '/news/wire': ['The wire', 'Source-linked competition developments, with each story’s date and writer.'],
    '/news/cards': ['Kaggle card catalog', 'Competition card sets for individual competitors, teams and sponsors, with approved art, Kaggle medals and linked career history.'],
  };
  for (const [route, [title, description]] of Object.entries(sections)) {
    ROUTE_META_TAGS[route] = { ...ROUTE_META_TAGS[route], title: `${title} | ${NEWS_NAME}`, description };
  }
}
/**
 * Meta for "/" by host. Both hosts render the same landing page now, so the copy is
 * shared, with arc.markbarney.net as the preferred canonical origin for both.
 */
const ROOT_META: Omit<RouteMetaTags, 'url'> = {
  title: 'ARC Explainer — Mark Barney’s Research, Guides & Games',
  description: 'Explore Mark Barney’s ARC research, ARCEngine explanations, human reasoning records, and collection of human-reviewed original games.',
  type: 'website',
  bodyHtml: `<main><h1>ARC Explainer</h1><p>Play human-reviewed original ARC-AGI-3 reasoning games in your browser, with no login required.</p><p><a href="/arc3/gallery">Browse and play our games</a> · <a href="/arc3">ARC-AGI-3 and ARCEngine explained</a></p><p>Teams on Kaggle are building agents for ARC-AGI-3, little games with no instructions, and solvers for ARC-AGI-2's grid puzzles. Both boards close on the same night.</p><p>We save the public leaderboard every half hour and keep score: see the <a href="/kaggle-leaderboard">ARC-AGI-3 leaderboard</a>, the <a href="/kaggle-leaderboard/arc-2">ARC-AGI-2 leaderboard</a>, <a href="/arc-leaderboards">all ARC leaderboards</a> and the <a href="/news">ARC Daily Digest</a>, with its <a href="/news/wire">wire</a> of short stories on both boards.</p><p>Also here: <a href="/synthetic">how we got here</a>, our harness notes and practice games, plus <a href="/arc3/games">official game guides (spoilers)</a> and the <a href="/home">resource hub</a>.</p></main>`,
};

// Both hosts now render the same site. Share one preferred origin, including at root.
export const ROOT_META_BY_HOST: Record<string, RouteMetaTags> = {
  'arc3.markbarney.net': { ...ROOT_META, url: `${SITE}/` },
  'arc.markbarney.net': { ...ROOT_META, url: `${SITE}/` },
};
ROUTE_META_TAGS['/'] = ROOT_META_BY_HOST['arc.markbarney.net'];

/** Descriptive metadata for every remaining static SPA route. Interactive tools keep
 * their own URLs but are deliberately absent from the search sitemap. */
const ADDITIONAL_PAGES: [string, string, string, boolean?][] = [
  ['/browser', 'ARC puzzle browser', 'Browse ARC-AGI grid puzzles by dataset and grid size, then open a puzzle to explore its examples and model answers.'],
  ['/trading-cards', 'ARC puzzle trading cards', 'Explore ARC puzzles as visual trading cards and open each puzzle for examples and analysis.'],
  ['/hall-of-fame', 'ARC community hall of fame', 'Meet contributors to the ARC community and explore their puzzle-solving work.'],
  ['/hall-of-fame/johan-land', 'Johan Land — ARC community tribute', 'Explore Johan Land’s contribution to ARC puzzle solving and the results collected on ARC Explainer.'],
  ['/discussion', 'ARC puzzle discussions (archived)', 'An early experiment in iterative model self-discussion about ARC puzzles, kept by direct link.', true],
  ['/leaderboards', 'Model rankings retired', 'The old model and trustworthiness rankings have been retired because their measures and data are outdated.', true],
  ['/models', 'ARC model results browser (archived)', 'An early browser of language models evaluated on ARC puzzles, kept by direct link.', true],
  ['/feedback', 'ARC Prize feedback', 'Missing ARC-3 community resources, public-game guides ARC Prize is welcome to host, and a request to make model attempts inspectable.'],
  ['/explanation-feedback', 'ARC explanation feedback (archived)', 'An early experiment collecting reader feedback on model explanations, kept by direct link.', true],
  ['/model-comparison', 'Compare ARC model results', 'Compare recorded model performance across ARC puzzles and datasets.'],
  ['/scoring', 'How ARC model accuracy is scored', 'Understand how ARC Explainer combines recorded Hugging Face evaluation results and scores model answers.'],
  ['/about', 'About ARC Explainer', 'Learn about ARC Explainer, its puzzle-analysis tools, community game guides and benchmark resources.'],
  ['/cc', 'Claude Code guide for ARC', 'A guide to using Claude Code in ARC puzzle-analysis workflows.'],
  ['/llm-reasoning', 'Language-model reasoning on ARC puzzles', 'Explore how language models approach ARC puzzles and the tools used to examine their reasoning.'],
  ['/llm-reasoning/advanced', 'Advanced ARC reasoning tools', 'Explore advanced workflows for investigating language-model reasoning on ARC puzzles.'],
  ['/arc3', 'ARC-AGI-3 and ARCEngine Explained | ARC Explainer', 'Explore the ARC-AGI-3 game engine, actions, frames, game creation, validation and scoring in our existing reference guide. Play games and read detailed analyses.'],
  ['/arc2', 'ARC-1 and ARC-2 resources', 'Puzzle browsers, assessments, scoring, results archives and research tools for ARC-AGI-1 and ARC-AGI-2.'],
  ['/arc3/why', "Creativity can't be interpolated", 'Why our synthetic ARC-AGI-3 games were made the slow way, with a person in the loop, and the games to play.'],
  ['/arc3/hypotheses', 'What a model guesses from one game frame', 'Research on local-model hypotheses about unseen ARC-AGI-3 frames and the effects of LM Studio thinking controls.'],
  ['/re-arc/submissions', 'RE-ARC benchmark submissions', 'Explore submitted RE-ARC benchmark results and their verifiable evaluation records.'],
  ['/snakebench', 'SnakeBench on ARC Explainer', 'Explore the upstream SnakeBench project, where language models compete in Snake.'],
  ['/worm-arena', 'Worm Arena — language models play Snake', 'Watch and compare language models playing Snake in Worm Arena, ARC Explainer’s local SnakeBench-based arena.'],
  ['/worm-arena/matches', 'Worm Arena match archive', 'Browse recorded Worm Arena matches and inspect how language models played Snake.'],
  ['/worm-arena/models', 'Worm Arena models', 'Explore the language models represented in Worm Arena and their recorded match results.'],
  ['/worm-arena/stats', 'Worm Arena statistics', 'Explore recorded match statistics and model performance in Worm Arena.'],
  ['/worm-arena/skill-analysis', 'Worm Arena skill analysis', 'Examine model skill estimates and supporting match results from Worm Arena.'],
  ['/worm-arena/distributions', 'Worm Arena rating distributions', 'Compare model rating distributions and uncertainty in Worm Arena.'],
  ['/worm-arena/rules', 'Worm Arena rules', 'Read the rules and mechanics for language-model Snake matches in Worm Arena.'],
  ['/play', 'Play an ARC-AGI-3 task', 'Start a community reasoning task without instructions and discover its rules by playing.', true],
  ['/arc3/playground', 'ARC-AGI-3 agent playground', 'Run an interactive ARC-AGI-3 agent experiment.', true],
  ['/arc3/archive/playground', 'Archived ARC-AGI-3 playground', 'The earlier ARC-AGI-3 experiment interface.', true],
  ['/arc3/mechanics', 'Community task mechanics', 'Unlisted reference for community task mechanics.', true],
  ['/kaggle-readiness', 'Kaggle readiness validation', 'Validate an ARC submission workflow.', true],
  ['/puzzles/database', 'ARC puzzle database tools', 'Inspect stored ARC puzzle records.', true],
  ['/model-config', 'Model configuration', 'Manage ARC Explainer model settings.', true],
  ['/admin', 'Administration', 'ARC Explainer administrative tools.', true],
  ['/admin/models', 'Model administration', 'Manage ARC Explainer model configuration.', true],
  ['/admin/ingest-hf', 'Hugging Face ingestion', 'Import model evaluation records.', true],
  ['/admin/openrouter', 'OpenRouter administration', 'Manage model catalog integration.', true],
  ['/test-solution', 'Test an ARC solution', 'Check a proposed solution to an ARC puzzle.', true],
  ['/debate', 'ARC model debate', 'Start a model debate about an ARC puzzle.', true],
  ['/council', 'ARC model council', 'Run a multi-model discussion of an ARC puzzle.', true],
  ['/dataset-viewer', 'RE-ARC dataset viewer', 'Inspect a generated RE-ARC dataset.', true],
  ['/poetiq', 'Poetiq ARC solver', 'Explore the Poetiq ARC solver workflow.', true],
  ['/puzzle/beetree', 'Beetree ARC solver', 'Start a Beetree ARC solver session.', true],
  ['/worm-arena/live', 'Live Worm Arena match', 'Watch a live language-model Snake match.', true],
  // Registered so it answers 200 instead of a 404 to crawlers; kept out of search like the training sets it shows.
  ['/arc2/hard-set/lookalikes', 'ARC-AGI-2 hard set lookalikes', 'One generated copy of each kind of hard-set puzzle the team trained on.', true],
  ['/arc2/capped', 'ARC-2: the always-capped test outputs', 'Inspect Lattice’s reported 22 always-capped test outputs across 20 ARC-2 tasks, with inputs, known solutions and task links.', true],
  ['/team/login', 'Team sign-in', 'Sign in to the ARC Mutants team pages.', true],
  ['/team/arc2-runs', 'ARC-AGI-2 runs (team)', 'Team-only record of ARC Mutants submissions.', true],
  ['/team/arc2-evals', 'ARC-AGI-2 eval runs (team)', 'Team-only record of ARC Mutants model evaluation runs.', true],
];
for (const [route, name, description, noindex] of ADDITIONAL_PAGES) {
  ROUTE_META_TAGS[route] = { title: `${name} | ARC Explainer`, description, url: `${SITE}${route}`, noindex };
}

// The Boss's showcase pages, open to search (29-Nov-2026): "Can You Spot Slop?" is his favourite part of the site and
// the ARC-AGI-2 hard set is the team's public research, so both are indexed, in the sitemap and in the discovery
// links. Each carries a crawlable summary; no figures that would go stale.
ROUTE_META_TAGS['/elo'] = {
  title: 'Can You Spot Slop? Two AI explanations of one ARC puzzle | ARC Explainer',
  description: 'Two anonymous AI models explain the same ARC puzzle and both sound sure of themselves. Vote for the one that actually understands it, or call both slop. Built by Mark Barney.',
  url: `${SITE}/elo`,
  type: 'website',
  keywords: 'Can You Spot Slop, AI slop, ARC-AGI, ARC puzzles, LLM explanations, AI reasoning, blind test, model comparison, Elo',
  bodyHtml: `<main><h1>Can You Spot Slop?</h1><p>A blind taste test for AI explanations. Two anonymous models explain the same ARC puzzle, and both sound completely sure of themselves. You vote for the one that actually gets it, or call both slop, and only then does the page show which models they were and what the right answer was.</p><p>Sometimes a model was handed the correct answer and only asked to explain why it is right, and it still could not. Every vote goes into an Elo rating of which models really understand what they say.</p><p>Built by Mark Barney in September 2025. <a href="/elo/leaderboard">The leaderboard</a> · <a href="/browser">Every ARC puzzle with its model explanations</a> · <a href="/analytics">Model results archive</a></p></main>`,
};
ROUTE_META_TAGS['/elo/leaderboard'] = {
  title: 'Can You Spot Slop? leaderboard | ARC Explainer',
  description: 'AI models ranked by blind human votes on their explanations of ARC puzzles in Can You Spot Slop?, ARC Explainer’s explanation taste test.',
  url: `${SITE}/elo/leaderboard`,
  type: 'website',
};
ROUTE_META_TAGS['/arc2/hard-set'] = {
  title: 'The ARC-AGI-2 hard set: puzzles AI has not solved | ARC Explainer',
  description: 'The public ARC-AGI-2 evaluation puzzles that no logged AI attempt has solved, or only one or two have, with every attempt on file, each rule in plain words and where the models slip.',
  url: `${SITE}/arc2/hard-set`,
  type: 'website',
  keywords: 'ARC-AGI-2, hardest ARC puzzles, unsolved ARC puzzles, ARC Prize 2026, AI reasoning benchmark, frontier models',
  bodyHtml: `<main><h1>The ARC-AGI-2 hard set</h1><p>The public ARC-AGI-2 evaluation puzzles that no logged AI attempt has solved, or only one or two have. The list is drawn from every scored attempt in ARC Explainer, including the ARC Prize team's own published runs of frontier models, and it updates as new results arrive.</p><p>Each puzzle comes with its rule in a few plain words, the spot where the models go wrong, and every recorded attempt.</p><p><a href="/arc2/hard-set/findings">Why these puzzles are hard</a> · <a href="/analytics">Model results archive</a> · <a href="/arc2">ARC-1 and ARC-2 resources</a></p></main>`,
};
ROUTE_META_TAGS['/arc2/hard-set/findings'] = {
  title: 'Why the ARC-AGI-2 hard set is hard | ARC Explainer',
  description: 'Why the hardest public ARC-AGI-2 puzzles beat AI models: the rule found but carried out wrong, secrets spread across the examples, chains decided by eye, and recount loops.',
  url: `${SITE}/arc2/hard-set/findings`,
  type: 'website',
};
