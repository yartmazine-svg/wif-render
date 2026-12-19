/** US batch film 6 — "Seward's Folly: Why Russia Sold Alaska for Two Cents an Acre" (1741 → 1959). Plan for MapFilm v2.1.
 * Facts: deliverables/alaska/research (State Dept Historian, LoC, NPS, US Supreme Court, National Archives, Parks Canada).
 * The map is in a west frame that crosses the antimeridian (Kamchatka at −200). New in this film: a paper price tag hangs on
 * Alaska and changes as the story goes; the calendar flips Oct 6 → Oct 18 at Sitka; voyages ink themselves across the sea. */
import React from 'react';
import geoRaw from '../../../../../deliverables/alaska/assets/geo.json';
import timeline from '../../../../../deliverables/alaska/assets/timeline.json';
import { type Ctx, type LL, type Side, battle, castle, char, fleet, march, ramp, setGS, win } from '../../lib';
import { INK, PAPER, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, hookIntro, inkLine, panel, pinMark, recap, stamp } from '../../fx';

setGS(1.5);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { ru: '#2f7a4a', us: '#24508f', brit: '#b0222f', sp: '#c4622a', native: '#8a6a3a', gold: '#d9a033', jp: '#c0392b', accent: '#d9a033', neutral: '#9b8a6a' };
const P = {
  petro: [-201.35, 53.02], beringIsl: [-193.9, 55.0], kayak: [-144.4, 59.9], unalaska: [-166.54, 53.89], kodiak: [-153.5, 57.13], sitka: [-135.33, 57.05], oldsitka: [-135.42, 57.13],
  ross: [-123.24, 38.51], sf: [-122.42, 37.78], victoria: [-123.37, 48.43], skagway: [-135.31, 59.46], chilkoot: [-135.35, 59.7], dawson: [-139.43, 64.06], nome: [-165.41, 64.5],
  attu: [-186.8, 52.9], kiska: [-182.5, 51.98], prudhoe: [-148.5, 70.3], strait: [-169, 65.8], anchorage: [-149.9, 61.2], east: [-111, 47], alaskaC: [-152, 63.5], panhandle: [-134, 57.5],
} satisfies Record<string, LL>;
const VOY: Record<string, LL[]> = {
  bering: [[-201.35, 53.02], [-190, 54.5], [-175, 56.5], [-160, 58.0], [-148, 59.0], [-144.4, 59.9]],
  beringBack: [[-144.4, 59.9], [-155, 56.5], [-168, 53.8], [-182, 53.6], [-193.9, 55.0]],
  chirikov: [[-201.35, 53.02], [-185, 53.5], [-165, 54.0], [-150, 56.0], [-136.0, 56.9]],
  aleutChain: [[-201.35, 53.02], [-187, 52.9], [-178, 51.8], [-170, 52.6], [-166.54, 53.89], [-160, 55.4], [-153.5, 57.13]],
  baranov: [[-153.5, 57.13], [-147, 59.0], [-140, 58.5], [-135.5, 57.1]],
  ross: [[-135.33, 57.05], [-134, 53], [-128.5, 48.5], [-125.2, 42.5], [-123.4, 38.6]],
  rezanov: [[-135.33, 57.05], [-131, 50], [-126.5, 43], [-122.6, 37.8]],
  hbc: [[-123.37, 48.43], [-128.5, 51.5], [-131.6, 54.5], [-133.5, 56.6]],
  klondike: [[-135.31, 59.46], [-135.35, 59.7], [-136.2, 60.7], [-135.0, 61.9], [-137.0, 62.8], [-139.43, 64.06]],
  japan: [[-205, 45], [-193, 48], [-183, 51.6]],
  boundary: [[-141.0, 69.6], [-141.0, 60.3], [-139.0, 60.0], [-137.4, 59.2], [-135.5, 59.8], [-133.4, 58.4], [-131.8, 56.6], [-130.0, 55.9], [-130.0, 54.7]],
};
const RU = (n = 5): Side => ({ kit: 'papakha', color: COL.ru, n, weapons: ['musket'], banner: true });
const TL = (n = 6): Side => ({ kit: 'native', color: COL.native, n, weapons: ['musket', 'spear'], banner: false });

/** A paper price tag hanging from a pin on Alaska (screen space, follows the map). */
function priceTag(x: Ctx, a: number, b: number, lines: (t: number) => [string, string]) {
  const o = win(x.t, a, b, 0.5); if (o <= 0) return; const [px, py] = x.scr(P.alaskaC); const sw = Math.sin(x.t * 1.6) * 4; const [l1, l2] = lines(x.t);
  x.svg.push(<g key="tag" opacity={o} transform={`translate(${px},${py})`}>
    <circle r={9} fill={GOLD} stroke={INK} strokeWidth={3} />
    <g transform={`rotate(${12 + sw})`}><line x1={0} y1={0} x2={0} y2={70} stroke={INK} strokeWidth={2.5} />
      <g transform="translate(-95,70)"><path d="M0,22 L22,0 L190,0 L190,96 L22,96 L0,74 Z" fill={PAPER} stroke={INK} strokeWidth={4} /><circle cx={22} cy={48} r={7} fill="none" stroke={INK} strokeWidth={3} />
        <text x={110} y={44} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={32} fill={INK}>{l1}</text>
        <text x={110} y={78} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={22} fill="#8a5a12">{l2}</text></g></g>
  </g>);
}
/** Flip calendar at Sitka: Friday Oct 6 → Friday Oct 18. */
function calendar(x: Ctx, a: number, b: number, flip: number) {
  const o = win(x.t, a, b); if (o <= 0) return; const k = ramp(x.t, flip, 0.6); const day = k < 0.5 ? '6' : '18'; const sc = Math.abs(Math.cos(k * Math.PI));
  x.html.push(<div key="cal" style={{ position: 'absolute', right: 120, top: 160, opacity: o, zIndex: 8, fontFamily: 'Mont', fontWeight: 900, textAlign: 'center' }}>
    <div style={{ background: COL.brit, color: PAPER, fontSize: 28, padding: '6px 30px', border: `4px solid ${INK}`, borderBottom: 'none' }}>OCTOBER 1867</div>
    <div style={{ background: PAPER, border: `4px solid ${INK}`, padding: '4px 40px 12px', transform: `scaleY(${0.15 + 0.85 * sc})` }}><div style={{ fontSize: 24, color: INK }}>FRIDAY</div><div style={{ fontSize: 120, lineHeight: 1, color: k < 0.5 ? COL.ru : COL.us }}>{day}</div></div>
  </div>);
}

const cam: Plan['cam'] = [
  [0, -152, 58, 0.5], [s('hook2', 0), -152, 60, 0.55], [s('hook2', 7), -150, 60, 0.62], [s('hook3', 1), -150, 61, 0.7], [s('hook4', 1), -150, 62, 0.6], [s('hook4', 9), -155, 56, 0.45],
  // CH1
  [s('bering1', 1), -175, 57, 0.5], [s('bering1b', 1), -171, 63, 1.2], [s('bering2', 1), -172, 57, 0.55], [s('bering3', 1), -193.9, 55.2, 2.0],
  [s('fur1', 1), -178, 53.5, 1.0], [s('fur2', 1), -166.5, 54, 2.2], [s('fur2b', 1), -166.5, 54.2, 2.6], [s('fur3', 1), -153.5, 57.3, 2.4], [s('fur4', 1), -150, 59, 0.85],
  // CH2
  [s('sitka1', 1), -135.5, 57.5, 1.8], [s('sitka2', 1), -135.4, 57.1, 3.4], [s('sitka3', 1), -142, 58, 1.2], [s('sitka4', 1), -135.35, 57.07, 3.6], [s('sitka5', 1), -135.33, 57.05, 3.0],
  // CH3
  [s('ross1', 1), -130, 50, 0.65], [s('ross2', 1), -123.3, 38.6, 3.0], [s('ross2b', 1), -122.5, 37.85, 3.2], [s('ross3', 1), -123.3, 38.6, 2.6],
  // CH4
  [s('why1', 1), -150, 60, 0.75], [s('why2', 1), -165, 55, 0.45], [s('why3', 1), -201, 53.3, 2.4], [s('why3b', 1), -131, 54, 1.3], [s('why4', 1), -128, 58, 0.6], [s('why5', 1), -160, 57, 0.5], [s('why6', 1), -140, 52, 0.5],
  // CH5
  [s('deal1', 1), -150, 58, 0.55], [s('deal2', 1), -130, 50, 0.55], [s('deal2b', 1), -125, 48, 0.62], [s('deal3', 1), -140, 55, 0.6], [s('deal4', 1), -150, 60, 0.62], [s('deal5', 1), -150, 61, 0.68], [s('deal6', 1), -148, 60, 0.62],
  // CH6
  [s('folly1', 1), -150, 62, 0.7], [s('folly1b', 1), -140, 52, 0.48], [s('folly2', 1), -150, 61, 0.65], [s('folly3', 1), -152, 61, 0.75], [s('folly4', 1), -135, 57.5, 2.0],
  // CH7
  [s('flag1', 1), -135.33, 57.05, 3.8], [s('flag2', 1), -135.33, 57.05, 4.2], [s('flag3', 1), -150, 58, 0.62], [s('flag4', 1), -150, 62, 0.7],
  // CH8
  [s('gold1', 1), -137, 61.5, 1.4], [s('gold2', 1), -150, 63, 0.75], [s('gold2b', 1), -135.4, 59.65, 3.4], [s('gold3', 1), -176, 53.5, 0.95], [s('gold4', 1), -160, 64, 0.62], [s('gold4b', 1), -136, 58.5, 1.4],
  // answer
  [s('ans1', 1), -160, 57, 0.5], [s('ans2', 1), -150, 60, 0.6], [s('ans3', 1), -150, 63, 0.72], [s('ans4', 1), -150, 60, 0.6],
  [s('end1', 1), -152, 60, 0.56], [s('end2', 1), -152, 60, 0.52], [T, -152, 60, 0.53],
];

const layers: Layer[] = [
  // hook: Alaska US today, Canada, Russia
  { g: G('canada'), role: 'brit', from: 0, to: END, reveal: [-110, 55], rd: 4 },
  { g: G('westUS'), role: 'us', from: 0, to: END, reveal: [-115, 40], rd: 4 },
  { g: G('russiaFE'), role: 'ru', from: s('hook1', 1), to: END, reveal: P.petro, rd: 3 },
  { g: G('alaska'), role: 'us', from: s('hook1', 1), to: e('hook4', 0), reveal: P.alaskaC, rd: 4 },
  { g: G('mexico'), role: 'neutral', from: 0, to: END },
  // Native homelands (before and under the empires)
  ...(['unangax', 'alutiiq', 'tlingit', 'yupik', 'athabascan', 'inupiat'] as const).map((k): Layer => ({ g: G(k), role: 'native', from: e('hook4', 0), to: s('fur3', 2), hatch: true })),
  { g: G('unangax'), role: 'native', from: s('fur1', 2), to: e('fur2b', 0), hatch: true },
  // Russian America grows from the Aleutians
  { g: G('unangax'), role: 'ru', from: s('fur2', 2), to: s('flag3', 0), reveal: [-170, 53], rd: 3 },
  { g: G('alaska'), role: 'ru', from: s('fur3', 2), to: s('flag3', 0), reveal: P.kodiak, rd: 4 },
  { g: G('tlingit'), role: 'native', from: s('sitka1', 1), to: e('sitka5', 0), hatch: true },
  { g: G('california'), role: 'sp', from: s('ross1', 2), to: e('ross3', 0), reveal: [-117, 33], rd: 2 },
  { g: G('lease'), role: 'brit', from: s('why3b', 2), to: e('why3b', 0), hatch: true },
  // folly3: whose land?
  ...(['unangax', 'alutiiq', 'tlingit', 'yupik', 'athabascan', 'inupiat'] as const).map((k): Layer => ({ g: G(k), role: 'native', from: s('folly3', 3), to: e('folly4', 0), hatch: true })),
  // Alaska becomes American
  { g: G('alaska'), role: 'us', from: s('flag3', 0), to: END, reveal: P.sitka, rd: 4 },
  { g: G('aleutWest'), role: 'jp', from: s('gold3', 3), to: e('gold3', 0), hatch: true },
];

const years: [number, string][] = [
  [0, '1867'], [s('bering1'), '1741'], [s('bering1b'), '1728'], [s('bering2'), '1741'], [s('fur1'), '1740s – 1790s'], [s('fur2b'), '1820s'], [s('fur3'), '1784'], [s('fur4'), '1799'],
  [s('sitka1'), '1790s'], [s('sitka2'), '1799 – 1802'], [s('sitka3'), '1804'], [s('sitka5'), '1808 →'], [s('ross1'), '1800s'], [s('ross2'), '1812'], [s('ross2b'), '1806'], [s('ross3'), '1841'],
  [s('why1'), '1850s'], [s('why3'), '1853 – 1856'], [s('why3b'), '1839'], [s('why5'), '1857'], [s('why6'), '1859 – 1865'], [s('deal1'), 'DEC 1866'], [s('deal2b'), 'APR 14, 1865'],
  [s('deal3'), 'MAR 29, 1867'], [s('deal4'), 'MAR 30, 1867 · 4 AM'], [s('deal6'), 'APR 9, 1867'], [s('folly1'), '1867'], [s('folly1b'), '1863'], [s('folly2'), 'JULY – AUG 1868'],
  [s('folly3'), '1867'], [s('flag1'), 'OCT 18, 1867'], [s('flag4'), '1867 – 1884'], [s('gold1'), '1896 – 1898'], [s('gold2'), '1898 – 1899'], [s('gold3'), 'JUNE 1942'], [s('gold4'), '1959 · 1968'],
  [s('gold4b'), '1903'], [s('ans1'), '1867'], [s('ans4'), 'TODAY'], [s('end1'), '1867'],
];

const labels: Label[] = [
  { k: 'big', ll: [-152, 64.5], text: 'ALASKA', a: s('hook2', 2), b: e('hook3'), size: 56, color: COL.us }, { k: 'big', ll: [-118, 57], text: 'CANADA', a: s('hook2', 3), b: e('hook2'), size: 34, color: COL.brit },
  { k: 'big', ll: [-190, 66], text: 'RUSSIA', a: s('hook2', 3), b: e('hook2'), size: 40, color: COL.ru }, { k: 'note', ll: [-152, 61.8], text: '~600,000 SQ MI · LIBRARY OF CONGRESS', a: s('hook2', 5), b: e('hook2') },
  // CH1
  { k: 'tag', ll: P.petro, text: 'KAMCHATKA', a: s('bering1', 2), b: e('bering2') }, { k: 'note', ll: [-185, 61], text: 'BERING SEA', a: s('bering2', 2), b: e('bering2') }, { k: 'tag', ll: P.strait, text: 'BERING STRAIT', a: s('bering1b', 1), b: e('bering1b') },
  { k: 'tag', ll: P.beringIsl, text: 'BERING ISLAND', a: s('bering2', 6), b: e('bering3') }, { k: 'tag', ll: P.kayak, text: 'KAYAK ISLAND', a: s('bering2', 3), b: e('bering2') },
  { k: 'big', ll: [-176, 55.5], text: 'UNANGAX̂ · ALEUT', a: s('fur1', 2), b: e('fur2'), size: 30, color: COL.native }, { k: 'tag', ll: P.unalaska, text: 'UNALASKA', a: s('fur2b', 1), b: e('fur2b') },
  { k: 'tag', ll: P.kodiak, text: 'THREE SAINTS BAY · KODIAK', a: s('fur3', 1), b: e('fur3') }, { k: 'big', ll: [-152, 64], text: 'RUSSIAN AMERICA', a: s('fur4', 2), b: e('fur4'), size: 40, color: COL.ru },
  // CH2
  { k: 'big', ll: [-134, 58.8], text: 'TLINGIT', a: s('sitka1', 1), b: e('sitka1'), size: 34, color: COL.native }, { k: 'tag', ll: P.oldsitka, text: 'OLD SITKA', a: s('sitka2', 1), b: e('sitka2') },
  { k: 'tag', ll: P.sitka, text: 'NEW ARCHANGEL · SITKA', a: s('sitka4', 6), b: e('sitka5') },
  // CH3
  { k: 'tag', ll: P.ross, text: 'FORT ROSS', a: s('ross2', 1), b: e('ross3') }, { k: 'big', ll: [-118.5, 35.5], text: 'SPANISH CALIFORNIA', a: s('ross2', 3), b: e('ross2'), size: 28, color: COL.sp },
  { k: 'tag', ll: P.sf, text: 'SAN FRANCISCO', a: s('ross2b', 1), b: e('ross2b') },
  // CH4
  { k: 'note', ll: [-118, 49.5], text: '← ST. PETERSBURG: HALF WAY AROUND THE WORLD →', a: s('why2', 2), b: e('why2') }, { k: 'tag', ll: P.petro, text: 'PETROPAVLOVSK · 1854', a: s('why3', 3), b: e('why3') },
  { k: 'tag', ll: P.victoria, text: "HUDSON'S BAY COMPANY", a: s('why3b', 1), b: e('why3b') }, { k: 'big', ll: [-115, 57], text: 'BRITISH NORTH AMERICA', a: s('why4', 1), b: e('why4'), size: 32, color: COL.brit },
  // CH5-6
  { k: 'note', ll: [-118, 49.5], text: 'WASHINGTON, D.C. →', a: s('deal2', 1), b: e('deal4') }, { k: 'tag', ll: [-118, 37.8], text: 'SAN FRANCISCO · RUSSIAN FLEET 1863', a: s('folly1b', 3), b: e('folly1b') },
  { k: 'big', ll: [-152, 64.2], text: 'WHOSE LAND?', a: s('folly3', 4), b: e('folly4'), size: 44, color: COL.native },
  // CH7
  { k: 'tag', ll: P.sitka, text: 'SITKA · CASTLE HILL', a: s('flag1', 0.5), b: e('flag2') }, { k: 'big', ll: [-152, 64.5], text: 'ALASKA · USA', a: s('flag3', 2), b: e('flag4'), size: 46, color: COL.us },
  // CH8
  { k: 'tag', ll: P.dawson, text: 'KLONDIKE · YUKON (CANADA)', a: s('gold1', 1), b: e('gold1') }, { k: 'tag', ll: P.skagway, text: 'SKAGWAY', a: s('gold1', 4), b: e('gold2b') }, { k: 'tag', ll: P.nome, text: 'NOME', a: s('gold2', 3), b: e('gold2') },
  { k: 'tag', ll: P.chilkoot, text: 'CHILKOOT PASS', a: s('gold2b', 1), b: e('gold2b') }, { k: 'tag', ll: P.unalaska, text: 'DUTCH HARBOR', a: s('gold3', 1), b: e('gold3') },
  { k: 'tag', ll: P.attu, text: 'ATTU', a: s('gold3', 3), b: e('gold3') }, { k: 'tag', ll: P.kiska, text: 'KISKA', a: s('gold3', 3.5), b: e('gold3') },
  { k: 'tag', ll: P.strait, text: '~55 MILES TO THE USSR', a: s('gold4', 1), b: s('gold4', 7) }, { k: 'tag', ll: P.prudhoe, text: 'PRUDHOE BAY · OIL 1968', a: s('gold4', 9), b: e('gold4') },
];

const cards: CardDef[] = [];
const ills: IllDef[] = [
  { img: 'ill/otters.png', a: s('bering3', 4), d: 5.5 }, { img: 'ill/sitka.png', a: s('sitka4', 2), d: 6 }, { img: 'ill/ross.png', a: s('ross2', 5), d: 5.5 },
  { img: 'ill/signing.png', a: s('deal4', 1), d: 6 }, { img: 'ill/flag.png', a: s('flag2', 1), d: 6 }, { img: 'ill/klondike.png', a: s('gold2b', 2), d: 5.5 },
];
const arrows: ArrowDef[] = [
  { from: [-201.35, 53.02], to: [-205, 62], a: s('fur3', 6), d: 2, bend: 0.2, hold: 4, color: COL.ru },
  { from: [-125, 50], to: [-108.5, 48], a: s('why2', 3), d: 2, bend: 0.1, hold: 5, color: COL.ru },
];

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  // hook
  hookIntro(x, { img: 'ill/signing.png', a: s('hook1', -0.2), land: s('hook1', 1.0), end: e('hook1', 0.35), value: 7200000, prefix: '$', step: 100000, line: <>FOR ALL OF <span style={{ color: GOLD }}>ALASKA</span></>, foot: 'Alaska Purchase, 1867 · $7.2 million in gold · US State Department · AI illustration' });
  priceTag(x, s('hook2', 4), e('hook3', 0), () => ['$7.2M', '≈ 2¢ / ACRE']);
  counter(x, 'texas2', s('hook2', 1), s('hook2', 6), 2, 'THE SIZE OF TEXAS', { prefix: 'MORE THAN ', suffix: '×', color: c.us, sub: 'US Supreme Court, Sturgeon v. Frost' });
  chips(x, 'mock', s('hook3', 3), e('hook3', 0.3), ['"SEWARD\'S FOLLY"', '"SEWARD\'S ICEBOX"', '"POLAR BEAR GARDEN"'], -1, c.brit);
  chips(x, 'today', s('hook4', 1), s('hook4', 7), ['GOLD', 'OIL', 'FISH', 'MILITARY KEY'], -1, '#8a5a12');
  bigT(x, 'whysell', s('hook4', 8), e('hook4', 0.3), 'WHY WOULD RUSSIA SELL IT — SO CHEAP?', INK, 52);

  // CH1 — Russians in America
  char(x, { at: P.petro, from: s('bering1', 3), to: e('bering1', 0.4), kit: 'tricorn', color: c.ru, name: 'VITUS BERING', sub: 'Danish captain in Russian service', s: 1.15, dx: 180, dy: 90, face: -1 });
  inkLine(x, 'b1728', [[-176, 61.5], [-171, 63.5], [-169.2, 65.8], [-168.5, 67.2]], s('bering1b', 1), s('bering1b', 5), { color: c.ru, w: 5, dash: true, to: e('bering1b', 0), arrow: true });
  stamp(x, 'fog', s('bering1b', 6), e('bering1b', 0.3), 'FOG', '#777', 380, 130);
  inkLine(x, 'bering', VOY.bering!, s('bering2', 0.5), s('bering2', 5), { color: c.ru, w: 6, to: e('bering3', 0), arrow: true });
  inkLine(x, 'chirikov', VOY.chirikov!, s('bering2', 1), s('bering2', 5.5), { color: '#5a9a6a', w: 5, dash: true, to: e('bering2', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-190, 54.5], to: [-160, 58], a: s('bering2', 0.5), b: s('bering2', 5), n: 1, flag: c.ru, K: 0.9, show: [s('bering2', 0.3), s('bering2', 6)] });
  inkLine(x, 'bback', VOY.beringBack!, s('bering2', 6), e('bering2', -0.5), { color: c.ru, w: 4, dash: true, to: e('bering3', 0) });
  pinMark(x, 'pBering', P.beringIsl, e('bering2', -0.5), END, 'cross');
  chips(x, 'otter', s('bering3', 1), s('bering3', 4), ['SEA OTTER FUR', '→ CHINA', '= A FORTUNE'], 2, '#8a5a12');
  inkLine(x, 'aleuts', VOY.aleutChain!, s('fur1', 0.5), s('fur1', 6), { color: c.ru, w: 6, to: e('fur4', 0), arrow: true });
  fleet(x, { kind: 'longship', from: [-170, 52.6], to: [-166.6, 53.6], a: s('fur1', 4), b: e('fur1'), n: 4, flag: c.native, K: 0.7, show: [s('fur1', 3.5), e('fur1', 0.4)] });
  chips(x, 'coerc', s('fur2', 2), e('fur2', 0.3), ['HOSTAGES', 'FORCED LABOR', 'DISEASE'], -1, c.brit);
  char(x, { at: P.unalaska, from: s('fur2b', 1), to: e('fur2b', 0.4), kit: 'monk', color: '#3a3a3a', name: 'IOANN VENIAMINOV', sub: 'priest · wrote down the Aleut language', s: 1.15, dx: 170, dy: 90, face: -1, beard: 'long' });
  castle(x, { kind: 'stockade', at: P.kodiak, from: s('fur3', 1), to: e('fur3', 0.4), s: 0.55, dx: 40, dy: 10, flag: c.ru });
  stamp(x, 'first', s('fur3', 6), e('fur3', 0.3), 'FIRST PERMANENT RUSSIAN SETTLEMENT', c.ru, 160, 50);
  char(x, { at: [-150, 60.5], from: s('fur4', 3), to: e('fur4', 0.4), kit: 'civilian', color: c.ru, name: 'ALEXANDER BARANOV', sub: 'chief manager · "like a king"', s: 1.15, dx: 0, dy: 100 });
  chips(x, 'rac', s('fur4', 1), s('fur4', 6), ['RUSSIAN-AMERICAN COMPANY', 'MONOPOLY'], 0, c.ru);

  // CH2 — Tlingit and Sitka
  for (let i = 0; i < 3; i++) char(x, { at: P.panhandle, from: s('sitka1', 1 + i * 0.3), to: e('sitka1', 0.4), kit: 'native', color: c.native, s: 1.05, dx: -120 + i * 110, dy: 110, weapon: i === 1 ? 'musket' : 'spear', name: i === 1 ? 'TLINGIT' : undefined });
  castle(x, { kind: 'stockade', at: P.oldsitka, from: s('sitka2', 0.5), to: e('sitka2', 0.4), s: 0.6, dy: 10, flag: c.ru, damage: (tt) => Math.max(0, Math.min(1, (tt - s('sitka2', 4)) / 4)) });
  battle(x, { at: P.oldsitka, from: s('sitka2', 3), to: e('sitka2', 0.4), clash: s('sitka2', 4), decide: s('sitka2', 7), a: TL(6), b: RU(4), winner: 'a', K: 1.0, dy: 130 });
  stamp(x, 'burned', s('sitka2', 8), e('sitka2', 0.3), '1802: BURNED', c.brit, 380, 100);
  inkLine(x, 'baranov', VOY.baranov!, s('sitka3', 1), s('sitka3', 6), { color: c.ru, w: 6, to: e('sitka4', 0), arrow: true });
  fleet(x, { kind: 'longship', from: [-147, 59.0], to: [-136.5, 57.4], a: s('sitka3', 1), b: e('sitka3'), n: 5, flag: c.native, K: 0.7, show: [s('sitka3', 0.5), e('sitka3', 0.4)] });
  fleet(x, { kind: 'ship', from: [-140, 57.2], to: [-135.6, 57.0], a: s('sitka3', 3), b: e('sitka3'), n: 1, flag: c.ru, K: 0.9, fire: true, show: [s('sitka3', 2.5), e('sitka4', 0.4)] });
  castle(x, { kind: 'stockade', at: [-135.3, 57.06], from: s('sitka3', 5), to: s('sitka4', 8), s: 0.55, dx: 30, dy: 20, flag: c.native });
  battle(x, { at: [-135.3, 57.06], from: s('sitka4', 0.5), to: s('sitka4', 7), clash: s('sitka4', 1.5), decide: s('sitka4', 6), a: TL(6), b: RU(6), winner: 'b', K: 1.0, dy: 130 });
  stamp(x, 'powder', s('sitka4', 4), s('sitka4', 8), 'OUT OF GUNPOWDER', c.native, 380, 80);
  castle(x, { kind: 'palace', at: P.sitka, from: s('sitka4', 8), to: e('sitka5', 0.4), s: 0.55, dx: -40, dy: 10, flag: c.ru });
  chips(x, 'capital', s('sitka5', 2), e('sitka5', 0.3), ["GOVERNOR'S HOUSE", 'CATHEDRAL', 'WORLD PORT'], -1, c.ru);

  // CH3 — California
  inkLine(x, 'rossV', VOY.ross!, s('ross1', 3), e('ross1', -0.3), { color: c.ru, w: 6, dash: true, to: e('ross3', 0), arrow: true });
  chips(x, 'food', s('ross1', 1), s('ross1', 6), ['NO FARMS', 'SHIPS: MONTHS AWAY', 'HUNGER'], 2, c.brit);
  castle(x, { kind: 'stockade', at: P.ross, from: s('ross2', 1), to: e('ross3', 0.4), s: 0.6, dx: 40, dy: 10, flag: (tt) => (tt < s('ross3', 5) ? c.ru : '#f3e6c6') });
  inkLine(x, 'rezanov', VOY.rezanov!, s('ross2b', 0.5), s('ross2b', 4), { color: c.ru, w: 5, dash: true, to: e('ross2b', 0), arrow: true });
  char(x, { at: P.sf, from: s('ross2b', 3), to: e('ross2b', 0.4), kit: 'bicorne', color: c.ru, name: 'NIKOLAI REZANOV', s: 1.1, dx: 110, dy: 90, face: -1 });
  char(x, { at: P.sf, from: s('ross2b', 4), to: e('ross2b', 0.4), kit: 'civilian', color: c.sp, name: 'CONCEPCIÓN ARGÜELLO', s: 1.05, dx: 340, dy: 90, face: -1 });
  char(x, { at: P.ross, from: s('ross3', 4), to: e('ross3', 0.4), kit: 'slouch', color: '#6b4a2a', name: 'JOHN SUTTER', sub: 'buys Fort Ross, 1841', s: 1.1, dx: 170, dy: 90, face: -1 });
  stamp(x, 'sutter', s('ross3', 8), e('ross3', 0.3), '1848: GOLD AT HIS MILL', '#b8860b', 380, 70);

  // CH4 — why sell
  chips(x, 'trouble', s('why1', 1), s('why1', 6.5), ['OTTERS: NEARLY GONE', 'COMPANY: LOSING MONEY'], -1, c.brit);
  counter(x, 'settlers', s('why1', 7), e('why1', 0.3), 400, 'PERMANENT RUSSIAN SETTLERS', { prefix: '< ', color: c.ru, sub: 'never more than about 400 · US State Department' });
  fleet(x, { kind: 'ship', from: [-190, 50], to: [-200.6, 52.8], a: s('why3', 2), b: s('why3', 7), n: 3, flag: c.brit, K: 0.9, fire: true, show: [s('why3', 1.5), e('why3', 0.4)] });
  stamp(x, 'crimea', s('why3', 0.5), s('why3', 4), 'CRIMEAN WAR', c.brit, 160, 70);
  inkLine(x, 'hbc', VOY.hbc!, s('why3b', 1), s('why3b', 5), { color: c.brit, w: 5, dash: true, to: e('why3b', 0), arrow: true });
  bigT(x, 'take', s('why4', 4), e('why4', 0.3), 'BRITAIN COULD JUST TAKE IT', c.brit, 54);
  char(x, { at: [-190, 64], from: s('why5', 1), to: e('why5', 0.4), kit: 'papakha', color: c.ru, name: 'GRAND DUKE KONSTANTIN', sub: "the tsar's brother", s: 1.15, dx: 260, dy: 100, pose: 'point' });
  bigT(x, 'sellit', s('why5', 5), e('why5', 0.3), '"SELL IT — WHILE IT CAN STILL BE SOLD"', c.ru, 48);
  stamp(x, 'civilwar', s('why6', 4), e('why6', 0.3), 'US CIVIL WAR: ON HOLD', c.us, 380, 72);

  // CH5 — deal
  char(x, { at: [-172, 63], from: s('deal1', 1), to: e('deal1', 0.4), kit: 'king', color: c.ru, name: 'TSAR ALEXANDER II', s: 1.2, dx: 0, dy: 100, beard: 'moustache' });
  counter(x, 'min', s('deal1', 5), e('deal1', 0.3), 5000000, 'MINIMUM PRICE', { prefix: '$', color: c.ru, sub: 'orders to Stoeckl' });
  char(x, { at: [-120, 45], from: s('deal2', 1), to: e('deal2b', 0.4), kit: 'civilian', color: c.us, name: 'WILLIAM H. SEWARD', sub: 'Secretary of State', s: 1.2, dx: 0, dy: 110, face: -1 });
  char(x, { at: [-138, 57], from: s('deal3', 0.5), to: e('deal6', 0.4), kit: 'civilian', color: c.us, name: 'WILLIAM H. SEWARD', sub: 'Secretary of State', s: 1.2, dx: 110, dy: 40, face: -1 });
  stamp(x, 'stabbed', s('deal2b', 2), s('deal2b', 7), 'STABBED · SURVIVED', c.brit, 380, 80);
  char(x, { at: [-138, 57], from: s('deal3', 1), to: e('deal4', 0.4), kit: 'civilian', color: c.ru, name: 'EDUARD DE STOECKL', sub: 'Russian minister', s: 1.15, dx: -150, dy: 40 });
  bigT(x, 'tonight', s('deal3', 6), e('deal3', 0.3), '"WHY WAIT? LET US MAKE THE TREATY TONIGHT"', c.us, 46);
  { const o = win(t, s('deal4', 1), e('deal4', 0.3)); if (o > 0) { const h = 21 + Math.min(7, (t - s('deal4', 1)) * 1.4); x.html.push(<div key="clock" style={{ position: 'absolute', right: 120, top: 150, opacity: o, zIndex: 8 }}><svg width={190} height={190}><circle cx={95} cy={95} r={85} fill={PAPER} stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={95 + 70 * Math.sin(i * Math.PI / 6)} y1={95 - 70 * Math.cos(i * Math.PI / 6)} x2={95 + 80 * Math.sin(i * Math.PI / 6)} y2={95 - 80 * Math.cos(i * Math.PI / 6)} stroke={INK} strokeWidth={4} />)}<line x1={95} y1={95} x2={95 + 45 * Math.sin(h * Math.PI / 6)} y2={95 - 45 * Math.cos(h * Math.PI / 6)} stroke={INK} strokeWidth={8} strokeLinecap="round" /><line x1={95} y1={95} x2={95 + 65 * Math.sin((h % 1) * 2 * Math.PI)} y2={95 - 65 * Math.cos((h % 1) * 2 * Math.PI)} stroke={c.brit} strokeWidth={5} strokeLinecap="round" /></svg><div style={{ fontFamily: 'Mont', fontWeight: 900, fontSize: 30, color: INK, textAlign: 'center', textShadow: `0 0 8px ${PAPER}` }}>4:00 AM</div></div>); } }
  priceTag(x, s('deal4', 6), e('deal6', 0), (tt) => (tt < s('deal5', 2) ? ['$7.2M', 'IN GOLD'] : tt < s('deal5', 6) ? ['$5M → $7M', 'SEWARD RAISES'] : ['$7.2M', '+ $200,000 = NO CLAIMS']));
  counter(x, 'senate', s('deal6', 5), e('deal6', 0.3), 37, 'SENATE VOTE · APRIL 9, 1867', { suffix: ' – 2', color: c.us, sub: 'US State Department' });

  // CH6 — folly
  priceTag(x, s('folly1', 0.5), e('folly1', 0), () => ['FOLLY?', 'ICE & WALRUS']);
  chips(x, 'mock2', s('folly1', 2), e('folly1', 0.3), ['"SEWARD\'S FOLLY"', '"SEWARD\'S ICEBOX"', '"POLAR BEAR GARDEN"'], -1, c.brit);
  fleet(x, { kind: 'ship', from: [-126, 36], to: [-123, 37.7], a: s('folly1b', 2), b: s('folly1b', 7), n: 2, flag: c.ru, K: 0.9, show: [s('folly1b', 1.5), e('folly1b', 0.4)] });
  stamp(x, 'friends', s('folly1b', 8), e('folly1b', 0.3), 'FRIENDS', c.ru, 380, 120);
  panel(x, 'warrant', s('folly2', 3), e('folly2', 0.3), [['TREASURY WARRANT', '$7,200,000', '#8a5a12'], ['DATED', 'AUG 1, 1868', INK]], 2.5);
  bigT(x, 'notasked', s('folly3', 6), e('folly3', 0.3), 'NOBODY ASKED THE PEOPLE WHO LIVED THERE', c.native, 46);
  char(x, { at: P.panhandle, from: s('folly4', 0.5), to: e('folly4', 0.4), kit: 'native', color: c.native, name: 'TLINGIT LEADERS', sub: '"Russia sold what it never owned"', s: 1.2, dx: -160, dy: 100, pose: 'point' });

  // CH7 — the flag
  castle(x, { kind: 'palace', at: P.sitka, from: s('flag1', 0.5), to: e('flag2', 0.4), s: 0.6, dx: -120, dy: 0, flag: (tt) => (tt < s('flag2', 9) ? c.ru : c.us) });
  for (let i = 0; i < 4; i++) char(x, { at: P.sitka, from: s('flag1', 1 + i * 0.2), to: e('flag2', 0.4), kit: 'papakha', color: c.ru, s: 0.95, dx: -60 + i * 55, dy: 130, weapon: 'musket' });
  for (let i = 0; i < 4; i++) char(x, { at: P.sitka, from: s('flag1', 1.5 + i * 0.2), to: e('flag2', 0.4), kit: 'kepi', color: c.us, s: 0.95, dx: 200 + i * 55, dy: 130, weapon: 'musket', face: -1 });
  stamp(x, 'stuck', s('flag2', 1), s('flag2', 6), 'STUCK!', c.ru, 380, 130);
  stamp(x, 'omen', s('flag2', 9), e('flag2', 0.3), 'A BAD OMEN?', '#555', 380, 90);
  calendar(x, s('flag3', 2), e('flag3', 0.3), s('flag3', 9));
  bigT(x, 'alaskaday', s('flag3', 13), e('flag3', 0.3), 'OCTOBER 18 = ALASKA DAY', c.us, 50);
  chips(x, 'rule', s('flag4', 2), e('flag4', 0.3), ['1867 ARMY', '1877 TREASURY', '1879 NAVY', '1884 CIVIL GOVERNMENT'], 3, c.us);

  // CH8 — who was the fool
  inkLine(x, 'klondike', VOY.klondike!, s('gold1', 4), e('gold1', -0.3), { color: '#b8860b', w: 6, to: e('gold2b', 0), arrow: true });
  stamp(x, 'goldA', s('gold1', 1), s('gold1', 4), 'GOLD!', '#b8860b', 380, 130);
  priceTag(x, s('gold2', 4), e('gold2', 0), () => ['FOLLY?', 'NOBODY LAUGHING']);
  pinMark(x, 'pNome', P.nome, s('gold2', 3), END, 'star', '#b8860b');
  march(x, { from: [-135.33, 59.5], to: [-135.36, 59.68], a: s('gold2b', 2), b: e('gold2b'), side: { kit: 'slouch', color: '#6b4a2a', n: 7, weapons: ['none'] }, K: 1.0, dy: 40 });
  counter(x, 'ton', s('gold2b', 1), s('gold2b', 6), 1, 'TON OF SUPPLIES PER PERSON', { prefix: '~', color: '#8a5a12', sub: "about a year's worth · Canadian rule" });
  inkLine(x, 'japan', VOY.japan!, s('gold3', 1), s('gold3', 4), { color: c.jp, w: 6, to: e('gold3', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-176, 51.5], to: [-167, 53.6], a: s('gold3', 1), b: s('gold3', 4), n: 2, flag: c.jp, K: 0.8, fire: true, show: [s('gold3', 0.5), s('gold3', 6)] });
  battle(x, { at: P.attu, from: s('gold3', 6), to: e('gold3', 0.4), clash: s('gold3', 7), decide: s('gold3', 10), a: { kit: 'gi', color: c.us, n: 6, weapons: ['musket'], banner: true }, b: { kit: 'gi', color: '#7a6a2a', n: 5, weapons: ['musket'], banner: true }, winner: 'a', K: 1.0, dy: 120 });
  inkLine(x, 'strait', [[-170.2, 66.0], [-169.2, 65.8], [-168.1, 65.6]], s('gold4', 1), s('gold4', 3), { color: c.brit, w: 5, dash: true, to: s('gold4', 8), head: false });
  counter(x, 'state49', s('gold4', 4), s('gold4', 9), 49, 'STATE Nº · JANUARY 3, 1959', { color: c.us });
  pinMark(x, 'pOil', P.prudhoe, s('gold4', 9), END, 'dot', '#222');
  inkLine(x, 'border03', VOY.boundary!, s('gold4b', 1), s('gold4b', 6), { color: c.brit, w: 5, to: END, head: false });
  stamp(x, 'tribunal', s('gold4b', 6.5), e('gold4b', 0.3), '1903 TRIBUNAL', c.us, 380, 90);

  // answer
  recap(x, 'answer', s('ans1', 0.5), e('ans2', 0.3), 'WHY RUSSIA SOLD', [['THE OTTERS WERE GONE', s('ans1', 3), c.brit], ['THE COLONY LOST MONEY', s('ans1', 5)], ['IT COULD NOT BE DEFENDED', s('ans1', 7), c.ru], ['BETTER THE US THAN BRITAIN', s('ans2', 1), c.us]]);
  priceTag(x, s('ans3', 1), e('ans3', 0), (tt) => (tt < s('ans3', 6) ? ['$7.2M', '1867'] : ['PRICELESS?', 'GOLD · OIL · DEFENSE']));
  char(x, { at: [-125, 47], from: s('ans4', 0.5), to: e('ans4', 0.4), kit: 'civilian', color: c.us, name: 'WILLIAM H. SEWARD', sub: '1801 – 1872', s: 1.25, dx: 0, dy: 110, face: -1 });
  bigT(x, 'generation', s('ans4', 4), e('ans4', 0.3), '"IT WILL TAKE THE PEOPLE A GENERATION TO FIND IT OUT"', c.us, 42);
}

export const plan: Plan = {
  geo, timeline, colors: COL, hatchRoles: ['native', 'brit', 'jp'], cam, layers, years, rewind: { a: e('hook4', -3), b: e('hook4', 1), from: 1867, to: 1741 },
  labels, cards, ills, arrows, scenes,
  endTitle: 'THE BEST DEAL IN US HISTORY?',
  sources: 'Sources: US Department of State (Office of the Historian), Library of Congress, National Park Service, US Supreme Court (Sturgeon v. Frost), National Archives, Parks Canada, California State Parks. Borders simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
