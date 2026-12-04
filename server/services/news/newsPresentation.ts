/**
 * Author: GPT-6.1 Sol / Codex; GPT-6 / Codex (reasoning effort not exposed); GPT-6.1 Terra / Codex; GPT-6 / Codex (reasoning effort not exposed); GPT-6 Astra Extra high; GPT-6 / Codex; GPT-6.1 Sol / Codex; GPT-6 Sol / Codex; Claude Opus 5.5 (Bubba); Claude Sonnet 5.5; Claude Opus 5.5; Claude Opus 5.5 Medium
 * 16-Nov-2026 (GPT-6 / Codex): omit bare fallback faces from the server-rendered catalog.
 * Date: 04-December-2026
 * Updated by GPT-6 / Codex (reasoning effort not exposed) for final competition awards.
 * 27-Nov-2026 (Claude Opus 5.5 Medium, story layout): every story page (edition or dispatch) prints storyPageHtml, the
 *          browser's three-column page in its reading order: the story (opening head, run-in heads, note numbers, typed
 *          tables moved out, pictures last), the dated board tables, "In this story", the editor's box (Editor-in-Chief ·
 *          Head Meat Proxy), the numbered notes and the contest wire. The front page's lead edition prints the story
 *          column alone (storyMainHtml).
 * 27-Nov-2026 (Claude Opus 5.5 Medium): "In this story" prints the shared storyCast() cards (lead marked, name and set
 *          under each, linked names past the budget), on every story including those with no listed cast.
 * 27-Nov-2026 (Claude Opus 5.5 Medium): ARC Prize 2026 into storage. The front page's crawler text runs the same
 *          Inside list as the browser (shared/newsSeasons.ts insideLinks: Generalist Gaming first, the ARC links behind
 *          one archive entry), the board column's pending box with the carded field, and no ARC lead; /news/archive/arc-prize-2026 renders the season's final boards,
 *          resources and every ARC story (arcArchiveMeta) and joins the sitemap; /news/cards groups its cards like
 *          the browser (current sets first, the ARC sets under "2026 archive").
 * 25-Nov-2026 (GPT-6 / Codex): mirror selected front and back card faces in the initial HTML.
 * 25-Nov-2026 (GPT-6 / Codex): date the profile rank and totals on server-readable card pages.
 * 14-Nov-2026 (Claude Opus 5.5, archive-collection): story "In this story" asides, person pages and the sitemap use
 *          tryNewsCollection, so a Card Cabinet that cannot be built falls back to portraits and plain links instead of
 *          a 500; the aside no longer builds the Cabinet when a story names nobody; a card page reuses its collection.
 * 14-Nov-2026 (Claude Opus 5.5): dispatch permalinks print an <h1> with dispatchTitle/dispatchDescription (front-page
 *          dispatch headlines link to them); /news/wire/<id> renders one wire story; a paused wire desk shows its newest
 *          filings and the pause date; section standings print a readable UTC time.
 * 14-Nov-2026 (Claude Opus 5.5, integration): card og:image/twitter:image and story-sidebar thumbnails carry the
 *          collection-aware image version the card routes serve, so link previews no longer hit a stale-version redirect.
 * 14-Nov-2026 (Claude Opus 5.5, profiles-articles): article Sources list only cited, de-duplicated links; box-score
 *          team links only where a competitor record exists; joint reports link every contest's board; revision
 *          notices under the byline; team pages drop the id and own name from "Observed names"; person pages get
 *          their own description, roster-derived teams, a Sponsors label and human leaderboard links; the
 *          redirected /news/people and /news/competitors directory branches are gone.
 * Permanent special-report links repaired by GPT-6 / Codex, 2026-11-01.
 * 09-Nov-2026 (GPT-6 / Codex): verified story casts and per-contest team card evidence.
 * Updated by GPT-6.1 Terra / Codex (reasoning effort not exposed).
 * PURPOSE: Shareable competitor, sponsor and team card pages with front/back downloads, artwork-led landscape previews, linked rosters,
 *          sourced team and Kaggle history, Cabinet discovery, and server-readable newspaper features,
 *          illustrated article and profile HTML plus genuine NewsArticle
 *          metadata, archive sitemap URLs and RSS, all from the committed newsroom store.
 *          Unpublished article addresses and publication-read failures receive distinct initial HTML and HTTP statuses.
 *          08-Oct-2026: per-article share cards and Open Graph article fields; the front
 *          page and profile are CollectionPages listing their entries; readable Eastern
 *          dates and competition names in the crawler body; sitemap lastmod from real
 *          publication/check times; RSS self link, build date, categories and card images.
 *          Front-page crawler text names both contests, their public resources and the
 *          illustrated Hall of Fame; article credits follow each story's recorded writer.
 *          Sourced dispatches, people profiles, public community sources and the unified
 *          newsroom masthead, production cycle and standards also render for crawlers.
 *          09-Oct-2026 (Claude Opus 5.5): person pages lead with the person's portrait and honors.
 *          Later the same day: /news/wire renders the wire desk's stories; the front page's
 *          crawler text describes the rebuilt page (What's News, the board, movers, past winners).
 *          10-Oct-2026 (Claude Sonnet 5.5): every page that shares the front-page card advertises
 *          its versioned address (cardFor), so link-preview services refetch it with each new
 *          day and edition; the front page links to the ARC leaderboards hub.
 *          Crawler HTML mirrors the story archive and the front-page Kaggle discussion column.
 *          14-Nov-2026 (Claude Opus 5.5): story card strips pick the contest's set card (cardForPerson), "Their cards"
 *          names cards by set, and a career with no Kaggle account prints no profile link.
 * SRP/DRY check: Pass — plain rendering only; content and validation remain in newsStore,
 *          wording and card URLs in shared/news.ts, card pixels in newsCardImage.ts.
 */
import { NEWS_CONTACT, NEWS_TIPS_PATH } from '../../../shared/newsContact';
import { figuresHtml, statScores, statTeamNames } from '../../../shared/newsFigures';
import { type RouteMetaTags, ROUTE_META_TAGS } from '../../../shared/routes';
import {
  type NewsArticle, type NewsDispatch, type NewsSection, type CompetitorRecord, articleCompetitionLabel, articleCompetitions, articleCoversTeam, citedSources, displayAliases, rankChangeLabel, scoreChangeLabel, personDescription, personTeams, rosterSourceHref, articleFigureStats, newsArticlePath, competitorPath, NEWS_NAME, NEWS_STORY_MISSING, articleStructuredData, dispatchStructuredData, newsPublisher,
  articleTitle, articleDescription, editionFeature, dispatchLabel, reportedPeople, displayPortrait, articleCardPath, articleCardAlt, competitionName, editionLabel, newsDate, writerCredit, publishedCompetitionOrder, competitionStories,
  competitorTitle, competitorDescription, NEWS_CARD_WIDTH, NEWS_CARD_HEIGHT,
  type NewsPerson, type NewsSocialPost, type NewsDiscussion, type NewsWireStory, personPath, peopleForTeam, wirePath, dispatchTitle, dispatchDescription, wireTitle, wireDescription, sectionCardAlt, sectionCardPath, frontPageSocialPosts, recentDiscussions, NEWS_ARCHIVE, publishedStories, archiveMonths,
} from '../../../shared/news';
import { NEWS_PRODUCTION, NEWS_METHOD } from '../../../shared/newsMethod';
import { NEWS_STAFF_PATH, NEWS_STAFF_HEADING, NEWS_STAFF_INTRO, NEWS_HUMAN_EDITOR, NEWS_STAFF_WRITERS, NEWS_STAFF_ARCHIVE_WRITERS, NEWS_STAFF_TOOL_CREDIT, NEWS_EDITOR_CONTACT } from '../../../shared/newsStaff';
import { escapeHtml as esc, SITE_ORIGIN, completeMeta } from '../../../shared/seo';
import { catalogCardVisible, catalogGroup, catalogSetLabel, contestField, fieldTier, type CatalogGroup } from '../../../shared/cardCatalog';
import { storyCast, type StoryCastSource } from '../../../shared/storyCast';
import { scoreDirectionText, sectionParagraphs, storyBoards, storyBoardStatus, storyNotes, storyTypography, storyWire, type StoryBoard, type StoryWire } from '../../../shared/storyPage';
import { cardForPerson, collectionShareVersion, collectionCardPath, collectionCardTitle, collectionCardDescription, collectionEarnedLine, collectionStandingLabel, collectionRoleLabel, collectionShareAlt, collectionSharePath, collectionTeamCompetition, splitTeamCards,
  COLLECTION_SHARE_WIDTH, COLLECTION_SHARE_HEIGHT, type CollectionCard, type CollectionEntry, type NewsCollection } from '../../../shared/newsCollection';
import { getNewsCollection, tryNewsCollection } from './newsCollection';
import { getNewsIndex, loadNewsArchive, loadWireStory } from './newsStore';
import { KAGGLE_COMPETITIONS, kaggleLeaderboardUrl } from '../../../shared/kaggleCompetitions';
import { NEWS_BRAND } from '../../../shared/newsBrand';
import { uncardedCast } from '../../../shared/cardCast';
import { ARC_2026_ARCHIVE, ARC_2026_LINKS, NEWS_LEAD_COMPETITION, arc2026Stories, contestStories, frontPageCompetitions, insideLinks } from '../../../shared/newsSeasons';
export const boardPath = (competition: string) => KAGGLE_COMPETITIONS[competition]?.path ?? '/news';
/** The front-page share card under today's address: ARC Daily pages without a card of their own use it. */
const cardFor = (articles: NewsArticle[]) => ({ image: `${SITE_ORIGIN}${sectionCardPath(articles)}`, imageAlt: sectionCardAlt(articles) });
const articleLink = (article: NewsArticle) => `<a href="${newsArticlePath(article.id)}">${esc(article.headline)}</a>`;
const illustrationHtml = (article: Pick<NewsDispatch, 'image'>) => article.image ? `<figure><img src="${esc(article.image.src)}" alt="${esc(article.image.alt)}"/><figcaption>${esc(article.image.caption)}</figcaption></figure>` : '';
/** Match the article and front-page section order for non-JavaScript readers. */
function sectionExtrasHtml(section: NewsSection): string {
  const picture = section.image ? `<figure><img src="${esc(section.image.src)}" alt="${esc(section.image.alt)}"/><figcaption>${esc(section.image.caption)}</figcaption></figure>` : '';
  const table = section.standings ? `<table><caption>${esc(section.standings.caption)} · ${timeTag(section.standings.observedAt)} · provisional</caption><thead><tr><th scope="col">Place</th><th scope="col">Team</th><th scope="col">Score</th></tr></thead><tbody>${section.standings.rows.map(row => `<tr><td class="pl">#${row.rank}</td><td><strong class="news-team-name">${esc(row.name)}</strong></td><td class="sc">${row.score}</td></tr>`).join('')}</tbody></table>` : '';
  return picture + table;
}
const newlineText = (text: string) => text.split(/\n\n+/).map(paragraph => `<p>${esc(paragraph)}</p>`).join('');
const timeTag = (value: string, withTime = true) => `<time datetime="${esc(value)}">${esc(newsDate(value, withTime))}</time>`;
const kicker = (article: NewsArticle) => `${esc(articleCompetitionLabel(article))} · ${esc(editionLabel(article))} · ${timeTag(article.date, false)}`;
/** "Updated <date>" for the latest revision only, under the byline. The reason is the newsroom's correction record
 *  and never prints: readers saw private editing notes there on 28 November 2026. */
const revisionsHtml = (story: Pick<NewsArticle, 'revisions'>) => story.revisions?.length
  ? `<p class="news-revisions">Updated ${timeTag(story.revisions[story.revisions.length - 1].at, false)}</p>` : '';
/** A CollectionPage whose ItemList names each linked entry, for the two index pages. */
function collection(tags: RouteMetaTags, items: { name: string; path: string }[]): Record<string, unknown> {
  return { '@context': 'https://schema.org', '@graph': [{
    '@type': 'CollectionPage', '@id': tags.url, url: tags.url, name: tags.title, description: tags.description, inLanguage: 'en',
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` }, publisher: newsPublisher(SITE_ORIGIN), ...(tags.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: tags.image, width: NEWS_CARD_WIDTH, height: NEWS_CARD_HEIGHT } } : {}),
    mainEntity: { '@type': 'ItemList', numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: `${SITE_ORIGIN}${item.path}` })) },
  }] };
}
/** The full dispatch, including its own art and sources, stays identical across server views. Its own page prints the headline as the <h1>; elsewhere it links there. */
function dispatchHtml(dispatch: NewsDispatch, subjects: NewsPerson[] = [], permalink = false, edition?: NewsArticle): string {
  const headline = permalink ? `<h1>${esc(dispatch.headline)}</h1>` : `<h2><a href="${esc(newsArticlePath(dispatch.id))}">${esc(dispatch.headline)}</a></h2>`;
  return `<article id="${esc(dispatch.id)}">${headline}${dispatch.dek ? `<p>${esc(dispatch.dek)}</p>` : ''}<p>${esc(competitionName(dispatch.competition))} · ${timeTag(dispatch.publishedAt)}${dispatch.generatedBy ? ` · ${esc(writerCredit(dispatch.generatedBy))}` : ''}</p>${illustrationHtml(dispatch)}${dispatch.sections.map((section, position) => `${section.heading ? `<h3>${esc(section.heading)}</h3>` : ''}${figuresHtml(section.text, esc).replace(/\n/g, '<br/>')}${position === 0 ? storyPeopleHtml(edition ? [dispatch, edition] : [dispatch], subjects) : ''}${sectionExtrasHtml(section)}${position === 0 && dispatch.id === 'on-the-private' ? `<p><a href="/news-scene-books/on-the-private/index.html">Explore the scene book and production stills ↗</a></p>` : ''}`).join('')}${dispatch.interpretation ? `<p><strong>${esc(NEWS_NAME)}’s take:</strong> ${esc(dispatch.interpretation)}</p>` : ''}${dispatch.commissionedBy ? editorCreditHtml(dispatch.editorNote) : ''}<p>${dispatch.sources.map(source => `<a href="${esc(source.url)}">${esc(source.title)}</a>`).join(' · ')}</p></article>`;
}

type PageStory = NewsArticle | NewsDispatch;
const isEditionStory = (story: PageStory): story is NewsArticle => 'edition' in story;
const pageFigure = (image: { src: string; alt: string; caption: string }, className?: string, caption = esc(image.caption)) =>
  `<figure${className ? ` class="${className}"` : ''}><a href="${esc(image.src)}"><img src="${esc(image.src)}" alt="${esc(image.alt)}"/></a><figcaption>${caption}</figcaption></figure>`;
const noteRefsHtml = (numbers: number[]) => numbers.length ? `<sup class="news-noterefs">${numbers.map(number => `<a href="#note-${number}">${number}</a>`).join(',')}</sup>` : '';

/**
 * A story's words as the story page prints them (StoryText in NewsStoryPage.tsx): the opening section's head above it,
 * later heads run in, typed tables moved to the board column, note numbers after each section, the pictures last.
 */
function storyTextHtml(story: PageStory, refs: number[][], extraPicture?: { src: string; alt: string; caption: string }): string {
  const { scores, teamNames, sectionHeads } = storyTypography(story);
  const text = (value: string) => figuresHtml(value, esc, scores, [], teamNames);
  const sections = story.sections.map((section, index) => {
    const paragraphs = sectionParagraphs(section);
    const runIn = section.heading && index > 0 && !sectionHeads ? `<strong class="news-runin">${esc(section.heading)}</strong> ` : '';
    const body = paragraphs.length
      ? paragraphs.map((paragraph, position) => `<p>${position === 0 ? runIn : ''}${text(paragraph)}${position === paragraphs.length - 1 ? noteRefsHtml(refs[index] ?? []) : ''}</p>`).join('')
      : runIn ? `<p>${runIn}${noteRefsHtml(refs[index] ?? [])}</p>` : '';
    const sceneBook = !isEditionStory(story) && story.id === 'on-the-private' && index === 0 ? `<p><a href="/news-scene-books/on-the-private/index.html">Explore the scene book and production stills ↗</a></p>` : '';
    return `<section>${(index === 0 || sectionHeads) && section.heading ? `<h3>${esc(section.heading)}</h3>` : ''}${body}${sceneBook}</section>`;
  }).join('');
  const take = !isEditionStory(story) && story.interpretation ? `<p><strong>${esc(NEWS_NAME)}’s take:</strong> ${esc(story.interpretation)}</p>` : '';
  const pictures = [...(extraPicture ? [extraPicture] : []), ...story.sections.flatMap(section => section.image ? [section.image] : [])];
  return `<div class="news-columns">${sections}${take}${pictures.map(picture => pageFigure(picture, 'news-inset')).join('')}</div>`;
}

/** The story column alone: header, cover and words. The front page prints this for its lead edition. */
function storyMainHtml(story: PageStory, feature: NewsDispatch | undefined, refs: number[][][]): string {
  const edition = isEditionStory(story) ? story : undefined;
  const figures = edition ? articleFigureStats(edition) : [];
  const scores = statScores(figures), teamNames = [...statTeamNames(figures), ...(edition?.verifiedTeamNames ?? [])];
  const typography = storyTypography(story);
  const coverTypography = feature?.image ? storyTypography(feature) : typography;
  const cover = feature?.image ?? story.image;
  const meta = edition
    ? `<p>${kicker(edition)}</p><p>${esc(NEWS_NAME)} sports desk · ${esc(writerCredit(edition.generatedBy))}</p>`
    : `<p>${esc(competitionName(story.competition))} · ${esc(dispatchLabel(story as NewsDispatch))}</p><p>${timeTag(story.publishedAt)}${story.generatedBy ? ` · ${esc(writerCredit(story.generatedBy))}` : ''}</p>`;
  return `<article id="${esc(story.id)}" class="news-storypage-story">${meta}<h1>${figuresHtml(story.headline, esc, scores, [], teamNames)}</h1>${story.dek ? `<p>${figuresHtml(story.dek, esc, typography.scores, [], typography.teamNames)}</p>` : ''}${revisionsHtml(story)}
    ${edition ? `<p>Published ${timeTag(edition.publishedAt, false)}. Board date ${timeTag(edition.dataAsOf, true)}. Exact source observations remain in the archived reporting data.</p>` : ''}
    ${cover ? pageFigure(cover, undefined, figuresHtml(cover.caption, esc, coverTypography.scores, [], coverTypography.teamNames)) : ''}${feature ? `<div id="${esc(feature.id)}"><h2>${esc(feature.headline)}</h2>${storyTextHtml(feature, refs[0] ?? [])}</div>${edition ? `<h2>${esc(edition.headline)}</h2>` : ''}` : ''}
    ${storyTextHtml(story, refs[feature ? 1 : 0] ?? [], edition?.image && edition.image.src !== cover?.src ? edition.image : undefined)}</article>`;
}

/** One dated board as a table, as StoryBoardTable prints it. */
function storyBoardHtml(board: StoryBoard, first: boolean): string {
  const direction = scoreDirectionText(board.competition);
  return `<table><caption>${esc(board.caption)}${board.observedAt ? ` · ${timeTag(board.observedAt)}` : ''} · ${storyBoardStatus(board)}</caption><thead><tr><th scope="col">Place</th><th scope="col">Team</th><th scope="col">Score</th>${board.extraColumns.map(column => `<th scope="col">${esc(column)}</th>`).join('')}</tr></thead><tbody>${board.rows.map(row =>
    `<tr${row.subject ? ' class="is-subject"' : ''}><td class="pl">#${row.place.toLocaleString('en-US')}</td><td>${row.href ? `<a href="${esc(row.href)}">${esc(row.team)}</a>` : `<strong class="news-team-name">${esc(row.team)}</strong>`}</td><td class="sc">${esc(row.score)}</td>${row.extra.map((cell, index) => `<td${board.extraClasses[index] ? ` class="${board.extraClasses[index]}"` : ''}>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>${first ? `<p>${direction ? `${esc(direction)}. ` : ''}${board.boardHref ? `<a href="${esc(board.boardHref)}">The full board</a>` : ''}</p>` : ''}`;
}

/** The left column, as StoryWireColumn prints it. */
function storyWireHtml(wire: StoryWire): string {
  return `<nav class="news-storypage-wire" aria-label="More from ${esc(NEWS_NAME)}"><h2>${esc(wire.contestName)}: more from this contest</h2>${wire.contest.map(item =>
    `<article>${item.image ? `<img src="${esc(item.image.src)}" alt=""/>` : ''}<p>${esc(item.label)} · ${timeTag(item.publishedAt)}</p><h3><a href="${esc(item.href)}">${esc(item.headline)}</a></h3>${item.dek ? `<p>${esc(item.dek)}</p>` : ''}</article>`).join('')}${wire.elsewhere.length
    ? `<h2>Elsewhere in ${NEWS_BRAND.goose ? 'the Goose' : 'the paper'}</h2><ul>${wire.elsewhere.map(item => `<li>${esc(item.competition)} · ${timeTag(item.publishedAt, false)} · <a href="${esc(item.href)}">${esc(item.headline)}</a></li>`).join('')}</ul>` : ''}<p><a href="${esc(wire.archive.href)}">${esc(wire.archive.text)}</a></p></nav>`;
}

/**
 * The whole story page for the initial HTML, in the browser page's order (NewsStoryPage): the story, then its board,
 * "In this story" cards and the editor's box, then the numbered notes, then the contest wire.
 */
function storyPageHtml(story: PageStory, { feature, people, articles, dispatches, competitors }: { feature?: NewsDispatch; people: NewsPerson[]; articles: NewsArticle[]; dispatches: NewsDispatch[]; competitors: CompetitorRecord[] }): string {
  const printed: PageStory[] = feature ? [feature, story] : [story];
  const { notes, refs } = storyNotes(printed);
  const boards = storyBoards(printed, people, competitors);
  const edition = isEditionStory(story) ? story : undefined;
  const commissioned = printed.find((item): item is NewsDispatch => !isEditionStory(item) && !!item.commissionedBy);
  const checked = edition ? `<p>Board date ${timeTag(edition.dataAsOf)}. Compared with ${edition.baselineAt ? timeTag(edition.baselineAt) : 'no comparable earlier save'}.</p><p>${esc(edition.coverageNote)}</p><p><a href="/api/news/${esc(edition.id)}/evidence">Archived reporting data</a> · <a href="/news/cards">Cards</a> · <a href="/news">${esc(NEWS_NAME)} front page</a></p>` : '';
  return `<div class="news-storypage">${storyMainHtml(story, feature, refs)}
    <section class="news-storypage-rail" aria-label="The board and the people in this story">${boards.length ? `<h2>The board</h2>${boards.map((board, index) => storyBoardHtml(board, index === 0)).join('')}` : ''}${checked}${storyPeopleHtml(printed, reportedPeople(printed, people))}${editorCreditHtml(commissioned?.editorNote, !!commissioned)}</section>
    ${notes.length ? `<section class="news-storypage-notes" aria-label="Notes"><h2>Notes</h2><ol>${notes.map(note => `<li id="note-${note.number}"><a href="${esc(note.source.url)}">${esc(note.source.title)}</a></li>`).join('')}</ol></section>` : ''}
    ${storyWireHtml(storyWire(story, articles, dispatches))}</div>`;
}

/** `competitors` decides which board teams link to a profile: only those with a record, never a 404. `articles` feeds the wire. */
export function newsArticleMeta(article: NewsArticle, dispatches: NewsDispatch[] = [], people: NewsPerson[] = [], competitors: CompetitorRecord[] = [], articles: NewsArticle[] = [article]): RouteMetaTags {
  const url = `${SITE_ORIGIN}${newsArticlePath(article.id)}`;
  const jsonLd = articleStructuredData(article, SITE_ORIGIN);
  const feature = editionFeature(article, dispatches);
  const bodyHtml = `<main>${storyPageHtml(article, { feature, people, articles, dispatches, competitors })}</main>`;
  return completeMeta({ title: articleTitle(article), description: articleDescription(article), url, type: 'article', jsonLd, bodyHtml,
    image: `${SITE_ORIGIN}${articleCardPath(article)}`, imageAlt: articleCardAlt(article), imageWidth: NEWS_CARD_WIDTH, imageHeight: NEWS_CARD_HEIGHT,
    publishedTime: article.publishedAt, section: articleCompetitionLabel(article) });
}
const personLink = (person: NewsPerson) => `<a href="${personPath(person.id)}">${esc(person.name)}</a>`;
/**
 * "In this story" for the initial HTML: the same storyCast() cards, order, lead and name/set lines as the browser block,
 * then the linked names past the card budget, then a portrait for a listed person with no card yet.
 */
function storyPeopleHtml(stories: StoryCastSource[], people: NewsPerson[]): string {
  // Without a Cabinet (it failed to build), each listed person falls back to their portrait and profile link.
  const cabinet = tryNewsCollection();
  const { tiles, more } = cabinet ? storyCast(cabinet, stories) : { tiles: [], more: [] };
  const shown = new Set([...tiles.map(tile => tile.personId), ...more.map(item => item.key.replace(/^person:/, ''))]);
  const without = people.filter(person => !shown.has(person.id));
  if (!tiles.length && !more.length && !without.length) return '';
  const competition = stories[0]?.competition;
  return `<aside aria-label="In this story"><h2>In this story</h2>${tiles.map(tile =>
    `<article${tile.lead ? ' data-lead="true"' : ''}><a href="${esc(tile.href)}"><img src="${esc(tile.src)}" alt="${esc(tile.alt)}" width="${tile.width}" height="${tile.height}"/></a><p>${esc(tile.name)} · ${esc(tile.set)}</p></article>`
  ).join('')}${more.length ? `<p>Also in this story: ${more.map(item => `<a href="${esc(item.href)}">${esc(item.name)}</a>`).join(' · ')}</p>` : ''}${without.map(person => {
    const portrait = displayPortrait(person);
    const team = [...person.memberships].reverse().find(member => member.competition === competition);
    return `<article>${portrait ? `<img src="${esc(portrait.src)}" alt="${esc(portrait.alt)}" width="76" height="88"/>` : ''}${personLink(person)}${team ? `<p>${esc(team.teamName)}</p>` : ''}${person.hallOfFame[0] ? `<p>${esc(person.hallOfFame[0].label)}</p>` : ''}${person.editorialPortrait ? '<p>AI editorial portrait</p>' : ''}</article>`;
  }).join('')}</aside>`;
}
const rosterHtml = (record: CompetitorRecord, people: NewsPerson[]) => `<ul>${record.members.map(handle => {
  const person = peopleForTeam(people, record).find(item => item.accounts.some(account => account.platform === 'kaggle' && account.handle === handle));
  return `<li>${person ? personLink(person) : `<a href="https://www.kaggle.com/${encodeURIComponent(handle)}">${esc(handle)}</a>`}</li>`;
}).join('')}</ul>`;
function competitorMeta(record: CompetitorRecord, articles: NewsArticle[], people: NewsPerson[]): RouteMetaTags {
  const description = competitorDescription(record);
  const coverage = articles.filter(article => articleCoversTeam(article, record));
  const aliases = displayAliases(record);
  return completeMeta({ ...cardFor(articles), title: competitorTitle(record), description,
    url: `${SITE_ORIGIN}${competitorPath(record.id)}`, bodyHtml: `<main><h1>${esc(record.name)}</h1><p>${esc(description)}</p>
    <p>Competition: ${esc(competitionName(record.competition))}. Team ID: ${esc(record.teamId)}.</p>
    <h2>Public team roster</h2>${rosterHtml(record, people)}
    ${aliases.length ? `<h2>Observed names</h2><p>${aliases.map(esc).join(', ')}</p>` : ''}
    <h2>What is on the record</h2>${record.facts.length ? record.facts.map(fact => `<p>${esc(fact.text)} <a href="${esc(fact.sourceUrl)}">${esc(fact.sourceTitle)}</a> (checked ${timeTag(fact.checkedAt, false)})</p>`).join('') : '<p>No sourced background notes have been added yet.</p>'}
    <h2>In the paper</h2>${coverage.length ? `<ul>${coverage.map(article => `<li>${articleLink(article)}</li>`).join('')}</ul>` : '<p>Not yet named in an edition.</p>'}
    <p><a href="${boardPath(record.competition)}">Live ${esc(competitionName(record.competition))} box score</a> · <a href="/news/cards">Cards</a> · <a href="/news">The ARC Daily Digest front page</a></p></main>` });
}
/** One person's profile. Sponsors (the ARC Prize co-founders) run the contest, so they get no competition-teams list. */
function personMeta(person: NewsPerson, articles: NewsArticle[], competitors: CompetitorRecord[]): RouteMetaTags {
  const portrait = displayPortrait(person);
  // A Cabinet that cannot be built leaves the profile without its card list rather than failing the page.
  const cabinet = tryNewsCollection();
  const personCards = cabinet?.cards.filter(card => card.personId === person.id) ?? [];
  const cardsHtml = cabinet && personCards.length ? `<h2>Their cards</h2><ul>${personCards.map(card => `<li><a href="${esc(card.cardUrl)}">${esc(catalogSetLabel(card, cabinet.sets))} card</a></li>`).join('')}</ul>` : '';
  const sponsor = person.role === 'sponsor';
  const teams = sponsor ? [] : personTeams(person, competitors);
  // A team links to its profile only when one is published; otherwise its name is plain text.
  const teamName = (member: NewsPerson['memberships'][number]) => {
    const id = `${member.competition}-${member.teamId}`;
    return competitors.some(team => team.id === id) ? `<a href="${competitorPath(id)}">${esc(member.teamName)}</a>` : esc(member.teamName);
  };
  const teamsHtml = sponsor ? '' : `<h2>Observed competition teams</h2>${teams.length ? `<ul>${teams.map(member => `<li>${teamName(member)} (${esc(competitionName(member.competition))}, ${esc(member.season)}) · ${esc(member.memberHandle)} · observed ${timeTag(member.firstObservedAt, false)}–${timeTag(member.lastObservedAt, false)} <a href="${esc(rosterSourceHref(member))}">Roster source</a></li>`).join('')}</ul>` : '<p>No observed competition roster lists this person’s verified accounts.</p>'}`;
  const tags = completeMeta({ ...cardFor(articles), title: `${person.name} | ${NEWS_NAME}`, description: personDescription(person), url: `${SITE_ORIGIN}${personPath(person.id)}` });
  return { ...tags, jsonLd: collection(tags, [{ name: person.name, path: personPath(person.id) }]),
    bodyHtml: `<main><p>${sponsor ? 'Sponsors' : 'Contestants and contenders'}</p><h1>${esc(person.name)}</h1>${person.briefing ? `<p>${esc(person.briefing)}</p>` : ''}<p>Verified accounts${sponsor ? '' : ' and dated competition rosters. Observations do not establish joining dates or credit for particular submissions'}.</p>${cardsHtml}${portrait ? `<img src="${esc(portrait.src)}" alt="${esc(portrait.alt)}" width="176" height="176"/>${person.editorialPortrait ? `<p>AI editorial portrait based on <a href="${esc(portrait.sourceUrl)}">${esc(portrait.sourceTitle)}</a>.</p>` : ''}` : ''}${person.hallOfFame.length ? `<ul>${person.hallOfFame.map(card => `<li><a href="${esc(card.path)}">${esc(card.label)}</a></li>`).join('')}</ul>` : ''}${person.facts.map(fact => `<p>${esc(fact.text)} <a href="${esc(fact.sourceUrl)}">${esc(fact.sourceTitle)}</a></p>`).join('')}${teamsHtml}<h2>Public accounts</h2><ul>${person.accounts.map(account => `<li><a href="${esc(account.url)}">${esc(account.handle)}</a> · <a href="${esc(account.sourceUrl)}">Identity source</a></li>`).join('')}</ul>${person.hallOfFame.map(card => `<figure><a href="${esc(card.path)}">${card.image ? `<img src="${esc(card.image.src)}" alt="${esc(card.image.alt)}"/>` : ''}${esc(card.label)}</a><figcaption>Historical ARC Hall of Fame artwork.</figcaption></figure>`).join('')}<p><a href="/news">Front page</a> · <a href="/news/cards">All cards</a></p></main>` };
}
const discussionsHtml = (threads: NewsDiscussion[]) => `<section id="kaggle-boards"><h2>From the Kaggle boards</h2>${recentDiscussions(threads).map(thread => `<article><h3><a href="${esc(thread.url)}">${esc(thread.title)}</a></h3><p>${esc(competitionName(thread.competition))} · @${esc(thread.author)}</p><p>${esc(thread.summary)}</p><p>Activity ${timeTag(thread.latestActivityAt ?? thread.postedAt!)} · ${thread.commentCount} replies</p></article>`).join('')}</section>`;
function storyArchiveMeta(articles: NewsArticle[], dispatches: NewsDispatch[]): RouteMetaTags {
  const tags = completeMeta({ ...ROUTE_META_TAGS[NEWS_ARCHIVE.path], ...cardFor(articles) });
  const stories = publishedStories(articles, dispatches);
  const groups = archiveMonths(stories).map(([month, entries]) => {
    const rows = entries.map(story => {
      const competition = 'edition' in story ? articleCompetitionLabel(story) : competitionName(story.competition);
      return `<li><article><h3><a href="${esc(newsArticlePath(story.id))}">${esc(story.headline)}</a></h3>${story.dek ? `<p>${esc(story.dek)}</p>` : ''}<p>${timeTag(story.publishedAt, false)} · ${esc(competition)}</p></article></li>`;
    }).join('');
    return `<section><h2>${esc(month)}</h2><ol>${rows}</ol></section>`;
  }).join('');
  return { ...tags, jsonLd: collection(tags, stories.map(story => ({ name: story.headline, path: newsArticlePath(story.id) }))),
    bodyHtml: `<main><h1>${esc(NEWS_ARCHIVE.heading)}</h1><p>${esc(NEWS_ARCHIVE.description)}</p>${groups || '<p>No stories have been published yet.</p>'}<a href="/news">Front page</a></main>` };
}
/** The ARC Prize 2026 archive page: the season's final boards and resources, then every ARC story by month. */
function arcArchiveMeta(articles: NewsArticle[], dispatches: NewsDispatch[]): RouteMetaTags {
  const stories = arc2026Stories(articles, dispatches);
  const url = `${SITE_ORIGIN}${ARC_2026_ARCHIVE.path}`;
  const tags = completeMeta({ ...cardFor(articles), title: `${ARC_2026_ARCHIVE.heading} | ${NEWS_NAME}`, description: ARC_2026_ARCHIVE.description, url });
  const links = ARC_2026_LINKS.map(group => `<section><h2>${esc(group.heading)}</h2><ul>${group.links.map(link => `<li><a href="${esc(link.href)}">${esc(link.title)}</a> ${esc(link.text)}</li>`).join('')}</ul></section>`).join('');
  const groups = archiveMonths(stories).map(([month, entries]) => `<section><h2>${esc(month)}</h2><ol>${entries.map(story => {
    const competition = 'edition' in story ? articleCompetitionLabel(story) : competitionName(story.competition);
    return `<li><article><h3><a href="${esc(newsArticlePath(story.id))}">${esc(story.headline)}</a></h3>${story.dek ? `<p>${esc(story.dek)}</p>` : ''}<p>${timeTag(story.publishedAt, false)} · ${esc(competition)}</p></article></li>`;
  }).join('')}</ol></section>`).join('');
  return { ...tags, jsonLd: collection(tags, stories.map(story => ({ name: story.headline, path: newsArticlePath(story.id) }))),
    bodyHtml: `<main><p><a href="/news">Front page</a></p><p>In storage until next year</p><h1>${esc(ARC_2026_ARCHIVE.heading)}</h1><p>${esc(ARC_2026_ARCHIVE.description)}</p><dl>${ARC_2026_ARCHIVE.competitions.map(key => `<dt>${esc(competitionName(key))}</dt><dd>Closed ${KAGGLE_COMPETITIONS[key]?.closeAt ? timeTag(KAGGLE_COMPETITIONS[key].closeAt!) : 'date not published'}</dd>`).join('')}<dt>In the paper</dt><dd>${stories.length} stories</dd></dl>${links}<h2>Every ARC Prize 2026 story</h2><p>${stories.length} stories, newest first.</p>${groups || '<p>No ARC Prize 2026 stories were published.</p>'}<p><a href="${NEWS_ARCHIVE.path}">${esc(NEWS_ARCHIVE.heading)}</a> · <a href="/news">Front page</a></p></main>` };
}
/** The editor's box, as NewsEditorCredit prints it: portrait, name, both titles, his one line, the story's note, About the Paper. */
function editorCreditHtml(note?: string, commissioned = true): string {
  const editor = NEWS_HUMAN_EDITOR;
  return `<aside class="news-editor-credit" aria-label="The editor"><h2>${commissioned ? 'Commissioned by the editor' : 'The editor'}</h2><a href="${esc(editor.portrait.src)}"><img src="${esc(editor.portrait.src)}" alt="${esc(editor.portrait.alt)}" width="96" height="96"/></a><p><strong><a href="${NEWS_STAFF_PATH}">${esc(editor.name)}</a></strong> · ${esc(editor.role)}</p><p>${esc(editor.line)}</p>${note ? `<p>${esc(note)}</p>` : ''}<p><a href="${NEWS_STAFF_PATH}">About the Paper</a></p></aside>`;
}
function staffMeta(): RouteMetaTags {
  const editor = NEWS_HUMAN_EDITOR;
  return completeMeta({ ...ROUTE_META_TAGS[NEWS_STAFF_PATH], bodyHtml: `<main><h1>${esc(NEWS_STAFF_HEADING)}</h1><p>${esc(NEWS_STAFF_INTRO)}</p>
    <section id="staff"><h2>The masthead</h2><figure><img src="${esc(editor.portrait.src)}" alt="${esc(editor.portrait.alt)}" width="320" height="320"/><figcaption>${esc(editor.portrait.caption)}</figcaption></figure><h3>${esc(editor.name)}</h3><p>${esc(editor.role)}</p><p>${esc(editor.description)}</p><p><a href="/news/people/mark-barney">Kaggle competitor profile</a></p>
    <h3>The reporting desks</h3><dl>${NEWS_STAFF_WRITERS.map(writer => `<dt>${esc(writer.name)} · ${esc(writer.role)}</dt><dd>${esc(writer.description)}</dd>`).join('')}</dl><h3>Earlier bylines and contributors</h3>${NEWS_STAFF_ARCHIVE_WRITERS.map(writer => `<p><strong>${esc(writer.name)}.</strong> ${esc(writer.description)}</p>`).join('')}<p>${esc(NEWS_STAFF_TOOL_CREDIT)}</p></section>
    <section id="news-cycle"><h2>From the boards to the edition</h2><ol>${NEWS_PRODUCTION.map(step => `<li><h3>${esc(step.heading)}</h3><p>${esc(step.text)}</p></li>`).join('')}</ol></section>
    <section id="standards"><h2>Our reporting standards</h2>${NEWS_METHOD.map(section => `<h3>${esc(section.heading)}</h3><p>${esc(section.text)}</p>`).join('')}</section>
    <section id="contact"><h2>Reach the editor</h2><p>Send a story tip, correction, retraction request or complaint to Mark on <a href="${esc(NEWS_EDITOR_CONTACT.xUrl)}">X</a> or in the <a href="${esc(NEWS_EDITOR_CONTACT.discordUrl)}">ARC Discord</a>. Please include the story link and any supporting source.</p><p><a href="/feedback">ARC Explainer feedback</a></p></section><p><a href="/news">Front page</a></p></main>` });
}
/** One wire story; on its own page the headline is the <h1>, in the index it links there. */
function wireStoryHtml(story: NewsWireStory, permalink = false): string {
  const headline = permalink ? `<h1>${esc(story.headline)}</h1>` : `<h2><a href="${esc(wirePath(story.id))}">${esc(story.headline)}</a></h2>`;
  return `<article id="${esc(story.id)}"><p>${esc(competitionName(story.competition))} · ${timeTag(story.publishedAt)} · ${esc(writerCredit(story.generatedBy))}</p>${headline}${story.sections.map(section => `<p>${esc(section.text)}</p>`).join('')}<p>${story.sources.map(source => `<a href="${esc(source.url)}">${esc(source.title)}</a>`).join(' · ')}</p><p><a href="/api/news/wire/${esc(story.id)}/evidence">Evidence</a></p></article>`;
}
/** The past week of wire; when the desk filed nothing that week, its newest filings and the date it paused. */
function wireMeta(wire: NewsWireStory[], articles: NewsArticle[], latest: NewsWireStory[] = []): RouteMetaTags {
  const tags = completeMeta({ ...ROUTE_META_TAGS['/news/wire'], ...cardFor(articles) });
  const shown = wire.length ? wire : latest;
  const paused = !wire.length && latest[0] ? `<p>Desk paused since ${timeTag(latest[0].publishedAt)}. Latest filings:</p>` : '';
  return { ...tags, jsonLd: collection(tags, shown.map(story => ({ name: story.headline, path: wirePath(story.id) }))),
    bodyHtml: `<main><h1>The wire</h1><p>Source-linked competition developments, dated and credited to their writer. Every figure is checked against the saved board before publication.</p>${paused}${shown.map(story => wireStoryHtml(story)).join('') || '<p>The wire desk has not filed yet.</p>'}<a href="/news">Front page</a></main>` };
}
/** A wire story's permanent page. */
function wireStoryMeta(story: NewsWireStory, articles: NewsArticle[]): RouteMetaTags {
  const url = `${SITE_ORIGIN}${wirePath(story.id)}`;
  return completeMeta({ ...cardFor(articles), title: wireTitle(story), description: wireDescription(story), url, type: 'article',
    publishedTime: story.publishedAt, section: competitionName(story.competition),
    jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'NewsArticle', '@id': `${url}#article`, url, headline: story.headline, description: wireDescription(story),
      datePublished: story.publishedAt, dateModified: story.publishedAt, inLanguage: 'en', isAccessibleForFree: true, articleSection: competitionName(story.competition),
      author: { '@type': 'Organization', name: `${NEWS_NAME} wire desk`, url: `${SITE_ORIGIN}/news/wire` }, publisher: newsPublisher(SITE_ORIGIN), mainEntityOfPage: url,
      citation: [...new Set(story.sources.map(source => source.url))] }] },
    bodyHtml: `<main><p><a href="/news/wire">The wire</a></p>${wireStoryHtml(story, true)}<a href="/news">Front page</a></main>` });
}
/** The board column's crawler text for the lead contest: where the standings are, its close, the paper's dated boards
 *  and its carded field. The live figures load in the browser; this never prints standings it has not read. */
function boardPendingHtml(articles: NewsArticle[], dispatches: NewsDispatch[]): string {
  const info = KAGGLE_COMPETITIONS[NEWS_LEAD_COMPETITION];
  if (!info) return '';
  const stories = contestStories(articles, dispatches).slice(0, 4);
  const cabinet = tryNewsCollection();
  const field = cabinet ? contestField(cabinet, NEWS_LEAD_COMPETITION) : [];
  return `<section><h2>The board: ${esc(info.label)}</h2><p><a href="${esc(kaggleLeaderboardUrl(info))}">The public leaderboard on Kaggle</a>${info.closeAt ? ` · closes ${timeTag(info.closeAt)}` : ''}</p>${stories.length ? `<h3>Dated boards in the paper</h3><ul>${stories.map(story => `<li><a href="${esc(newsArticlePath(story.id))}">${esc(story.headline)}</a> · ${timeTag(story.publishedAt, false)}</li>`).join('')}</ul>` : ''}${field.length ? `<h3>The field</h3><ul>${field.map(card => `<li><a href="${esc(card.cardUrl)}">${esc(card.name)}</a>${fieldTier(card) ? ` · ${esc(fieldTier(card)!)}` : ''}</li>`).join('')}</ul>` : ''}</section>`;
}
function frontPageMeta(articles: NewsArticle[], dispatches: NewsDispatch[], wire: NewsWireStory[], social: NewsSocialPost[], discussions: NewsDiscussion[], people: NewsPerson[] = [], competitors: CompetitorRecord[] = []): RouteMetaTags {
  const tags = completeMeta({ ...ROUTE_META_TAGS['/news'], ...cardFor(articles) });
  const posts = frontPageSocialPosts(social);
  const socialHtml = posts.length ? `<section><h2>From X</h2><p>Research and reactions around the contests</p>${posts.map(post => `<article><h3><a href="${esc(post.url)}">${esc(post.authorName)} · @${esc(post.author)}</a></h3><p>${esc(post.summary)}</p>${post.postedAt ? `<p>${timeTag(post.postedAt, false)}</p>` : ''}</article>`).join('')}</section>` : '';
  const leadsHtml = frontPageCompetitions(articles, dispatches).map(competition => {
    const stories = competitionStories(articles, dispatches, competition), first = stories[0];
    const feature = 'article' in first ? editionFeature(first.article, dispatches) : undefined;
    const storyHtml = 'article' in first
      ? storyMainHtml(first.article, feature, storyNotes(feature ? [feature, first.article] : [first.article]).refs).replace(/<h2>/g, '<h3>').replace(/<\/h2>/g, '</h3>').replace(/<h1>/g, '<h2>').replace(/<\/h1>/g, '</h2>')
      : dispatchHtml(first.dispatch, reportedPeople([first.dispatch], people));
    // The server-rendered lead needs the same permanent headline link as the
    // client; the wrapper also marks the actual lead, independently of source links.
    const linked = 'article' in first
      ? storyHtml.replace('<h2>', `<h2><a href="${esc(newsArticlePath(first.id))}">`).replace('</h2>', '</a></h2>')
      : storyHtml;
    return `<section data-news-lead="${esc(first.id)}">${linked}<ul>${stories.slice(1).filter(story => story.id !== feature?.id).slice(0, 3).map(story => `<li><a href="${newsArticlePath(story.id)}">${esc('article' in story ? story.article.headline : story.dispatch.headline)}</a></li>`).join('')}</ul></section>`;
  }).join('');
  return { ...tags, jsonLd: collection(tags, [...dispatches.map(dispatch => ({ name: dispatch.headline, path: newsArticlePath(dispatch.id) })), ...articles.map(article => ({ name: article.headline, path: newsArticlePath(article.id) }))]),
    bodyHtml: `<main><h1>${NEWS_NAME}: ${NEWS_BRAND.goose ? "the sports tabloid of the Kaggleverse" : "ARC-AGI-3 and ARC-AGI-2 contest reporting"}</h1><p>Source-linked competition reporting, meaningful moves and the people behind the teams. Each report preserves its dates and evidence; the linked Kaggle pages provide current standings.</p>${boardPendingHtml(articles, dispatches)}<nav><h2>Inside</h2><ul>${insideLinks(articles, dispatches).map(item => `<li><a href="${esc(item.href)}">${esc(item.title)}</a> ${esc(item.text)}</li>`).join('')}</ul><p><a href="/news/feed.xml">RSS feed</a> · <a href="${NEWS_STAFF_PATH}">About the Paper</a></p></nav>${socialHtml}${wire.length ? `<h2>What's news</h2><ul>${wire.slice(0, 8).map(story => `<li><a href="${wirePath(story.id)}">${esc(story.headline)}</a> (${esc(competitionName(story.competition))})</li>`).join('')}</ul>` : ''}${discussions.length ? discussionsHtml(recentDiscussions(discussions).slice(0, 3)) : ''}${leadsHtml || '<p>The first edition is being prepared.</p>'}</main>` };
}
/** Card pages and the collection list share the same sourced record and links, drawn here as plain HTML for readers and crawlers. */
function collectionEntryHtml(entry: CollectionEntry): string {
  const teamUrl = entry.cardUrl ?? entry.profileUrl;
  const roster = entry.members.length ? `<ul>${entry.members.map(member => `<li><a href="${esc(member.cardUrl ?? (member.personId ? personPath(member.personId) : `https://www.kaggle.com/${encodeURIComponent(member.handle)}`))}">${esc(member.name || member.handle)}</a></li>`).join('')}</ul>` : '';
  const standing = entry.rank == null ? '' : `Rank ${entry.rank}${entry.score != null ? `, score ${entry.score}` : ''} · `;
  return `<section><h3>${esc(competitionName(entry.competition))} · <a href="${esc(teamUrl)}">${esc(entry.teamName)}</a></h3><p>${standing}<a href="${esc(entry.sourceUrl ?? entry.profileUrl)}">${esc(collectionStandingLabel(entry))} ↗</a></p>${roster}</section>`;
}
function collectionCardHtml(card: CollectionCard, standalone = false): string {
  const heading = standalone ? 'h1' : 'h2';
  const earned = collectionEarnedLine(card);
  const career = card.career;
  const medals = career?.medals;
  const profile = career && (career.tier || medals || career.rank?.current || career.joinedYear || career.organisation)
    ? `<section><h3>Kaggle profile</h3><ul>${[career.tier ? `Competitions tier: ${career.tier}` : '', medals ? `Medals: ${medals.gold} gold, ${medals.silver} silver, ${medals.bronze} bronze` : '',
      career.rank?.current ? `Overall rank: ${career.rank.current}${career.rank.outOf ? ` of ${career.rank.outOf}` : ''}${career.rank.best ? `, best ${career.rank.best}` : ''}` : '',
      medals || career.rank?.current ? `Profile date: ${newsDate(career.checkedAt)}` : '',
      career.joinedYear ? `On Kaggle since ${career.joinedYear}` : '', career.organisation ? `Organisation: ${career.organisation}` : ''].filter(Boolean).map(line => `<li>${esc(line)}</li>`).join('')}${career.profileUrl ? `<li><a href="${esc(career.profileUrl)}">Kaggle profile</a></li>` : ''}</ul></section>` : '';
  const past = card.pastCards.length ? `<section><h3>Earlier cards</h3><ul>${card.pastCards.map(item => `<li><a href="${esc(item.hallOfFameUrl)}">${esc(item.season ?? 'Earlier')} · ${esc(item.label)}</a>${item.imageSrc ? ` <img src="${esc(encodeURI(item.imageSrc))}" alt="${esc(item.imageAlt)}" loading="lazy"/>` : ''}</li>`).join('')}</ul></section>` : '';
  const history = card.teamHistory.length ? `<section><h3>Teams</h3><ul>${card.teamHistory.map(team => `<li><a href="${esc(team.cardUrl ?? team.profileUrl)}">${esc(team.teamName)}</a> · ${esc(competitionName(team.competition))} ${esc(team.season)}${team.status === 'previous' ? ' · earlier team' : ''}</li>`).join('')}</ul></section>` : '';
  const rows = career?.rows.length ? `<section><h3>Completed Kaggle competitions</h3><ul>${[...career.rows].sort((a, b) => a.rank / a.fieldSize - b.rank / b.fieldSize).slice(0, 14).map(row => `<li><a href="${esc(row.competitionUrl)}">${esc(row.competition)}</a>${row.year ? ` (${row.year})` : ''} · ${row.rank} of ${row.fieldSize}${row.medal ? ` · ${row.medal} medal` : ''}</li>`).join('')}</ul></section>` : '';
  const highlights = standalone && card.highlights.length ? `<section><h3>On the record</h3><ul>${card.highlights.map(fact => `<li>${esc(fact.text)} <a href="${esc(fact.sourceUrl)}">Source</a> · as of ${esc(newsDate(fact.checkedAt))}</li>`).join('')}</ul></section>` : '';
  const stories = card.stories.length ? `<section><h3>In the Digest</h3><ul>${card.stories.map(story => `<li><a href="${esc(story.url)}">${esc(story.headline)}</a> · ${esc(newsDate(story.publishedAt))}</li>`).join('')}</ul></section>` : '';
  return `<article id="card-${esc(card.id)}"><${heading}><a href="${esc(card.cardUrl)}">${esc(card.name)}</a></${heading}><p>${esc(collectionRoleLabel(card))} · ${esc(collectionTeamCompetition(card) ?? card.season)}${earned ? ` · Earned this card: ${esc(earned)}` : ''}</p>${card.art ? `<img src="${esc(encodeURI(card.art.src))}" alt="${esc(card.art.alt)}" loading="lazy"/>` : ''}<p>${esc(card.description)}</p>${profile}${highlights}${past}${history}${card.entries.map(collectionEntryHtml).join('')}${rows}${stories}${card.honors.map(honor => `<p><a href="${esc(honor.sourceUrl)}">${esc(honor.label)}</a> · ${esc(honor.season)}</p>`).join('')}${card.accounts.length ? `<section><h3>Accounts</h3><ul>${card.accounts.map(account => `<li><a href="${esc(account.url)}">${esc(account.label)}</a></li>`).join('')}</ul></section>` : ''}<p><a href="${esc(card.profileUrl)}">${card.kind === 'person' ? 'Profile in the Digest' : 'Team profile'}</a> · <a href="${esc(card.cardUrl)}">Share this card</a></p></article>`;
}
/** The catalog in the browser's default order: one section per heading (current set, career cards, other contests,
 *  2026 archive), cards by name inside each. */
function catalogGroupsHtml(cabinet: NewsCollection): string {
  const cards = cabinet.cards.filter(catalogCardVisible).map(card => ({ card, group: catalogGroup(card, cabinet.sets) }))
    .sort((a, b) => a.group.order - b.group.order || a.card.name.localeCompare(b.card.name, 'en', { sensitivity: 'base' }));
  const runs: { group: CatalogGroup; cards: CollectionCard[] }[] = [];
  for (const { card, group } of cards) {
    if (runs.at(-1)?.group.id === group.id) runs.at(-1)!.cards.push(card);
    else runs.push({ group, cards: [card] });
  }
  return runs.map(run => `<section id="set-${esc(run.group.id)}"><h2>${esc(run.group.heading)}</h2>${run.group.note ? `<p>${esc(run.group.note)}</p>` : ''}${run.cards.map(card => collectionCardHtml(card)).join('')}</section>`).join('');
}
function collectionCardMeta(card: CollectionCard, cabinet: NewsCollection): RouteMetaTags {
  const title = collectionCardTitle(card);
  const description = collectionCardDescription(card);
  const url = `${SITE_ORIGIN}${card.cardUrl}`;
  // The same collection-aware version the share route checks; a card-only version would 302 on every crawl.
  const image = `${SITE_ORIGIN}${collectionSharePath(card, cabinet)}`;
  return completeMeta({ title, description, url, image, imageAlt: collectionShareAlt(card), imageWidth: COLLECTION_SHARE_WIDTH, imageHeight: COLLECTION_SHARE_HEIGHT,
    jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': url, url, name: title, description,
      isPartOf: { '@id': `${SITE_ORIGIN}/news/cards` }, primaryImageOfPage: { '@type': 'ImageObject', url: image, width: COLLECTION_SHARE_WIDTH, height: COLLECTION_SHARE_HEIGHT },
      mainEntity: { '@type': card.kind === 'person' ? 'Person' : 'Organization', name: card.name, url } }] },
    bodyHtml: `<main><p><a href="/news/cards">${NEWS_BRAND.goose ? "All Kaggleverse cards" : "All ARC Prize cards"}</a></p>${collectionCardHtml(card, true)}<p><a href="/news">${esc(NEWS_NAME)}</a></p></main>` });
}
/** A missing publication and a failed read need different status, copy and retry links. */
function unavailableStoryMeta(route: string, failed: boolean): { tags: RouteMetaTags; status: number } {
  const heading = failed ? 'We couldn’t load this story' : NEWS_STORY_MISSING.heading;
  const description = failed
    ? 'The site is temporarily unable to retrieve this article. This is a loading problem; publication status could not be checked.'
    : NEWS_STORY_MISSING.description;
  return { status: failed ? 503 : 404, tags: completeMeta({ title: `${heading} | ${NEWS_NAME}`, description,
    url: `${SITE_ORIGIN}${route}`, noindex: true,
    bodyHtml: `<main><h1>${esc(heading)}</h1><p>${esc(description)}</p><p><a href="${esc(route)}">${failed ? 'Try again' : 'Check again'}</a> · <a href="/news">Read the latest stories →</a></p></main>` }) };
}

export function resolveNewsMeta(route: string): { tags: RouteMetaTags; status: number } | null {
  if (route !== '/news' && !route.startsWith('/news/')) return null;
  const storyRoute = route.match(/^\/news\/([a-z0-9][a-z0-9-]{0,99})$/);
  let archive: ReturnType<typeof loadNewsArchive>;
  try { archive = loadNewsArchive(); }
  catch (error) {
    // Readers must not mistake an unreadable archive for proof that nothing was published.
    if (storyRoute) return unavailableStoryMeta(route, true);
    throw error;
  }
  const { articles, competitors, dispatches = [], people = [], social = [], discussions = [], wire = [], wireLatest = [] } = archive.index;
  if (route === '/news') {
    const tags = frontPageMeta(articles, dispatches, wire, social, discussions, people, competitors);
    return { status: 200, tags };
  }
  if (route === NEWS_TIPS_PATH) return { status: 200, tags: completeMeta({ title: `Talk to me, Goose | ${NEWS_NAME}`, description: 'Send the newsroom a hot tip, an original source or a correction.', url: SITE_ORIGIN + NEWS_TIPS_PATH,
    bodyHtml: `<main><h1>Talk to me, Goose.</h1><p>An upset brewing? A surprise alliance? A bit of public code that changes the race?</p><p>Send us the original link, tell us what changed and when, and point us toward the people who know the story.</p><p><a href="${esc(NEWS_CONTACT.tipUrl)}">${esc(NEWS_CONTACT.tipLabel)}</a></p><p>Corrections are welcome too. Include the story address and the detail we should check.</p><p><a href="${esc(NEWS_CONTACT.communityUrl)}">${esc(NEWS_CONTACT.communityLabel)}</a></p><a href="/news">Back to the paper</a></main>` }) };
  if (route === '/news/wire') return { status: 200, tags: wireMeta(wire, articles, wireLatest) };
  const wireRoute = route.match(/^\/news\/wire\/([a-z0-9-]+)$/);
  if (wireRoute) {
    const { story, rejected } = loadWireStory(wireRoute[1]);
    return story ? { status: 200, tags: wireStoryMeta(story, articles) } : unavailableStoryMeta(route, rejected);
  }
  if (route === '/news/cards') {
    const cabinet = getNewsCollection();
    const { people: otherPeople, teams: otherTeams } = uncardedCast({ people, competitors }, cabinet.cards);
    const otherCast = `<details><summary>More people and teams without cards</summary><ul>${otherPeople.map(person => `<li>${personLink(person)}</li>`).join('')}${otherTeams.map(team => `<li><a href="${esc(competitorPath(team.id))}">${esc(team.name)}</a> · ${esc(competitionName(team.competition))}</li>`).join('')}</ul></details>`;
    const tags = completeMeta({ ...ROUTE_META_TAGS['/news/cards'], ...cardFor(articles),
      bodyHtml: `<main><h1>${NEWS_BRAND.goose ? 'Kaggleverse cards' : 'ARC Prize 2026 cards'}</h1><p>${esc(NEWS_NAME)}’s permanent ${esc(cabinet.season)} collection, commissioned by ${esc(cabinet.commissionedBy)}. Every Kaggle competitor, competition sponsor and team has its own card, with shareable links between their records. Standings move until a competition closes; final results come from the private leaderboard.</p>${catalogGroupsHtml(cabinet)}${otherCast}<p><a href="/news">${esc(NEWS_NAME)}</a></p></main>` });
    return { status: 200, tags: { ...tags, jsonLd: collection(tags, cabinet.cards.filter(catalogCardVisible).map(card => ({ name: card.name, path: card.cardUrl }))) } };
  }
  const cardRoute = route.match(/^\/news\/cards\/([a-z0-9-]+)$/);
  if (cardRoute) {
    const cabinet = getNewsCollection();
    const { cards } = cabinet;
    const card = cards.find(item => item.id === cardRoute[1]);
    if (card) return { status: 200, tags: collectionCardMeta(card, cabinet) };
    const separated = splitTeamCards(cards, cardRoute[1]);
    if (separated.length) {
      const heading = `${separated[0].name} competition cards`;
      return { status: 200, tags: completeMeta({
        title: `${heading} | ${NEWS_NAME}`, description: 'Choose a competition to see its team roster and standings.', url: SITE_ORIGIN + route,
        bodyHtml: `<main><h1>${esc(heading)}</h1><ul>${separated.map(entry => `<li><a href="${esc(entry.cardUrl)}">${esc(collectionTeamCompetition(entry) ?? entry.name)}</a></li>`).join('')}</ul></main>`,
      }) };
    }
    return { status: 404, tags: completeMeta({ title: `Card not found | ${NEWS_NAME}`, description: 'This card could not be found. Visit the Card Cabinet to browse the collection.', url: `${SITE_ORIGIN}${route}`, noindex: true,
      bodyHtml: '<main><h1>Card not found</h1><p><a href="/news/cards">Browse the Card Cabinet</a></p></main>' }) };
  }
  if (route === NEWS_ARCHIVE.path) return { status: 200, tags: storyArchiveMeta(articles, dispatches) };
  if (route === ARC_2026_ARCHIVE.path) return { status: 200, tags: arcArchiveMeta(articles, dispatches) };
  if (route === NEWS_STAFF_PATH || route === '/news/how-this-is-made') return { status: 200, tags: staffMeta() };
  const personRoute = route.match(/^\/news\/people\/([a-z0-9-]+)$/);
  if (personRoute) { const person = people.find(item => item.id === personRoute[1]); if (person) return { status: 200, tags: personMeta(person, articles, competitors) }; }
  const profile = route.match(/^\/news\/competitors\/([a-z0-9-]+)$/);
  if (profile) { const record = competitors.find(record => record.id === profile[1]); if (record) return { status: 200, tags: competitorMeta(record, articles, people) }; }
  const article = articles.find(article => newsArticlePath(article.id) === route);
  if (article) return { status: 200, tags: newsArticleMeta(article, dispatches, people, competitors, articles) };
  const dispatch = dispatches.find(item => newsArticlePath(item.id) === route);
  if (dispatch) return { status: 200, tags: completeMeta({
    title: dispatchTitle(dispatch), description: dispatchDescription(dispatch),
    url: `${SITE_ORIGIN}${route}`, type: 'article', publishedTime: dispatch.publishedAt, section: competitionName(dispatch.competition),
    ...(dispatch.image ? { image: `${SITE_ORIGIN}${dispatch.image.src}`, imageAlt: dispatch.image.alt } : cardFor(articles)),
    jsonLd: dispatchStructuredData(dispatch, SITE_ORIGIN), bodyHtml: `<main>${storyPageHtml(dispatch, { people, articles, dispatches, competitors })}</main>`,
  }) };

  if (storyRoute) {
    const rejected = archive.skipped.some(item => ['articles', 'dispatches'].some(folder => item.file === `${folder}/${storyRoute[1]}.json`));
    return unavailableStoryMeta(route, rejected);
  }
  return { status: 404, tags: completeMeta({ title: `Page not found | ${NEWS_NAME}`, description: 'This newspaper page could not be found. Visit the newspaper front page for current coverage.', url: `${SITE_ORIGIN}${route}`, noindex: true }) };
}
const latest = (values: string[]) => values.reduce<string | undefined>((max, value) => !max || value > max ? value : max, undefined);
/** News URLs with a real last-change time: publication for editions, last check for notebooks. */
export function newsSitemapEntries(): { url: string; lastmod?: string }[] {
  const { articles, competitors, dispatches = [], people = [], wire = [] } = getNewsIndex();
  // The sitemap still lists every story and profile when the Cabinet cannot be built; only the card URLs drop out.
  const cabinet = tryNewsCollection();
  return [
    { url: `${SITE_ORIGIN}/news`, lastmod: latest([...articles.map(article => article.publishedAt), ...dispatches.map(dispatch => dispatch.publishedAt), ...wire.map(story => story.publishedAt)]) },
    { url: `${SITE_ORIGIN}/news/wire`, lastmod: latest(wire.map(story => story.publishedAt)) },
    { url: `${SITE_ORIGIN}/news/cards`, lastmod: cabinet?.updatedAt },
    ...(cabinet?.cards ?? []).map(card => ({ url: `${SITE_ORIGIN}${collectionCardPath(card.id)}`, lastmod: cabinet!.updatedAt })),
    { url: `${SITE_ORIGIN}${NEWS_ARCHIVE.path}`, lastmod: publishedStories(articles, dispatches)[0]?.publishedAt },
    { url: `${SITE_ORIGIN}${ARC_2026_ARCHIVE.path}`, lastmod: arc2026Stories(articles, dispatches)[0]?.publishedAt },
    { url: `${SITE_ORIGIN}${NEWS_STAFF_PATH}` },
    { url: `${SITE_ORIGIN}${NEWS_TIPS_PATH}` },
    ...people.map(person => ({ url: `${SITE_ORIGIN}${personPath(person.id)}`, lastmod: latest([...person.accounts.map(account => account.checkedAt), ...person.memberships.map(member => member.lastObservedAt)]) })),
    ...dispatches.map(dispatch => ({ url: `${SITE_ORIGIN}${newsArticlePath(dispatch.id)}`, lastmod: dispatch.publishedAt })),
    ...articles.map(article => ({ url: `${SITE_ORIGIN}${newsArticlePath(article.id)}`, lastmod: article.publishedAt })),
    ...competitors.map(record => ({ url: `${SITE_ORIGIN}${competitorPath(record.id)}`, lastmod: record.lastObservedAt })),
  ];
}
export const newsSitemapUrls = (): string[] => newsSitemapEntries().map(entry => entry.url);
/** RSS follows permanent story URLs for both scheduled editions and wiki dispatches. */
export function newsRss(): string {
  const { articles, dispatches = [] } = getNewsIndex();
  const stories = publishedStories(articles, dispatches);
  const feed = `${SITE_ORIGIN}/news/feed.xml`;
  const built = stories[0]?.publishedAt;
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${esc(NEWS_NAME)}</title><link>${SITE_ORIGIN}/news</link><atom:link href="${feed}" rel="self" type="application/rss+xml"/><description>Source-linked competition news, meaningful moves and the people behind major Kaggle contests.</description><language>en</language>${built ? `<lastBuildDate>${new Date(built).toUTCString()}</lastBuildDate>` : ''}<ttl>60</ttl>${stories.slice(0, 40).map(story => {
    const link = `${SITE_ORIGIN}${newsArticlePath(story.id)}`;
    const edition = 'stats' in story;
    const image = edition ? `${SITE_ORIGIN}${articleCardPath(story)}` : story.image ? `${SITE_ORIGIN}${story.image.src}` : null;
    const alt = edition ? articleCardAlt(story) : story.image?.alt;
    const dimensions = edition ? ` type="image/png" width="${NEWS_CARD_WIDTH}" height="${NEWS_CARD_HEIGHT}"` : '';
    return `<item><title>${esc(story.headline)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><pubDate>${new Date(story.publishedAt).toUTCString()}</pubDate><category>${esc(competitionName(story.competition))}</category><description>${esc(story.dek ?? story.sections[0]?.text ?? story.headline)}</description>${image ? `<media:content url="${esc(image)}" medium="image"${dimensions}><media:description>${esc(alt ?? story.headline)}</media:description></media:content>` : ''}</item>`;
  }).join('')}</channel></rss>`;
}
