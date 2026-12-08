/**
 * Author: GPT-6 / Codex; Claude Opus 5.5 Medium
 * Date: 07-Dec-2026
 * 07-Dec-2026 (GPT-6 / Codex): share the newspaper path check with Web Analytics.
 * 04-Dec-2026 (Claude Opus 5.5 Medium): the retired Chen coronation address leads to the merged ARC Prize results story.
 * PURPOSE: The discovery links now include "Can You Spot Slop?" (/elo) and the ARC-AGI-2 hard set, both open to search.
 * SRP/DRY check: Pass - one discovery list.
 */
/**
 * Author: GPT-6 / Codex (reasoning effort not exposed); existing contributors credited below; GPT-6 Astra Extra high
 * Date: 03-November-2026
 * PURPOSE: Connect existing public play and reference delivery to approved games and crawlable URLs.
 * SRP/DRY check: Pass — reuses the shared approval feed, mirror/player, content and metadata policy.
 */
/**
 * Author: GPT-6.1 Sol / Codex; Claude Opus 5.5
 * Date: 2026-10-11; 14-Nov-2026
 * 14-Nov-2026 (Claude Opus 5.5, profiles-articles): team and person profile breadcrumbs point at /news/cards, not at
 *          the redirected /news/competitors directory.
 * PURPOSE: Shared URL, indexing, safe HTML and structured-data policy for server responses
 *          and SPA navigation. Content remains in the existing route and game registries.
 *          08-Oct-2026 (Claude Opus 5.5): short ARC Daily breadcrumb names, the newspaper
 *          card as the fallback for /news/* in-app routes, and socialMetaEntries() so the
 *          server head and the browser writer emit the same Open Graph/Twitter tags.
 *          Codex: retain the dated audit URL as a permanent alias for /feedback.
 *          11-Oct-2026: redirect the former newsroom methods page to the unified masthead.
 *          10-Oct-2026 (Claude Sonnet 5.5): the ARC leaderboards hub joins the sitewide discovery links
 *          and is the parent crumb of the two Kaggle boards, which get short breadcrumb names.
 * SRP/DRY check: Pass — one canonical origin and metadata serialization contract.
 */
import { ROUTE_META_TAGS, type RouteMetaTags } from './routes';
import { NEWS_CARD_HEIGHT, NEWS_CARD_WIDTH, NEWS_NAME, NEWS_SECTION_CARD_ALT, NEWS_SECTION_CARD_PATH } from './news';
import { NEWS_STAFF_PATH } from './newsStaff';
export const SITE_ORIGIN = 'https://arc.markbarney.net';
export const DEFAULT_IMAGE = `${SITE_ORIGIN}/og-preview.png`;
export const INDEX_ROBOTS = 'index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1';
export const REDIRECTS: Record<string, string> = {
  '/news/how-this-is-made': NEWS_STAFF_PATH,
  '/news/people': '/news/cards', '/news/competitors': '/news/cards',
  '/reports/arc-prize-audit-2026-10-08/audit.html': '/feedback',
  '/synthetic': '/arc3/gallery', '/human-cards': '/hall-of-fame', '/compare': '/elo',
  '/arc3/review': '/play', '/arc3/archive': '/arc3', '/arc3/archive/games': '/arc3/games',
  '/snake-arena': '/worm-arena', '/re-arc/leaderboard': '/re-arc', '/index.html': '/',
  // Chen's coronation feature was folded into the one ARC Prize results story (Boss, 4 December 2026).
  '/news/chen-takes-the-crown': '/news/arc-prize-wrap-up',
};
export function normalizePath(value: string): string {
  return value.split(/[?#]/, 1)[0].replace(/\/+$/, '') || '/';
}
export function isNewsPath(pathname: string): boolean {
  return pathname === '/news' || pathname.startsWith('/news/');
}
export function redirectPath(value: string): string | undefined {
  const route = normalizePath(value);
  if (REDIRECTS[route]) return REDIRECTS[route];
  const legacyGame = route.match(/^\/arc3\/archive\/games\/([A-Za-z0-9_-]+)$/);
  if (legacyGame) return `/arc3/games/${legacyGame[1].toLowerCase()}`;
  const puzzle = route.match(/^\/examine\/([a-f0-9]{8})$/i);
  if (puzzle) return `/puzzle/${puzzle[1].toLowerCase()}`;
  const compare = route.match(/^\/compare\/([a-f0-9]{8})$/i);
  if (compare) return `/elo/${compare[1].toLowerCase()}`;
  const game = route.match(/^\/arc3\/games\/([A-Za-z0-9_-]+)$/);
  if (game && game[1] !== game[1].toLowerCase()) return `/arc3/games/${game[1].toLowerCase()}`;
  return undefined;
}
export function escapeHtml(value: string): string {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
/** Short breadcrumb names for the leaderboard pages, whose titles are search-result length. */
const LEADERBOARD_CRUMBS: Record<string, string> = {
  '/arc-leaderboards': 'ARC leaderboards', '/kaggle-leaderboard': 'ARC-AGI-3 leaderboard', '/kaggle-leaderboard/arc-2': 'ARC-AGI-2 leaderboard',
};
export function pageBreadcrumbs(tags: RouteMetaTags): { name: string; url: string }[] {
  const route = new URL(tags.url).pathname;
  if (route === '/') return [];
  const items = [{ name: 'Home', url: `${SITE_ORIGIN}/` }];
  if (route.startsWith('/kaggle-leaderboard')) items.push({ name: LEADERBOARD_CRUMBS['/arc-leaderboards'], url: `${SITE_ORIGIN}/arc-leaderboards` });
  const game = route.match(/^\/arc3\/games\/([a-z0-9_-]+)$/);
  if (game) items.push({ name: 'Game guides', url: `${SITE_ORIGIN}/arc3/games` });
  if (route.startsWith('/news/')) items.push({ name: NEWS_NAME, url: `${SITE_ORIGIN}/news` });
  // Team and person profiles sit under the card catalog; /news/competitors and /news/people only redirect there.
  if (route.startsWith('/news/competitors/') || route.startsWith('/news/people/')) items.push({ name: 'Cards', url: `${SITE_ORIGIN}/news/cards` });
  const name = route === '/news' ? NEWS_NAME : LEADERBOARD_CRUMBS[route] ?? tags.title.replace(/ \| (?:ARC Explainer|The ARC Daily)$/, '');
  items.push({ name: game ? game[1] : name, url: tags.url });
  return items;
}
export function structuredData(tags: RouteMetaTags): Record<string, unknown> {
  const customGraph = tags.jsonLd?.['@graph'];
  const graph: Record<string, unknown>[] = Array.isArray(customGraph)
    ? customGraph.filter(node => node['@type'] !== 'BreadcrumbList')
    : [{ '@type': 'WebPage', '@id': tags.url, url: tags.url, name: tags.title, description: tags.description,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` }, inLanguage: 'en' }];
  graph.push({ '@type': 'WebSite', '@id': `${SITE_ORIGIN}/#website`, name: 'ARC Explainer', url: `${SITE_ORIGIN}/`, inLanguage: 'en' });
  const crumbs = pageBreadcrumbs(tags);
  if (crumbs.length && !tags.noindex) graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.name, item: crumb.url })) });
  return { '@context': 'https://schema.org', '@graph': graph };
}
export function breadcrumbsHtml(tags: RouteMetaTags): string {
  if (tags.noindex) return '';
  const crumbs = pageBreadcrumbs(tags);
  return crumbs.length ? `<nav aria-label="Breadcrumb">${crumbs.map((crumb, index) => index === crumbs.length - 1 ? `<span aria-current="page">${escapeHtml(crumb.name)}</span>` : `<a href="${escapeHtml(new URL(crumb.url).pathname)}">${escapeHtml(crumb.name)}</a>`).join(' / ')}</nav>` : '';
}
export const DISCOVERY_LINKS = [
  ['/', 'Home'], ['/news', NEWS_NAME], ['/home', 'Resource hub'], ['/arc-leaderboards', 'ARC leaderboards'], ['/kaggle-leaderboard', 'ARC-AGI-3 leaderboard'],
  ['/kaggle-leaderboard/arc-2', 'ARC-AGI-2 leaderboard'], ['/arc3/games', 'Game guides'],
  ['/arc3/slippery-seven', 'Slippery Seven'], ['/arc3/gallery', 'Play ARC-AGI-3 games'], ['/arc3', 'ARC-AGI-3 engine explained'],
  ['/arc3/hypotheses', 'Research'], ['/browser', 'ARC puzzles'], ['/analytics', 'Model results archive'],
  ['/elo', 'Can You Spot Slop?'], ['/arc2/hard-set', 'ARC-AGI-2 hard set'],
  ['/about', 'About'],
] as const;
export function discoveryHtml(): string {
  return `<nav aria-label="Explore ARC Explainer"><ul>${DISCOVERY_LINKS.map(([url, name]) => `<li><a href="${url}">${name}</a></li>`).join('')}</ul></nav>`;
}
export function completeMeta(tags: RouteMetaTags): RouteMetaTags {
  return { ...tags, image: tags.image || DEFAULT_IMAGE, imageAlt: tags.imageAlt || (tags.image ? tags.title : 'ARC Explainer — puzzles, games and results'),
    ...(!tags.image ? { imageWidth: 1200, imageHeight: 630 } : {}) };
}
/**
 * Every Open Graph / Twitter tag for a page, as [attribute, name, content]. The server head
 * and the browser writer both use this list, so in-app navigation can never leave a tag
 * from the previous page behind or emit one the crawler did not see.
 */
export function socialMetaEntries(input: RouteMetaTags): ['property' | 'name', string, string][] {
  const tags = completeMeta(input);
  const article = tags.type === 'article';
  const news = isNewsPath(new URL(tags.url).pathname);
  const entries: ['property' | 'name', string, string | undefined][] = [
    ['property', 'og:site_name', news ? NEWS_NAME : 'ARC Explainer'], ['property', 'og:locale', 'en_US'],
    ['property', 'og:type', tags.type || 'website'], ['property', 'og:url', tags.url],
    ['property', 'og:title', tags.title], ['property', 'og:description', tags.description],
    ['property', 'og:image', tags.image], ['property', 'og:image:alt', tags.imageAlt],
    ['property', 'og:image:width', tags.imageWidth?.toString()], ['property', 'og:image:height', tags.imageHeight?.toString()],
    ['property', 'article:published_time', article ? tags.publishedTime : undefined],
    ['property', 'article:section', article ? tags.section : undefined],
    ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:url', tags.url],
    ['name', 'twitter:title', tags.title], ['name', 'twitter:description', tags.description],
    ['name', 'twitter:image', tags.image], ['name', 'twitter:image:alt', tags.imageAlt],
  ];
  return entries.filter((entry): entry is ['property' | 'name', string, string] => !!entry[2]);
}
/** Names socialMetaEntries can emit, so the browser can remove ones a new page lacks. */
export const SOCIAL_META_NAMES = ['og:image:width', 'og:image:height', 'article:published_time', 'article:section'] as const;
/** Dynamic tool routes are valid app screens, not independent search landing pages. */
export function clientRouteMeta(value: string): RouteMetaTags {
  const route = redirectPath(value) || normalizePath(value);
  if (Object.hasOwn(ROUTE_META_TAGS, route)) return completeMeta(ROUTE_META_TAGS[route]);
  const game = route.match(/^\/arc3\/games\/([a-z0-9_-]+)$/);
  const puzzle = route.match(/^\/puzzle\/([A-Za-z0-9_-]{1,128})$/);
  const play = route.match(/^\/arc3\/play\/([A-Za-z0-9_.-]{1,64})$/);
  const tool = /^\/(?:discussion|elo|test-solution|debate|council)\/[^/]+$/.test(route)
    || /^\/puzzle\/(?:saturn|grover|beetree|poetiq)\/[^/]+$/.test(route)
    || /^\/task\/[^/]+(?:\/efficiency)?$/.test(route)
    || /^\/worm-arena\/live\/[^/]+$/.test(route);
  // The bare news card path is a default for in-app navigation; the server and useNewsCardImage replace it with today's versioned address.
  const news = route.startsWith('/news/');
  const title = game ? `${game[1]} — ARC-AGI-3 game guide` : puzzle ? `ARC puzzle ${puzzle[1]}` : play ? `${play[1]} — ARC-AGI-3 task` : tool ? 'ARC Explainer interactive workspace' : 'Page not found | ARC Explainer';
  return completeMeta({ title, description: game ? 'Game mechanics, level screenshots and notes from play.' : puzzle ? 'Explore this ARC puzzle and its model answers.' : play ? 'Explore an interactive reasoning task without instructions.' : tool ? 'Use ARC Explainer’s interactive analysis tools.' : 'This address does not match an ARC Explainer page. Explore the resource hub or game guides.',
    url: `${SITE_ORIGIN}${route}`, noindex: !game && !puzzle,
    image: game ? `${SITE_ORIGIN}/api/arc3/og-image/${game[1]}` : puzzle ? `${SITE_ORIGIN}/api/og-image/${puzzle[1]}` : news ? `${SITE_ORIGIN}${NEWS_SECTION_CARD_PATH}` : undefined,
    ...(news ? { imageAlt: NEWS_SECTION_CARD_ALT, imageWidth: NEWS_CARD_WIDTH, imageHeight: NEWS_CARD_HEIGHT } : {}) });
}
export function isDynamicAppRoute(route: string): boolean {
  return /^\/(?:discussion|elo|test-solution|debate|council)\/[^/]+$/.test(route)
    || /^\/puzzle\/(?:saturn|grover|beetree|poetiq)\/[^/]+$/.test(route)
    || /^\/task\/[^/]+(?:\/efficiency)?$/.test(route)
    || /^\/worm-arena\/live\/[^/]+$/.test(route)
    || /^\/arc3\/play\/[A-Za-z0-9_.-]{1,64}$/.test(route);
}
