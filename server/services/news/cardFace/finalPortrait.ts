/**
 * Author: GPT-6 / Codex
 * 15-Dec-2026 (GPT-6 / Codex): distinguish preliminary private standings from credited results.
 * Date: 15-Dec-2026
 * PURPOSE: Compose single-event final portraits from the credited result, entry and original full-bleed art.
 * SRP/DRY check: Pass. model.ts owns standings, kit.ts supplies font metrics, render.ts owns rasterisation.
 */
import { at, box, ff, fitNameLines, fitOneLine, FONT, pic, svgDoc, svgPic, textWidth, type Node } from './kit';
import { printableName, seasonedName, type VM } from './model';
import type { ArtResult } from './art';
import { W, H } from './zones';

const ink = '#080d20', paper = '#fffbec', gold = '#ffda79';
const foil = `<linearGradient id="foil" x2="1" y2=".75">
  <stop stop-color="#f2a72b"/><stop offset=".24" stop-color="#fff7c3"/><stop offset=".49" stop-color="#c58129"/>
  <stop offset=".76" stop-color="#ffec97"/><stop offset="1" stop-color="#f39731"/></linearGradient>`;

/** Use the latest private rank for a single entry and keep its verification state. Never promote a public lead or a career best. */
export function portraitResult(vm: VM) {
  const [entry] = vm.contests;
  if (vm.family !== 'competitor' || vm.contests.length !== 1 || !entry.rank) return null;
  const preliminary = entry.status === 'preliminary';
  if (!preliminary && entry.status !== 'final') return null;
  const handle = vm.handle?.slice(1);
  // Use the entered capitalisation only when the two handles agree. A team alias is not a person's name.
  const alias = entry.solo && handle && entry.teamName?.toLowerCase() === handle.toLowerCase() ? entry.teamName : handle;
  const title = printableName(alias || vm.name, handle);
  const name = title.toLowerCase() === vm.name.toLowerCase() ? null : vm.name;
  const first = entry.rank === '#1';
  return { rank: entry.rank, first, champion: first && !preliminary, preliminary, pending: entry.provisionalMedal, title, name,
    event: seasonedName(entry.full || vm.wordmark, vm.season).toUpperCase(), date: vm.stamp?.date };
}

/** Metallic edges belong to first place, independent of the competitor's Kaggle tier or medal count. */
export function finishFrame(first: boolean, colour: string) {
  const rim = first ? 'url(#foil)' : colour;
  return svgDoc(W, H, `<rect x="5" y="5" width="740" height="1040" rx="20" fill="none" stroke="${ink}" stroke-width="14"/>
    <rect x="7" y="7" width="736" height="1036" rx="18" fill="none" stroke="${rim}" stroke-width="6"/>
    <path d="M16 45L45 16H705L734 45V1005L705 1034H45L16 1005Z" fill="none" stroke="${rim}" stroke-width="2"/>
    <path d="M15 15H40L15 40Z M735 15H710L735 40Z M15 1035H40L15 1010Z M735 1035H710L735 1010Z" fill="${rim}"/>`, foil);
}

function laurel() {
  // Place paired leaves along one arc, then reflect the whole branch.
  const leaves = Array.from({ length: 8 }, (_, i) => {
    const angle = i * 11 - 7;
    return `<g transform="rotate(${angle} 119 93) translate(27 93)">
      <path d="M0 0Q-18 -6 -17 -25Q-3 -17 0 0M1 0Q0 -15 16 -22Q14 -7 1 0"/></g>`;
  }).join('');
  const sprig = `<path d="M28 83Q17 166 158 194" fill="none" stroke="${gold}" stroke-width="3"/>${leaves}`;
  return svgDoc(238, 207, `<g fill="${gold}">${sprig}<g transform="translate(238 0) scale(-1 1)">${sprig}</g></g>`);
}

type Result = NonNullable<ReturnType<typeof portraitResult>>;

export async function finalPortrait(vm: VM, result: Result, art: ArtResult): Promise<Node> {
  const { champion, first, preliminary, pending, rank, event, name, date, title } = result;
  const accent = first ? gold : vm.T.light;
  const badgeFont = await fitOneLine(event, FONT.bebas, 400, 392, 32, 16, 1.8);
  const badgeWidth = Math.ceil(await textWidth(event, FONT.bebas, 400, badgeFont, 1.8)) + 74;
  const stamp = preliminary ? (pending ? pending.toUpperCase() + ' PENDING' : 'PRELIMINARY') : date ? 'FINAL  ·  ' + date : 'FINAL';
  const heading = preliminary ? 'PRIVATE LEADERBOARD' : champion ? 'CHAMPION' : 'FINAL PLACE';
  const detail = [name?.toUpperCase(), vm.tierWord].filter(Boolean).join('  ·  ');
  const fit = await fitNameLines(title, FONT.slab, 400, 437, 102,
    { max: 72, min: 38, twoLineMax: 40, twoLineMin: 23 });
  const detailSize = await fitOneLine(detail, FONT.cond, 700, 436, 29, 16, 2);
  const numberSize = await fitOneLine(rank, FONT.bebas, 400, first ? 134 : 192, 137, 37);
  const keyline = first ? 'url(#foil)' : accent;
  const trim = svgDoc(W, H, `
    <rect y="608" width="750" height="442" fill="url(#shade)"/>
    <path d="M10 10H${badgeWidth + 30}L${badgeWidth} 82H10Z" fill="${ink}" stroke="${keyline}" stroke-width="3"/>
    <path d="M${badgeWidth + 36} 16l-28 66h9l28 -66z" fill="${keyline}"/>
    <path opacity="${detail ? 1 : 0}" d="M45 935H475" stroke="${accent}" stroke-opacity=".62" stroke-width="2"/>`, foil + `
    <linearGradient id="shade" x2="0" y2="1"><stop stop-color="${ink}" stop-opacity="0"/>
      <stop offset=".43" stop-color="${ink}" stop-opacity=".77"/>
      <stop offset=".77" stop-color="${ink}" stop-opacity=".98"/><stop offset="1" stop-color="${ink}"/></linearGradient>`);
  const titleY = detail ? 833 : 849;
  return box({ width: W, height: H, position: 'relative', background: ink, overflow: 'hidden' },
    pic(`data:${art.mime};base64,${art.png.toString('base64')}`, 0, 0, W, H),
    svgPic(trim, 0, 0, W, H),
    at(42, 17, badgeWidth - 47, 68, { fontFamily: ff(FONT.bebas), fontSize: badgeFont, color: paper,
      letterSpacing: 1.8, alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden' }, event),
    at(46, 769, 440, 66, { fontFamily: ff(FONT.bebas), fontSize: preliminary ? 40 : 47, letterSpacing: preliminary ? 3 : 6,
      alignItems: 'center', color: accent }, heading),
    at(44, titleY, 449, 98, { flexDirection: 'column', justifyContent: 'center', fontFamily: ff(FONT.slab),
      fontSize: fit.size, color: paper, lineHeight: 1.02, textShadow: '2px 4px 0 #040511' },
      ...fit.lines.map(line => box({ whiteSpace: 'nowrap' }, line))),
    detail ? at(46, 941, 439, 65, { fontFamily: ff(FONT.cond), fontWeight: 700, fontSize: detailSize,
      letterSpacing: 2, color: paper, alignItems: 'center', whiteSpace: 'nowrap' }, detail) : null,
    first ? svgPic(laurel(), 482, 734, 238, 207) : null,
    at(493, 763, 216, 168, { fontFamily: ff(FONT.bebas), fontSize: numberSize, color: accent,
      alignItems: 'center', justifyContent: 'center', lineHeight: 1, whiteSpace: 'nowrap' }, rank),
    at(488, 940, 226, 65, { fontFamily: ff(FONT.bebas), fontSize: 27, letterSpacing: 2.2,
      alignItems: 'center', justifyContent: 'center', color: accent }, stamp),
    svgPic(finishFrame(first, vm.T.main), 0, 0, W, H));
}
