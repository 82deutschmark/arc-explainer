#!/usr/bin/env python3.13
# Author: GPT-6 / Codex (reasoning effort not exposed); GPT-6.1 Sol / Codex; GPT-6 / Codex; GPT-6 Sol / Codex; Claude Opus 5.5 Max; Claude Opus 5.5
# Date: 14-Nov-2026 (Claude Opus 5.5); 02-November-2026
# 25-Nov-2026 (GPT-6 / Codex): validate selected story card faces at the host gate.
# 14-Nov-2026 (Claude Opus 5.5): dispatch and wire citations point at their permanent pages, not index anchors.
# 09-Nov-2026: Tufa cast and card correction by GPT-6.1 Sol / Codex (effort inherited).
# PURPOSE: Prepare auditable ARC Daily evidence, validate the scheduled writer's prose, and publish
# immutable JSON articles, social dispatches, sourced people and competitor observations consumed by shared/news.ts.
# 12-Oct-2026: selected public Kaggle discussion threads join the edition's dated source evidence.
# 10-Oct-2026 (Claude Opus 5.5): --writer records the backup desk honestly in generatedBy.
# 15-Oct-2026 (Claude Opus 5.5 Max): editorial assignments expire (expiresAt, default 72 hours) instead
# of riding along in every edition's intake once held or carried.
# 11-Oct-2026: briefs carry wire developments and unresolved editorial assignments; publication records their disposition.
# Covered illustrated commissions require their approved native base, composed for the actual issue.
# Archives selected score trails for the editor-requested dated illustration history chart.
# SRP/DRY check: Pass — uses existing board API and shared news contract; no model API or git calls.
"""Deterministic newsroom plumbing. The scheduled model writes the journalism."""
import argparse
from datetime import datetime, timedelta, timezone
import hashlib
import json
import math
from pathlib import Path
import re
import socket
import sys
import urllib.error
import urllib.request
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo

UTC = timezone.utc
ET = ZoneInfo('America/New_York')
ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://arc.markbarney.net'
# Existing board services, not the Goose coverage directory or a featured cast.
BOARD_FEEDS = json.loads((ROOT / 'shared/newsBoardFeeds.json').read_text())
REGISTERED_COMPETITIONS = set(json.loads((ROOT / 'shared/gooseDirectory.json').read_text())['competitions'])
NARRATIVE = {'id', 'headline', 'dek', 'sections', 'teamIds', 'discord'}


def stamp(value):
    if not isinstance(value, str):
        raise ValueError('timestamp must be an ISO string')
    result = datetime.fromisoformat(value.replace('Z', '+00:00'))
    if result.tzinfo is None:
        raise ValueError('timestamp must include timezone')
    return result.astimezone(UTC)


def iso(value):
    return value.astimezone(UTC).isoformat(timespec='seconds').replace('+00:00', 'Z')


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, sort_keys=True, indent=2, allow_nan=False) + '\n').encode()


def digest(value):
    return hashlib.sha256(encoded(value)).hexdigest()


def load(path):
    return json.loads(Path(path).read_text(), parse_constant=lambda s: (_ for _ in ()).throw(ValueError(s)))


def write(path, value):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(encoded(value))


def windows(edition, now):
    local = now.astimezone(ET)
    scheduled = local.replace(hour=6 if edition == 'morning' else 18, minute=0, second=0, microsecond=0)
    cutoff = min(now, scheduled.astimezone(UTC))
    baseline = (cutoff.replace(hour=0, minute=0, second=0, microsecond=0) if edition == 'morning'
                else (scheduled - timedelta(days=1)).astimezone(UTC))
    return local.date().isoformat(), cutoff, baseline, now < scheduled


def finite(value):
    return isinstance(value, (float, int)) and not isinstance(value, bool) and math.isfinite(value)


def boundary(snaps, when):
    eligible = [s for s in snaps if stamp(s['t']) <= when]
    found = max(eligible, key=lambda s: stamp(s['t'])) if eligible else None
    return found if found and when - stamp(found['t']) <= timedelta(minutes=90) else None


def observation(team_id, row, trail, target, latest_at, pinned):
    """Change-only trails can carry values while still tracked, never beyond an exit.

    Outside top-300 coverage, only an exact observation or the original continuously
    pinned team is safe. New featured identities do not retroactively expand coverage.
    """
    if target == latest_at:
        return [iso(target), row[4], row[0]]
    pts = [p for p in trail.get('pts', []) if stamp(p[0]) <= target]
    if not pts:
        return None
    p = max(pts, key=lambda p: stamp(p[0]))
    exact = stamp(p[0]) == target
    if exact or team_id == pinned:
        return p
    later = [q for q in trail.get('pts', []) if stamp(q[0]) > target]
    next_point = min(later, key=lambda q: stamp(q[0])) if later else None
    # A score-changing re-entry after a long silent interval could hide an exit.
    # The legacy feed has no coverage ledger, so withhold this comparison.
    possible_gap = next_point and next_point[1] != p[1] and stamp(next_point[0]) - stamp(p[0]) > timedelta(minutes=90)
    if row[0] <= 300 and p[2] <= 300 and not possible_gap:
        return p
    return None


# Allowed edition writers, shared with the site (shared/news.ts) and the wire through one file, so a
# writer the site would refuse can never be published. Historical credits stay; the backup is Sonnet 5.5.
WRITERS = tuple(json.loads((ROOT / 'shared/newsWriters.json').read_text())['edition'])


def board_brief(board, competition, edition, now, actual_now, source_url, source_hash, launch_preview=False, writer='gpt-6.1-sol'):
    date, cutoff, baseline_target, preview = windows(edition, now)
    if launch_preview:
        cutoff, preview = now, True
    slug = f'arc-prize-2026-{competition.replace("arc-", "arc-agi-")}'
    if board.get('competition') != slug:
        raise ValueError('competition mismatch')
    latest, history = board['latest'], board['history']
    if latest.get('competition', slug) != slug:
        raise ValueError('latest competition mismatch')
    latest_at = stamp(latest['fetched'])
    if latest_at > actual_now:
        raise ValueError('latest observation is in the future')
    if actual_now - latest_at > timedelta(minutes=90):
        raise ValueError('latest observation is over 90 minutes old')
    snaps = history['snaps']
    if not snaps or any(stamp(s['t']) > actual_now for s in snaps):
        raise ValueError('invalid/future snapshot history')
    closing = boundary(snaps, cutoff)
    if not closing:
        raise ValueError('no observation within 90 minutes at or before edition cutoff')
    closing_at = stamp(closing['t'])
    baseline = boundary(snaps, baseline_target)
    baseline_at = stamp(baseline['t']) if baseline else None
    rows = latest['rows']
    if not rows or len({r[1] for r in rows}) != len(rows):
        raise ValueError('missing rows or duplicate team IDs')
    stats, observations, comparisons = [], {}, {}
    for row in rows:
        if (len(row) < 7 or not isinstance(row[1], str) or not row[1].isdigit()
                or not isinstance(row[0], int) or row[0] < 1 or not finite(row[4])):
            raise ValueError('invalid leaderboard row')
        tid = row[1]
        trail = history['trails'].get(tid, {})
        for p in trail.get('pts', []):
            if len(p) != 3 or not finite(p[1]) or not isinstance(p[2], int) or p[2] < 1 or stamp(p[0]) > actual_now:
                raise ValueError('invalid trail observation')
        # ARC3's original pinned team was tracked throughout the existing collector.
        continuously_pinned = None  # No contestant gets a hard-coded coverage exception.
        end = observation(tid, row, trail, closing_at, latest_at, continuously_pinned)
        start = observation(tid, row, trail, baseline_at, latest_at, continuously_pinned) if baseline_at else None
        if not end:
            continue
        stat = {'teamId': tid, 'name': row[2], 'rank': end[2], 'score': end[1],
                'rankChange': start[2] - end[2] if start else None,
                'scoreChange': round(end[1] - start[1], 10) if start else None}
        stats.append(stat)
        comparisons[tid] = {'start': start, 'end': end}
        observations[tid] = {'name': row[2], 'members': [s for s in row[6].split(',') if s],
                             'observedAt': iso(latest_at)}
    stats.sort(key=lambda s: (s['rank'], s['teamId']))
    gainers = sorted([s for s in stats if s['scoreChange'] is not None and s['scoreChange'] > 0],
                     key=lambda s: (-s['scoreChange'], s['rank']))[:10]
    assigned_ids = {tid for assignment in open_editorial_assignments(ROOT, competition, actual_now)
                    for tid in assignment.get('teamIds', [])}
    # Uncompared high entries are leads to investigate, not proven debuts or gains.
    uncompared = {s['teamId'] for s in stats if s['rank'] <= 20 and s['scoreChange'] is None}
    selected_ids = {s['teamId'] for s in stats if s['rank'] <= 10} | uncompared | {s['teamId'] for s in gainers} | assigned_ids
    selected = [s for s in stats if s['teamId'] in selected_ids]
    if not selected:
        raise ValueError('no verified candidate observations at cutoff')
    note = ('Comparisons use observed snapshots at or before the stated boundaries. '
            'History covers the top 300 and tracked competitors; missing comparisons are unknown. '
            'Score-event entries are context, not net daily gains. Unfamiliar names are not necessarily new entrants.')
    if not baseline:
        note += ' No usable observation exists at the comparison baseline.'
    if preview:
        note += f' Launch/manual preview, actual cutoff {iso(cutoff)}; this is not the scheduled edition.'
    sources = [{'id': 'board', 'title': f'{competition.upper()} public leaderboard and observed history',
                'url': source_url, 'accessedAt': iso(actual_now)}]
    article_base = {'id': f'{date}-{edition}-{competition}' + ('-preview' if preview else ''), 'date': date, 'edition': edition,
                    'competition': competition, 'sources': sources, 'publishedAt': iso(actual_now),
                    'dataAsOf': iso(closing_at), 'baselineAt': iso(baseline_at) if baseline_at else None,
                    'generatedBy': writer, 'stats': selected, 'coverageNote': note}
    events = [e for e in board.get('events', []) if baseline_target < stamp(e['t']) <= closing_at]
    evidence = {'sourceSha256': source_hash, 'sourceUrl': source_url, 'accessedAt': iso(actual_now),
                'latestAt': iso(latest_at), 'cutoffAt': iso(cutoff), 'baselineTargetAt': iso(baseline_target),
                'closingSnapshot': closing, 'baselineSnapshot': baseline,
                'comparisons': {tid: comparisons[tid] for tid in sorted(selected_ids & comparisons.keys())},
                'events': events, 'observations': {tid: observations[tid] for tid in sorted(selected_ids & observations.keys())},
                'scoreHistory': {tid: [p for p in history['trails'].get(tid, {}).get('pts', [])
                                      if stamp(p[0]) <= closing_at]
                                 for tid in sorted(selected_ids & observations.keys())}}
    return {'status': 'ready', 'articleBase': article_base, 'evidence': evidence,
            'candidates': {'leaders': [s['teamId'] for s in selected if s['rank'] <= 10],
                           'featured': [], 'uncomparedHighEntries': sorted(uncompared), 'gainers': [s['teamId'] for s in gainers]}}


def fetch(url):
    for attempt in range(2):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'ARC-Daily-newsroom'}), timeout=30) as r:
                raw = r.read(20_000_001)
            break
        except (urllib.error.URLError, TimeoutError) as error:
            transient = (isinstance(error, urllib.error.HTTPError) and error.code in (429, 502, 503, 504)
                         or isinstance(error, TimeoutError)
                         or isinstance(getattr(error, 'reason', None), TimeoutError))
            if attempt or not transient:
                raise
            print(f'Board request interrupted ({error}); retrying once.', file=sys.stderr)
    if len(raw) > 20_000_000:
        raise ValueError('board exceeds 20 MB limit')
    return json.loads(raw, parse_constant=lambda value: (_ for _ in ()).throw(ValueError(value))), hashlib.sha256(raw).hexdigest()


def board_failure(error, url):
    """Describe observed failure without mistaking local access for a site outage."""
    result = {'status': 'error', 'error': str(error), 'sourceUrl': url}
    if isinstance(error, urllib.error.HTTPError):
        result.update(errorKind='http', httpStatus=error.code,
                      recovery='The server returned an HTTP error. Temporary 429/502/503/504 responses receive one retry; report the exact status if the request still fails.')
    elif isinstance(getattr(error, 'reason', error), socket.gaierror):
        result.update(errorKind='name-resolution', recovery='Hostname resolution failed in this execution environment; this does not establish a site outage. Check the active network permissions and use the authorized network-enabled execution path before retrying once. Do not change DNS or weaken security settings.')
    elif isinstance(error, (PermissionError, urllib.error.URLError, TimeoutError)):
        result.update(errorKind='access-or-transport', recovery='Check this execution environment’s filesystem/network permissions and the underlying error before attributing failure to the source.')
    else:
        result.update(errorKind='evidence', recovery='Check the evidence or content error; network retries cannot repair invalid or stale evidence.')
    return result


def add_notebook_sources(item, competition, actual_now, root=ROOT):
    """Reuse only dated, explicitly sourced public facts; never synthesize biographies."""
    path = Path(root) / 'content/news/competitors.json'
    if not path.exists():
        return
    records = load(path)
    validate_notebook(records)
    known = {s['teamId'] for s in item['articleBase']['stats']}
    facts = []
    for record in records:
        if record['competition'] != competition or record['teamId'] not in known:
            continue
        for index, fact in enumerate(record.get('facts', [])):
            if (not fact.get('text') or not fact.get('sourceTitle')
                    or not fact.get('sourceUrl', '').startswith('https://')
                    or stamp(fact['checkedAt']) > actual_now):
                raise ValueError('invalid sourced competitor fact')
            source_id = f"fact-{record['teamId']}-{index}"
            item['articleBase']['sources'].append({'id': source_id, 'title': fact['sourceTitle'],
                                                  'url': fact['sourceUrl'], 'accessedAt': fact['checkedAt']})
            facts.append({'teamId': record['teamId'], 'sourceId': source_id, **fact})
    item['evidence']['competitorFacts'] = facts


ASSIGNMENT_LIFE = timedelta(hours=72)


def assignment_expired(assignment, now):
    """A held or carried assignment used to ride along in every edition forever, because only a
    'covered' decision closes one. It now also ends at its `expiresAt`, or 72 hours after
    `createdAt` when the editor set no expiry; set a later `expiresAt` for a longer commission."""
    expires = stamp(assignment['expiresAt']) if assignment.get('expiresAt') else stamp(assignment['createdAt']) + ASSIGNMENT_LIFE
    return now >= expires


def open_editorial_assignments(root, competition, now):
    """Carry an assignment until a published edition covers it or it expires."""
    directory = Path(root) / 'content/news'
    path = directory / 'editorial-assignments.json'
    assignments = [a for a in (load(path) if path.exists() else []) if not assignment_expired(a, now)]
    decisions = {}
    for proof_path in (directory / 'evidence').glob('*.json'):
        proof = load(proof_path)
        when = stamp(proof.get('accessedAt', '1970-01-01T00:00:00Z'))
        if when > now:
            continue
        for review in proof.get('intakeReview', []):
            if review['id'].startswith('editorial-') and (review['id'] not in decisions or when > decisions[review['id']][0]):
                decisions[review['id']] = (when, review['disposition'])
    return [assignment for assignment in assignments
            if assignment['competition'] == competition and assignment.get('status', 'pending') == 'pending'
            and stamp(assignment['createdAt']) <= now
            and decisions.get(f"editorial-{assignment['id']}", (None, None))[1] != 'covered']


def add_edition_intake(item, competition, actual_now, root=ROOT):
    """Make every wire item since the prior edition, plus deferred items, an explicit desk decision.

    Edition intake is separate from the statistical baseline: a morning edition's UTC
    score comparison must not discard wire news from the preceding Eastern evening.
    """
    directory = Path(root) / 'content/news'
    base, evidence = item['articleBase'], item['evidence']
    cutoff = stamp(evidence['cutoffAt'])
    local = cutoff.astimezone(ET)
    since = ((local - timedelta(days=1)).replace(hour=18, minute=0, second=0, microsecond=0)
             if base['edition'] == 'morning' else local.replace(hour=6, minute=0, second=0, microsecond=0))
    previous, previous_proof = None, {}
    for path in (directory / 'articles').glob('*.json'):
        article = load(path)
        if article['competition'] != competition or article['id'] == base['id'] or article['id'].endswith('-preview'):
            continue
        proof_path = directory / 'evidence' / path.name
        if not proof_path.exists():
            continue
        proof = load(proof_path)
        # Special reports share the article/evidence folders but are not edition boundaries.
        # Keep a missing cutoff fatal for a scheduled edition: its evidence still needs repair.
        if 'cutoffAt' not in proof and not re.fullmatch(r'\d{4}-\d{2}-\d{2}-(?:morning|evening)-arc-[23]', article['id']):
            continue
        boundary_at = stamp(proof['cutoffAt'])
        if boundary_at < cutoff and (previous is None or boundary_at > stamp(previous_proof['cutoffAt'])):
            previous, previous_proof = article, proof
    if previous:
        since = stamp(previous_proof['cutoffAt'])
    deferred = {review['id'] for review in previous_proof.get('intakeReview', [])
                if review['id'].startswith(('wire-', 'dispatch-')) and review['disposition'] in ('held', 'carried')}
    stories, limits = {'wireStories': [], 'dispatches': []}, []
    for folder, kind, field in [('wire', 'wire', 'wireStories'), ('dispatches', 'dispatch', 'dispatches')]:
        for path in (directory / folder).glob('*.json'):
            try:
                story = load(path)
                published = stamp(story['publishedAt'])
                source_id = f"{kind}-{story['id']}"
                if story['competition'] != competition or published > cutoff or not (published > since or source_id in deferred):
                    continue
                stories[field].append({**story, 'sourceId': source_id})
                # Permanent pages (shared/news.ts wirePath / newsArticlePath): an anchor on an index page dies with the index.
                story_url = f"{SITE}/news/wire/{story['id']}" if kind == 'wire' else f"{SITE}/news/{story['id']}"
                base['sources'].append({'id': source_id, 'title': story['headline'], 'url': story_url, 'accessedAt': iso(actual_now)})
            except (ValueError, KeyError, TypeError, OSError) as error:
                limits.append(f'{path.name}: {error}')
        stories[field].sort(key=lambda story: (story['publishedAt'], story['id']))
    assignments = open_editorial_assignments(root, competition, cutoff)
    for assignment in assignments:
        if assignment.get('targetEditionId') != base['id'] or assignment.get('placement') != 'front-page-feature':
            continue
        feature_id = assignment['featureId']
        if not isinstance(feature_id, str) or not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,99}', feature_id):
            raise ValueError('invalid reserved front-page feature ID')
        feature_path = directory / 'dispatches' / f'{feature_id}.json'
        feature = validate_dispatch(load(feature_path))
        if feature['competition'] != competition or stamp(feature['publishedAt']) > cutoff:
            raise ValueError('reserved front-page feature does not belong to this competition/cutoff')
        base['frontPageFeatureId'] = feature['id']
        evidence['frontPageFeatureId'] = feature['id']
    item['intake'] = {'since': iso(since), 'through': iso(cutoff),
                      'previousEditionId': previous['id'] if previous else None,
                      **stories, 'editorialAssignments': assignments, 'limitations': limits}
    # Only public wire data and assignment identifiers enter published evidence; desk instructions stay in the brief.
    evidence['wireIntake'] = {key: value for key, value in item['intake'].items() if key != 'editorialAssignments'}
    evidence['editorialIntake'] = [{'id': assignment['id'], 'title': assignment['title']} for assignment in assignments]


def prepare(edition, now=None, fetcher=fetch, actual_now=None, preview=False, writer='gpt-6.1-sol'):
    if writer not in WRITERS:
        raise ValueError(f'writer must be one of {WRITERS}')
    actual_now = actual_now or datetime.now(UTC)
    now = now or actual_now
    if now > actual_now:
        raise ValueError('--now may not be in the future')
    result = {'version': 1, 'preparedAt': iso(actual_now), 'edition': edition, 'competitions': {}}
    for comp, url in BOARD_FEEDS.items():
        try:
            board, sha = fetcher(url)
            result['competitions'][comp] = board_brief(board, comp, edition, now, actual_now, url, sha, preview, writer)
            add_notebook_sources(result['competitions'][comp], comp, actual_now)
            from newsroom_people import add_people_sources
            from newsroom_social import add_social_sources, add_discussion_sources
            add_social_sources(result['competitions'][comp], comp, actual_now, ROOT)
            add_discussion_sources(result['competitions'][comp], comp, actual_now, ROOT)
            add_people_sources(result['competitions'][comp], comp, actual_now, ROOT)
            add_edition_intake(result['competitions'][comp], comp, actual_now)
        except Exception as error:
            result['competitions'][comp] = board_failure(error, url)
    result['sha256'] = digest(result)
    return result


def text(value, label, maximum=20000):
    if not isinstance(value, str) or not value.strip() or len(value) > maximum:
        raise ValueError(f'invalid {label}')
    if re.search(r'<\s*/?\s*[A-Za-z][^>]*>', value):
        raise ValueError(f'raw HTML in {label}')
    return value


def web_source(url):
    parsed = urlsplit(url)
    if parsed.scheme != 'https' or not parsed.netloc or any(c.isspace() for c in url):
        raise ValueError('sources must be valid HTTPS URLs')


def contract_stamp(value):
    if not isinstance(value, str) or not re.fullmatch(r'\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})', value):
        raise ValueError('invalid public ISO timestamp')
    return stamp(value)


def validate_notebook(records):
    if not isinstance(records, list):
        raise ValueError('competitors.json must be an array')
    seen = set()
    for record in records:
        rid = record['id']
        if (record['competition'] not in REGISTERED_COMPETITIONS or not re.fullmatch(r'\d+', record['teamId'])
                or rid != f"{record['competition']}-{record['teamId']}" or len(rid) > 100 or rid in seen):
            raise ValueError('invalid or duplicate competitor identity')
        seen.add(rid)
        text(record['name'], 'competitor name')
        for key in ('aliases', 'members'):
            if not isinstance(record[key], list) or any(not isinstance(x, str) for x in record[key]):
                raise ValueError(f'invalid competitor {key}')
        if contract_stamp(record['firstObservedAt']) > contract_stamp(record['lastObservedAt']):
            raise ValueError('competitor observation dates are reversed')
        if not isinstance(record['facts'], list):
            raise ValueError('competitor facts must be an array')
        for fact in record['facts']:
            text(fact['text'], 'competitor fact')
            text(fact['sourceTitle'], 'competitor source title')
            web_source(fact['sourceUrl'])
            contract_stamp(fact['checkedAt'])


def neutralize(value):
    return re.sub(r'@(everyone|here|[!&]?\d+)', '@\u200b\\1', value)


def validate(draft, brief, root=ROOT):
    expected = dict(brief)
    sha = expected.pop('sha256', None)
    if sha != digest(expected):
        raise ValueError('brief checksum mismatch; prepare a new brief instead of editing evidence')
    if not isinstance(draft, dict):
        raise ValueError('article must be an object')
    item = next((v for v in brief['competitions'].values()
                 if v['status'] == 'ready' and v['articleBase']['id'] == draft.get('id')), None)
    if item is None:
        raise ValueError('article ID has no usable competition brief')
    base = item['articleBase']
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,99}', base['id']):
        raise ValueError('invalid article ID')
    for key in ('publishedAt', 'dataAsOf'):
        contract_stamp(base[key])
    if base['baselineAt']:
        contract_stamp(base['baselineAt'])
    for source in base['sources']:
        web_source(source['url'])
        contract_stamp(source['accessedAt'])
        text(source['id'], 'source ID')
        text(source['title'], 'source title')
    if len({s['id'] for s in base['sources']}) != len(base['sources']):
        raise ValueError('duplicate source IDs')
    if set(draft) - NARRATIVE - set(base) - {'intakeReview', 'image'}:
        raise ValueError('unknown article fields')
    for key in set(draft) & set(base):
        if draft[key] != base[key]:
            raise ValueError(f'cannot change verified {key}')
    if not NARRATIVE <= draft.keys():
        raise ValueError('missing narrative fields')
    text(draft['headline'], 'headline', 240)
    text(draft['dek'], 'dek', 700)
    source_ids = {s['id'] for s in base['sources']}
    if not isinstance(draft['sections'], list) or not 1 <= len(draft['sections']) <= 12:
        raise ValueError('article requires 1–12 sections')
    for section in draft['sections']:
        if not isinstance(section, dict) or set(section) - {'heading', 'text', 'sourceIds'}:
            raise ValueError('invalid section fields')
        text(section.get('text'), 'section text')
        if 'heading' in section:
            text(section['heading'], 'section heading', 240)
        refs = section.get('sourceIds')
        if not isinstance(refs, list) or not refs or any(not isinstance(s, str) or s not in source_ids for s in refs):
            raise ValueError('section requires valid sourceIds')
    if 'intake' in item:
        expected_reviews = {story['sourceId'] for story in item['intake']['wireStories'] + item['intake']['dispatches']}
        expected_reviews |= {f"editorial-{assignment['id']}" for assignment in item['intake']['editorialAssignments']}
        reviews = draft.get('intakeReview')
        if not isinstance(reviews, list):
            raise ValueError('intakeReview must account for every wire story and editorial assignment')
        seen_reviews = set()
        cited = {ref for section in draft['sections'] for ref in section['sourceIds']}
        for review in reviews:
            if not isinstance(review, dict) or set(review) != {'id', 'disposition', 'reason'}:
                raise ValueError('each intakeReview requires id, disposition and reason')
            if review['id'] not in expected_reviews or review['id'] in seen_reviews:
                raise ValueError('unknown or duplicate intakeReview ID')
            if review['disposition'] not in ('covered', 'held', 'carried', 'not-selected'):
                raise ValueError('invalid intakeReview disposition')
            text(review['reason'], 'intake review reason', 700)
            if review['id'].startswith(('wire-', 'dispatch-')) and review['disposition'] == 'covered' and review['id'] not in cited:
                raise ValueError('a covered wire item or feature must be cited in an article section')
            if review['id'].startswith('editorial-'):
                if review['disposition'] == 'not-selected':
                    raise ValueError('an editorial assignment must be covered, held or carried; it cannot be silently closed')
                assignment = next(a for a in item['intake']['editorialAssignments'] if review['id'] == f"editorial-{a['id']}")
                if review['disposition'] == 'covered' and not any(
                        name.casefold() in section['text'].casefold()
                        for name in assignment.get('subjectNames', [assignment['title']]) for section in draft['sections']):
                    raise ValueError('a covered editorial assignment must appear in an article section')
            seen_reviews.add(review['id'])
        if seen_reviews != expected_reviews:
            raise ValueError('intakeReview leaves a wire story or editorial assignment unaccounted for')
    team_ids = draft['teamIds']
    allowed_teams = {s['teamId'] for s in base['stats']}
    if not isinstance(team_ids, list) or any(not isinstance(t, str) or t not in allowed_teams for t in team_ids) or len(set(team_ids)) != len(team_ids):
        raise ValueError('teamIds must refer to unique verified teams in this competition')
    discord = neutralize(text(draft['discord'], 'Discord', 1900))
    if len(discord) > 1900:
        raise ValueError('Discord exceeds 1900 characters after mention neutralization')
    for stat in base['stats']:
        if not finite(stat['score']) or not isinstance(stat['rank'], int) or stat['rank'] < 1:
            raise ValueError('nonfinite/invalid stats')
        if any(stat[k] is not None and not finite(stat[k]) for k in ('scoreChange', 'rankChange')):
            raise ValueError('nonfinite comparisons')
    if stamp(base['dataAsOf']) > stamp(item['evidence']['cutoffAt']) or stamp(base['dataAsOf']) > stamp(base['publishedAt']):
        raise ValueError('invalid factual timestamp')
    if base['baselineAt'] and stamp(base['baselineAt']) > stamp(item['evidence']['baselineTargetAt']):
        raise ValueError('baseline is after comparison boundary')
    # The brief is a research catalogue, not the story bibliography. Preserve it in the
    # private briefing; only sources the writer actually cites belong in public editions.
    cited = {ref for section in draft['sections'] for ref in section['sourceIds']}
    article = {**base, **{k: draft[k] for k in NARRATIVE}, 'discord': discord,
               'sources': [source for source in base['sources'] if source['id'] in cited]}
    artwork = None
    if 'image' in draft:
        from newsroom_artwork import validate_attachment
        artwork = validate_attachment(draft['image'], draft, brief, root)
        article['image'] = draft['image']
    # A covered illustrated commission must actually carry its approved base, freshly composed
    # for this issue. Holding/carrying it remains possible when the source evidence changes.
    covered = {review['id'] for review in draft.get('intakeReview', []) if review['disposition'] == 'covered'}
    for assignment in item.get('intake', {}).get('editorialAssignments', []):
        approved = assignment.get('artworkGenerationRecord')
        if approved and assignment.get('targetEditionId') == article['id'] and f"editorial-{assignment['id']}" in covered:
            if not artwork or artwork.get('generationRecord') != approved:
                raise ValueError('a covered illustrated assignment requires its approved edition-bound artwork')
    encoded(article)  # Reject NaN/Infinity throughout, including supplied metadata.
    return article, item


def publish(draft, brief, root=ROOT):
    article, item = validate(draft, brief, root)
    directory = Path(root) / 'content/news'
    path = directory / 'articles' / f'{article["id"]}.json'
    proof_path = directory / 'evidence' / f'{article["id"]}.json'
    proof = {'articleId': article['id'], 'briefSha256': brief['sha256'], **item['evidence']}
    if 'intake' in item:
        proof['intakeReview'] = draft['intakeReview']
    if article.get('image'):
        from newsroom_artwork import validate_attachment
        proof['artwork'] = validate_attachment(article['image'], article, brief, root)
    # Preflight every immutable destination before changing anything, including retries.
    for target, value in ((path, article), (proof_path, proof)):
        if target.exists() and load(target) != value:
            raise ValueError(f'immutable publication conflict: {target}')
    notebook_path = directory / 'competitors.json'
    notebook = load(notebook_path) if notebook_path.exists() else []
    validate_notebook(notebook)
    records = {r['id']: r for r in notebook}
    for tid, observation_data in item['evidence']['observations'].items():
        rid = f'{article["competition"]}-{tid}'
        when = observation_data['observedAt']
        record = records.get(rid)
        if record is None:
            record = {'id': rid, 'competition': article['competition'], 'teamId': tid,
                      'name': observation_data['name'], 'aliases': [], 'members': observation_data['members'],
                      'firstObservedAt': when, 'lastObservedAt': when, 'facts': []}
            records[rid] = record
        else:
            if record['competition'] != article['competition'] or record['teamId'] != tid:
                raise ValueError('competitor identity conflict')
            record['firstObservedAt'] = min(record['firstObservedAt'], when)
            if stamp(when) >= stamp(record['lastObservedAt']):
                if record['name'] != observation_data['name'] and record['name'] not in record['aliases']:
                    record['aliases'].append(record['name'])
                record.update(name=observation_data['name'], members=observation_data['members'], lastObservedAt=when)
    validate_notebook(list(records.values()))
    from newsroom_people import read_people, observed_people
    people_path = directory / 'people.json'
    people = observed_people(read_people(root), article['competition'], article['date'][:4],
                             item['evidence']['observations'], item['evidence']['sourceUrl'])
    for target, value in ((path, article), (proof_path, proof)):
        if not target.exists():
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open('xb') as stream:
                stream.write(encoded(value))
    write(notebook_path, sorted(records.values(), key=lambda r: r['id']))
    if people_path.exists():
        write(people_path, people)
    return path


def validate_dispatch(draft):
    required = {'id', 'competition', 'publishedAt', 'headline', 'sections', 'sources'}
    if not isinstance(draft, dict) or not required <= draft.keys() or set(draft) - required - {'image', 'interpretation', 'generatedBy', 'commissionedBy', 'editorNote', 'dek', 'personIds', 'revisedAt', 'cardFaces', 'verifiedProseNames'}:
        raise ValueError('invalid dispatch fields')
    if 'personIds' in draft:
        cast = draft['personIds']
        if (not isinstance(cast, list)
                or any(not isinstance(person, str) or not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,99}', person) for person in cast)
                or len(set(cast)) != len(cast)):
            raise ValueError('dispatch cast needs unique person IDs')
    if 'verifiedProseNames' in draft:
        names = draft['verifiedProseNames']
        if not isinstance(names, list) or len(names) > 100:
            raise ValueError('invalid prose names')
        for name in names:
            text(name, 'verified prose name', 200)
    if 'cardFaces' in draft:
        faces = draft['cardFaces']
        if (not isinstance(faces, list) or not 1 <= len(faces) <= 8
                or any(not isinstance(face, dict) or set(face) != {'cardId', 'side', 'label'}
                       or not isinstance(face['cardId'], str) or not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,99}', face['cardId'])
                       or face['side'] not in ('front', 'back')
                       or not isinstance(face['label'], str) or not 1 <= len(face['label'].strip()) <= 60
                       for face in faces)
                or len({(face['cardId'], face['side']) for face in faces}) != len(faces)):
            raise ValueError('invalid story card faces')
    if 'generatedBy' in draft and draft['generatedBy'] not in WRITERS:
        raise ValueError('invalid dispatch writer')
    if 'commissionedBy' in draft and draft['commissionedBy'] != 'mark-barney':
        raise ValueError('unknown commissioning editor')
    if 'editorNote' in draft:
        text(draft['editorNote'], 'editor note', 700)
    # Publication follows the wiki directory, independently of the old ARC desk's
    # fixed board settings. The override is a local staging input, never source text.
    import os
    directory_path = Path(os.environ.get('GOOSE_DIRECTORY_FILE', str(ROOT / 'shared/gooseDirectory.json')))
    supported = set(load(directory_path)['competitions']) if directory_path.exists() else REGISTERED_COMPETITIONS
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,99}', draft['id']) or draft['competition'] not in supported:
        raise ValueError('invalid dispatch identity: competition needs a registered wiki source')
    published = contract_stamp(draft['publishedAt'])
    revised = contract_stamp(draft.get('revisedAt', draft['publishedAt']))
    if not published <= revised <= datetime.now(UTC):
        raise ValueError('dispatch publication and revision dates must be in order and cannot be in the future')
    text(draft['headline'], 'dispatch headline', 240)
    if 'dek' in draft: text(draft['dek'], 'dispatch standfirst', 700)
    if not isinstance(draft['sources'], list) or not draft['sources']:
        raise ValueError('dispatch requires sources')
    source_ids = set()
    for source in draft['sources']:
        if set(source) != {'id', 'title', 'url', 'accessedAt'}:
            raise ValueError('invalid dispatch source')
        text(source['id'], 'source ID')
        text(source['title'], 'source title')
        web_source(source['url'])
        if source['id'] in source_ids or contract_stamp(source['accessedAt']) > revised:
            raise ValueError('duplicate source or future source check')
        source_ids.add(source['id'])
    if not isinstance(draft['sections'], list) or not 1 <= len(draft['sections']) <= 5:
        raise ValueError('dispatch requires 1–5 sections')
    for section in draft['sections']:
        if not isinstance(section, dict) or set(section) - {'heading', 'text', 'sourceIds', 'image'}:
            raise ValueError('invalid dispatch section')
        text(section.get('text'), 'dispatch section', 2500)
        if 'heading' in section:
            text(section['heading'], 'section heading')
        refs = section.get('sourceIds')
        if not isinstance(refs, list) or not refs or any(ref not in source_ids for ref in refs):
            raise ValueError('dispatch requires valid source citations')
    if 'interpretation' in draft:
        text(draft['interpretation'], 'editorial interpretation', 700)
    for item in [draft, *draft['sections']]:
        if 'image' not in item:
            continue
        image = item['image']
        if not isinstance(image, dict) or set(image) != {'src', 'alt', 'caption'} or not re.fullmatch(r'/news-images/[a-z0-9-]+\.(png|jpg|webp)', image['src']):
            raise ValueError('invalid dispatch image')
        for field in ('alt', 'caption'):
            text(image[field], f'image {field}', 700)
    encoded(draft)
    return draft


def publish_dispatch(draft, root=ROOT):
    validate_dispatch(draft)
    for item in [draft, *draft['sections']]:
        if 'image' in item and not (Path(root) / 'client/public' / item['image']['src'].lstrip('/')).is_file():
            raise ValueError('dispatch image is missing from the public assets')
    target = Path(root) / 'content/news/dispatches' / f'{draft["id"]}.json'
    if target.exists():
        if load(target) != draft:
            raise ValueError('immutable dispatch conflict')
        return target
    target.parent.mkdir(parents=True, exist_ok=True)
    with target.open('xb') as stream:
        stream.write(encoded(draft))
    return target


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='command', required=True)
    prep = commands.add_parser('prepare')
    prep.add_argument('--edition', choices=['morning', 'evening'], required=True)
    prep.add_argument('--output', required=True)
    prep.add_argument('--preview', action='store_true', help='Launch issue closing at the actual manual run time, with a distinct article ID')
    prep.add_argument('--now', help='Explicit historical/manual clock; never overrides actual freshness checks')
    prep.add_argument('--writer', choices=WRITERS, default='gpt-6.1-sol', help='The model writing this edition (the Claude Code backup passes claude-sonnet-5-5)')
    for name in ('validate', 'publish'):
        cmd = commands.add_parser(name)
        cmd.add_argument('--article', required=True)
        cmd.add_argument('--brief', required=True)
    for name in ('dispatch-validate', 'dispatch-publish'):
        cmd = commands.add_parser(name)
        cmd.add_argument('--draft', required=True)
    args = parser.parse_args()
    try:
        if args.command == 'prepare':
            result = prepare(args.edition, stamp(args.now) if args.now else None, preview=args.preview, writer=args.writer)
            write(args.output, result)
            print(json.dumps({c: v['status'] for c, v in result['competitions'].items()}))
            return 0 if any(v['status'] == 'ready' for v in result['competitions'].values()) else 2
        if args.command in ('dispatch-validate', 'dispatch-publish'):
            draft = load(args.draft)
            print(publish_dispatch(draft) if args.command == 'dispatch-publish' else f'valid dispatch: {validate_dispatch(draft)["id"]}')
            return 0
        draft, brief = load(args.article), load(args.brief)
        if args.command == 'validate':
            article, _ = validate(draft, brief)
            print(f'valid: {article["id"]}')
        else:
            print(publish(draft, brief))
        return 0
    except (ValueError, KeyError, TypeError, OSError) as error:
        print(f'newsroom: {error}', file=sys.stderr)
        return 1


if __name__ == '__main__':
    sys.exit(main())
