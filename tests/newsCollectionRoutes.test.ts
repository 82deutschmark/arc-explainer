/**
 * Author: GPT-6 / Codex (reasoning effort not exposed); GPT-6 / Codex; Claude Opus 5.5; Claude Opus 5.5 Medium
 * Date: 07-Dec-2026
 * 07-Dec-2026 (GPT-6 / Codex): check the production newspaper's analytics beacon scope.
 * 27-Nov-2026 (Claude Opus 5.5 Medium): tier wording changed by design (Boss, 27-Nov-2026): cards and card pages say "Grandmaster",
 *          "Expert", "Competitor" with no "Kaggle" in front, so the expected strings drop it.
 * 14-Nov-2026 (Claude Opus 5.5): pages are served from the source shell, so the suite runs without a production build.
 *          Share addresses are computed with the collection, as the routes compute them (team cards print their teammates).
 * 09-Nov-2026 (GPT-6 / Codex): verify distinct contest card routes.
 * PURPOSE: Exercise shareable competitor/team pages, linked records, artwork-led social previews and front/back PNG downloads,
 *          missing-card metadata and the crawlable Cabinet through production middleware
 * without exposing source-generation prompts, private paths or held manuscripts.
 * SRP/DRY check: Pass — reuses the production Express route and seeded collection.
 */
import express from 'express';
import type { Server } from 'node:http';
import { get as httpGet } from 'node:http';
import sharp from 'sharp';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { mountNews } from '../server/routes/news';
import { resolveNewsMeta, newsSitemapEntries } from '../server/services/news/newsPresentation';
import { sourceShellMetaTagInjector } from './helpers/pageShell';
import { SITE_ORIGIN } from '../shared/seo';
import { getNewsCollection } from '../server/services/news/newsCollection';
import { collectionShareAlt, collectionSharePath } from '../shared/newsCollection';
let server: Server;
let origin: string;
beforeAll(async () => {
  const app = express(); mountNews(app);
  app.use(sourceShellMetaTagInjector);
  await new Promise<void>(resolve => { server = app.listen(0, '127.0.0.1', resolve); });
  const address = server.address();
  if (!address || typeof address === 'string') throw Error('No collection test server');
  origin = `http://127.0.0.1:${address.port}`;
});
afterAll(async () => { await new Promise<void>(resolve => server.close(() => resolve())); });

it('includes one analytics beacon on public Goose pages on the canonical host', async () => {
  const canonicalHost = new URL(SITE_ORIGIN).hostname;
  const beacon = 'https://static.cloudflareinsights.com/beacon.min.js';
  const cases = [
    { host: canonicalHost, path: '/news', status: 200, count: 1 },
    { host: canonicalHost, path: '/news/zero-arcade-surge', status: 200, count: 1 },
    { host: canonicalHost, path: '/news/archive/arc-prize-2026', status: 200, count: 1 },
    { host: canonicalHost, path: '/news/does-not-exist', status: 404, count: 0 },
    { host: canonicalHost, path: '/home', status: 200, count: 0 },
    { host: 'arc-explainer-staging.up.railway.app', path: '/news', status: 200, count: 0 },
  ];
  await Promise.all(cases.map(async ({ host, path, status, count }) => {
    const page = await new Promise<{ status?: number; html: string }>((resolve, reject) => {
      httpGet(`${origin}${path}`, { headers: { Host: host } }, response => {
        response.setEncoding('utf8');
        let html = '';
        response.on('data', chunk => { html += chunk; });
        response.on('end', () => resolve({ status: response.statusCode, html }));
        response.on('error', reject);
      }).on('error', reject);
    });
    expect(page.status, `${host}${path}`).toBe(status);
    expect(page.html.split(beacon).length - 1, `${host}${path}`).toBe(count);
  }));
});
it('serves individual and contest team cards independently of held article publication', async () => {
  const response = await fetch(`${origin}/api/news/cards`);
  expect(response.status).toBe(200);
  const text = await response.text();
  const data = JSON.parse(text);
  expect(data.cards.filter((card: { kind: string }) => card.kind === 'person').length).toBeGreaterThanOrEqual(65);
  expect(data.cards.filter((card: { kind: string }) => card.kind === 'team').length).toBeGreaterThanOrEqual(16);
  expect(text).not.toMatch(/\/Users\/|toolArguments|nativeToolArguments|feature-draft\.json/);
  for (const [contest, teamId] of [['arc-2', '16559402'], ['arc-3', '16534961']]) {
    const card = data.cards.find((card: { id: string }) => card.id === `team-domdolus-tolus-${contest}-2026`);
    expect(card.entries).toEqual([expect.objectContaining({ competition: contest, teamId })]);
    expect(card.honors).toEqual([]);
  }
});
it('provides the exact selected card, a real PNG and a missing-card response', async () => {
  const id = 'team-domdolus-tolus-arc-2-2026';
  const card = await (await fetch(`${origin}/api/news/cards/${id}`)).json();
  expect(card.id).toBe(id);
  const response = await fetch(`${origin}/api/news/cards/${id}/image.png`);
  expect(response.headers.get('content-type')).toContain('image/png');
  expect(response.headers.get('content-disposition')).toContain(id);
  const metadata = await sharp(Buffer.from(await response.arrayBuffer())).metadata();
  expect([metadata.width, metadata.height]).toEqual([750, 1050]);
  expect((await fetch(`${origin}/api/news/cards/unknown`)).status).toBe(404);
  expect((await fetch(`${origin}/api/news/cards/unknown/image.png`)).status).toBe(404);
}, 20_000);
it('downloads the competitor reverse separately and rejects unsupported card sides', async () => {
  const id = 'person-mark-barney-2026';
  const response = await fetch(`${origin}/api/news/cards/${id}/image.png?side=back`);
  expect(response.status).toBe(200);
  expect(response.headers.get('content-type')).toContain('image/png');
  expect(response.headers.get('content-disposition')).toContain(`${id}-back.png`);
  expect(await sharp(Buffer.from(await response.arrayBuffer())).metadata()).toMatchObject({ width: 750, height: 1050 });
  expect((await fetch(`${origin}/api/news/cards/${id}/image.png?side=invalid`)).status).toBe(400);
  expect((await fetch(`${origin}/api/news/cards/unknown/image.png?side=back`)).status).toBe(404);
}, 20_000);
it('publishes the Cabinet in initial HTML and sitemap with complete names and approved artwork', () => {
  const meta = resolveNewsMeta('/news/cards');
  expect(meta?.status).toBe(200);
  expect(meta?.tags.bodyHtml).toContain('ARC Prize');
  expect(meta?.tags.bodyHtml).toContain('復活の混テキスト');
  expect(meta?.tags.bodyHtml).toContain('2026-10-29-domdolus-tolus-avatar-v1-base.webp');
  expect(newsSitemapEntries().some(entry => entry.url.endsWith('/news/cards'))).toBe(true);
});

it('shares the team’s contest card with its own canonical page, preview and roster', async () => {
  const id = 'team-domdolus-tolus-arc-2-2026';
  const card = getNewsCollection().cards.find(item => item.id === id)!;
  const preview = `${SITE_ORIGIN}${collectionSharePath(card, getNewsCollection())}`;
  const response = await fetch(`${origin}/news/cards/${id}`);
  expect(response.status).toBe(200);
  const html = await response.text();
  expect(html).toContain(`<link rel="canonical" href="${SITE_ORIGIN}/news/cards/${id}"`);
  expect(html).toContain(`property="og:image" content="${preview}"`);
  expect(html).toContain(`name="twitter:image" content="${preview}"`);
  expect(html).toContain('name="twitter:card" content="summary_large_image"');
  expect(html).toContain('property="og:image:width" content="1200"');
  expect(html).toContain('property="og:image:height" content="630"');
  expect(html).toContain('Domdolus Tolus — ARC-AGI-2 card');
  expect(html).toContain('Standings at Kaggle');
  expect(html).toContain('/arc-prize-2026-arc-agi-2/leaderboard?teamId=16559402');
  expect(html).not.toMatch(/<article id="card-team-last-dance-2026"/);
  expect(html).not.toContain('content="noindex');
  expect(newsSitemapEntries().some(entry => entry.url === `${SITE_ORIGIN}/news/cards/${id}`)).toBe(true);
});
it('serves the actual team artwork preview inline at landscape size and refreshes stale versions', async () => {
  const card = getNewsCollection().cards.find(item => item.id === 'team-turducken-2026')!;
  const response = await fetch(`${origin}${collectionSharePath(card, getNewsCollection())}`);
  expect(response.status).toBe(200);
  expect(response.headers.get('content-type')).toContain('image/png');
  expect(response.headers.get('content-disposition')).toContain('inline');
  expect(response.headers.get('cache-control')).toContain('immutable');
  expect(await sharp(Buffer.from(await response.arrayBuffer())).metadata()).toMatchObject({ width: 1200, height: 630 });
  const stale = await fetch(`${origin}/api/news/cards/${card.id}/share.png?v=old`, { redirect: 'manual' });
  expect(stale.status).toBe(302);
  expect(stale.headers.get('location')).toBe(collectionSharePath(card, getNewsCollection()));
  expect((await fetch(`${origin}/api/news/cards/unknown/share.png`)).status).toBe(404);
}, 20_000);
it('competitor links use that competitor’s portrait preview and sourced career description', async () => {
  const card = getNewsCollection().cards.find(item => item.id === 'person-son-pham-2026')!;
  const response = await fetch(`${origin}${card.cardUrl}`);
  const html = await response.text();
  expect(response.status).toBe(200);
  expect(html).toContain('Son Pham — Expert card');
  expect(html).toContain(`property="og:image" content="${SITE_ORIGIN}${collectionSharePath(card, getNewsCollection())}"`);
  expect(html).toContain(`name="twitter:image" content="${SITE_ORIGIN}${collectionSharePath(card, getNewsCollection())}"`);
  expect(html).toContain(collectionShareAlt(card).replaceAll('&', '&amp;').replaceAll('"', '&quot;'));
  expect(html).toContain('Competitions Expert');
  const preview = await fetch(`${origin}${collectionSharePath(card, getNewsCollection())}`);
  expect(await sharp(Buffer.from(await preview.arrayBuffer())).metadata()).toMatchObject({ width: 1200, height: 630 });
}, 20_000);
it('shares competitor history and links current and earlier teams to their cards', async () => {
  const id = 'person-mark-barney-2026';
  const response = await fetch(`${origin}/news/cards/${id}`);
  expect(response.status).toBe(200);
  const html = await response.text();
  expect(html).toContain('Mark Barney — Competitor card');
  expect(html).toContain('<h3>Teams</h3>');
  expect(html).toContain('Completed Kaggle competitions');
  expect(html).toContain('href="/news/cards/team-turducken-2026"');
  expect(html).toContain('href="/news/cards/team-arc-mutants-2026"');
  const card = getNewsCollection().cards.find(item => item.id === id)!;
  for (const team of card.teamHistory) {
    expect(html).toContain(`href="${team.cardUrl ?? team.profileUrl}"`);
    if (team.status === 'previous') expect(html).toContain('earlier team');
  }
  expect(html).toContain(`property="og:url" content="${SITE_ORIGIN}/news/cards/${id}"`);
});
it('returns an explicit unindexed 404 for an unknown share card', async () => {
  const response = await fetch(`${origin}/news/cards/unknown`);
  expect(response.status).toBe(404);
  expect(response.headers.get('x-robots-tag')).toContain('noindex');
  const html = await response.text();
  expect(html).toContain('Card not found');
  expect(html).toContain('href="/news/cards"');
  expect(resolveNewsMeta('/news/cards/unknown')?.tags.noindex).toBe(true);
});

it('opens the newspaper at the proposed hostname without changing the ARC front door', async () => {
  const alias = await new Promise<{ status: number; location?: string }>((resolve, reject) => {
    httpGet(`${origin}/?from=alias`, { headers: { Host: 'goose.markbarney.net' } }, response => {
      response.resume(); resolve({ status: response.statusCode!, location: response.headers.location });
    }).on('error', reject);
  });
  expect(alias.status).toBe(302); expect(alias.location).toBe('/news?from=alias');
  const ordinary = await fetch(`${origin}/`, { redirect: 'manual' });
  expect(ordinary.headers.get('location')).not.toBe('/news');
});
it('serves only the named licensed newspaper fonts', async () => {
  const font = await fetch(`${origin}/api/news/fonts/AlfaSlabOne-Regular.ttf`);
  expect(font.status).toBe(200); expect((await font.arrayBuffer()).byteLength).toBeGreaterThan(90000);
  expect((await fetch(`${origin}/api/news/fonts/%2e%2e%2fpackage.json`)).status).toBe(404);
});
