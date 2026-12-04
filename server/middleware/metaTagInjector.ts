/**
 * Author: GPT-6 / Codex; GPT-6.1 Sol / Codex; existing contributors credited below
 * Date: 04-December-2026
 * 04-Dec-2026 (GPT-6 / Codex): serve the tracked Chen coronation HTML at its published permalink.
 * PURPOSE: Serve the research sitemap and publish standalone HTML at canonical, indexed URLs.
 * SRP/DRY check: Pass — reuses the shared approval feed, mirror/player, content and metadata policy.
 */
/**
 * Author: GPT-6.1 Sol / Codex; Claude Opus 5.5
 * Date: 14-Nov-2026
 * PURPOSE: Serve canonical URLs, generated sitemap, accurate HTTP status and initial
 *          HTML metadata/content for the SPA. Uses the same policy as client navigation.
 *          08-Oct-2026 (Claude Opus 5.5): social tags come from shared socialMetaEntries().
 *          Codex: serve the published audit at the canonical /feedback address.
 *          10-Oct-2026 (Claude Sonnet 5.5): leaderboard pages get live standings in their crawler
 *          text, and the sitemap dates them by their latest saved snapshot (leaderboardSeo.ts).
 *          14-Nov-2026 (Claude Opus 5.5): createMetaTagInjector(indexHtmlPath) lets tests serve the
 *          source shell (client/index.html) without a production build; production keeps dist/public.
 * SRP/DRY check: Pass — page content and shared SEO policy live in their own modules.
 */
import type { Request, Response, NextFunction } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { RouteMetaTags } from '../../shared/routes';
import { breadcrumbsHtml, completeMeta, discoveryHtml, escapeHtml as esc, INDEX_ROBOTS, normalizePath, redirectPath, socialMetaEntries, structuredData } from '../../shared/seo';
import { generateSitemap, resolvePageMeta } from '../services/seo/pageContent';
import { resolvePublicPageMeta } from '../services/seo/trainableSeo';
import { SITE_ORIGIN } from '../../shared/seo';
import { leaderboardLastmods, withLiveStandings } from '../services/seo/leaderboardSeo';

/** Consolidate public aliases; staging remains fetchable but cannot enter search indexes. */
export function seoHostPolicy(req: Request, res: Response, next: NextFunction): void {
  const host = (req.get('host') || '').split(':')[0].toLowerCase();
  if (host === 'arc-explainer-staging.up.railway.app') res.set('X-Robots-Tag', 'noindex, nofollow');
  if (['arc3.markbarney.net', 'arc-explainer-production.up.railway.app'].includes(host)
      && ['GET', 'HEAD'].includes(req.method)) {
    res.redirect(308, `${SITE_ORIGIN}${req.originalUrl}`);
    return;
  }
  next();
}

export function generateMetaTags(input: RouteMetaTags): string {
  const tags = completeMeta(input);
  const meta = (name: string, content: string, property = false) => `<meta ${property ? 'property' : 'name'}="${name}" content="${esc(content)}" />`;
  const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
  // The bootstrap contains metadata only, never a duplicate of the full page HTML.
  const { bodyHtml, ...bootstrap } = tags;
  return [
    `<title>${esc(tags.title)}</title>`, meta('description', tags.description),
    `<link rel="canonical" href="${esc(tags.url)}" />`,
    meta('robots', tags.noindex ? 'noindex,follow' : INDEX_ROBOTS),
    ...socialMetaEntries(tags).map(([attribute, name, content]) => meta(name, content, attribute === 'property')),
    `<script id="page-structured-data" type="application/ld+json">${json(structuredData(tags))}</script>`,
    `<script id="page-meta" type="application/json">${json(bootstrap)}</script>`,
  ].join('\n    ');
}
export function injectPageHtml(html: string, tags: RouteMetaTags): string {
  const body = tags.bodyHtml || `<main><h1>${esc(tags.title.replace(/ \| ARC Explainer$/, ''))}</h1><p>${esc(tags.description)}</p></main>`;
  return html.replace(/<!-- META_TAGS_START -->[\s\S]*?<!-- META_TAGS_END -->/, () => generateMetaTags(tags))
    .replace('<div id="root"></div>', () => `<div id="root">${breadcrumbsHtml(tags)}${body}${discoveryHtml()}</div>`);
}
export function injectMetaTagsIntoHtml(html: string, requestPath: string): string {
  return injectPageHtml(html, resolvePageMeta(redirectPath(requestPath) || normalizePath(requestPath)).tags);
}
/** Must run before express.static: aliases and sitemap cannot be shadowed by old files. */
export function seoRouting(req: Request, res: Response, next: NextFunction): void {
  if (!['GET', 'HEAD'].includes(req.method)) return next();
  const route = normalizePath(req.path);
  if (route === '/sitemap.xml') {
    // The leaderboard pages are dated by their latest saved snapshot when the boards can be read.
    leaderboardLastmods().then(lastmods => {
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.type('application/xml').send(generateSitemap(lastmods));
    }).catch(next);
    return;
  }
  if (req.path.startsWith('/api/') || req.path.startsWith('/human-arc')) return next();
  const target = redirectPath(route);
  if (target || (route !== req.path && !path.extname(route))) {
    const query = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
    res.redirect(308, `${target || route}${query}`);
    return;
  }
  if (route === '/news/chen-takes-the-crown') {
    // Keep the dispatch lookup authoritative so an unpublished or rejected page cannot serve its HTML.
    const { status, tags } = resolvePageMeta(route);
    res.setHeader('Cache-Control', 'no-cache');
    if (status !== 200) {
      res.status(status).set('X-Robots-Tag', 'noindex, follow').type('html').send(
        `<!doctype html><html lang="en"><head><meta charset="utf-8">${generateMetaTags(tags)}</head><body>${tags.bodyHtml ?? ''}</body></html>`,
      );
      return;
    }
    res.sendFile(path.resolve('content/news/pages/chen-takes-the-crown.html'), error => {
      if (error) next(error);
    });
    return;
  }
  if (route === '/feedback') {
    res.setHeader('Cache-Control', 'no-cache');
    const publicRoot = process.env.NODE_ENV === 'development' ? 'client/public' : 'dist/public';
    res.sendFile(path.join(process.cwd(), publicRoot, 'reports/arc-prize-audit-2026-10-08/audit.html'), error => {
      if (error) next(error);
    });
    return;
  }
  next();
}
/** The built SPA shell served in production; resolved per request so the working directory decides. */
const builtIndexHtmlPath = () => path.join(process.cwd(), 'dist/public/index.html');
/**
 * Build the page middleware around an HTML shell. Production uses the built dist/public/index.html;
 * tests pass the source shell (client/index.html), which carries the same META_TAGS and root markers.
 */
export function createMetaTagInjector(indexHtmlPath: () => string = builtIndexHtmlPath) {
  return (req: Request, res: Response, next: NextFunction): Promise<void> => injectPage(req, res, next, indexHtmlPath);
}
export const metaTagInjector = createMetaTagInjector();
async function injectPage(req: Request, res: Response, next: NextFunction, indexHtmlPath: () => string): Promise<void> {
  if (!['GET', 'HEAD'].includes(req.method) || req.path === '/api' || req.path.startsWith('/api/')) return next();
  try {
  const resolved = await resolvePublicPageMeta(normalizePath(req.path));
  const { status } = resolved;
  // Match registered routes first: session/game identifiers may legitimately contain dots.
  // Missing scripts/images must never be answered with a successful HTML shell.
  if (status === 404 && /\.[a-z0-9]+$/i.test(req.path)) {
    res.status(404).set('X-Robots-Tag', 'noindex').type('text').send('Resource not found');
    return;
  }
    // Leaderboard pages carry the current top of their boards, so crawlers see fresh content.
    const tags = await withLiveStandings(normalizePath(req.path), resolved.tags);
    if ((req.get('host') || '').split(':')[0] === 'arc-explainer-staging.up.railway.app') tags.noindex = true;
    const html = await fs.readFile(indexHtmlPath(), 'utf8');
    res.status(status).set('Cache-Control', 'no-cache');
    if (tags.noindex) res.set('X-Robots-Tag', 'noindex, follow');
    res.type('html').send(injectPageHtml(html, tags));
  } catch (error) {
    // A broken build is a server error, not a generic successful page.
    next(error);
  }
}
