/**
 * Author: GPT-6.1 Sol / Codex; GPT-6 / Codex (reasoning effort not exposed); GPT-6.1 Terra / Codex (reasoning effort not exposed); GPT-6 / Codex (reasoning effort not exposed); GPT-6.1 Sol / Codex; Claude Opus 5.5; GPT-6 Astra Extra high
 * Date: 14-Nov-2026
 * 27-Nov-2026 (Claude Opus 5.5 Medium, card rule): the cast-row checks follow the approved "In this story" rule
 *          (shared/storyCast.ts): each listed person links to the card the rule picks (a Kaggleverse career card before a
 *          contest card), and the Tufa row leads with its six authors but may add others the story names, as designed.
 * 27-Nov-2026 (Claude Opus 5.5 Medium): ARC Prize 2026 is in storage (the approved plan), so the front page's live
 *          board, ticker, movers and past winners follow Generalist Gaming. The synthetic digest is now a Generalist
 *          Gaming board built on the real Generalist Gaming team IDs (so the notebook and the people ledger still
 *          connect to it), the populated-digest check expects its leader and Jack Cole's honour instead of the ARC
 *          ones, and no longer expects the "Every edition" list, which moved to the ARC archive page. Without a
 *          digest the ticker and board column now print the honest "no board saved" state instead of vanishing,
 *          and an edition fixture that must lead is filed under the lead contest. The ARC-only fixtures still lead
 *          because a paper with only stored coverage falls back to it.
 * 14-Nov-2026 (Claude Opus 5.5, front): wire links open each story's own page (/news/wire/<id>), which also
 *          renders a not-found state; a paused desk shows its latest filings; the early-evening special reads its
 *          recorded editionDisplay; older dispatches are no longer copied in full onto the front page.
 * 14-Nov-2026 (Claude Opus 5.5): story-cast checks expect each person's card for the story's contest (cardForPerson).
 * 14-Nov-2026 (Claude Opus 5.5, integration): the uncast story passes personIds: undefined explicitly (fixes TS2559).
 * 14-Nov-2026 (Claude Opus 5.5): reading-order test seeds the committed From X export, since the
 *          store now drops posts older than a week.
 * 14-Nov-2026 (Claude Opus 5.5): the special-report test checks every dispatch against one archive
 *          load and serves and fully renders a fixed sample, so it finishes well inside 10 seconds.
 * Special-report permalink regression: GPT-6 / Codex, 2026-11-01.
 * 09-Nov-2026: Verified Tufa cast regression by GPT-6.1 Sol / Codex (effort inherited).
 * 09-Nov-2026 (GPT-6 / Codex): verified story casts and per-contest team card evidence.
 * PURPOSE: Verify the full reserved feature and cover on edition permalinks, and render
 *          the rebuilt ARC Daily Digest front page and wire page with the committed news
 *          archive and a populated market digest, so every live section (ticker, board, movers,
 *          past winners, What's News, profile columns) runs against real-shaped data; and render
 *          it again with no digest to prove a board outage leaves the reporting standing.
 *          Public source-column hierarchy and full archive rendering use committed source data.
 *          15-Oct-2026 (Claude Opus 5.5 Max): the illustration test's article is dated now, so it
 *          still leads the desk after later editions are published.
 *          16-Oct-2026 (Claude Opus 5.5 Medium): the Kaggle-threads check expects the front page's
 *          three most recent threads, matching the column's cap, not every thread in the archive.
 * SRP/DRY check: Pass — production pages, production digest builder, seeded query cache.
 */
import React, { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { Router, Route } from 'wouter';
import { afterEach, expect, test, vi } from 'vitest';
import News from '../client/src/pages/News';
import NewsArticle from '../client/src/pages/NewsArticle';
import NewsWire from '../client/src/pages/NewsWire';
import NewsCommunity from '../client/src/pages/NewsCommunity';
import { NewsFrontPage } from '../client/src/components/news/NewsFrontPage';
import { ArticleArchive, EditionLabel } from '../client/src/components/news/NewsDesk';
import { newsArticleMeta, resolveNewsMeta } from '../server/services/news/newsPresentation';
import { escapeHtml } from '../shared/seo';
import fs from 'node:fs';
import path from 'node:path';
import { getNewsCollection } from '../server/services/news/newsCollection';
import { storyCast, type StoryCastSource } from '../shared/storyCast';
import type { NewsCollection } from '../shared/newsCollection';
/** The link storyCast() gives each listed person: their first card tile, else their name past the card budget. */
const castLinks = (collection: NewsCollection, stories: StoryCastSource[]) => {
  const { tiles, more } = storyCast(collection, stories);
  const links = new Map<string, string>();
  for (const tile of tiles) if (tile.personId && !links.has(tile.personId)) links.set(tile.personId, tile.href);
  for (const item of more) if (item.key.startsWith('person:') && !links.has(item.key.slice(7))) links.set(item.key.slice(7), item.href);
  return links;
};
import { getNewsIndex, loadNewsArchive } from '../server/services/news/newsStore';
import { buildMarketBoard, type MarketsPayload } from '../shared/newsMarkets';
import { recentDiscussions, type NewsIndex, type NewsWireStory } from '../shared/news';
import { reportedPeople, displayPortrait } from '../shared/news';
import { newsDiscussionSchema, newsPersonSchema } from '../server/services/news/newsStore';
import type { KaggleBoardRow } from '../shared/types';
import { NEWS_LEAD_COMPETITION, frontPageCompetitions } from '../shared/newsSeasons';

// Inline sporting spans preserve readable source values and words.
const readable = (html: string) => html.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replace(/(\d)(?:st|nd|rd|th)\b/g, '$1').replaceAll('#', '');
const NOW = '2026-10-09T23:54:00Z';
const DAY_AGO = '2026-10-08T23:51:00Z';
const row = (rank: number, id: string, name: string, score: number, members: string): KaggleBoardRow => [rank, id, name, '2026-10-09 12:00:00', score, 9, members, null, null];

/** A small Generalist Gaming board using real team IDs, so the notebook and the people ledger connect to it. The scores are synthetic. */
function markets(index: NewsIndex): MarketsPayload {
  const rows = [row(1, '17431467', 'Keith Tyser', 0.412, 'keithtyser'), row(2, '17430290', 'Tong Hui Kang', 0.398, 'huikang'),
    row(3, '17430967', 'Dries @ Tufa Labs', 0.351, 'driessmit1'), row(4, '17431668', 'Jack Cole', 0.333, 'jcole75'), row(5, '17431327', 'Vladislav Lavrentev', 0.33, 'vlavrentev'),
    row(6, '17431944', 'Logical Arbitrage', 0.301, 'markbarney')];
  const watch = (index.people ?? []).flatMap(person => person.memberships.map(member => member.teamId)).concat(index.competitors.map(record => record.teamId));
  const board = buildMarketBoard(NEWS_LEAD_COMPETITION, { fetched: NOW, teams: 4067, ourTeamId: 'none', medalRanks: { gold: 5, silver: 50, bronze: 100 }, rows },
    { snaps: [{ t: DAY_AGO, teams: 4005, top: 0.398, gold: 0.29, silver: 0.2, bronze: 0.1 }, { t: NOW, teams: 4067, top: 0.412, gold: 0.33, silver: 0.21, bronze: 0.11 }],
      trails: { '17430290': { name: 'Tong Hui Kang', pts: [['2026-10-08T10:00:00Z', 0.398, 1], ['2026-10-09T10:00:00Z', 0.398, 2]] } } },
    [{ t: '2026-10-09T03:51:00Z', id: '17431467', name: 'Keith Tyser', from: 0.37, to: 0.412, rankFrom: 2, rankTo: 1 },
      { t: '2026-10-09T08:00:00Z', id: '17430967', name: 'Dries @ Tufa Labs', from: 0.3, to: 0.351, rankFrom: 7, rankTo: 3 },
      { t: '2026-10-09T09:00:00Z', id: '17431668', name: 'Jack Cole', from: 0.31, to: 0.333, rankFrom: 9, rankTo: 4 },
      { t: '2026-10-09T09:30:00Z', id: '17431327', name: 'Vladislav Lavrentev', from: null, to: 0.33, rankFrom: null, rankTo: 5 }], watch)!;
  return { generatedAt: NOW, boards: { [NEWS_LEAD_COMPETITION]: board } };
}

function render(page: React.ComponentType, path: string, index: NewsIndex, payload?: MarketsPayload) {
  // Seeded data only: anything unseeded stays pending, as a slow network would.
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: Infinity, queryFn: () => new Promise(() => {}) } } });
  client.setQueryData(['/api/news'], index);
  client.setQueryData(['/api/news/cards'], getNewsCollection());
  if (path.startsWith('/news/')) client.setQueryData(['/api/news/stories', path.split('/').pop()], index);
  if (payload) client.setQueryData(['/api/news/markets'], payload);
  return renderToStaticMarkup(createElement(QueryClientProvider, { client },
    createElement(HelmetProvider, {}, createElement(Router, { ssrPath: path, children: page === NewsArticle ? createElement(Route, { path: "/news/:articleId", component: page }) : createElement(page) }))));
}

afterEach(() => vi.unstubAllGlobals());

test('the lead precedes social and wire in reading order with or without a market board', () => {
  vi.stubGlobal('React', React);
  // The store drops From X posts older than a week, so seed the committed export directly:
  // this test is about reading order, not about whether the newsroom exported recently.
  const exportedSocial = JSON.parse(fs.readFileSync('content/news/social.json', 'utf8'));
  const index = { ...getNewsIndex(), social: exportedSocial };
  for (const marketData of [markets(index), undefined]) {
    const html = render(() => createElement(NewsFrontPage, { index, markets: marketData }), '/news', index, marketData);
    const lead = html.indexOf('aria-label="Lead stories"');
    const social = html.indexOf('aria-label="From X"');
    const wire = html.indexOf('aria-label="What&#x27;s news"');
    expect(lead).toBeGreaterThanOrEqual(0);
    expect(social).toBeGreaterThan(lead);
    expect(wire).toBeGreaterThan(social);
  }
});

test('a cross-competition report uses its editorial labels on the front page, article and archive', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const legacy = index.articles.find(article => article.id === '2026-11-02-evening-arc-3')!;
  const article = { ...legacy, headline: 'The bell has rung', publishedAt: new Date().toISOString(),
    competitionDisplay: 'ARC-AGI-2 & ARC-AGI-3', editionDisplay: 'Closing report', frontPageFeatureId: undefined };
  const input = { ...index, articles: [article], dispatches: [] };
  const expectedKicker = '<div class="news-kicker"><span>ARC-AGI-2 &amp; ARC-AGI-3</span><span>Closing report</span></div>';
  const front = render(() => createElement(NewsFrontPage, { index: input }), '/news', input);
  const page = render(NewsArticle, `/news/${article.id}`, input);
  expect(front).toContain(expectedKicker);
  expect(page).toContain(expectedKicker);
  const archive = render(() => createElement(ArticleArchive, { articles: [article] }), '/news', input);
  expect(archive).toContain('Closing report · ARC-AGI-2 &amp; ARC-AGI-3');
  const oldKicker = render(() => createElement(EditionLabel, { article: legacy }), '/news', index);
  expect(oldKicker).toContain('<span>ARC-AGI-3</span><span>Late edition</span>');
});

test('the lead renders section illustrations and standings and highlights teams from either table', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const base = index.articles.find(article => article.competition === 'arc-3')!;
  const article = { ...base, publishedAt: new Date().toISOString(), frontPageFeatureId: undefined, stats: [], verifiedTeamNames: ['Unranked Runners'],
    sections: [
      { text: 'The contest has closed.', sourceIds: ['board'] },
      { heading: 'The public field', text: 'infinity holds a ledge. Unranked Runners watch.', sourceIds: ['board'],
        image: { src: '/news-images/2026-11-02-infinity-lightning-leap-v1.webp', alt: 'A storm and cat', caption: 'An illustrated field' },
        standings: { caption: 'Standings fixture for the field', observedAt: '2026-11-03T00:16:20Z',
          rows: [{ teamId: '15494354', name: 'infinity', rank: 9, score: 53.12 }] } },
    ] };
  const input = { ...index, articles: [article], dispatches: [] };
  const html = render(() => createElement(NewsFrontPage, { index: input }), '/news', input);
  expect(html).toContain('alt="A storm and cat"');
  expect(html).toContain('Standings fixture for the field');
  expect(html).toContain('<strong class="news-team-name">infinity</strong>');
  expect(html).toContain('<strong class="news-team-name">Unranked Runners</strong>');
  const paragraph = html.indexOf('infinity</strong> holds a ledge.');
  const table = html.indexOf('Standings fixture for the field');
  expect(paragraph).toBeGreaterThanOrEqual(0);
  expect(table).toBeGreaterThan(paragraph);
});

test('a newer ARC2 special leads with its full reserved feature and illustration', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const special = JSON.parse(fs.readFileSync('content/news/articles/2026-10-30-evening-arc-2-preview.json', 'utf8'));
  const feature = JSON.parse(fs.readFileSync(`content/news/dispatches/${special.frontPageFeatureId}.json`, 'utf8'));
  const earlier = { ...special, id: 'earlier-arc3', competition: 'arc-3' as const, publishedAt: '2026-10-30T10:00:00Z', frontPageFeatureId: undefined, headline: 'Earlier ARC3 report' };
  const input = { ...index, articles: [earlier, special], dispatches: [feature] };
  const html = render(() => createElement(NewsFrontPage, { index: input }), '/news', input);
  const lead = html.split('aria-label="Lead stories"')[1];
  expect(lead.indexOf(feature.headline)).toBeLessThan(lead.indexOf(earlier.headline));
  expect(lead.slice(0, lead.indexOf(earlier.headline))).toContain(feature.image.src);
  expect(readable(lead)).toContain(readable(feature.sections.at(-1).text));
});

test('a fresh archived-contest story leads while the live contest stays on the page', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const [sample] = index.dispatches ?? [];
  const dispatches = [
    { ...sample, id: 'arc-winner', competition: 'arc-3' as const, headline: 'The ARC winner', publishedAt: '2026-11-27T02:00:00Z' },
    { ...sample, id: 'arcade-lead', competition: NEWS_LEAD_COMPETITION, headline: 'The arcade lead', publishedAt: '2026-11-27T02:30:00+01:00' },
    { ...sample, id: 'archive-only', competition: 'arc-2' as const, headline: 'An older ARC story', publishedAt: '2026-11-25T01:00:00Z' },
  ];
  const input = { ...index, articles: [], dispatches };
  const html = render(() => createElement(NewsFrontPage, { index: input }), '/news', input);
  const leads = html.split('aria-label="Lead stories"')[1];
  expect(leads).toContain('The ARC winner');
  expect(leads).toContain('The arcade lead');
  expect(leads.indexOf('The ARC winner')).toBeLessThan(leads.indexOf('The arcade lead'));
  expect(leads).not.toContain('An older ARC story');
});

test('equally timed routine editions keep ARC3 first', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const base = index.articles[0];
  const articles = (['arc-2', 'arc-3'] as const).map(competition => ({ ...base, competition, id: `same-time-${competition}`, headline: `Routine ${competition}`, frontPageFeatureId: undefined }));
  const input = { ...index, articles, dispatches: [] };
  const html = render(() => createElement(NewsFrontPage, { index: input }), '/news', input);
  const lead = html.split('aria-label="Lead stories"')[1];
  expect(lead.indexOf('Routine arc-3')).toBeLessThan(lead.indexOf('Routine arc-2'));
});

test('the front page runs every live section against a populated digest', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const html = render(News, '/news', index, markets(index));
  for (const text of ['What’s news', 'The board', 'Market movers', 'Where the past winners stand', 'Inside', 'Cards', 'ARC Prize 2026 archive',
    'Gold line · 5 places', 'Into gold:', 'Leader · <span class="news-ticker-name">Keith Tyser</span>', 'NEW', 'ARC Prize 2025 third place · MindsAI &amp; Tufa Labs'])
    expect(html).toContain(text);
  // The stored ARC season keeps one archive entry; its boards and edition list stay off the front page.
  for (const text of ['Every edition', 'ARC-AGI-3 board', 'Medal race']) expect(html).not.toContain(text);
  // A newer afternoon dispatch can lead; a reserved feature gets the full treatment for its edition.
  const leadKey = frontPageCompetitions(index.articles, index.dispatches)[0];
  const newest = [...index.articles, ...(index.dispatches ?? [])].filter(story => story.competition === leadKey)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || b.id.localeCompare(a.id))[0];
  const feature = 'frontPageFeatureId' in newest ? index.dispatches?.find(story => story.id === newest.frontPageFeatureId) : undefined;
  const lead = feature ?? newest;
  expect(html).toContain(lead.sections.at(-1)!.text.slice(0, 40).replace(/&/g, '&amp;').replace(/'/g, '&#x27;'));
  expect(html).not.toContain('The people behind the puzzles');
  expect(html).not.toContain('Explore the contests');
});

test('without the digest the reporting still leads and the market sections stay out', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const html = render(News, '/news', index);
  expect(html).toContain('What’s news');
  const leadKey = frontPageCompetitions(index.articles, index.dispatches)[0];
  const newest = [...index.articles, ...(index.dispatches ?? [])].filter(story => story.competition === leadKey)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || b.id.localeCompare(a.id))[0];
  expect(readable(html)).toContain(readable(newest.headline.slice(0, 30)));
  for (const text of ['Market movers', 'Where the past winners stand', 'Leader ·', 'Gold line']) expect(html).not.toContain(text);
  // The lead contest keeps its ticker line and board column, saying plainly that no board is saved here yet.
  expect(html).toContain('board saved on this site yet');
  expect(html).toContain('No reading of this board has been saved on this site yet');
});

test('Kaggle threads follow the prominent X strip and the wire, with original links', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  // The real archived thread may have aged out of the live seven-day feed.
  index.discussions = [newsDiscussionSchema.parse(JSON.parse(fs.readFileSync('content/news/discussions.json', 'utf8'))[0])];
  const html = render(News, '/news', index, markets(index));
  expect(html.indexOf('aria-label="From X"')).toBeLessThan(html.indexOf('aria-label="From the Kaggle boards"'));
  expect(html.indexOf('What’s news')).toBeLessThan(html.indexOf('aria-label="From the Kaggle boards"'));
  // The front-page column links to the original threads.
  for (const thread of recentDiscussions(index.discussions!).slice(0, 3)) expect(html).toContain(`href="${thread.url}"`);
  expect(html).toContain('href="/news/community">Story archive</a>');
  expect(html).not.toContain('/news/community#');
});

test('story archive links to every published edition and dispatch in newest-first order', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const html = render(NewsCommunity, '/news/community', index);
  const stories = [...index.articles, ...index.dispatches!].sort((a, b) =>
    Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.id.localeCompare(b.id));
  const links = [...html.matchAll(/<h3><a href="([^"]+)">/g)].map(match => match[1]);
  expect(links).toEqual(stories.map(story => `/news/${story.id}`));
  expect(html).toContain('Search stories');
  expect(html).toContain('All competitions');
  for (const competition of new Set(stories.map(story => story.competition))) {
    expect(html).toContain(`<option value="${competition}">`);
  }
  expect(html).not.toContain('tweet-archive');
});

test('wire stories run in What’s News and in full on the wire page', () => {
  vi.stubGlobal('React', React);
  const story: NewsWireStory = {
    id: '2026-10-09-2020-arc-3-chen-takes-the-lead', competition: 'arc-3', publishedAt: '2026-10-10T00:20:00Z', dataAsOf: NOW, since: DAY_AGO,
    headline: 'Yi-Chia Chen takes the ARC-AGI-3 lead from Tufa Labs',
    sections: [{ text: 'Yi-Chia Chen gained 3.40 points to 59.17% and moved to 1st.', sourceIds: ['board-arc-3'] }],
    sources: [{ id: 'board-arc-3', title: 'ARC-AGI-3 public leaderboard', url: 'https://arc.markbarney.net/kaggle-leaderboard', accessedAt: '2026-10-10T00:10:00Z' }],
    teamIds: ['15499660'], personIds: ['yi-chia-chen'], generatedBy: 'gpt-6-luna',
  };
  const index = { ...getNewsIndex(), wire: [story] };
  const front = render(News, '/news', index, markets(index));
  expect(front).toContain('href="/news/wire/2026-10-09-2020-arc-3-chen-takes-the-lead"');
  expect(front).toContain(displayPortrait(index.people!.find(person => person.id === 'yi-chia-chen')!)!.src);
  const page = render(NewsWire, '/news/wire', index);
  expect(page).toContain('id="2026-10-09-2020-arc-3-chen-takes-the-lead"');
  expect(page).toContain('Yi-Chia Chen gained 3.40 points to 59.17% and moved to 1st.');
  expect(page).toContain('/api/news/wire/2026-10-09-2020-arc-3-chen-takes-the-lead/evidence');
  expect(page).toContain('href="/news/wire/2026-10-09-2020-arc-3-chen-takes-the-lead"');
  // Nothing filed this week: the latest filings run under the date the desk paused.
  const paused = render(NewsWire, '/news/wire', { ...index, wire: [], wireLatest: [story] });
  expect(paused).toContain('Desk paused since');
  expect(paused).toContain(story.headline);
  expect(paused).not.toContain('has not filed yet');
});

test('a wire story has its own page, and an unknown one says so', () => {
  vi.stubGlobal('React', React);
  const story = [...fs.readdirSync('content/news/wire')].filter(file => file.endsWith('.json')).sort()[0].replace(/\.json$/, '');
  const found = resolveNewsMeta(`/news/wire/${story}`)!;
  expect(found.status).toBe(200);
  expect(found.tags.bodyHtml).toContain('<h1>');
  expect(found.tags.url).toContain(`/news/wire/${story}`);
  const missing = resolveNewsMeta('/news/wire/2026-10-09-2020-arc-3-never-filed')!;
  expect(missing.status).toBe(404);
  expect(missing.tags.noindex).toBe(true);
});

test('an edition-bound illustration runs with its headline and dated caption', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const art = JSON.parse(fs.readFileSync('content/news/artwork/2026-10-12-evening-arc-3-preview-dc154a9777.json', 'utf8'));
  // Published "now" so it leads the ARC-3 desk however many editions have run since this artwork.
  // Filed under the lead contest: ARC Prize 2026 desks are in storage while the paper covers anything else.
  const article = { ...index.articles.find(story => story.competition === 'arc-3')!, competition: NEWS_LEAD_COMPETITION, id: art.articleId,
    headline: art.headline, publishedAt: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'), dataAsOf: art.dataAsOf, frontPageFeatureId: undefined, image: art.image };
  index.articles = [article, ...index.articles];
  const front = render(News, '/news', index, markets(index));
  for (const html of [front, newsArticleMeta(article).bodyHtml!]) {
    expect(html).toContain(`src="${art.image.src}"`);
    expect(html).toContain(art.headline);
    expect(html).toContain(art.image.caption);
  }
});


test('the evening permalink includes its complete feature and cover before the closing recap', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const article = index.articles.find(item => item.id === '2026-10-28-evening-arc-3')!;
  const feature = index.dispatches!.find(item => item.id === article.frontPageFeatureId)!;
  expect(feature.image).toBeDefined();
  const html = render(NewsArticle, `/news/${article.id}`, index);
  expect(html).toContain(`src="${feature.image!.src}"`);
  expect(html).toContain(feature.image!.caption);
  // Every feature section and original source must survive the actual linked page, not just /news.
  for (const section of feature.sections) expect(html).toContain(section.text.slice(0, 40).replace(/&/g, '&amp;').replace(/'/g, '&#x27;'));
  for (const source of feature.sources) expect(html).toContain(`href="${source.url}"`);
  expect(readable(html)).toContain(readable(article.sections[1].text.slice(0, 40)));
  expect(readable(html).indexOf(readable(feature.sections.at(-1)!.text.slice(0, 40))))
    .toBeLessThan(readable(html).indexOf(readable(article.sections[1].text.slice(0, 40))));
  expect(html.match(new RegExp(`id="${feature.id}"`, 'g'))).toHaveLength(1);
});

test('missing or unrelated reserved features leave the ordinary edition readable', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const original = index.articles.find(item => item.id === '2026-10-28-evening-arc-3')!;
  const feature = index.dispatches!.find(item => item.id === original.frontPageFeatureId)!;
  for (const replacement of [undefined, { ...feature, competition: 'arc-2' as const }]) {
    const input = { ...index, articles: [original], dispatches: replacement ? [replacement] : [] };
    const html = render(NewsArticle, `/news/${original.id}`, input);
    expect(readable(html)).toContain(readable(original.sections[1].text.slice(0, 40)));
    expect(html).not.toContain(`id="${feature.id}"`);
    expect(html).not.toContain('Dispatch not found');
  }
});

test('the morning cast row links xz and Chen to their wiki-backed cards after the opening', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const article = index.articles.find(item => item.id === '2026-10-29-morning-arc-3')!;
  const subjects = reportedPeople([article], index.people!);
  expect(subjects.map(person => person.id)).toEqual(expect.arrayContaining(['xz', 'yi-chia-chen']));
  const html = render(NewsArticle, `/news/${article.id}`, index);
  const sidebar = html.match(/<section class="news-story-people"[\s\S]*?<\/section>/)![0];
  // Every listed person links to the card the shared rule picks for them (a card tile, or their name past the budget).
  const links = castLinks(getNewsCollection(), [article]);
  for (const subject of subjects) expect(sidebar).toContain(links.get(subject.id) ?? `/news/people/${subject.id}`);
  expect(html.indexOf('class="news-story-people"')).toBeGreaterThan(html.indexOf(article.sections[0].text.slice(0, 40)));
  expect(sidebar).not.toContain('/news/people/dries-smit');
  const initialHtml = newsArticleMeta(article, [], index.people).bodyHtml!;
  for (const subject of subjects) expect(initialHtml).toContain(links.get(subject.id) ?? `/news/people/${subject.id}`);
  const chen = subjects.find(subject => subject.id === 'yi-chia-chen')!;
  expect(newsPersonSchema.safeParse(chen).success).toBe(true);
  expect(newsPersonSchema.safeParse({ ...chen, editorialPortrait: { ...chen.editorialPortrait!, sourceUrl: 'https://www.kaggle.com/xiaoz259' } }).success).toBe(false);
});

test('the commissioned four o’clock special is an early evening edition in browser and initial HTML', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const article = index.articles.find(item => item.id === '2026-10-29-special-early-evening-xz')!;
  const html = render(NewsArticle, `/news/${article.id}`, { ...index, articles: [article] });
  expect(html).toContain('Early evening edition');
  expect(newsArticleMeta(article).bodyHtml).toContain('Early evening edition');
  expect(html).not.toContain('Launch preview');
});

test('all reported subjects survive deduplication across a feature and recap, without a face cap', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const people = index.people!.slice(0, 8);
  const original = index.articles.find(item => item.id === '2026-10-28-evening-arc-3')!;
  const article = { ...original, personIds: people.map(person => person.id), headline: 'The field', dek: 'A closing report', sections: [{ text: 'The field is moving.', sourceIds: people.map(person => `person-${person.id}-identity-0`) }] };
  const feature = { ...index.dispatches!.find(item => item.id === original.frontPageFeatureId)!, headline: 'The contenders', personIds: [people[0].id], sections: [{ text: 'Their approaches.', sourceIds: [`person-${people[0].id}-identity-0`] }] };
  expect(reportedPeople([feature, article], index.people!).map(person => person.id)).toEqual(people.map(person => person.id));
  const { personIds: _cast, ...unverified } = { ...article, headline: 'Progress by itself' };
  expect(reportedPeople([{ ...unverified, personIds: undefined }], index.people!)).toEqual([]);
  expect(reportedPeople([{ ...unverified, personIds: [] }], index.people!)).toEqual([]);
  const html = render(NewsArticle, `/news/${article.id}`, { ...index, articles: [article], dispatches: [feature] });
  const cast = html.match(/<section class="news-story-people"[\s\S]*?<\/section>/)![0];
  const links = castLinks(getNewsCollection(), [feature, article]);
  for (const person of people) expect(cast).toContain(links.get(person.id) ?? `/news/people/${person.id}`);
});

// GPT-6 / Codex, 2026-11-01: previously shared special-report URLs must render directly.
// 14-Nov-2026 (Claude Opus 5.5): each server page reloads the whole archive (~200 ms), so checking
// all of them that way alone ran past 10 seconds. Every dispatch is checked against one archive
// load (accepted, routable, artwork on disk, text present); a fixed sample is served and fully rendered.
const SPECIAL_REPORT_RENDER_SAMPLE = ['tufa-general-approaches', '2026-11-06-fit-the-whale-in', '2026-10-28-beyond-arc1-ceiling'];
test('every special report opens at its permanent URL with its full text and artwork', () => {
  vi.stubGlobal('React', React);
  const { index, skipped } = loadNewsArchive();
  const dispatches = index.dispatches ?? [];
  expect(dispatches.length).toBeGreaterThan(0);
  expect(skipped.filter(item => item.file.startsWith('dispatches/'))).toEqual([]);
  expect(new Set(dispatches.map(dispatch => dispatch.id)).size).toBe(dispatches.length);
  for (const dispatch of dispatches) {
    // The same permanent-story pattern resolveNewsMeta and the client route accept.
    expect(dispatch.id, dispatch.id).toMatch(/^[a-z0-9][a-z0-9-]{0,99}$/);
    expect(dispatch.sections.some(section => section.text.trim()), dispatch.id).toBe(true);
    if (dispatch.image) expect(fs.existsSync(path.join('client/public', dispatch.image.src)), dispatch.image.src).toBe(true);
  }
  for (const id of SPECIAL_REPORT_RENDER_SAMPLE) {
    const dispatch = dispatches.find(item => item.id === id);
    expect(dispatch, id).toBeDefined();
    const page = resolveNewsMeta(`/news/${id}`);
    expect(page?.status, id).toBe(200);
    expect(page!.tags.bodyHtml, id).toContain(escapeHtml(dispatch!.headline));
    const html = render(NewsArticle, `/news/${id}`, index);
    expect(html).not.toContain('Dispatch not found');
    expect(html).toContain(id);
    if (dispatch!.image) {
      expect(page!.tags.bodyHtml).toContain(escapeHtml(dispatch!.image.src));
      expect(html).toContain(dispatch!.image.src);
    }
    expect(html).toContain('news-dispatch-text');
  }
});

test('includes the sourced cast of the lead team, scoped to its competition', () => {
  const index = getNewsIndex();
  const article = index.articles.find(a => a.id === '2026-11-02-morning-arc-2')!;
  const ids = reportedPeople([article], index.people!).map(p => p.id);
  for (const id of ['dries-smit', 'jeroen-cottaar', 'isaiahp', 'stefano-viel']) expect(ids).toContain(id);
  expect(ids[0]).toBe('dries-smit');
});

test('the Tufa report leads with its six credited authors, in the same order in both article renders', () => {
  vi.stubGlobal('React', React);
  const path = '/news/tufa-general-approaches';
  const people = ['dries-smit', 'jeroen-cottaar', 'isaiahp', 'stefano-viel', 'dlorah', 'infinitecreativity'];
  // Each author's best card for this ARC story: Dries (the subject) leads with all his cards, then one card each.
  const collection = getNewsCollection(), links = castLinks(collection, [getNewsIndex().dispatches!.find(item => item.id === 'tufa-general-approaches')!]);
  const expected = people.map(id => links.get(id)!);
  const clientHtml = render(NewsArticle, path, getNewsIndex());
  const serverHtml = resolveNewsMeta(path)?.tags.bodyHtml;
  const rows = [
    clientHtml.match(/<section class="news-story-people"[\s\S]*?<\/section>/)?.[0],
    serverHtml?.match(/<aside aria-label="In this story"[\s\S]*?<\/aside>/)?.[0],
  ];
  const found = rows.map(row => [...new Set([...row!.matchAll(/href="(\/news\/cards\/[^"]+)"/g)].map(match => match[1]))]);
  for (const hrefs of found) {
    expect(hrefs.filter(href => expected.includes(href))).toEqual(expected);
    expect(hrefs.indexOf(expected[0])).toBe(0);
  }
  expect(found[0]).toEqual(found[1]);
});

test('archive cast corrections drop incidental aliases and keep people with real roster evidence', () => {
  const index = getNewsIndex();
  const dispatch = index.dispatches!.find(story => story.id === '2026-11-06-fit-the-whale-in')!;
  expect(reportedPeople([dispatch], index.people!).map(person => person.id))
    .toEqual(['bushi-liu', 'mutian-hong', 'yi-chia-chen']);
  const decline = index.dispatches!.find(story => story.id === '2026-10-30-special-arc-deadline-no-extension')!;
  expect(resolveNewsMeta(`/news/${decline.id}`)?.tags.bodyHtml).not.toContain('aria-label="In this story"');
  const actualProgress = index.articles.find(story => story.id === '2026-11-02-evening-arc-2')!;
  expect(reportedPeople([actualProgress], index.people!).map(person => person.id))
    .toEqual(expect.arrayContaining(['tran-m-tien', 'van-phuc-huynh']));
});

test('each team card is tied to one contest and the old Tufa link lists both contest cards', () => {
  const cards = getNewsCollection().cards.filter(card => card.kind === 'team');
  expect(cards.every(card => card.entries.length === 1)).toBe(true);
  const group = resolveNewsMeta('/news/cards/team-tufa-labs-2026');
  expect(group?.status).toBe(200);
  for (const [contest, teamId, count] of [['arc-2', '16756524', 4], ['arc-3', '15486995', 6]] as const) {
    const card = cards.find(item => item.id === `team-tufa-labs-${contest}-2026`)!;
    expect(group?.tags.bodyHtml).toContain(card.cardUrl);
    expect(card.entries[0].teamId).toBe(teamId);
    expect(card.entries[0].members).toHaveLength(count);
    expect(card.entries[0].members.some(member => member.personId === 'dlorah')).toBe(contest === 'arc-3');
  }
});

// Use the published archive: the shared dispatch used to inject the entire production
// gallery and a growing iframe wherever it appeared, including closed older stories.
test('music production stills stay behind a link on the front page and permanent story', () => {
  vi.stubGlobal('React', React);
  const index = getNewsIndex();
  const dispatch = index.dispatches!.find(story => story.id === 'on-the-private')!;
  expect(dispatch).toBeDefined();
  const clientFront = render(News, '/news', index);
  const clientStory = render(NewsArticle, '/news/on-the-private', index);
  const serverStory = resolveNewsMeta('/news/on-the-private')!.tags.bodyHtml!;
  const serverFront = resolveNewsMeta('/news')!.tags.bodyHtml!;
  // The front page lists older dispatches as links to their own pages; the story itself carries the scene book.
  for (const html of [clientStory, serverStory]) {
    expect(html).toContain('href="/news-scene-books/on-the-private/index.html"');
    expect(html).toContain('rXnfAxmIZO8');
    expect(html).toContain(dispatch.image!.src);
  }
  for (const html of [clientFront, clientStory, serverStory, serverFront]) {
    expect(html).not.toContain('<iframe');
    expect(html).not.toContain('news-video-art-grid');
    expect(html).not.toContain('/news-images/on-the-private-gallery/');
  }
  expect(clientStory.match(new RegExp(dispatch.image!.src, 'g'))?.length).toBe(2); // one image, linked to itself
});
