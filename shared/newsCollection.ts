/**
 * Author: GPT-6 / Codex; GPT-6.1 Sol / Codex; Claude Sonnet 5.5; Claude Opus 5.5; Claude Opus 5.5 Medium
 * 15-Dec-2026 (GPT-6 / Codex): distinguish preliminary private standings from credited results.
 * Date: 15-December-2026
 * GPT-6 / Codex: version 17 refreshes cards and thumbnails for the final portrait design.
 * 27-Nov-2026 (Claude Opus 5.5 Medium, card back): tierTitle() is the one tier wording for cards and card pages (Expert, Master,
 *          Grandmaster; Competitor below Expert; never "Kaggle" in front); collectionRoleLabel uses it. RENDER_VERSION 16.
 * 27-Nov-2026 (Claude Opus 5.5 Medium, card rule): cards carry issuedAt; selectedStoryCards gave way to shared/storyCast.ts.
 * 27-Nov-2026 (Claude Opus 5.5 Medium): RENDER_VERSION 15 for the redrawn top band (pennant cut to its words, stamp label).
 * 25-Nov-2026 (GPT-6 / Codex): resolve the same selected story card faces for the client and initial HTML.
 * 16-Nov-2026 (GPT-6 / Codex): expose whether a bare profile has a real portrait for the catalog.
 * 14-Nov-2026 (Claude Opus 5.5, card faces): RENDER_VERSION 12; collectionShareVersion also covers what a card prints about
 *          other cards (teammates' tiers and medals, shared-art names, its set's tier count) when given the collection, and
 *          the stamp phase (every contest closed or not); a standing that is not final reads "Snapshot", not the banned word.
 * 14-Nov-2026 (Claude Opus 5.5): optional art.focusX for full-bleed crops; RENDER_VERSION 11 for centred fronts.
 * 14-Nov-2026 (Claude Opus 5.5): cardForPerson picks a person's set card for a contest; career profileUrl may be null.
 * 09-Nov-2026: Tufa cast and card correction by GPT-6.1 Sol / Codex (effort inherited).
 * 09-Nov-2026 (GPT-6 / Codex): verified story casts and per-contest team card evidence.
 * 09-Nov-2026 (GPT-6 / Codex): contest card evidence and regression checks.
 * 25-Nov-2026 (GPT-6 / Codex): version 13 for the medal-first competitor reverse.
 * PURPOSE: Permanent ARC Daily collectible identities, dated public statistics and separately
 * sourced official results, linked player/team cards, dated membership history and shared
 * search/social-preview wording and artwork-aware image versions. Clean
 * artwork is independent of every programmatically drawn label.
 * CHANGELOG 30-Oct-2026 (Claude Sonnet 5.5 Medium, review fixes): every card carries setKey, a fingerprint of what its picture depends on
 *   beyond the card itself (set size, tier counts, series rows, career extras), so a card's image address changes when the set does.
 * CHANGELOG 30-Oct-2026 (Claude Sonnet 5.5 Low): RENDER_VERSION (was a private share-design number) is exported and mixed into every card image address.
 * SRP/DRY check: Pass — reuses news identities and competition slugs; no medal inference.
 */
import { z } from 'zod';
import { KAGGLE_COMPETITIONS, competitionRegistered } from './kaggleCompetitions';
import { competitionName, NEWS_NAME, type CompetitorFact, type NewsCompetition } from './news';
import { cardFrameRepair } from './cardFrameRepair';

const id = z.string().regex(/^[a-z0-9][a-z0-9-]{0,99}$/);
const stamp = z.string().datetime({ offset: true });
const competition = z.string().refine(competitionRegistered, 'Competition is not in the publication directory');
const entry = z.object({ competition, competitionId: z.string(), teamId: z.string().regex(/^\d+$/) }).strict()
  .refine(value => value.competitionId === KAGGLE_COMPETITIONS[value.competition]?.slug, 'Competition identity mismatch');
export const collectionArtSchema = z.object({
  src: z.string().regex(/^\/news-images\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(?:webp|png|jpg|jpeg)$/),
  alt: z.string().min(1), credit: z.string().min(1), artworkId: id.optional(), commissionedAt: stamp.optional(),
  framing: z.literal('upper-body').optional(),
  // Horizontal point to keep centred when a full-bleed front crops the art: 0 = left edge, 1 = right edge.
  // Omit for the middle; set it only for a source whose subject genuinely stands to one side.
  focusX: z.number().min(0).max(1).optional(),
}).strict();
export const cardDefinitionSchema = z.object({
  id, kind: z.enum(['person', 'team']), name: z.string().min(1),
  season: z.string().regex(/^\d{4}$/), issuedAt: stamp, personId: id.optional(),
  setId: id.optional(), previousTeamCardId: id.optional(),
  entries: z.array(entry), art: collectionArtSchema.optional(), backArt: collectionArtSchema.optional(), artNotes: z.array(z.string()),
  // A shared historical team picture can remain in the archive without becoming an individual front.
  artFallback: z.literal('none').optional(),
  description: z.string().optional(), biography: z.string().min(1).max(1000).optional(),
}).strict()
  .refine(card => card.kind === 'person' ? !!card.personId : !card.personId && card.entries.length > 0, 'Card subject is incomplete')
  .refine(card => !card.previousTeamCardId || (card.kind === 'team' && card.entries.length === 1 && card.previousTeamCardId !== card.id), 'Only a separate contest team card can replace a shared team card');
export const cardSnapshotSchema = z.object({
  competition, competitionId: z.string(), teamId: z.string().regex(/^\d+$/),
  observedAt: stamp, teamName: z.string(), rank: z.number().int().positive(), score: z.number().finite(),
  submissions: z.number().int().nonnegative(), members: z.array(z.string()), sourceUrl: z.string().url(),
}).strict().refine(value => value.competitionId === KAGGLE_COMPETITIONS[value.competition]?.slug, 'Snapshot competition identity mismatch');
export const cardRegistrySchema = z.object({
  version: z.literal(1), season: z.string().regex(/^\d{4}$/), commissionedBy: z.literal('Mark Barney'),
  commissionedAt: stamp, updatedAt: stamp, excludedPersonIds: z.array(id).optional(), cards: z.array(cardDefinitionSchema), snapshots: z.array(cardSnapshotSchema),
}).strict().superRefine((registry, context) => {
  if (registry.cards.some(card => card.personId && registry.excludedPersonIds?.includes(card.personId)))
    context.addIssue({ code: 'custom', message: 'Excluded person cannot have a current card' });
  for (const field of ['id'] as const) if (new Set(registry.cards.map(card => card[field])).size !== registry.cards.length)
    context.addIssue({ code: 'custom', message: `Duplicate card ${field}` });
  // Card issue years and competition slugs are independent: contests can span
  // years, and a person can hold cards linked to several verified competitions.
  // Imported legacy sets retain their explicit recorded season contract. New
  // named sets can carry earlier history without rewriting the older issued card.
  if (registry.cards.some(card => !card.setId && card.entries.some(row => KAGGLE_COMPETITIONS[row.competition]?.season && KAGGLE_COMPETITIONS[row.competition].season !== card.season))
    || registry.snapshots.some(row => KAGGLE_COMPETITIONS[row.competition]?.season && KAGGLE_COMPETITIONS[row.competition].season !== registry.season))
    context.addIssue({ code: 'custom', message: 'Card season does not match its recorded competition season' });
  const keys = registry.snapshots.map(row => `${row.competitionId}:${row.teamId}`);
  if (new Set(keys).size !== keys.length) context.addIssue({ code: 'custom', message: 'Duplicate statistics snapshot' });
});
const medalSchema = z.enum(['gold', 'silver', 'bronze']);
/** Private standings have an explicit verification state. A provisional icon cannot credit a career medal. */
export const finalCardResultSchema = z.object({
  id, season: z.string().regex(/^\d{4}$/), competition, competitionId: z.string(), teamId: z.string().regex(/^\d+$/),
  status: z.enum(['official-final', 'private-preliminary']), rank: z.number().int().positive(), score: z.number().finite().nullable(),
  medal: medalSchema.nullable(), provisionalMedal: medalSchema.optional(),
  awards: z.array(z.object({ label: z.string().min(1), kind: z.enum(['arc-prize', 'competition-prize']) }).strict()),
  creditedHandles: z.array(z.string()).min(1), confirmedAt: stamp, sourceUrl: z.string().url(), sourceTitle: z.string().min(1),
  supersedesId: id.optional(),
}).strict().superRefine((result, context) => {
  const url = new URL(result.sourceUrl);
  if (result.status === 'private-preliminary') {
    if (result.medal || result.awards.length || !['www.kaggle.com', 'kaggle.com'].includes(url.hostname)
      || url.pathname.toLowerCase().replace(/\/$/, '') !== '/competitions/' + result.competitionId.toLowerCase() + '/leaderboard')
      context.addIssue({ code: 'custom', message: 'A preliminary standing needs the Kaggle board and cannot award medals or prizes' });
  } else if (result.provisionalMedal) {
    context.addIssue({ code: 'custom', message: 'A final result cannot have a pending medal' });
  }
  const known = KAGGLE_COMPETITIONS[result.competition];
  const official = new Set(['kaggle.com', 'www.kaggle.com', ...(known?.officialHosts ?? [])]);
  if (known?.slug.startsWith('arc-prize-')) { official.add('arcprize.org'); official.add('www.arcprize.org'); }
  if (url.protocol !== 'https:' || !official.has(url.hostname))
    context.addIssue({ code: 'custom', message: 'Final result needs a verified official competition source' });
  if (result.competitionId !== known?.slug)
    context.addIssue({ code: 'custom', message: 'Final competition identity mismatch' });
  if (known?.season && result.season !== known.season)
    context.addIssue({ code: 'custom', message: 'Final season does not match competition' });
  if (Date.parse(result.confirmedAt) > Date.now()) context.addIssue({ code: 'custom', message: 'Cannot confirm a future result' });
  if (new Set(result.creditedHandles).size !== result.creditedHandles.length)
    context.addIssue({ code: 'custom', message: 'Duplicate credited recipient' });
});
export type CardDefinition = z.infer<typeof cardDefinitionSchema>;
export type CardRegistry = z.infer<typeof cardRegistrySchema>;
export type CardSnapshot = z.infer<typeof cardSnapshotSchema>;
export type FinalCardResult = z.infer<typeof finalCardResultSchema>;
export type CollectionArt = z.infer<typeof collectionArtSchema>;
export interface CollectionHonor {
  label: string; kind: 'arc-prize' | 'competition-prize' | 'kaggle-medal'; competition: NewsCompetition; season: string;
  sourceUrl: string; sourceTitle: string; scope: 'team' | 'individual';
}
/** Saved board context (content/news/board-history.json, built from the edition evidence): team counts, medal-band cut scores, best ranks. */
export const boardHistorySchema = z.object({
  version: z.literal(1),
  boards: z.record(z.array(z.object({ t: stamp, teams: z.number().int().positive(), gold: z.number().optional(), silver: z.number().optional(), bronze: z.number().optional(), top: z.number().optional() }).strict())),
  peaks: z.record(z.object({ rank: z.number().int().positive(), at: stamp }).strict()),
}).strict();
export type BoardHistory = z.infer<typeof boardHistorySchema>;
export interface CollectionEntry {
  competition: NewsCompetition; competitionId: string; teamId: string; teamName: string;
  observedAt: string | null; rank: number | null; score: number | null; submissions: number | null;
  /** Teams on the board within the hour of the saved standing, so a rank can read "#8 of 4,983". Null when no board was saved near it. */
  fieldSize: number | null;
  /** The team's best rank so far when it was better than today's. */
  peakRank: number | null;
  /** The medal band today's score sits in on the saved board: provisional until the private results. */
  zone: 'gold' | 'silver' | 'bronze' | null;
  sourceUrl?: string; cardUrl?: string; profileUrl: string;
  members: { handle: string; name: string; personId?: string; cardUrl?: string }[]; status: 'public' | 'preliminary' | 'final' | 'unavailable';
}
/** Positive roster observations, with an explicit uncertain state for stale membership. */
export interface CollectionTeamHistory {
  competition: NewsCompetition; competitionId: string; season: string; teamId: string; teamName: string;
  memberHandle: string; firstObservedAt: string; lastObservedAt: string; sourceUrl: string; sourceTitle: string;
  status: 'current' | 'previous' | 'last-observed'; cardUrl?: string; profileUrl: string;
}
/** Kaggle's own Competitions ladder, lowest first. A competitor's tier earns the card's border and badge. */
export const KAGGLE_TIERS = ['Novice', 'Contributor', 'Expert', 'Master', 'Grandmaster'] as const;
export type KaggleTier = typeof KAGGLE_TIERS[number];
/** One person's Kaggle career as the card back prints it (content/news/careers.json, built from verified evidence). */
export const careerSchema = z.object({
  // Null for a person with no Kaggle account: there is no profile to link (14-Nov-2026, was "kaggle.com/None").
  checkedAt: stamp, profileUrl: z.string().url().nullable(), tier: z.enum(KAGGLE_TIERS).nullable(),
  medals: z.object({ gold: z.number().int().nonnegative(), silver: z.number().int().nonnegative(), bronze: z.number().int().nonnegative() }).strict().nullable(),
  rank: z.object({ current: z.number().int().positive().nullable(), outOf: z.number().int().positive().nullable(), best: z.number().int().positive().nullable() }).strict().nullable(),
  joinedYear: z.number().int().nullable(), organisation: z.string().nullable(), location: z.string().nullable(),
  rows: z.array(z.object({ year: z.number().int().nullable(), competition: z.string().min(1), competitionUrl: z.string().url(), team: z.string().nullable(),
    rank: z.number().int().positive(), fieldSize: z.number().int().positive(), medal: medalSchema.nullable() }).strict()),
}).strict();
export const careersFileSchema = z.object({ version: z.literal(1), careers: z.record(careerSchema) }).strict();
export type CollectionCareer = z.infer<typeof careerSchema>;
/** An earlier card or award card we already hold for this subject (a Hall of Fame card), kept as it was issued. */
export interface CollectionPastCard {
  season: string | null; label: string; imageSrc: string | null; imageAlt: string;
  /** The card's permanent place on the Hall of Fame page, with its #contributor anchor. */
  hallOfFameUrl: string; sourceUrl: string; sourceTitle: string;
}
/** A Digest story that names or covers this subject. */
export interface CollectionStory {
  id: string; kind: 'edition' | 'wire'; headline: string; url: string; publishedAt: string; competition: NewsCompetition;
}
export interface CollectionCard {
  id: string; kind: 'person' | 'team'; name: string; season: string; profileUrl: string; cardUrl: string;
  setId?: string;
  /** When the card was issued, from the registry; stories show a person's newest card first. */
  issuedAt?: string;
  /** The former shared URL when a team now has separate contest cards. */
  previousTeamCardId?: string;
  /** Authored wiki card copy, separate from the newsroom briefing. */
  biography?: string;
  /** What the card is: a Kaggle competitor, a competition sponsor, or a team. Nobody is a "player". */
  role: 'competitor' | 'sponsor' | 'team';
  personId?: string; art: CollectionArt | null; backArt?: CollectionArt; description: string; highlights: CompetitorFact[];
  accounts: { label: string; url: string }[]; entries: CollectionEntry[]; honors: CollectionHonor[]; artNotes: string[];
  teamHistory: CollectionTeamHistory[];
  /** Every earlier card we already have for them, so nothing we made stays unlinked. */
  pastCards: CollectionPastCard[];
  /** The newest Digest stories about them. */
  stories: CollectionStory[];
  /** Verified Kaggle career: tier, medals, rank and completed competitions. Null for teams, sponsors and people without evidence. */
  career: CollectionCareer | null;
  /** Fingerprint of the set-level inputs the card's picture uses (card count, tier counts, series rows, career extras). Part of the image address. */
  setKey?: string;
  /** Server-checked visibility of otherwise bare profile faces in the catalog. */
  catalogVisible?: boolean;
}
/** A set kept from an earlier season: last year's ARC Hall of Fame cards, every one preserved as it was issued. */
export const hallOfFameSchema = z.object({
  version: z.literal(1),
  series: z.object({ id: id, name: z.string().min(1), title: z.string().min(1), season: z.string().regex(/^\d{4}$/), page: z.string().url(), fetchedAt: stamp }).strict(),
  cards: z.array(z.object({
    id: z.number().int(), path: z.string().regex(/^\/hall-of-fame#contributor-\d+$/), name: z.string().min(1), handle: z.string().nullable(), year: z.number().int().nullable(),
    category: z.string().min(1), achievement: z.string().nullable(), score: z.string().nullable(), rank: z.number().int().nullable(), team: z.string().nullable(),
    affiliation: z.string().nullable(), images: z.array(z.string()),
  }).strict()),
}).strict();
export type HallOfFameFile = z.infer<typeof hallOfFameSchema>;
export type CollectionArchiveCard = HallOfFameFile['cards'][number] & {
  /** This year's Cabinet cards of the same people, so an old card links forward to the new one. */
  cardUrls: { name: string; url: string }[];
};
export interface CollectionArchive { series: HallOfFameFile['series']; cards: CollectionArchiveCard[] }
export interface NewsCollection {
  season: string; commissionedBy: string; commissionedAt: string; updatedAt: string; cards: CollectionCard[];
  /** Competition editions share a continuing person identity; old issued cards stay addressable. */
  sets?: { id: string; name: string; season: string; competitionIds: string[] }[];
  /** Earlier sets we keep and show (the 2025 Hall of Fame), or null when none is on file. */
  archive: CollectionArchive | null;
}
export const CARD_CABINET_PATH = '/news/cards';
export const collectionCardPath = (cardId: string) => `${CARD_CABINET_PATH}/${encodeURIComponent(cardId)}`;

export const COLLECTION_SHARE_WIDTH = 1200;
export const COLLECTION_SHARE_HEIGHT = 630;
/**
 * Bump when ANY card image changes look (front, back, thumbnail or the landscape share preview). It is mixed into
 * collectionShareVersion, so every image address changes with it and browsers and link-preview crawlers refetch.
 * Original art paths are immutable. 2 = the Topps-style 2026 set (30-Oct-2026).
 */
export const RENDER_VERSION = 18;  // Distinguish a private lead from an awarded medal.
/** The lowest Competitions tier a card names: below it a person is simply a competitor. */
const TITLED_FROM = KAGGLE_TIERS.indexOf('Expert');
/**
 * How a card or card page names a person's tier (Boss, 27-Nov-2026): "Expert", "Master", "Grandmaster", never with "Kaggle"
 * in front; Novice, Contributor or no tier is plain "Competitor". The saved career holds the Competitions tier only, so the
 * Double / Triple / Quadruple Grandmaster titles (Grandmaster in several categories) need per-category tiers on file first.
 */
export function tierTitle(tier: string | null | undefined): string {
  const index = KAGGLE_TIERS.findIndex(name => name.toLowerCase() === (tier ?? '').toLowerCase());
  return index >= TITLED_FROM ? KAGGLE_TIERS[index] : 'Competitor';
}
/** Who a card is: "Grandmaster", "Expert", "Competitor", "Competition sponsor", "Team". Never "player". */
export function collectionRoleLabel(card: Pick<CollectionCard, 'role' | 'career'>): string {
  if (card.role === 'team') return 'Team';
  if (card.role === 'sponsor') return 'Competition sponsor';
  return tierTitle(card.career?.tier);
}
/** The entry to lead with: an official final result, else the best public rank. */
export function collectionLeadEntry(card: Pick<CollectionCard, 'entries'>): CollectionEntry | undefined {
  const ranked = card.entries.filter(entry => entry.status !== 'unavailable' && entry.rank != null);
  return ranked.find(entry => entry.status === 'final') ?? [...ranked].sort((a, b) => a.rank! - b.rank!)[0] ?? card.entries[0];
}
const standingDate = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });
/** Each label describes the evidence behind one contest's numbers. */
export function collectionStandingLabel(entry: Pick<CollectionEntry, 'status' | 'observedAt'>): string {
  if (entry.status === 'unavailable') return 'Standings at Kaggle';
  // Card faces print this label and their lint bans the word "public": a dated reading that is not final is a snapshot.
  const basis = entry.status === 'final' ? 'Final result' : entry.status === 'preliminary' ? 'Preliminary' : 'Snapshot';
  const time = Date.parse(entry.observedAt ?? '');
  return Number.isFinite(time) ? `${basis} · ${standingDate.format(time)} UTC` : basis;
}
const ordinalWord = (n: number) => {
  const suffix = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th';
  return `${n.toLocaleString('en-US')}${suffix}`;
};
/**
 * Why this person or team has a card at all: a card is earned by achieving something in a competition, so the card says what.
 * An honor first, then a Hall of Fame card, then where they stand now.
 */
export function collectionEarnedLine(card: CollectionCard): string | null {
  const honor = card.honors[0];
  if (honor) return `${honor.season} ${honor.label}`;
  if (card.pastCards[0]) return card.pastCards[0].label;
  const lead = collectionLeadEntry(card);
  return lead && lead.status !== 'unavailable' && lead.rank != null ? `${ordinalWord(lead.rank)} in ${competitionName(lead.competition)}${card.kind === 'person' ? ` with ${lead.teamName}` : ''}` : null;
}
/**
 * The one card to show for a person (14-Nov-2026, Claude Opus 5.5). In a contest's context (a team page, a story) the card
 * from a set issued for that contest leads; otherwise their general card (no set, or a set with no contest scope); otherwise
 * any card of theirs. `sets` comes from the same NewsCollection; without it only cards with no set count as general.
 */
export function cardForPerson(cards: CollectionCard[], personId: string, competition?: string | null, sets: NewsCollection['sets'] = []): CollectionCard | undefined {
  const own = cards.filter(card => card.kind === 'person' && card.personId === personId);
  if (own.length < 2) return own[0];
  const scope = (card: CollectionCard) => card.setId ? sets.find(set => set.id === card.setId)?.competitionIds : [];
  const slug = competition ? KAGGLE_COMPETITIONS[competition]?.slug : undefined;
  return (slug ? own.find(card => scope(card)?.includes(slug)) : undefined) ?? own.find(card => scope(card)?.length === 0) ?? own[0];
}
export const collectionTeamCompetition = (card: CollectionCard) =>
  card.kind === 'team' && card.entries.length === 1 ? competitionName(card.entries[0].competition) : null;
export const splitTeamCards = (cards: CollectionCard[], previousId: string) =>
  cards.filter(card => card.previousTeamCardId === previousId);
export const collectionTitle = (card: CollectionCard) =>
  `${card.name} — ${collectionTeamCompetition(card) ?? collectionRoleLabel(card)} card | ${NEWS_NAME}`;
export { collectionTitle as collectionCardTitle };
export function collectionCardDescription(card: CollectionCard): string {
  const lead = collectionLeadEntry(card);
  const contests = [...new Set(card.entries.map(entry => competitionName(entry.competition)))].join(' and ');
  if (card.kind === 'team') {
    return `${card.name}, a ${card.season} Kaggle team card: ${lead?.rank != null ? `ranked ${ordinalWord(lead.rank)} in ${competitionName(lead.competition)}` : `entered in ${contests || 'the competition'}`}, with its roster, results and the Digest stories about it.`;
  }
  const medals = card.career?.medals;
  const parts = [
    `${collectionRoleLabel(card)}${card.career?.organisation ? ` at ${card.career.organisation}` : ''}`,
    medals && medals.gold + medals.silver + medals.bronze ? `${medals.gold} gold, ${medals.silver} silver and ${medals.bronze} bronze Kaggle competition medals` : null,
    lead?.rank != null ? `${lead.teamName} is ${ordinalWord(lead.rank)} in ${competitionName(lead.competition)}` : null,
  ].filter(Boolean);
  const career = (card.highlights[0]?.text ?? card.description).replace(/\s+/g, ' ').trim();
  return `${card.name}’s ${card.season} card. ${parts.length > 1 ? `${parts.join('; ')}.` : career}`;
}
export const collectionShareAlt = (card: CollectionCard) => `${card.name} — ${collectionRoleLabel(card).toLowerCase()} card, ${card.season}. ${card.art?.alt ?? 'The ARC Daily Digest ARC Prize cards.'}`;
/** Whether every contest a card stands in has passed its close time at `now`: the moment its LIVE stamp becomes CLOSED. */
export function collectionCardClosed(card: Pick<CollectionCard, 'entries'>, now = Date.now()): boolean {
  return card.entries.length > 0 && card.entries.every(entry => {
    const close = Date.parse(KAGGLE_COMPETITIONS[entry.competition]?.closeAt ?? '');
    return Number.isFinite(close) && close <= now;
  });
}
const kaggleHandleOf = (url: string | null | undefined) => /kaggle\.com\/([^/?#]+)/i.exec(url ?? '')?.[1]?.toLowerCase() ?? null;
const highlightTier = (card: CollectionCard) => card.highlights.map(fact => /Kaggle Competitions (Novice|Contributor|Expert|Master|Grandmaster)\b/.exec(fact.text)?.[1]).find(Boolean) ?? null;
/**
 * What a card's images print about OTHER cards (the renderer's enrichment reads the same things): each teammate's name, tier
 * and medals (matched by person id or Kaggle handle), the names of cards sharing its Hall of Fame picture, and how many
 * distinct competitors of its tier its set holds.
 */
function collectionShareContext(card: CollectionCard, collection: Pick<NewsCollection, 'cards' | 'sets'>): unknown[] {
  const ids = new Set<string>(), handles = new Set<string>();
  for (const entry of card.entries) for (const member of entry.members) { if (member.personId) ids.add(member.personId); handles.add(member.handle.toLowerCase()); }
  const tierOf = (other: CollectionCard) => other.career?.tier ?? highlightTier(other);
  const teammates = collection.cards.filter(other => other.id !== card.id && other.personId && (ids.has(other.personId)
    || other.accounts.some(account => handles.has(kaggleHandleOf(account.url) ?? '')) || handles.has(kaggleHandleOf(other.career?.profileUrl) ?? '')))
    .map(other => [other.personId, other.name, tierOf(other), other.career?.medals ?? null]);
  const pictures = new Set(card.pastCards.map(past => past.imageSrc).filter(Boolean));
  const sharing = card.art && pictures.has(card.art.src)
    ? collection.cards.filter(other => other.id !== card.id && other.pastCards.some(past => past.imageSrc === card.art!.src)).map(other => [other.id, other.name])
    : [];
  const setOf = (other: CollectionCard) => other.setId ?? collection.sets?.find(set => set.season === other.season)?.id ?? other.season;
  const tier = card.kind === 'person' && card.role === 'competitor' ? tierOf(card) : null;
  const peers = tier ? new Set(collection.cards.filter(other => other.kind === 'person' && other.role === 'competitor' && other.personId
    && setOf(other) === setOf(card) && tierOf(other) === tier).map(other => other.personId)).size : 0;
  return [teammates, sharing, peers];
}
/**
 * The image version of a card: a corrected identity, roster or immutable artwork, a new design, the stamp turning from LIVE to
 * CLOSED and (given the collection) a change to what the card prints about other cards all get a fresh image URL. Server
 * routes and memo caches pass the collection; a caller without it still gets a version that is right about the card itself.
 */
export function collectionShareVersion(card: CollectionCard, collection?: Pick<NewsCollection, 'cards' | 'sets'>, now = Date.now()): string {
  const repair = cardFrameRepair(card);
  const inputs: unknown[] = [RENDER_VERSION, card, collectionCardClosed(card, now)];
  if (repair) inputs.push(repair.version);
  if (collection) inputs.push(collectionShareContext(card, collection));
  const text = JSON.stringify(inputs);
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(36);
}
export const collectionSharePath = (card: CollectionCard, collection?: Pick<NewsCollection, 'cards' | 'sets'>) => `/api/news/cards/${encodeURIComponent(card.id)}/share.png?v=${collectionShareVersion(card, collection)}`;
