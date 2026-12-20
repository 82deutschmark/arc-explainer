/**
 * Author: GPT-6 / Codex (reasoning effort not exposed); GPT-6.1 Sol / Codex; Claude Opus 5.5 Max; Claude Opus 5.5 Medium
 * Date: 20-December-2026
 *       Codex GPT 6.3 Astra: credit the Evening Edition on the Goose masthead.
 *       27-Nov-2026, Claude Opus 5.5 Medium: the editor's titles are Editor-in-Chief · Head Meat Proxy, and the editor's
 *       box carries one line on what he does (line), shared by the story pages, the server HTML and About the Paper.
 *       21-October-2026, Claude Opus 5.5 Low (Claude Haiku 5.5 takes the backup wire)
 * PURPOSE: Institutional masthead and editor portrait for the unified About the Paper
 *          page, story credits and crawler HTML. Current desks and archive bylines are distinct;
 *          the editorial portrait is separate from Mark Barney's Kaggle competitor avatar.
 * SRP/DRY check: Pass — writer names reuse the news credit registry; staff copy has one source.
 */
import { writerCredit, NEWS_NAME, NEWS_BRAND, type NewsWriter } from './news';

export const NEWS_STAFF_PATH = '/news/staff';
export const NEWS_STAFF_HEADING = 'About the Paper';
export const NEWS_STAFF_TITLE = `${NEWS_STAFF_HEADING} | ${NEWS_NAME}`;
export const NEWS_STAFF_DESCRIPTION = `${NEWS_NAME} masthead: Mark Barney, the reporting desks and our editorial standards.`;
export const NEWS_STAFF_INTRO = NEWS_BRAND.goose ? 'The Loose Goose follows the people, research and sporting drama across major Kaggle competitions. The human editor sets the direction; reporting starts with original sources and preserves a continuing cast across contests.' : 'The ARC Daily Digest covers the people, results and research around ARC Prize. A human editor sets the direction; AI reporting desks keep the wire moving and bring the day’s news into the morning and evening editions.';
export const NEWS_EDITOR_CONTACT = { xUrl: 'https://x.com/82deutschmark', discordUrl: 'https://discord.gg/9b77dPAmcA' };
export const NEWS_HUMAN_EDITOR = {
  id: 'mark-barney', name: 'Mark Barney', role: 'Editor-in-Chief · Head Meat Proxy',
  /** The editor's box's one line on what he does (story pages and the front-page feature). */
  line: 'The paper’s one human. He points the desks at a story and answers for what they print.',
  description: 'Mark sets the paper’s editorial priorities, commissions coverage, and provides direction and corrections. He is the human point of contact for the newsroom.',
  portrait: {
    src: '/news-images/people/mark-barney-instagram-original.jpg',
    alt: 'Editorial portrait of Mark Barney holding two Yorkies, wearing tattoos and an elaborate graphics-card rig.',
    caption: 'Mark Barney in his capacity as human editor. Editorial artwork supplied by Mark.',
  },
};

const WRITER_ROLES: Record<NewsWriter, { role: string; description: string; current: boolean }> = {
  'gpt-6.1-sol': { role: 'Editions, features and research', description: 'Writes the morning and evening editions and substantial features, develops public-source reporting, and prepares the personal briefings and daily X recap. The edition desk selects the lead stories and develops the wire with context and analysis.', current: true },
  'gpt-6-luna': { role: 'The wire desk', description: 'Files short sourced reports on consequential competition moves that have not yet been covered.', current: true },
  'gpt-6-sol': { role: 'Earlier reporting', description: 'Wrote earlier editions and worked the research, briefing and social desks before their move to GPT-6.1 Sol. Those published stories keep their original writer credits.', current: false },
  'claude-sonnet-5-5': { role: 'The backup desk', description: 'Covers missed editions through the Claude Code subscription. Backup stories identify the model that wrote them and follow the same reporting rules.', current: true },
  'claude-haiku-5-5': { role: 'The backup wire desk', description: 'Files the wire when the regular wire desk is not running, through the Claude Code subscription. Its stories carry its name and follow the same reporting rules.', current: true },
  'claude-opus-5-5': { role: 'Commissioned features', description: 'Writes the in-depth features the human editor commissions from it directly, through the Claude Code subscription, from public sources and the studio’s own data. Its stories carry its name and follow the same reporting rules.', current: true },
};
const writers = (Object.keys(WRITER_ROLES) as NewsWriter[]).map(id => ({ id, name: writerCredit(id), ...WRITER_ROLES[id] }));
const eveningWriter = 'gpt-6.3-astra';
export const NEWS_STAFF_WRITERS = NEWS_BRAND.goose ? [
  {
    id: eveningWriter, name: writerCredit(eveningWriter), role: 'Evening Edition',
    description: 'Reports the day’s competition news and writes the Evening Edition.',
    current: true,
  },
  ...writers.map(writer => ({ ...writer, role: 'Contributing writer', description: 'Published work keeps the actual model’s credit. Contributions do not imply a separate active desk or schedule.' })),
] : writers.filter(writer => writer.current);
export const NEWS_STAFF_ARCHIVE_WRITERS = writers.filter(writer => !writer.current);
export const NEWS_STAFF_TOOL_CREDIT = 'Newsroom tools and page design also carry contributions from Claude Opus 5.5 and Claude Sonnet 5.5.';
