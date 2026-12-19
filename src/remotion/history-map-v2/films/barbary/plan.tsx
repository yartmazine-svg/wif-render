/** US batch film 1 — "America's First War Overseas: The Barbary Wars" (1777 → 1830). Plan for the MapFilm v2.1 engine.
 * Facts: deliverables/barbary/research (State Dept Office of the Historian, NHHC, Avalon, LoC). Morocco = one shape, always friendly. */
import React from 'react';
import geoRaw from '../../../../../deliverables/barbary/assets/geo.json';
import timeline from '../../../../../deliverables/barbary/assets/timeline.json';
import { type Ctx, type LL, type Side, battle, castle, char, fleet, lin, march, ramp, setGS, win } from '../../lib';
import { INK, PAPER, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, hookIntro, stamp } from '../../fx';

setGS(1.5);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { us: '#24508f', mor: '#1f7a4c', alg: '#b0222f', tun: '#c4881e', trip: '#6a3d8f', brit: '#8a3a2a', fr: '#5d7fb8', ott: '#9b8a6a', accent: '#24508f', neutral: '#9b8a6a' };
const P = {
  boston: [-71.06, 42.36], phila: [-75.16, 39.95], washington: [-77.04, 38.91], newyork: [-74.01, 40.71], tangier: [-5.81, 35.78], marrakech: [-7.98, 31.63],
  algiers: [3.06, 36.75], tunis: [10.18, 36.8], tripoli: [13.19, 32.89], derna: [22.64, 32.77], alexandria: [29.92, 31.2], gibraltar: [-5.35, 36.14],
  palos: [-0.68, 37.63], portugal: [-10.2, 37.2], toulon: [5.93, 43.12], sidiFerruch: [2.85, 36.77], syracuse: [15.29, 37.07], malta: [14.5, 35.9], london: [-0.12, 51.5],
  midAtl: [-40, 37],
} satisfies Record<string, LL>;

const sailors = (n = 5): Side => ({ kit: 'sailor', color: COL.us, n, weapons: ['sword', 'musket'], banner: true });
const marines = (n = 5): Side => ({ kit: 'shako', color: COL.us, n, weapons: ['musket'], banner: true });
const corsairs = (n = 5, color: string = COL.trip): Side => ({ kit: 'corsair', color, n, weapons: ['kilij', 'musket'], banner: true });
const allies = (n = 6): Side => ({ kit: 'arab', color: '#c4881e', n, weapons: ['spear', 'musket'], horse: true });

const cam: Plan['cam'] = [
  [0, 3.06, 36.75, 2.0], [s('hook2', 0), 3.06, 36.75, 2.2], [s('hook2', 6), -30, 38, 0.42], [s('hook3', 1), -32, 36, 0.36], [s('hook3', 7), 13.19, 33.5, 1.6],
  [s('hook4', 1), 13.19, 33, 2.2], [s('hook4', 8), -30, 37, 0.34], [s('hook4', 14), -6.5, 32, 1.5],
  // CH1
  [s('coast1', 1), 4, 34, 0.75], [s('coast2', 4), 6, 34.5, 0.85], [s('coast3', 1), 0, 36.5, 1.3], [s('coast4', 1), -20, 40, 0.42], [s('coast5', 1), -45, 40, 0.5],
  // CH2
  [s('morocco1', 1), -7, 32.5, 1.25], [s('morocco2', 1), -35, 37, 0.42], [s('morocco3', 1), -7.98, 31.63, 2.4], [s('morocco4', 1), -5.81, 35.78, 2.6], [s('morocco5', 1), 3, 35, 0.9],
  // CH3
  [s('capt1', 1), -8, 38.5, 1.2], [s('capt2', 1), 3.06, 36.75, 2.4], [s('capt2b', 1), 3.06, 36.6, 3.0], [s('capt3', 1), -64, 40, 0.6], [s('capt4', 1), -4, 36.8, 1.4], [s('capt5', 1), -40, 39, 0.4],
  // CH4
  [s('frig1', 1), -74, 41, 1.6], [s('frig2', 1), -73, 40.5, 2.0], [s('frig2b', 1), -73.2, 41.2, 1.9], [s('frig3', 1), -35, 38, 0.4], [s('frig4', 1), 13.19, 32.89, 1.4],
  // CH5
  [s('trip1', 1), 13.19, 32.89, 2.6], [s('trip2', 1), -77.04, 38.91, 2.2], [s('trip3', 1), -32, 37, 0.36], [s('trip4', 1), 13.5, 33.4, 2.0],
  // CH6
  [s('phil1', 1), 13.2, 33.4, 2.8], [s('phil3', 1), 13.2, 33.4, 3.0], [s('phil4', 1), 14.2, 34.6, 2.0], [s('phil5', 1), 13.45, 33.45, 3.4], [s('phil7', 1), 13.3, 33.4, 2.4],
  [s('phil8', 1), 13.4, 33.35, 2.8], [s('phil9', 1), 13.4, 33.35, 3.0],
  // CH7
  [s('derna1', 1), 26, 31.5, 1.3], [s('derna2', 1), 29.92, 31.2, 2.6], [s('derna3', 1), 26.3, 31.7, 1.5], [s('derna4', 1), 25.5, 31.8, 2.2], [s('derna5', 1), 22.64, 32.77, 3.4], [s('derna6', 1), 22.64, 32.8, 2.4],
  // CH8
  [s('peace1', 1), 18, 32.5, 1.2], [s('peace2', 1), 13.19, 32.89, 2.4], [s('peace3', 1), 22.64, 32.77, 2.0], [s('peace4', 1), -30, 38, 0.38],
  // CH9
  [s('dec1', 1), -35, 39, 0.4], [s('dec2', 1), -30, 38, 0.42], [s('dec3', 1), -0.68, 37.6, 2.8], [s('dec4', 1), 3.06, 36.85, 2.8], [s('dec5', 1), 8, 35, 0.9],
  // CH10
  [s('ans1', 1), -30, 38, 0.36], [s('ans2', 1), -71, 42, 1.6], [s('ans3', 1), 4, 40, 1.4], [s('ans4', 1), -5.81, 35.78, 2.6],
  [s('end1', 1), -30, 38, 0.36], [s('end2', 1), -20, 37, 0.4], [T, -20, 37, 0.42],
];

const layers: Layer[] = [
  // the four powers of the coast, kept separate (Morocco = one merged shape, always)
  { g: geo.morocco as MP, role: 'mor', from: s('hook4', 12), to: END, reveal: P.marrakech, rd: 3 },
  { g: G('algiers'), role: 'alg', from: s('hook1', 1), to: END, reveal: P.algiers, rd: 3 },
  { g: G('tunis'), role: 'tun', from: s('coast2', 3), to: END, reveal: P.tunis, rd: 2 },
  { g: G('tripoli'), role: 'trip', from: s('hook3', 3), to: END, reveal: P.tripoli, rd: 3 },
  { g: G('us1783'), role: 'us', from: s('hook2', 6), to: END, reveal: P.phila, rd: 3 },
  { g: G('britain'), role: 'brit', from: s('coast4', 2), to: e('coast5', -1), reveal: P.london, rd: 2 },
  { g: G('egypt'), role: 'ott', from: s('derna1', 2), to: e('derna3', 0), hatch: true },
  { g: G('france'), role: 'fr', from: s('ans3', 1), to: e('ans3', 0), reveal: P.toulon, rd: 2 },
  { g: G('algeria1830'), role: 'fr', from: s('ans3', 5), to: e('ans3', 0), reveal: P.sidiFerruch, rd: 2 },
];

const years: [number, string][] = [
  [0, '1795'], [s('hook3'), '1801'], [s('coast1'), '1700s'], [s('coast5'), '1776'], [s('morocco1'), '1777'], [s('morocco3'), '1786'], [s('morocco4'), '1786 → 1821'], [s('morocco5'), '1785'],
  [s('capt1'), '1785'], [s('capt4'), '1793'], [s('frig1'), '1794'], [s('frig3'), '1795'], [s('trip1'), '1801'], [s('trip4'), '1802 – 1803'], [s('phil1'), 'OCT 31, 1803'], [s('phil5'), 'FEB 16, 1804'],
  [s('phil8'), '1804'], [s('derna1'), '1805'], [s('derna5'), 'APR 27, 1805'], [s('peace2'), 'JUN 10, 1805'], [s('peace4'), '1812'], [s('dec1'), '1815'], [s('dec3'), 'JUN 17, 1815'],
  [s('ans1'), '1785 – 1815'], [s('ans3'), '1830'], [s('ans4'), 'TODAY'], [s('end1'), '1777 – 1815'],
];

const labels: Label[] = [
  { k: 'tag', ll: P.algiers, text: 'ALGIERS', a: 0.8, b: e('hook2') }, { k: 'tag', ll: P.boston, text: 'BOSTON', a: s('hook2', 6), b: e('hook2') }, { k: 'tag', ll: P.phila, text: 'PHILADELPHIA', a: s('hook2', 6.5), b: e('hook2') },
  { k: 'tag', ll: P.tripoli, text: 'TRIPOLI', a: s('hook3', 5), b: e('hook4', -6) }, { k: 'note', ll: [13.2, 31.6], text: 'TODAY: LIBYA', a: s('hook3', 7), b: e('hook3') },
  { k: 'big', ll: [-6.8, 30.6], text: 'MOROCCO', a: s('hook4', 13), b: e('hook4'), size: 46, color: COL.mor },
  // CH1
  { k: 'big', ll: [-6.8, 31], text: 'MOROCCO', a: s('coast2', 1), b: e('coast3'), size: 36, color: COL.mor }, { k: 'big', ll: [2.6, 33], text: 'ALGIERS', a: s('coast2', 2.5), b: e('coast3'), size: 34, color: COL.alg },
  { k: 'big', ll: [9.6, 34], text: 'TUNIS', a: s('coast2', 3.2), b: e('coast3'), size: 30, color: COL.tun }, { k: 'big', ll: [17, 29.5], text: 'TRIPOLI', a: s('coast2', 4), b: e('coast3'), size: 34, color: COL.trip },
  { k: 'note', ll: [9, 31.6], text: 'OTTOMAN REGENCIES', a: s('coast2', 5), b: e('coast2') }, { k: 'note', ll: [-6.8, 29.8], text: 'INDEPENDENT SULTANATE', a: s('coast2', 2), b: e('coast2') },
  { k: 'tag', ll: P.gibraltar, text: 'STRAIT OF GIBRALTAR', a: s('coast3', 1), b: e('coast3') },
  { k: 'big', ll: [-2, 53.2], text: 'BRITAIN', a: s('coast4', 3), b: e('coast4'), size: 34, color: COL.brit },
  { k: 'big', ll: [-80, 36.5], text: 'UNITED STATES', a: s('coast5', 1), b: e('coast5'), size: 36, color: COL.us },
  // CH2
  { k: 'tag', ll: P.tangier, text: 'TANGIER', a: s('morocco1', 1), b: e('morocco2') }, { k: 'tag', ll: P.marrakech, text: 'MARRAKECH', a: s('morocco3', 0.5), b: e('morocco3') },
  { k: 'note', ll: [-7.98, 30.9], text: 'JUNE 23, 1786', a: s('morocco3', 2), b: e('morocco3') },
  { k: 'tag', ll: P.tangier, text: 'TANGIER AMERICAN LEGATION', a: s('morocco4', 5), b: e('morocco4') },
  // CH3
  { k: 'note', ll: [-11, 36.2], text: 'OFF PORTUGAL', a: s('capt1', 2), b: e('capt1') }, { k: 'tag', ll: P.algiers, text: 'ALGIERS', a: s('capt1', 4), b: e('capt2b') },
  { k: 'tag', ll: P.gibraltar, text: 'STRAIT OF GIBRALTAR', a: s('capt4', 1), b: e('capt4') },
  // CH4
  { k: 'tag', ll: P.boston, text: 'BOSTON', a: s('frig1', 2), b: e('frig2b') }, { k: 'tag', ll: P.newyork, text: 'NEW YORK', a: s('frig1', 2.4), b: e('frig2') }, { k: 'tag', ll: P.phila, text: 'PHILADELPHIA', a: s('frig1', 2.8), b: e('frig2') },
  { k: 'tag', ll: P.tripoli, text: 'TRIPOLI', a: s('frig4', 2), b: e('trip1') },
  // CH5-6
  { k: 'tag', ll: P.washington, text: 'WASHINGTON', a: s('trip2', 1), b: e('trip2') }, { k: 'tag', ll: P.tripoli, text: 'TRIPOLI', a: s('trip4', 1), b: e('phil9') },
  { k: 'note', ll: [12.85, 34.2], text: 'HIDDEN REEF', a: s('phil1', 4), b: e('phil2') },
  // CH7
  { k: 'tag', ll: P.alexandria, text: 'ALEXANDRIA', a: s('derna2', 0.5), b: e('derna4') }, { k: 'tag', ll: P.derna, text: 'DERNA', a: s('derna3', 1), b: e('derna6') },
  { k: 'big', ll: [29.5, 27.5], text: 'EGYPT', a: s('derna1', 3), b: e('derna2'), size: 30, color: '#7a6a4a' }, { k: 'note', ll: [26.3, 30.4], text: '500+ MILES', a: s('derna3', 3), b: e('derna4') },
  // CH8-9
  { k: 'tag', ll: P.tripoli, text: 'TRIPOLI', a: s('peace1', 1), b: e('peace2') }, { k: 'tag', ll: P.algiers, text: 'ALGIERS', a: s('peace4', 2), b: e('peace4') },
  { k: 'tag', ll: P.newyork, text: 'NEW YORK', a: s('dec2', 0.5), b: s('dec2', 5) }, { k: 'tag', ll: P.palos, text: 'CAPE PALOS', a: s('dec3', 0.5), b: e('dec3') },
  { k: 'tag', ll: P.algiers, text: 'ALGIERS', a: s('dec4', 0.5), b: e('dec5') },
  // CH10
  { k: 'tag', ll: P.toulon, text: 'TOULON', a: s('ans3', 1), b: e('ans3') }, { k: 'big', ll: [2.5, 46.6], text: 'FRANCE', a: s('ans3', 2), b: e('ans3'), size: 34, color: COL.fr },
  { k: 'tag', ll: P.tangier, text: 'TANGIER LEGATION · STILL STANDING', a: s('ans4', 4), b: e('ans4') },
];

const cards: CardDef[] = [];
const ills: IllDef[] = [
  { img: 'ill/capture.png', a: s('capt1', 7), d: 5.5 }, { img: 'ill/frigate.png', a: s('frig2', 5), d: 5.5 }, { img: 'ill/philadelphia.png', a: s('phil2', 6), d: 5.5 },
  { img: 'ill/burning.png', a: s('phil6', 2), d: 6 }, { img: 'ill/derna.png', a: s('derna4', 2), d: 6 }, { img: 'ill/decatur.png', a: s('dec4', 2), d: 5.5 },
];
const arrows: ArrowDef[] = [
  { from: P.phila, to: P.algiers, a: s('hook2', 7), d: 3, bend: 0.12, hold: 8, color: COL.us }, { from: P.algiers, to: P.boston, a: s('hook2', 11), d: 3, bend: 0.12, hold: 5, color: '#555' },
  { from: P.washington, to: P.tripoli, a: s('hook3', 2), d: 4, bend: 0.15, hold: 6, color: COL.us },
  { from: P.boston, to: P.gibraltar, a: s('coast4', 1), d: 3, bend: 0.12, hold: 12, color: COL.us }, { from: P.london, to: [-30, 45], a: s('coast4', 4), d: 2.5, bend: 0.1, hold: 9, color: COL.brit },
  { from: P.phila, to: P.tangier, a: s('morocco2', 1), d: 4, bend: 0.12, hold: 8, color: COL.mor },
  { from: P.tangier, to: P.tunis, a: s('morocco5', 2), d: 3, bend: 0.1, hold: 6, color: '#555' },
  { from: P.portugal, to: P.algiers, a: s('capt1', 4), d: 3, bend: -0.15, hold: 6, color: COL.alg },
  { from: [-12, 37], to: P.algiers, a: s('capt4', 3), d: 2.5, bend: -0.12, hold: 6, color: COL.alg }, { from: [-2, 37.2], to: P.algiers, a: s('capt4', 4), d: 2, bend: 0.12, hold: 5, color: COL.alg },
  { from: P.phila, to: P.algiers, a: s('frig3', 1), d: 3.5, bend: 0.12, hold: 6, color: GOLD }, { from: P.algiers, to: P.boston, a: s('frig3', 6), d: 3.5, bend: 0.12, hold: 5, color: COL.us },
  { from: P.newyork, to: P.gibraltar, a: s('trip3', 1), d: 3.5, bend: 0.12, hold: 6, color: COL.us }, { from: P.gibraltar, to: P.tripoli, a: s('trip3', 4), d: 2.5, bend: -0.08, hold: 6, color: COL.us },
  { from: P.alexandria, to: [26.3, 31.4], a: s('derna3', 1), d: 3, bend: -0.12, hold: 16, color: COL.us }, { from: [26.3, 31.4], to: P.derna, a: s('derna4', 1), d: 3, bend: 0.1, hold: 12, color: COL.us },
  { from: P.derna, to: P.tripoli, a: s('peace3', 1), d: 2, bend: 0.12, hold: 3, color: '#777' },
  { from: P.newyork, to: P.gibraltar, a: s('dec2', 2), d: 3.5, bend: 0.12, hold: 6, color: COL.us }, { from: P.gibraltar, to: P.palos, a: s('dec2', 6), d: 2, bend: -0.1, hold: 5, color: COL.us },
  { from: P.algiers, to: P.tunis, a: s('dec5', 4), d: 2, bend: -0.12, hold: 6, color: COL.us }, { from: P.tunis, to: P.tripoli, a: s('dec5', 6), d: 2, bend: 0.12, hold: 5, color: COL.us },
  { from: P.toulon, to: P.sidiFerruch, a: s('ans3', 2), d: 3, bend: 0.1, hold: 6, color: COL.fr },
];

/** A ship on fire in a harbour (map-attached), flames growing with k. */
function burningShip(x: Ctx, at: LL, a: number, b: number, k: (t: number) => number) {
  const o = win(x.t, a, b); if (o <= 0) return; const [px, py] = x.scr(at); const f = k(x.t); const t = x.t;
  const fl = Array.from({ length: 7 }, (_, i) => { const fx = px - 60 + i * 20, h = (30 + Math.sin(t * 9 + i * 1.7) * 10) * f * (1 - Math.abs(i - 3) / 5); return <path key={i} d={`M${fx - 10},${py - 20} Q${fx},${py - 20 - h * 2.2} ${fx + 10},${py - 20} Z`} fill={i % 2 ? '#e0702a' : '#f2b134'} stroke={INK} strokeWidth={2} />; });
  x.svg.push(<g key={'burn' + a} opacity={o}>{f > 0.05 ? <circle cx={px} cy={py - 40} r={120 * f} fill="#f2b134" opacity={0.18 + Math.sin(t * 7) * 0.04} /> : null}{fl}
    {f > 0.3 ? Array.from({ length: 5 }, (_, i) => { const c = ((t * 0.5 + i * 0.2) % 1 + 1) % 1; return <circle key={'sm' + i} cx={px - 20 + i * 10 + c * 30} cy={py - 80 - c * 160} r={14 + c * 30} fill="#4a3a2a" opacity={0.35 * (1 - c) * f} />; }) : null}</g>);
}
/** Night tint for night beats (screen space). */
const night = (x: Ctx, a: number, b: number) => { const o = win(x.t, a, b, 0.8); if (o > 0) x.html.push(<div key={'night' + a} style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 55%, rgba(10,20,45,0.25) 25%, rgba(8,14,34,0.72) 100%)', opacity: o, zIndex: 3, pointerEvents: 'none' }} />); };

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  // HOOK — number slam over the 1785 capture art, then the map
  hookIntro(x, { img: 'ill/capture.png', a: s('hook1', -0.2), land: s('hook1', 1.0), end: e('hook1', 0.35), value: 642000, prefix: '$', line: <>TO GET <span style={{ color: GOLD }}>AMERICAN SAILORS</span> BACK</>, foot: 'Algiers settlement, 1795 · ransom, gifts and other payments · Naval History and Heritage Command · AI illustration' });
  castle(x, { kind: 'kasbah', at: P.algiers, from: s('hook2', -0.2), to: s('hook2', 6), s: 0.7, dy: 30, flag: c.alg });
  char(x, { at: P.algiers, from: s('hook2', 0.5), to: s('hook2', 6), kit: 'sailor', color: c.us, name: 'AMERICAN CAPTIVES', sub: 'held for up to 10 years', s: 1.0, dx: -170, dy: 110, pose: 'stand' });
  march(x, { from: [2.2, 36.3], to: [2.6, 36.4], a: s('hook2', 1), b: s('hook2', 5), side: { kit: 'sailor', color: c.us, n: 4, weapons: ['none'] }, K: 1.0, show: [s('hook2', 0.5), s('hook2', 6)], dy: 120 });
  fleet(x, { kind: 'ship', from: [-55, 39], to: [-15, 37], a: s('hook3', 1), b: s('hook3', 7), n: 3, flag: c.us, K: 0.9, show: [s('hook3', 0.5), s('hook3', 7.5)] });
  fleet(x, { kind: 'ship', from: [12.3, 33.9], to: [13.0, 33.3], a: s('hook3', 7), b: e('hook3'), n: 3, flag: c.us, K: 1.0, show: [s('hook3', 7), e('hook3', 0.4)] });
  castle(x, { kind: 'kasbah', at: P.tripoli, from: s('hook3', 7), to: e('hook4', -6), s: 0.6, dy: 30, flag: c.trip });
  stamp(x, 'firstwar', s('hook4', 0.3), s('hook4', 3.6), "AMERICA'S FIRST WAR OVERSEAS", c.us, 380, 84);
  burningShip(x, [13.15, 32.95], s('hook4', 3.4), s('hook4', 8), (tt) => ramp(tt, s('hook4', 3.4), 1));
  castle(x, { kind: 'fezPalace', at: P.marrakech, from: s('hook4', 13), to: e('hook4', 0.4), s: 0.6, dy: 30, flag: c.mor });
  bigT(x, 'howhappen', s('hook4', 16), e('hook4', 0.3), 'HOW DID IT ALL HAPPEN?', INK, 56);

  // CH1 — four rulers
  chips(x, 'four', s('coast2', 1), e('coast2', 0.3), ['MOROCCO', 'ALGIERS', 'TUNIS', 'TRIPOLI'], 0, c.mor);
  castle(x, { kind: 'fezPalace', at: [-5.5, 33.9], from: s('coast2', 1), to: e('coast2', 0.4), s: 0.45, dy: 20, flag: c.mor });
  castle(x, { kind: 'kasbah', at: P.algiers, from: s('coast2', 2.5), to: e('coast2', 0.4), s: 0.45, dy: 20, flag: c.alg });
  castle(x, { kind: 'kasbah', at: P.tunis, from: s('coast2', 3.2), to: e('coast2', 0.4), s: 0.45, dy: 20, flag: c.tun });
  castle(x, { kind: 'kasbah', at: P.tripoli, from: s('coast2', 4), to: e('coast2', 0.4), s: 0.45, dy: 20, flag: c.trip });
  fleet(x, { kind: 'ship', from: [-4, 36.5], to: [1, 37.2], a: s('coast3', 1), b: e('coast3', -1), n: 1, flag: '#d9d0b8', K: 1.0, show: [s('coast3', 0.5), e('coast3', 0.4)] });
  fleet(x, { kind: 'galley', from: [3, 36.9], to: [1.3, 37.2], a: s('coast3', 2), b: e('coast3', -1), n: 2, flag: c.alg, K: 1.0, show: [s('coast3', 1.5), e('coast3', 0.4)] });
  chips(x, 'options', s('coast4', 1), s('coast4', 7), ['TRIBUTE', 'RANSOM', 'WARSHIPS'], -1);
  fleet(x, { kind: 'ship', from: [-60, 40], to: [-20, 38.5], a: s('coast4', 7), b: e('coast4'), n: 2, flag: c.brit, K: 0.8, show: [s('coast4', 6.5), e('coast4', 0.3)] });
  stamp(x, 'shield', s('coast5', 3), e('coast5', 0.3), 'NO MORE BRITISH SHIELD', c.brit, 380, 86);

  // CH2 — Morocco
  char(x, { at: P.marrakech, from: s('morocco1', 1), to: e('morocco1', 0.4), kit: 'sultan', color: c.mor, name: 'SULTAN MOHAMMED III', sub: 'ruled 1757 – 1790', beard: 'short', s: 1.15, dx: -150, dy: 120 });
  castle(x, { kind: 'fezPalace', at: P.tangier, from: s('morocco1', 2), to: e('morocco1', 0.4), s: 0.55, dy: 30, flag: c.mor });
  fleet(x, { kind: 'ship', from: [-12, 36.3], to: [-6.2, 35.9], a: s('morocco1', 4), b: e('morocco1'), n: 1, flag: c.us, K: 1.1, show: [s('morocco1', 3.5), e('morocco1', 0.4)] });
  stamp(x, 'welcome', s('morocco1', 7), e('morocco1', 0.3), 'AMERICAN SHIPS WELCOME', c.mor, 160, 70);
  bigT(x, 'first', s('morocco2', 0.5), e('morocco2', 0.3), <>ONE OF THE <span style={{ color: c.mor }}>FIRST</span> GESTURES TO THE NEW NATION</>, INK, 46);
  char(x, { at: P.marrakech, from: s('morocco3', 1), to: e('morocco3', 0.4), kit: 'sultan', color: c.mor, name: 'MOHAMMED III', beard: 'short', s: 1.1, dx: 130, dy: 120, face: -1 });
  char(x, { at: P.marrakech, from: s('morocco3', 1.5), to: e('morocco3', 0.4), kit: 'tricorn', color: c.us, name: 'THOMAS BARCLAY', sub: 'US envoy', s: 1.1, dx: -130, dy: 120 });
  { const o = win(t, s('morocco3', 3), e('morocco3', 0.4)); if (o > 0) { const [mx, my] = x.scr(P.marrakech); x.svg.push(<g key="treaty" opacity={o} transform={`translate(${mx},${my + 150}) rotate(-4)`}><rect x={-80} y={-40} width={160} height={90} fill={PAPER} stroke={INK} strokeWidth={3} /><path d="M-60,-20 h120 M-60,-5 h120 M-60,10 h90" stroke={INK} strokeWidth={2} opacity={0.6} /><circle cx={50} cy={28} r={12} fill={c.alg} stroke={INK} strokeWidth={2} /><path d={`M-55,32 q${20 * ramp(t, s('morocco3', 4), 1.5)},-10 ${45 * ramp(t, s('morocco3', 4), 1.5)},0`} stroke={INK} strokeWidth={2.5} fill="none" /></g>); } }
  counter(x, 'inforce', s('morocco4', 0.5), s('morocco4', 5), 1786, 'TREATY OF PEACE AND FRIENDSHIP', { sub: 'still in force today · US Department of State', color: c.mor });
  castle(x, { kind: 'townhall', at: P.tangier, from: s('morocco4', 5), to: e('morocco4', 0.4), s: 0.6, dy: 30, flag: c.us });
  bigT(x, 'legation', s('morocco4', 6), e('morocco4', 0.3), "1821 · AMERICA'S FIRST PROPERTY ABROAD", INK, 44);
  { const o = win(t, s('morocco5', 2), e('morocco5', 0.4)); if (o > 0) { const [ax, ay] = x.scr([-1.6, 35]); const [bx, by] = x.scr([-1.6, 31]); x.svg.push(<line key="border" x1={ax} y1={ay} x2={bx} y2={by} stroke={c.alg} strokeWidth={6} strokeDasharray="14 10" opacity={o} />); } }
  bigT(x, 'stops', s('morocco5', 2), s('morocco5', 8), 'FRIENDSHIP STOPPED AT THE BORDER', INK, 46);

  // CH3 — captives
  fleet(x, { kind: 'ship', from: [-16, 37.5], to: [-10.5, 37.3], a: s('capt1', 0.5), b: s('capt1', 4), n: 2, flag: c.us, K: 1.0, show: [s('capt1', 0.3), s('capt1', 7)] });
  fleet(x, { kind: 'galley', from: [-6, 36.4], to: [-9.8, 37.1], a: s('capt1', 1.5), b: s('capt1', 4), n: 2, flag: c.alg, K: 1.0, show: [s('capt1', 1.2), s('capt1', 7)] });
  counter(x, 'c21', s('capt1', 4), e('capt1', 0.3), 21, 'AMERICAN SAILORS TAKEN', { color: c.alg, sub: 'the Maria (Boston) and the Dauphin (Philadelphia)' });
  castle(x, { kind: 'kasbah', at: P.algiers, from: s('capt2', 0.5), to: e('capt2b', 0.4), s: 0.6, dy: 30, flag: c.alg });
  char(x, { at: P.algiers, from: s('capt2', 1), to: e('capt2b', 0.4), kit: 'civilian', color: c.us, name: 'JAMES LEANDER CATHCART', sub: 'captive for about 11 years', s: 1.1, dx: -200, dy: 120, pose: (tt) => (tt < s('capt2b', 4) ? 'stand' : 'point') });
  march(x, { from: [2.0, 36.1], to: [2.3, 36.2], a: s('capt2b', 1), b: e('capt2b', -2), side: { kit: 'sailor', color: c.us, n: 4, weapons: ['none'] }, K: 1.0, dy: 120, show: [s('capt2b', 0.5), e('capt2b', 0.4)] });
  chips(x, 'life', s('capt2b', 1), e('capt2b', 0.3), ['QUARRIES', 'DOCKS', 'PALACE', 'PLAGUE'], 3, c.alg);
  { const o = win(t, s('capt3', 1), e('capt3', 0.3)); if (o > 0) x.html.push(<div key="broke" style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', gap: 24, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {[['CONGRESS', 'COULD NOT TAX'], ['NAVY', '0 SHIPS'], ['ENVOY', 'PRICE TOO HIGH']].map(([a, b], i) => <div key={a} style={{ opacity: ramp(t, s('capt3', 1 + i * 2.5), 0.4), background: PAPER, border: `4px solid ${INK}`, padding: '10px 24px', textAlign: 'center' }}><div style={{ fontSize: 22, color: INK }}>{a}</div><div style={{ fontSize: 40, color: c.alg }}>{b}</div></div>)}</div>); }
  char(x, { at: [-77, 39], from: s('capt3', 1), to: e('capt3', 0.4), kit: 'tricorn', color: c.us, name: 'CONGRESS', sub: 'Articles of Confederation', s: 1.0, dx: 0, dy: 120, pose: 'point' });
  counter(x, 'c100', s('capt4', 4), e('capt4', 0.3), 100, '1793 · MORE SAILORS TAKEN', { prefix: '~', color: c.alg, sub: '11 ships · sources give 100 to 115 people' });
  fleet(x, { kind: 'galley', from: [-1, 36.6], to: [-8, 36.8], a: s('capt4', 1), b: s('capt4', 5), n: 3, flag: c.alg, K: 1.0, show: [s('capt4', 0.5), e('capt4', 0.4)] });
  bigT(x, 'whatmean', s('capt5', 2), e('capt5', 0.3), 'WHAT DID INDEPENDENCE MEAN AT SEA?', c.us, 50);

  // CH4 — frigates
  counter(x, 'six', s('frig1', 1), s('frig1', 7), 6, 'MARCH 27, 1794 · CONGRESS ORDERS', { suffix: ' FRIGATES', color: c.us, sub: 'Naval Act of 1794 · Library of Congress' });
  chips(x, 'names', s('frig2', 0.5), s('frig2', 9), ['UNITED STATES', 'CONSTELLATION', 'CONGRESS', 'CHESAPEAKE', 'PRESIDENT', 'CONSTITUTION'], 5, c.us);
  fleet(x, { kind: 'ship', from: [-70.8, 42.2], to: [-69.6, 42.0], a: s('frig2', 3), b: e('frig2'), n: 1, flag: c.us, K: 1.3, show: [s('frig2', 2.5), e('frig2', 0.4)] });
  char(x, { at: P.phila, from: s('frig2b', 0.5), to: e('frig2b', 0.4), kit: 'civilian', color: '#6b4a2a', name: 'JOSHUA HUMPHREYS', sub: 'shipbuilder, Philadelphia', s: 1.0, dx: -150, dy: 120, pose: 'point' });
  chips(x, 'design', s('frig2b', 3), e('frig2b', 0.3), ['LONGER', 'HEAVIER', 'FASTER', 'LIVE OAK'], 3, '#6b4a2a');
  fleet(x, { kind: 'ship', from: [-70.5, 42.3], to: [-69.4, 42.1], a: s('frig2b', 2), b: e('frig2b'), n: 1, flag: c.us, K: 1.4, show: [s('frig2b', 1.5), e('frig2b', 0.4)] });
  counter(x, 'cost', s('frig3', 2), e('frig3', 0.3), 642000, '1795 · PEACE WITH ALGIERS', { prefix: '$', color: GOLD, sub: 'ransom, gifts and other payments + yearly tribute · NHHC' });
  bigT(x, 'willpay', s('frig4', 2), s('frig4', 6), 'LESSON LEARNED: AMERICA PAYS', c.alg, 50);
  castle(x, { kind: 'kasbah', at: P.tripoli, from: s('frig4', 4), to: e('trip1', 0.4), s: 0.6, dy: 30, flag: c.trip });

  // CH5 — Tripoli
  char(x, { at: P.tripoli, from: s('trip1', 0.5), to: e('trip1', 0.4), kit: 'sultan', color: c.trip, name: 'YUSUF KARAMANLI', sub: 'Pasha of Tripoli', beard: 'long', s: 1.15, dx: 180, dy: 110, face: -1 });
  { const o = win(t, s('trip1', 6), e('trip1', 0.4)); if (o > 0) { const [fx, fy] = x.scr([13.0, 32.9]); const fall = ramp(t, s('trip1', 8), 1.2); x.svg.push(<g key="pole" opacity={o} transform={`translate(${fx - 120},${fy + 140}) rotate(${-fall * 80})`}><line x1={0} y1={0} x2={0} y2={-150} stroke={INK} strokeWidth={6} /><rect x={0} y={-150} width={60} height={36} fill={c.us} stroke={INK} strokeWidth={2} /><path d="M0,-138 h60 M0,-126 h60" stroke={PAPER} strokeWidth={3} /></g>); } }
  stamp(x, 'war', s('trip1', 10), e('trip1', 0.3), 'WAR · 1801', c.trip, 380, 110);
  char(x, { at: P.washington, from: s('trip2', 0.5), to: e('trip2', 0.4), kit: 'civilian', color: '#5a3a1c', name: 'THOMAS JEFFERSON', sub: '3rd president', s: 1.15, dx: 150, dy: 110, face: -1, pose: (tt) => (tt > s('trip2', 6) ? 'point' : 'stand') });
  bigT(x, 'notribute', s('trip2', 3), s('trip2', 9), 'TRIBUTE ONLY INVITES MORE DEMANDS', INK, 46);
  fleet(x, { kind: 'ship', from: [-60, 39], to: [-12, 36.5], a: s('trip3', 1), b: s('trip3', 5), n: 4, flag: c.us, K: 0.85, show: [s('trip3', 0.5), s('trip3', 6.5)] });
  stamp(x, 'blockade', s('trip3', 7), e('trip3', 0.3), 'BLOCKADE', c.us, 380, 110);
  fleet(x, { kind: 'ship', from: [12.4, 33.6], to: [14.0, 33.5], a: s('trip4', 0.5), b: e('trip4'), n: 3, flag: c.us, K: 1.0, show: [s('trip4', 0.3), e('trip4', 0.4)] });
  castle(x, { kind: 'kasbah', at: P.tripoli, from: s('trip4', 0.5), to: e('phil9', 0.4), s: 0.45, dy: 30, flag: c.trip, damage: (tt) => lin(tt, s('phil8', 1), 8) * 0.4 });

  // CH6 — Philadelphia
  { const o = win(t, s('phil1', 0.5), e('phil3', 0.4)); if (o > 0) { const [rx, ry] = x.scr([12.85, 34.02]); x.svg.push(<g key="reef" opacity={o * 0.8}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${rx - 160 + i * 36},${ry + Math.sin(i) * 10} l10,-12 l10,12`} fill="#c8b48a" stroke={INK} strokeWidth={2} />)}</g>); } }
  fleet(x, { kind: 'ship', from: [13.9, 34.4], to: [12.85, 33.95], a: s('phil1', 0.5), b: s('phil1', 5), n: 1, flag: c.us, K: 1.4, show: [s('phil1', 0.3), e('phil2', 0.3)] });
  fleet(x, { kind: 'galley', from: [13.5, 33.5], to: [13.05, 33.85], a: s('phil1', 1), b: s('phil1', 5), n: 1, flag: c.trip, K: 1.2, show: [s('phil1', 0.5), s('phil1', 6)] });
  stamp(x, 'aground', s('phil1', 6), e('phil1', 0.3), 'AGROUND', c.alg, 380, 110);
  fleet(x, { kind: 'galley', from: [13.6, 33.55], to: [13.05, 33.85], a: s('phil2', 2), b: s('phil2', 5), n: 3, flag: c.trip, K: 1.1, show: [s('phil2', 1.5), e('phil2', 0.4)] });
  char(x, { at: [12.85, 33.95], from: s('phil2', 4), to: e('phil2', 0.4), kit: 'bicorne', color: c.us, name: 'CAPT. WILLIAM BAINBRIDGE', sub: 'surrenders', s: 1.0, dx: 300, dy: 100, pose: 'stand' });
  counter(x, 'c300', s('phil2', 6), e('phil2', 0.3), 300, 'AMERICAN PRISONERS', { suffix: '+', color: c.alg, sub: 'crew of the USS Philadelphia · NHHC' });
  fleet(x, { kind: 'ship', from: [12.85, 33.95], to: [13.35, 33.62], a: s('phil3', 2), b: s('phil3', 7), n: 1, flag: c.trip, K: 1.4, show: [s('phil3', 1.5), e('phil4', 0.4)] });
  char(x, { at: [14.2, 34.4], from: s('phil4', 0.5), to: e('phil4', 0.4), kit: 'bicorne', color: c.us, name: 'LT. STEPHEN DECATUR', sub: '25 years old', s: 1.2, dx: -120, dy: 110, weapon: 'sword', pose: (tt) => (tt > s('phil4', 4) ? 'point' : 'stand') });
  chips(x, 'plan', s('phil4', 3), e('phil4', 0.3), ['SMALL KETCH', 'RENAMED "INTREPID"', 'DISGUISED', 'AT NIGHT'], 1, c.us);
  night(x, s('phil5', -0.5), e('phil6', 1));
  fleet(x, { kind: 'ship', from: [13.35, 33.62], to: [13.35, 33.62], a: s('phil5', 0), b: s('phil5', 1), n: 1, flag: c.trip, K: 1.5, show: [s('phil5', 0), e('phil6', -1)] });
  fleet(x, { kind: 'galley', from: [14.1, 33.9], to: [13.55, 33.66], a: s('phil5', 0.5), b: s('phil5', 5), n: 1, flag: c.us, K: 1.0, show: [s('phil5', 0.3), e('phil6', 0.4)] });
  battle(x, { at: [13.35, 33.62], from: s('phil5', 7), to: s('phil6', 4), clash: s('phil5', 8), decide: s('phil6', 1.5), a: sailors(5), b: corsairs(4), winner: 'a', K: 0.9, dy: -30 });
  burningShip(x, [13.35, 33.62], s('phil6', 1.5), e('phil7', 0.4), (tt) => ramp(tt, s('phil6', 1.5), 3));
  fleet(x, { kind: 'galley', from: [13.55, 33.66], to: [14.1, 33.95], a: s('phil6', 6), b: e('phil6'), n: 1, flag: c.us, K: 1.0, show: [s('phil6', 5.5), e('phil6', 0.4)] });
  counter(x, 'zero', s('phil6', 8), e('phil6', 0.3), 0, 'AMERICANS KILLED IN THE RAID', { color: c.us, sub: 'Naval History and Heritage Command' });
  char(x, { at: [13.35, 33.62], from: s('phil7', 2), to: e('phil7', 0.4), kit: 'bicorne', color: c.us, name: 'DECATUR', sub: 'national hero overnight', s: 1.2, dx: 260, dy: 120, face: -1, pose: 'cheer' });
  char(x, { at: P.tripoli, from: s('phil7', 4), to: e('phil7', 0.4), kit: 'sailor', color: c.us, name: '300 STILL PRISONERS', s: 1.0, dx: -240, dy: 150, pose: 'stand' });
  char(x, { at: [14.3, 33.8], from: s('phil8', 0.5), to: e('phil8', 0.4), kit: 'bicorne', color: c.us, name: 'COMMODORE EDWARD PREBLE', s: 1.1, dx: 0, dy: 100, pose: 'point' });
  fleet(x, { kind: 'galley', from: [14.0, 33.8], to: [13.5, 33.45], a: s('phil8', 2), b: e('phil8'), n: 3, flag: c.us, K: 1.0, fire: true, show: [s('phil8', 1.5), e('phil8', 0.4)] });
  night(x, s('phil9', -0.3), e('phil9', 0.5));
  fleet(x, { kind: 'galley', from: [14.0, 33.8], to: [13.5, 33.5], a: s('phil9', 1), b: s('phil9', 6), n: 1, flag: c.us, K: 1.0, show: [s('phil9', 0.5), s('phil9', 7.5)] });
  { const k = ramp(t, s('phil9', 7.2), 0.6), o = win(t, s('phil9', 7.2), s('phil9', 10)); if (o > 0) { const [bx, by] = x.scr([13.5, 33.5]); x.svg.push(<g key="boom" opacity={o}><circle cx={bx} cy={by - 30} r={40 + k * 200} fill="#f2b134" opacity={0.5 * (1 - k)} /><circle cx={bx} cy={by - 30} r={20 + k * 120} fill="#fff3c4" opacity={0.8 * (1 - k)} /></g>); } }
  counter(x, 'c13', s('phil9', 9), e('phil9', 0.3), 13, 'MEN KILLED ON INTREPID', { color: c.alg, sub: 'incl. Lt. Richard Somers · September 4, 1804' });

  // CH7 — Derna
  char(x, { at: P.alexandria, from: s('derna1', 1), to: e('derna1', 0.4), kit: 'bicorne', color: c.us, name: 'WILLIAM EATON', sub: 'US consul in Tunis', s: 1.15, dx: -220, dy: 100 });
  char(x, { at: P.alexandria, from: s('derna1', 5), to: e('derna2', 0.4), kit: 'arab', color: c.trip, name: 'HAMET KARAMANLI', sub: "Yusuf's older brother", beard: 'short', s: 1.15, dx: 60, dy: 110, face: -1 });
  chips(x, 'army', s('derna2', 1), e('derna2', 0.3), ["HAMET'S FOLLOWERS", 'ARAB CAVALRY', 'GREEK MERCENARIES', 'CAMEL DRIVERS', '8 US MARINES'], 4, c.us);
  char(x, { at: P.alexandria, from: s('derna2', 6), to: e('derna2', 0.4), kit: 'shako', color: c.us, name: "LT. PRESLEY O'BANNON", sub: 'US Marines', weapon: 'musket', s: 1.1, dx: -200, dy: 110 });
  march(x, { from: [29.4, 31.1], to: [26.4, 31.5], a: s('derna3', 1), b: e('derna3'), side: marines(4), K: 1.0, dy: 90 });
  march(x, { from: [29.6, 31.0], to: [26.6, 31.4], a: s('derna3', 1), b: e('derna3'), side: allies(4), K: 1.0, dy: 170 });
  march(x, { from: [26.3, 31.5], to: [23.4, 32.2], a: s('derna4', 1), b: e('derna4'), side: marines(4), K: 1.0, dy: 90 });
  { const o = win(t, s('derna4', 1), e('derna4', 0.3)); if (o > 0) x.html.push(<div key="heat" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, rgba(242,177,52,0.0) 30%, rgba(200,120,30,0.35) 100%)', opacity: o, zIndex: 3, pointerEvents: 'none' }} />); }
  chips(x, 'troubles', s('derna4', 1), e('derna4', 0.3), ['FOOD LOW', 'NO WATER', 'MUTINY', 'NO COMMON LANGUAGE'], 1, c.alg);
  fleet(x, { kind: 'ship', from: [23.6, 33.5], to: [22.9, 32.95], a: s('derna5', 1), b: s('derna5', 5), n: 3, flag: c.us, K: 1.0, fire: true, show: [s('derna5', 0.5), e('derna6', 0.4)] });
  castle(x, { kind: 'fort', at: P.derna, from: s('derna5', 0.5), to: e('derna6', 0.4), s: 0.7, dy: 30, flag: (tt) => (tt < s('derna6', 1.5) ? c.trip : c.us), damage: (tt) => lin(tt, s('derna5', 4), 6) * 0.5 });
  battle(x, { at: P.derna, from: s('derna5', 3), to: e('derna5', 0.4), clash: s('derna5', 4.5), decide: s('derna5', 9), a: marines(5), b: corsairs(5), winner: 'a', K: 1.1, dy: 140 });
  bigT(x, 'hymn', s('derna6', 3), e('derna6', 0.3), <>"…TO THE <span style={{ color: c.us }}>SHORES OF TRIPOLI</span>"</>, INK, 58);

  // CH8 — peace
  char(x, { at: P.tripoli, from: s('peace1', 1), to: e('peace2', 0.4), kit: 'sultan', color: c.trip, name: 'YUSUF', sub: 'worried now', beard: 'long', s: 1.1, dx: 160, dy: 110, face: -1 });
  { const o = win(t, s('peace2', 1), e('peace2', 0.3)); if (o > 0) x.html.push(<div key="terms" style={{ position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center', gap: 24, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {[['WAR', 'OVER', c.us], ['RANSOM', '$60,000', c.alg], ['YEARLY TRIBUTE', 'NONE', c.us]].map(([a, b, col], i) => <div key={a} style={{ opacity: ramp(t, s('peace2', 1 + i * 2), 0.4), background: PAPER, border: `4px solid ${INK}`, padding: '10px 24px', textAlign: 'center' }}><div style={{ fontSize: 22, color: INK }}>{a}</div><div style={{ fontSize: 44, color: col }}>{b}</div></div>)}</div>); }
  march(x, { from: [13.4, 32.7], to: [14.2, 33.2], a: s('peace2', 6), b: e('peace2'), side: { kit: 'sailor', color: c.us, n: 6, weapons: ['none'] }, K: 1.0, dy: 120, endPose: 'cheer' });
  char(x, { at: P.derna, from: s('peace3', 0.5), to: e('peace3', 0.4), kit: 'bicorne', color: c.us, name: 'EATON', sub: 'furious', s: 1.1, dx: -150, dy: 110, pose: 'point' });
  char(x, { at: P.derna, from: s('peace3', 3), to: e('peace3', 0.4), kit: 'arab', color: c.trip, name: 'HAMET', sub: 'loses his last chance', beard: 'short', s: 1.1, dx: 120, dy: 110, face: -1 });
  bigT(x, 'half', s('peace3', 7), e('peace3', 0.3), 'HALF VICTORY · HALF BARGAIN', INK, 50);
  stamp(x, 'alg1812', s('peace4', 4), e('peace4', 0.3), 'ALGIERS DECLARES WAR', c.alg, 380, 90);
  fleet(x, { kind: 'ship', from: [-58, 41], to: [-66, 42], a: s('peace4', 6), b: e('peace4'), n: 2, flag: c.brit, K: 0.8, fire: true, show: [s('peace4', 5.5), e('peace4', 0.4)] });

  // CH9 — Decatur returns
  stamp(x, 'twosq', s('dec1', 4), e('dec1', 0.3), 'TWO SQUADRONS', c.us, 380, 100);
  fleet(x, { kind: 'ship', from: [-70, 40], to: [-20, 37.5], a: s('dec2', 1), b: e('dec2'), n: 5, flag: c.us, K: 0.85, show: [s('dec2', 0.5), e('dec2', 0.4)] });
  counter(x, 'ten', s('dec2', 4), e('dec2', 0.3), 10, 'COMMODORE DECATUR SAILS WITH', { suffix: ' WARSHIPS', color: c.us });
  fleet(x, { kind: 'ship', from: [-1.4, 37.2], to: [-0.7, 37.35], a: s('dec3', 0.5), b: s('dec3', 4), n: 3, flag: c.us, K: 1.1, show: [s('dec3', 0.3), e('dec3', 0.4)] });
  fleet(x, { kind: 'ship', from: [0.2, 37.6], to: [-0.4, 37.4], a: s('dec3', 0.5), b: s('dec3', 4), n: 1, flag: c.alg, K: 1.1, fire: true, show: [s('dec3', 0.3), e('dec3', 0.4)] });
  chips(x, 'prizes', s('dec3', 5), e('dec3', 0.3), ['MASHOUDA · CAPTURED', 'ESTEDIO · CAPTURED'], -1);
  fleet(x, { kind: 'ship', from: [1.6, 37.6], to: [2.4, 37.15], a: s('dec4', 0.5), b: s('dec4', 5), n: 5, flag: c.us, K: 1.0, show: [s('dec4', 0.3), e('dec5', 0.4)] });
  castle(x, { kind: 'kasbah', at: P.algiers, from: s('dec4', 0.5), to: e('dec5', 0.4), s: 0.5, dy: 30, flag: c.alg });
  bigT(x, 'sign', s('dec4', 4), e('dec4', 0.3), 'SIGN · OR FACE THE GUNS', c.alg, 52);
  { const o = win(t, s('dec5', 1), e('dec5', 0.3)); if (o > 0) x.html.push(<div key="terms15" style={{ position: 'absolute', left: 50, top: 150, opacity: o, zIndex: 7, display: 'flex', flexDirection: 'column', gap: 10, fontFamily: 'Mont', fontWeight: 900 }}>
    {['ALL CAPTIVES FREE · NO RANSOM', 'AMERICAN PROPERTY RETURNED', 'NO MORE TRIBUTE'].map((w, i) => <div key={w} style={{ opacity: ramp(t, s('dec5', 1 + i * 2), 0.4), transform: `translateX(${(1 - ramp(t, s('dec5', 1 + i * 2), 0.4)) * -30}px)`, background: i === 2 ? COL.us : PAPER, color: i === 2 ? PAPER : INK, border: `3px solid ${INK}`, padding: '6px 16px', fontSize: 30, width: 'fit-content' }}>✓ {w}</div>)}</div>); }
  stamp(x, 'sixweeks', s('dec5', 9), e('dec5', 0.3), 'ABOUT 6 WEEKS', c.us, 600, 90);

  // CH10 — answer
  { const o = win(t, s('ans1', 0.5), e('ans2', 0.5)); if (o > 0) { const steps = ['LOST BRITISH PROTECTION', 'SAILORS CAPTURED', 'PAID · THEN BUILT A NAVY', 'FOUGHT FAR FROM HOME']; const st = [s('ans1', 2), s('ans1', 5), s('ans2', 1), s('ans2', 5)];
    x.html.push(<div key="answer" style={{ position: 'absolute', left: 50, top: 150, opacity: o, fontFamily: "'Mont'", display: 'flex', flexDirection: 'column', gap: 10, zIndex: 7 }}>
      <div style={{ fontWeight: 900, fontStyle: 'italic', fontSize: 40, color: INK, textShadow: `0 0 10px ${PAPER}` }}>WHY <span style={{ color: COL.us }}>AMERICA</span> WENT TO WAR</div>
      {steps.map((r, i) => { const on = ramp(t, st[i]!, 0.5); return <div key={r} style={{ opacity: 0.2 + on * 0.8, transform: `translateX(${(1 - on) * -30}px)`, background: 'rgba(243,230,198,0.94)', color: INK, border: `2.5px solid ${INK}`, padding: '6px 16px', fontWeight: 900, fontSize: 28, width: 'fit-content' }}>{i + 1}. {r}</div>; })}
    </div>); } }
  fleet(x, { kind: 'ship', from: [-70.6, 41.8], to: [-68.5, 41.4], a: s('ans2', 2), b: e('ans2'), n: 3, flag: c.us, K: 1.1, show: [s('ans2', 1.5), e('ans2', 0.4)] });
  fleet(x, { kind: 'ship', from: [5.6, 42.6], to: [3.2, 37.2], a: s('ans3', 2), b: s('ans3', 6), n: 4, flag: c.fr, K: 1.0, show: [s('ans3', 1.5), e('ans3', 0.4)] });
  bigT(x, 'colonial', s('ans3', 6), e('ans3', 0.3), '1830 · A LONG COLONIAL CONQUEST BEGINS', c.fr, 44);
  castle(x, { kind: 'townhall', at: P.tangier, from: s('ans4', 1), to: e('ans4', 0.4), s: 0.7, dy: 30, flag: c.us });
  char(x, { at: P.tangier, from: s('ans4', 1.5), to: e('ans4', 0.4), kit: 'sultan', color: c.mor, name: 'MOROCCO', sub: 'the first door that opened', beard: 'short', s: 1.1, dx: -220, dy: 120 });
  stamp(x, 'friend', s('ans4', 6), e('ans4', 0.3), 'NEVER THE ENEMY', c.mor, 160, 70);
  // END
  fleet(x, { kind: 'ship', from: [-60, 39], to: [-15, 37], a: s('end1', 1), b: e('end1'), n: 3, flag: c.us, K: 0.85, show: [s('end1', 0.5), e('end1', 0.4)] });
}

export const plan: Plan = {
  geo, timeline, colors: COL, hatchRoles: ['ott'], cam, layers, years, rewind: { a: e('hook4', -3), b: e('hook4', 1), from: 1801, to: 1777 },
  labels, cards, ills, arrows, scenes,
  endTitle: 'WHAT SURPRISED YOU MORE?',
  sources: 'Sources: US Department of State (Office of the Historian), Naval History and Heritage Command, National Museum of American Diplomacy, Library of Congress, Yale Avalon Project. Borders simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
