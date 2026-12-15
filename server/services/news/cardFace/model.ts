/**
 * Author: GPT-6 / Codex (reasoning effort not exposed); Claude Sonnet 5.5 Medium; Claude Opus 5.5; Claude Opus 5.5 Medium
 * 15-Dec-2026 (GPT-6 / Codex): distinguish preliminary private standings from credited results.
 * Date: 27-Nov-2026
 * 27-Nov-2026 (Claude Opus 5.5 Medium): tier words come from the shared tierTitle() ("EXPERT", "GRANDMASTER", never "KAGGLE
 *          EXPERT"; Novice and Contributor print no tier word, so the front says COMPETITOR); each contest also carries the
 *          entry's team name even for a solo entry (the reverse prints a team on every standings row) and its close time.
 * 14-Nov-2026 (Claude Opus 5.5): the after-close stamp says CLOSED (the lint bans the old word); stampWord() is the one
 *          stamp rule, shared with the render memo keys; seriesLabel prints the set name with its season only once.
 * 09-Nov-2026 (GPT-6 / Codex): verified story casts and per-contest team card evidence.
 * 09-Nov-2026 (GPT-6 / Codex): contest card evidence and regression checks.
 * PURPOSE: DATA -> VIEW MODEL for the TOPPS card design. Turns an enriched card (see sample-cards.json
 *          _doc) into exactly the strings and numbers the layout may print, and decides what is never
 *          printed. No coordinates, no colours beyond picking a tier style: those live in render.ts and
 *          kit.ts. Hard rules enforced here:
 *            - people are "competitor", the two co-founders are "competition sponsor", groups are "team";
 *            - the Kaggle tier ladder comes from data; a competitor with no tier gets the neutral style
 *              and no badge (never inferred, never defaulted to Novice);
 *            - null is never printed or replaced by a default; unknown cells are simply absent;
 *            - ONE as-of date (asOfDate) and a LIVE / FINAL stamp; the card's internal bookkeeping fields (the
 *              *Basis notes, whenLabel, rank.asOf) are never read;
 *            - RANK #n is printed without "of N" because contest fieldSize is null (fieldSizeHint is
 *              never printed as a size); the Kaggle overall rank keeps its real "of 225,021";
 *            - the series wordmark comes from data (series.name, else series.set); nothing says ARC or 2026.
 * SRP/DRY check: Pass. Pure functions, no I/O.
 *
 * CHANGELOG
 * 30-Oct-2026 v1 (Claude Sonnet 5.5 Medium): first version.
 * 30-Oct-2026 v2 (Claude Sonnet 5.5 Medium): production. Tier lookup is case-insensitive and table-driven (tiers.ts); contests carry a
 *          print tag (full contest name from data, " - " drawn as a dot), a solo flag and an entry line (SOLO ENTRY, never the
 *          competitor's own handle as a team); handleLine joins handle and platform with a clear gap; the peak column is a LIVE-only
 *          note; team size words are singular-aware (1 ACCOUNT); nothing else changed shape (fields are only added).
 * 30-Oct-2026 v3 (Claude Sonnet 5.5 Medium, review fixes): ONE team size everywhere (teamSize = every account on the card's roster,
 *          falling back to the lead contest's count); the member-medal total says how many members it covers (known / of) so a partial
 *          sum is never printed as the team's total; a competitor with no standings, medals, tier or career is labelled neutrally
 *          (PROFILE), not COMPETITOR; a contest whose close time has passed draws FINAL; the stamp date is the newest of the standings
 *          and the career read; a name in a script the bundled fonts cannot draw (Hangul, Thai, Arabic, Hebrew, Indic) prints as
 *          the @handle instead of empty boxes.
 */
import { TIERS, tierByName, type TierStyle } from './tiers';
import { tierTitle } from '../../../../shared/newsCollection';

export type Family = 'competitor' | 'sponsor' | 'team';
export interface ContestVM {
  short: string; full: string; team: string | null; size: number | null;
  /** the entry's team name as Kaggle lists it, kept for a solo entry too (where `team` is null) */
  teamName: string | null;
  /** when the contest stops taking entries (ISO), null when unknown */
  closesAt: string | null; rank: string | null; peak: string | null; score: string | null; subs: string | null; status: string;
  /** the contest as printed on a tag: its full name from data with " - " drawn as " · " ("ARC PRIZE 2026 · ARC-AGI-3"); falls back to the short name */
  tag: string;
  /** a solo entry: no team, flagged solo, a team of one, or a team named after the competitor */
  solo: boolean;
  /** The team or entry context printed below the competition name. */
  entryLine: string | null;
  standingLabel: string | null;
  provisionalMedal: 'gold' | 'silver' | 'bronze' | null;
}
export interface MedalsVM { gold: number; silver: number; bronze: number }
export interface CareerRowVM { name: string; place: string; of: string; top: string; medal: 'gold' | 'silver' | 'bronze' | null; team: string | null; year: number | null }
export interface VM {
  card: any; family: Family; T: TierStyle; tierName: string | null; hasBadge: boolean;
  name: string; handle: string | null; handlePlatform: string | null;
  typeLabel: string; tierLine: string | null;
  /** the tier as a full word for printing ("GRANDMASTER"), null when the card has no tier or one below Expert */
  tierWord: string | null;
  /** "@sorokin on Kaggle": handle and platform with a clear gap, null when there is no handle */
  handleLine: string | null;
  /** the peak column is only printed on LIVE cards (a final card's peak is history, not news) */
  showPeak: boolean;
  /** team size as printed: "7 ACCOUNTS", "1 ACCOUNT" */
  sizeLabel: string | null;
  wordmark: string; publisher: string | null; season: string;
  /** the wordmark with the season appended only when the wordmark does not already carry it ("ARC PRIZE 2026 · ARC-AGI-2") */
  seriesLabel: string;
  stamp: { word: StampWord; date: string } | null;
  contests: ContestVM[]; medals: MedalsVM | null;
  overall: { rank: string; outOf: string | null; best: string | null } | null;
  honour: string | null; bestFinish: string | null; bestFinishParts: { place: string; competition: string } | null;
  bio: string | null; facts: string[]; organisation: string | null; location: string | null; joined: number | null; kaggleName: string | null; role: string | null;
  roster: { name: string; tier: string | null; medals: MedalsVM | null; handle: string }[];
  rosterMedals: { totals: MedalsVM; known: number; of: number } | null;
  /** every account on the card (the roster, else the lead contest's count): the one team size printed everywhere */
  teamSize: number | null;
  /** a competitor card with no standing, medal, tier, rank or career: nothing is printed that claims otherwise */
  bare: boolean;
  career: { rows: CareerRowVM[]; completed: number; shown: number; complete: boolean; best: string | null } | null;
  pastTeams: string[]; sharedWith: string[];
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
/** "2026-10-29" -> "OCT 29" (the newsroom calendar day; no timezone maths on purpose). */
export const dayLabel = (iso: string | null | undefined) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso ?? '');
  return m ? `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}` : null;
};
/** "kaggle" -> "Kaggle", "x" -> "X". */
export const platformLabel = (p: unknown): string | null => typeof p !== 'string' || !p ? null : p.toLowerCase() === 'x' ? 'X' : p[0].toUpperCase() + p.slice(1);
export const num = (n: number) => n.toLocaleString('en-US');
export const ord = (n: number) => { const t = n % 100, s = t >= 11 && t <= 13 ? 'TH' : ['TH', 'ST', 'ND', 'RD'][n % 10 > 3 ? 0 : n % 10]; return `${num(n)}${s}`; };
/** Scripts the bundled faces cannot draw (they would print as empty boxes): Hangul, Hebrew, Arabic, Thai and the Indic blocks. */
const UNDRAWABLE = /[\u0590-\u06ff\u0700-\u0dff\u0e00-\u0e7f\u1100-\u11ff\u3130-\u318f\uac00-\ud7af\ufb1d-\ufdff\ufe70-\ufeff]/;
/** A name the fonts can draw: the name itself, else the account handle, else the name with the undrawable letters removed. */
export function printableName(name: string, handle: string | null | undefined): string {
  if (!UNDRAWABLE.test(name)) return name;
  if (handle && !UNDRAWABLE.test(handle)) return handle;
  return name.replace(new RegExp(UNDRAWABLE.source, 'g'), '').replace(/\s+/g, ' ').trim() || handle || name;
}
/** A set name followed by its season, unless the name already says the season ("ARC Prize 2026 — ARC-AGI-2" stays as is). */
export function seasonedName(name: string, season: string | number | null | undefined): string {
  const year = String(season ?? '').trim();
  return (year && !new RegExp(`(^|\\D)${year}(\\D|$)`).test(name) ? `${name} ${year}` : name).trim();
}
export type StampWord = 'LIVE' | 'CLOSED' | 'FINAL';
/**
 * The stamp of an enriched card at `now`. A deadline ends submissions, never awards a result: a cached reading after
 * every contest has closed is CLOSED until an explicit official-final result exists. Null when the card has no status.
 */
export function stampWord(card: any, now = Date.now()): StampWord | null {
  const contests: any[] = card?.contests ?? [];
  const allFinal = contests.length > 0 && contests.every(c => c.status === 'final');
  const allClosed = contests.length > 0 && contests.every(c => c.closesAt && Date.parse(c.closesAt) <= now);
  return allFinal || card?.status === 'final' ? 'FINAL' : card?.status === 'live' ? (allClosed ? 'CLOSED' : 'LIVE') : null;
}
const hash = (n: number | null | undefined) => (n == null ? null : `#${num(n)}`);
const nz = <T,>(v: T | null | undefined) => (v === undefined ? null : v);

function medalsOf(m: any): MedalsVM | null {
  return m && typeof m.gold === 'number' ? { gold: m.gold, silver: m.silver ?? 0, bronze: m.bronze ?? 0 } : null;
}

export function viewModel(card: any, opts: { tierOverride?: string | null; namesById?: Record<string, string>; now?: number } = {}): VM {
  const family: Family = card.kind === 'sponsor' ? 'sponsor' : card.kind === 'team' ? 'team' : 'competitor';
  // Tier: case-insensitive against the ladder table; an unknown non-null name warns once (tiers.ts) and draws the neutral card.
  const tierStyle = family === 'competitor' ? tierByName(opts.tierOverride !== undefined ? opts.tierOverride : card.tier) : null;
  const tierName: string | null = tierStyle?.key ?? null;
  const T = family === 'sponsor' ? TIERS.sponsor : family === 'team' ? TIERS.team : tierStyle ?? TIERS.none;
  const handleName: string = (card.handle?.name ?? '').toString();

  const contests: ContestVM[] = (card.contests ?? []).map((c: any) => {
    const teamName: string | null = c.team?.name ?? null, size: number | null = c.team?.size ?? null;
    const solo = family === 'competitor' && c.solo === true;
    const full: string = c.name ?? c.shortName ?? '';
    return {
    short: c.shortName ?? c.name, full, team: teamName, size, teamName: teamName ?? c.teamName ?? null, closesAt: c.closesAt ?? null,
    tag: String(full || c.shortName || '').replace(/\s+[-\u2013\u2014]\s+/g, ' \u00b7 '), solo,
    entryLine: family === 'team' ? (c.standingLabel ?? null) : c.status === 'observed' ? 'TEAM · SEE KAGGLE' : solo ? 'SOLO ENTRY' : teamName,
    standingLabel: c.standingLabel ?? null, provisionalMedal: c.status === 'preliminary' ? c.zone ?? null : null,
    rank: hash(c.rank), peak: hash(c.peakRank), score: typeof c.score === 'number' ? String(c.score) : null,
    subs: typeof c.submissions === 'number' ? num(c.submissions) : null, status: c.status,
  }; });
  const status = stampWord(card, opts.now ?? Date.now());
  const date = dayLabel(card.asOfDate);
  const stamp = family !== 'team' && status && date ? { word: status, date } : null;

  const roster = (card.roster ?? []).map((r: any) => ({ name: printableName(r.name ?? r.handle, r.handle), tier: tierByName(r.tier)?.key ?? null, medals: medalsOf(r.medals), handle: r.handle }));
  const withMedals = roster.filter((r: any) => r.medals);
  const rosterMedals = family === 'team' && withMedals.length
    ? { totals: withMedals.reduce((a: MedalsVM, r: any) => ({ gold: a.gold + r.medals.gold, silver: a.silver + r.medals.silver, bronze: a.bronze + r.medals.bronze }), { gold: 0, silver: 0, bronze: 0 }), known: withMedals.length, of: roster.length }
    : null;

  const bf = card.career?.bestFinish;
  const bestFinish = bf && bf.rank && bf.fieldSize ? `${ord(bf.rank)} of ${num(bf.fieldSize)} · ${bf.competition}` : null;
  const honour = card.honors?.[0]?.label ?? null;

  let career: VM['career'] = null;
  if (card.career && card.career.rows?.length) {
    const rows: CareerRowVM[] = card.career.rows.map((r: any) => ({
      name: r.competition, place: r.rank != null ? num(r.rank) : '', of: r.fieldSize != null ? num(r.fieldSize) : '',
      // Share of the field that finished ahead: a price-guide style "top %" column. Only when both numbers exist.
      top: r.rank != null && r.fieldSize ? `${Math.max(0.1, Math.round((r.rank / r.fieldSize) * 1000) / 10).toFixed(1)}%` : '',
      medal: r.medal ?? null, team: r.team ?? null, year: r.year ?? null,
    }));
    career = { rows, completed: card.career.completedListed ?? rows.length, shown: rows.length, complete: !!card.career.complete, best: bestFinish };
  }
  const sharedWith = (card.art?.sharedWith ?? []).map((id: string) => opts.namesById?.[id]).filter(Boolean) as string[];
  const teamSize: number | null = (card.roster?.length || card.contests?.[0]?.team?.size) ?? null;
  const bare = family === 'competitor' && !contests.length && !card.medals && !card.rank && !tierName && !card.career?.rows?.length && !(card.honors?.length);
  return {
    card, family, T, tierName, hasBadge: false,   // 05-Nov-2026 (Boss): no tier medallion (the "M" / team-size disc) on any card face; tier shows in the border colour and the tier word
    name: printableName(card.name, card.handle?.name), handle: card.handle?.name ? `@${card.handle.name}` : null, handlePlatform: card.handle?.platform ?? null,
    typeLabel: family === 'competitor' ? (bare ? 'PROFILE' : 'COMPETITOR') : family === 'sponsor' ? 'COMPETITION SPONSOR' : 'TEAM',
    // One tier wording everywhere (shared tierTitle): "EXPERT", never "KAGGLE EXPERT"; below Expert the line says COMPETITOR and
    // there is no separate tier word, so the front's sub strip prints COMPETITOR alone.
    tierLine: tierName ? tierTitle(tierName).toUpperCase() : null,
    tierWord: tierName && tierTitle(tierName) !== 'Competitor' ? tierTitle(tierName).toUpperCase() : null,
    handleLine: handleName ? `@${handleName}${platformLabel(card.handle?.platform) ? ` on ${platformLabel(card.handle?.platform)}` : ''}` : null,
    showPeak: status === 'LIVE',
    sizeLabel: family === 'team' && teamSize ? `${teamSize} ${teamSize === 1 ? 'ACCOUNT' : 'ACCOUNTS'}${contests.length > 1 ? ' ACROSS CONTESTS' : ''}` : null, teamSize: family === 'team' ? teamSize : null, bare,
    wordmark: card.series?.name ?? card.series?.set ?? '', publisher: card.series?.publisher ?? null, season: String(card.series?.season ?? ''),
    seriesLabel: seasonedName(card.series?.name ?? card.series?.set ?? '', card.series?.season),
    stamp, contests, medals: family === 'competitor' ? medalsOf(card.medals) : null,
    overall: card.rank?.current ? { rank: hash(card.rank.current)!, outOf: card.rank.outOf ? num(card.rank.outOf) : null, best: hash(card.rank.best) } : null,
    honour, bestFinish, bestFinishParts: bf && bf.rank && bf.fieldSize ? { place: `${ord(bf.rank)} OF ${num(bf.fieldSize)}`, competition: bf.competition } : null, bio: card.bio ?? null, facts: (card.facts ?? []).map((x: any) => x.text),
    organisation: card.organisation ?? null, location: card.location ?? null, joined: card.joinedYear ?? null,
    kaggleName: card.kaggleDisplayName ?? null, role: card.role ?? null, roster, rosterMedals, career,
    pastTeams: (card.pastTeams ?? []).map((p: any) => p.team), sharedWith,
  };
}
