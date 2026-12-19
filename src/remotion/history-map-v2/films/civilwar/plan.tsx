/** US batch film 5 — "The Civil War on the Map: How the Union Cut the Confederacy Apart" (1860 → 1865). Plan for MapFilm v2.1.
 * Facts: deliverables/civilwar/research (NPS, National Archives, LoC, US Army CMH, Avalon, Census 1860). Borders and fronts simplified.
 * New in this film: the "Anaconda" is a living snake that coils along the coast and down the Mississippi as the plan comes
 * true; Union-held ground grows year by year (hatched); every campaign road inks itself; a year/score strip tracks the war. */
import React from 'react';
import geoRaw from '../../../../../deliverables/civilwar/assets/geo.json';
import timeline from '../../../../../deliverables/civilwar/assets/timeline.json';
import { type Ctx, type LL, type Side, battle, castle, char, fleet, march, setGS, win } from '../../lib';
import { INK, PAPER, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, hookIntro, inkLine, panel, pinMark, recap, stamp } from '../../fx';

setGS(1.5);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { us: '#24508f', csa: '#a33a2a', border: '#6f86ad', terr: '#9b8a6a', occ: '#24508f', snake: '#3f7a3a', river: '#4f8593', accent: '#d9a033', neutral: '#9b8a6a' };
const P = {
  washington: [-77.04, 38.9], richmond: [-77.44, 37.54], charleston: [-79.87, 32.75], montgomery: [-86.3, 32.38], manassas: [-77.52, 38.81], harpers: [-77.73, 39.32],
  cairo: [-89.18, 37.0], fHenry: [-88.0, 36.5], fDonelson: [-87.86, 36.49], shiloh: [-88.32, 35.15], neworleans: [-90.07, 29.95], fJackson: [-89.44, 29.36], hampton: [-76.33, 36.98],
  yorktown: [-76.5, 37.24], antietam: [-77.74, 39.47], chancellor: [-77.64, 38.31], gettysburg: [-77.23, 39.83], vicksburg: [-90.88, 32.35], porthudson: [-91.27, 30.7],
  chattanooga: [-85.31, 35.05], wilderness: [-77.75, 38.31], spotsy: [-77.6, 38.2], coldharbor: [-77.28, 37.59], petersburg: [-77.4, 37.23], atlanta: [-84.39, 33.75],
  savannah: [-81.09, 32.08], columbia: [-81.03, 34.0], wilmington: [-77.95, 34.0], appomattox: [-78.8, 37.38], wagner: [-79.89, 32.7], center: [-86, 36.5], springfield: [-89.65, 39.8],
} satisfies Record<string, LL>;

const ROAD: Record<string, LL[]> = {
  mississippi: [[-91.0, 44.5], [-91.2, 41.5], [-90.9, 39.9], [-90.2, 38.63], [-89.5, 37.3], [-89.18, 37.0], [-89.5, 36.5], [-89.6, 35.6], [-90.05, 35.15], [-90.6, 34.4], [-91.1, 33.4], [-91.0, 32.6],
    [-90.88, 32.35], [-91.4, 31.55], [-91.5, 31.0], [-91.27, 30.7], [-91.19, 30.45], [-90.6, 30.05], [-90.07, 29.95], [-89.6, 29.5], [-89.25, 29.15]],
  ohio: [[-89.18, 37.0], [-88.2, 37.4], [-87.0, 37.9], [-85.76, 38.25], [-84.5, 39.1], [-82.6, 38.7], [-81.6, 39.3], [-80.0, 40.44]],
  tennessee: [[-88.6, 37.07], [-88.05, 36.5], [-88.2, 35.6], [-88.3, 35.15], [-87.6, 34.8], [-86.6, 34.6], [-85.3, 35.05]],
  cumberland: [[-88.2, 37.15], [-87.86, 36.49], [-86.78, 36.16], [-85.5, 36.4]],
  // the anaconda: blockade (coast) then the river
  coast: [[-75.7, 37.2], [-75.2, 35.2], [-76.4, 34.4], [-77.8, 33.6], [-79.1, 32.7], [-80.3, 31.8], [-81.0, 30.4], [-80.0, 27.0], [-79.9, 25.3], [-81.8, 24.2], [-83.2, 27.2], [-84.4, 29.4],
    [-86.6, 29.9], [-88.4, 29.8], [-89.2, 28.6], [-90.8, 28.6], [-93.8, 29.2], [-95.2, 28.4], [-97.0, 26.0]],
  snakeRiver: [[-89.18, 37.0], [-89.5, 36.5], [-89.6, 35.6], [-90.05, 35.15], [-90.6, 34.4], [-91.1, 33.4], [-91.0, 32.6], [-90.88, 32.35], [-91.4, 31.55], [-91.27, 30.7], [-90.6, 30.05], [-90.07, 29.95]],
  grantRiver: [[-89.18, 37.0], [-88.6, 37.07], [-88.05, 36.5]], grantCumb: [[-88.05, 36.5], [-87.86, 36.49]], grantShiloh: [[-87.86, 36.49], [-88.2, 35.6], [-88.32, 35.15]],
  farragut: [[-89.0, 28.5], [-89.25, 29.15], [-89.6, 29.5], [-90.07, 29.95]],
  mcclellan: [[-77.04, 38.9], [-76.3, 38.3], [-76.31, 37.0], [-76.5, 37.24], [-77.2, 37.55]],
  leeMd: [[-77.44, 37.54], [-77.5, 38.8], [-77.4, 39.3], [-77.74, 39.47]],
  leePa: [[-77.46, 38.3], [-78.2, 38.9], [-77.9, 39.6], [-77.6, 39.9], [-77.23, 39.83]],
  vicksbg: [[-90.05, 35.15], [-90.9, 33.6], [-91.2, 32.6], [-90.9, 32.0], [-90.4, 32.3], [-90.88, 32.35]],
  overland: [[-78.0, 38.47], [-77.75, 38.31], [-77.6, 38.2], [-77.35, 37.9], [-77.28, 37.59], [-77.1, 37.3], [-77.4, 37.23]],
  sherman1: [[-85.31, 35.05], [-84.9, 34.4], [-84.39, 33.75]],
  sherman2: [[-84.39, 33.75], [-83.6, 33.1], [-82.3, 32.6], [-81.09, 32.08]],
  sherman3: [[-81.09, 32.08], [-81.03, 34.0], [-79.0, 35.0], [-78.0, 35.38]],
  leeRetreat: [[-77.4, 37.23], [-78.2, 37.3], [-78.8, 37.38]],
};
const UN = (n = 6): Side => ({ kit: 'kepi', color: COL.us, n, weapons: ['musket'], banner: true });
const CS = (n = 6): Side => ({ kit: 'slouch', color: '#7d7d7d', n, weapons: ['musket'], banner: true });

/** The anaconda: a thick scaled green body inking itself along a path, with a head at the front. */
function snake(x: Ctx, key: string, pts: LL[], a: number, b: number, to = END) {
  inkLine(x, key + 'b', pts, a, b, { color: COL.snake, w: 13, to, head: false });
  inkLine(x, key + 's', pts, a, b, { color: '#9cc46e', w: 5, dash: true, to, head: false });
  const t = x.t; const f = Math.min(1, Math.max(0, (t - a) / Math.max(0.01, b - a))); if (f <= 0 || f >= 1 || t > to) return;
  // head at the current tip
  const sp = pts.map((p) => x.scr(p)); let L = 0; const seg: number[] = [0]; for (let i = 1; i < sp.length; i++) { L += Math.hypot(sp[i]![0] - sp[i - 1]![0], sp[i]![1] - sp[i - 1]![1]); seg.push(L); }
  const want = L * f; let i = 1; while (i < sp.length - 1 && seg[i]! < want) i++; const r = (want - seg[i - 1]!) / Math.max(1e-6, seg[i]! - seg[i - 1]!);
  const hx = sp[i - 1]![0] + (sp[i]![0] - sp[i - 1]![0]) * r, hy = sp[i - 1]![1] + (sp[i]![1] - sp[i - 1]![1]) * r; const ang = Math.atan2(sp[i]![1] - sp[i - 1]![1], sp[i]![0] - sp[i - 1]![0]) * 180 / Math.PI;
  const k = Math.min(1.7, Math.max(0.55, (x.z ?? 1) * 1.1));
  x.svg.push(<g key={key + 'h'} transform={`translate(${hx},${hy}) rotate(${ang}) scale(${k})`}><ellipse rx={22} ry={14} fill={COL.snake} stroke={INK} strokeWidth={3} /><circle cx={9} cy={-6} r={3.5} fill={GOLD} stroke={INK} strokeWidth={1.5} /><circle cx={9} cy={6} r={3.5} fill={GOLD} stroke={INK} strokeWidth={1.5} />
    <path d={`M22,0 L${34 + 4 * Math.sin(t * 12)},-5 M22,0 L${34 + 4 * Math.sin(t * 12)},5`} stroke={COL.csa} strokeWidth={2.5} /></g>);
}
function rivers(x: Ctx, a: number, b: number) {
  const o = win(x.t, a, b, 0.8); if (o <= 0) return; const k = Math.min(1.7, Math.max(0.55, (x.z ?? 1) * 1.1));
  x.svg.push(<g key="rivers" opacity={o * 0.85} fill="none" strokeLinecap="round" strokeLinejoin="round">{[ROAD.mississippi!, ROAD.ohio!, ROAD.tennessee!, ROAD.cumberland!].map((r, i) => { const d = r.map((p, j) => { const [px, py] = x.scr(p); return `${j ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`; }).join(''); return <g key={i}><path d={d} stroke={PAPER} strokeOpacity={0.55} strokeWidth={6.5 * k} /><path d={d} stroke={COL.river} strokeWidth={3 * k} /></g>; })}</g>);
}

const cam: Plan['cam'] = [
  [0, -86, 36, 0.85], [s('hook2', 0), -86, 36, 0.85], [s('hook3', 1), -85, 34, 0.8], [s('hook4', 1), -84, 31, 0.8], [s('hook4', 5), -90.5, 32.5, 1.1], [s('hook4', 9), -83, 33, 1.4], [s('hook4', 13), -86, 36, 0.82],
  // CH1
  [s('split1', 1), -86, 38, 0.8], [s('split2', 1), -86, 34, 0.9], [s('split2b', 1), -77.73, 39.3, 2.6], [s('split3', 1), -86, 37, 0.8], [s('split4', 1), -80.5, 33.6, 2.0], [s('split5', 1), -87, 32.5, 1.0],
  // CH2
  [s('sumter1', 1), -79.9, 32.75, 3.4], [s('sumter2', 1), -79.88, 32.75, 3.8], [s('sumter3', 1), -84, 35, 0.95], [s('sumter4', 1), -84, 38, 1.0],
  // CH3
  [s('plan1', 1), -86, 37, 0.82], [s('plan1b', 1), -85, 37, 0.85], [s('plan2', 1), -88, 32, 0.95], [s('plan3', 1), -84, 30, 0.85], [s('plan4', 1), -90.3, 33, 1.0], [s('plan5', 1), -77.3, 38.3, 2.4],
  [s('bull1', 1), -77.52, 38.81, 3.4], [s('bull2', 1), -77.3, 38.85, 3.0],
  // CH4
  [s('west1', 1), -88.2, 36.6, 2.6], [s('west2', 1), -87.86, 36.49, 3.4], [s('west3', 1), -88.32, 35.15, 3.2], [s('west4', 1), -89.8, 29.6, 2.6], [s('west4b', 1), -76.33, 36.98, 3.4],
  // CH5
  [s('east1', 1), -76.8, 37.6, 2.2], [s('east2', 1), -77.3, 37.8, 2.0], [s('east3', 1), -77.74, 39.47, 3.4], [s('east4', 1), -77.04, 38.9, 2.2], [s('eman1', 1), -86, 35, 0.85], [s('eman2', 1), -84, 37, 0.9], [s('eman2b', 1), -79.89, 32.7, 3.4],
  // CH6
  [s('gett1', 1), -77.64, 38.31, 3.2], [s('gett2', 1), -77.6, 39.2, 1.9], [s('gett3', 1), -77.23, 39.82, 4.0], [s('gett3b', 1), -77.24, 39.79, 4.2], [s('gett4', 1), -77.23, 39.83, 3.0],
  [s('vicks1', 1), -90.88, 32.35, 3.2], [s('vicks2', 1), -90.8, 32, 1.4], [s('vicks3', 1), -88, 33, 0.95], [s('gett5', 1), -77.23, 39.83, 3.4],
  // CH7
  [s('grant1', 1), -85.31, 35.05, 3.0], [s('grant2', 1), -81, 35.5, 1.1], [s('grant3', 1), -77.6, 38.0, 2.4], [s('grant4', 1), -77.4, 37.25, 3.2],
  [s('sher1', 1), -84.7, 34.3, 2.2], [s('sher2', 1), -82.8, 32.9, 1.7], [s('sher3', 1), -81.09, 32.1, 3.0], [s('sher4', 1), -80, 33.8, 1.6], [s('block1', 1), -82, 31, 0.9],
  // CH8
  [s('end1a', 1), -77.44, 37.4, 3.2], [s('end1b', 1), -78.3, 37.35, 3.0], [s('end1c', 1), -78.8, 37.38, 3.8], [s('end1d', 1), -77.04, 38.9, 3.0],
  // answer
  [s('ans1', 1), -84, 31, 0.8], [s('ans2', 1), -89.5, 33.5, 1.0], [s('ans3', 1), -81, 34, 1.0], [s('ans4', 1), -86, 36, 0.82],
  [s('end1', 1), -86, 36, 0.8], [s('end2', 1), -85, 36, 0.78], [T, -85, 36, 0.79],
];

const layers: Layer[] = [
  { g: G('free'), role: 'us', from: 0, to: END, reveal: P.washington, rd: 4 },
  { g: G('border'), role: 'border', from: s('hook1', 1), to: END },
  { g: G('terr'), role: 'terr', from: s('hook1', 1), to: END, hatch: true },
  // hook: the whole Confederacy at once
  { g: G('csa'), role: 'csa', from: s('hook1', 1), to: e('hook4', 0), reveal: P.richmond, rd: 4 },
  // 1860: slave states (neutral) then secession
  { g: G('csa'), role: 'neutral', from: e('hook4', 0), to: s('split5', 1) },
  { g: G('sc'), role: 'csa', from: s('split4', 1), to: END, reveal: P.charleston, rd: 2 },
  { g: G('deep'), role: 'csa', from: s('split5', 1), to: END, reveal: P.montgomery, rd: 3 },
  { g: G('upper'), role: 'neutral', from: s('split5', 1), to: s('sumter3', 4) },
  { g: G('upper'), role: 'csa', from: s('sumter3', 4), to: END, reveal: P.richmond, rd: 3 },
  { g: G('wv'), role: 'us', from: s('eman1', 1), to: END },
  { g: G('border'), role: 'border', from: s('sumter4', 1), to: e('sumter4', 0), hatch: true },
  // Union-held ground grows
  { g: G('occ1862'), role: 'occ', from: s('west4', 4), to: s('vicks2', 3), hatch: true },
  { g: G('occ1863'), role: 'occ', from: s('vicks2', 3), to: s('sher2', 6), hatch: true },
  { g: G('transMiss'), role: 'csa', from: s('vicks2', 5), to: e('vicks3', 0), hatch: true },
  { g: G('occ1864'), role: 'occ', from: s('sher2', 6), to: s('block1', 4), hatch: true },
  { g: G('occ1865'), role: 'occ', from: s('block1', 4), to: s('end1b', 6), hatch: true },
  { g: G('csa'), role: 'us', from: s('end1b', 6), to: END, reveal: P.appomattox, rd: 4 },
];

const years: [number, string][] = [
  [0, '1861 – 1865'], [s('split1'), '1860'], [s('split2b'), 'OCT 1859'], [s('split3'), 'NOV 1860'], [s('split4'), 'DEC 20, 1860'], [s('split5'), 'FEB 1861'], [s('sumter1'), 'APRIL 1861'],
  [s('sumter2'), 'APR 12, 1861'], [s('sumter3'), 'APR – MAY 1861'], [s('plan1'), '1861'], [s('bull1'), 'JULY 21, 1861'], [s('west1'), 'FEB 1862'], [s('west3'), 'APR 6–7, 1862'],
  [s('west4'), 'APR 1862'], [s('west4b'), 'MAR 9, 1862'], [s('east1'), 'SPRING 1862'], [s('east2'), 'JUNE 1862'], [s('east3'), 'SEPT 17, 1862'], [s('east4'), 'SEPT 22, 1862'],
  [s('eman1'), 'JAN 1, 1863'], [s('eman2b'), 'JULY 18, 1863'], [s('gett1'), 'MAY 1863'], [s('gett2'), 'JULY 1, 1863'], [s('gett3'), 'JULY 3, 1863'], [s('gett3b'), 'JULY 2, 1863'],
  [s('gett4'), 'JULY 1–3, 1863'], [s('vicks1'), 'MAY – JULY 1863'], [s('vicks2'), 'JULY 4, 1863'], [s('gett5'), 'NOV 19, 1863'], [s('grant1'), 'NOV 1863'], [s('grant2'), 'MARCH 1864'],
  [s('grant3'), 'MAY – JUNE 1864'], [s('grant4'), 'JUNE 1864'], [s('sher1'), 'SEPT 2, 1864'], [s('sher2'), 'NOV 1864'], [s('sher3'), 'DEC 21, 1864'], [s('sher4'), 'EARLY 1865'],
  [s('block1'), 'JAN 1865'], [s('end1a'), 'APR 2–3, 1865'], [s('end1b'), 'APR 9, 1865'], [s('end1d'), 'APR 14, 1865'], [s('ans1'), '1861 – 1865'], [s('end1'), '1865'],
];

const labels: Label[] = [
  { k: 'big', ll: [-84.5, 32.4], text: 'CONFEDERACY', a: s('hook2', 1), b: e('hook3'), size: 40, color: COL.csa }, { k: 'big', ll: [-80, 41.8], text: 'UNION', a: s('hook2', 1), b: e('hook3'), size: 40, color: COL.us },
  // CH1
  { k: 'big', ll: [-80, 42], text: 'FREE STATES', a: s('split1', 2), b: e('split2'), size: 34, color: COL.us }, { k: 'big', ll: [-87, 33], text: 'SLAVE STATES', a: s('split1', 4), b: e('split2'), size: 34, color: '#6b4a2a' },
  { k: 'tag', ll: P.harpers, text: 'HARPERS FERRY', a: s('split2b', 1), b: e('split2b') }, { k: 'tag', ll: P.springfield, text: 'SPRINGFIELD · LINCOLN', a: s('split3', 1), b: e('split3') },
  { k: 'tag', ll: P.charleston, text: 'SOUTH CAROLINA', a: s('split4', 1), b: e('split4') }, { k: 'tag', ll: P.montgomery, text: 'MONTGOMERY', a: s('split5', 4), b: e('split5') },
  // CH2
  { k: 'tag', ll: P.charleston, text: 'FORT SUMTER · CHARLESTON', a: s('sumter1', 1), b: e('sumter2') }, { k: 'tag', ll: P.richmond, text: 'RICHMOND · NEW CAPITAL', a: s('sumter3', 6), b: e('sumter3') },
  { k: 'note', ll: [-86, 39.9], text: 'BORDER STATES: DE · MD · KY · MO', a: s('sumter4', 1), b: e('sumter4') },
  // CH3
  { k: 'note', ll: [-86, 29.2], text: '~3,500 MILES OF COAST', a: s('plan2', 3), b: e('plan2') }, { k: 'note', ll: [-92.6, 33.5], text: 'MISSISSIPPI RIVER', a: s('plan4', 1), b: e('plan4') },
  { k: 'tag', ll: P.manassas, text: 'BULL RUN · MANASSAS', a: s('bull1', 1), b: e('bull2') }, { k: 'tag', ll: P.washington, text: 'WASHINGTON', a: s('bull1', 1), b: e('bull2') },
  // CH4
  { k: 'tag', ll: P.fHenry, text: 'FORT HENRY', a: s('west1', 2), b: e('west1') }, { k: 'tag', ll: P.fDonelson, text: 'FORT DONELSON', a: s('west1', 4), b: e('west2') },
  { k: 'tag', ll: P.shiloh, text: 'SHILOH', a: s('west3', 1), b: e('west3') }, { k: 'tag', ll: P.neworleans, text: 'NEW ORLEANS', a: s('west4', 2), b: e('west4') }, { k: 'tag', ll: P.hampton, text: 'HAMPTON ROADS', a: s('west4b', 1), b: e('west4b') },
  // CH5
  { k: 'tag', ll: P.richmond, text: 'RICHMOND', a: s('east1', 2), b: e('east2') }, { k: 'tag', ll: P.antietam, text: 'ANTIETAM · SHARPSBURG', a: s('east3', 1), b: e('east3') },
  { k: 'tag', ll: P.wagner, text: 'FORT WAGNER', a: s('eman2b', 1), b: e('eman2b') },
  // CH6
  { k: 'tag', ll: P.chancellor, text: 'CHANCELLORSVILLE', a: s('gett1', 1), b: e('gett1') }, { k: 'tag', ll: P.gettysburg, text: 'GETTYSBURG', a: s('gett2', 3), b: e('gett4') },
  { k: 'tag', ll: [-77.236, 39.792], text: 'LITTLE ROUND TOP', a: s('gett3b', 1), b: e('gett3b') }, { k: 'tag', ll: P.vicksburg, text: 'VICKSBURG', a: s('vicks1', 1), b: e('vicks2') },
  { k: 'tag', ll: P.porthudson, text: 'PORT HUDSON', a: s('vicks2', 3), b: e('vicks2') }, { k: 'big', ll: [-95.5, 31.8], text: 'CUT OFF', a: s('vicks2', 6), b: e('vicks3'), size: 40, color: COL.csa },
  // CH7
  { k: 'tag', ll: P.chattanooga, text: 'CHATTANOOGA', a: s('grant1', 1), b: e('grant1') }, { k: 'tag', ll: P.wilderness, text: 'WILDERNESS', a: s('grant3', 1), b: e('grant3') }, { k: 'tag', ll: P.coldharbor, text: 'COLD HARBOR', a: s('grant3', 5), b: e('grant3') },
  { k: 'tag', ll: P.petersburg, text: 'PETERSBURG', a: s('grant4', 1), b: e('grant4') }, { k: 'tag', ll: P.atlanta, text: 'ATLANTA', a: s('sher1', 1), b: e('sher2') }, { k: 'tag', ll: P.savannah, text: 'SAVANNAH', a: s('sher3', 1), b: e('sher3') },
  { k: 'tag', ll: P.columbia, text: 'COLUMBIA', a: s('sher4', 2), b: e('sher4') }, { k: 'tag', ll: P.wilmington, text: 'FORT FISHER · WILMINGTON', a: s('block1', 2), b: e('block1') },
  // CH8
  { k: 'tag', ll: P.richmond, text: 'RICHMOND', a: s('end1a', 1), b: e('end1a') }, { k: 'tag', ll: P.appomattox, text: 'APPOMATTOX COURT HOUSE', a: s('end1b', 1), b: e('end1c') }, { k: 'tag', ll: P.washington, text: "FORD'S THEATRE", a: s('end1d', 1), b: e('end1d') },
];

const cards: CardDef[] = [];
const ills: IllDef[] = [
  { img: 'ill/sumter.png', a: s('sumter2', 3), d: 5.5 }, { img: 'ill/ironclads.png', a: s('west4b', 3), d: 5.5 }, { img: 'ill/antietam.png', a: s('east3', 3), d: 5.5 },
  { img: 'ill/gettysburg.png', a: s('gett3', 4), d: 6 }, { img: 'ill/march.png', a: s('sher2', 4), d: 5.5 }, { img: 'ill/appomattox.png', a: s('end1b', 4), d: 6 },
];
const arrows: ArrowDef[] = [];

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  rivers(x, 0, END);
  // hook
  hookIntro(x, { img: 'ill/gettysburg.png', a: s('hook1', -0.2), land: s('hook1', 1.0), end: e('hook1', 0.35), value: 620000, step: 5000, line: <>DEAD IN <span style={{ color: GOLD }}>FOUR YEARS</span></>, foot: 'Traditional count ~620,000; census studies: ~700,000+ (Hacker 2011; PNAS 2024) · AI illustration' });
  counter(x, 'newer', s('hook2', 6), e('hook2', 0.3), 700000, 'NEWER CENSUS ESTIMATES', { suffix: '+', color: c.csa, sub: 'J. D. Hacker 2011 (~750,000) · PNAS 2024 (~698,000)' });
  snake(x, 'hookSnake', ROAD.coast!, s('hook4', 0.5), s('hook4', 4.5), e('hook4', 0));
  snake(x, 'hookRiver', ROAD.snakeRiver!, s('hook4', 4.5), s('hook4', 8), e('hook4', 0));
  inkLine(x, 'hookSher', [...ROAD.sherman2!], s('hook4', 9), s('hook4', 12), { color: c.us, w: 7, to: e('hook4', 0), arrow: true });
  bigT(x, 'cut', s('hook4', 13), e('hook4', 0.3), 'HOW DO YOU CUT A COUNTRY APART?', INK, 54);

  // CH1
  panel(x, 'econ', s('split1', 6), e('split1', 0.3), [['NORTH', 'FACTORIES · RAILROADS', c.us], ['SOUTH', 'COTTON · ENSLAVED LABOR', c.csa]], 2.5);
  counter(x, 'enslaved', s('split2', 0.5), s('split2', 7), 3950000, 'ENSLAVED PEOPLE IN THE US', { prefix: '~', color: c.csa, sub: 'US Census, 1860' });
  stamp(x, 'west', s('split2', 8), e('split2', 0.3), 'SLAVERY IN THE WEST?', INK, 380, 80);
  char(x, { at: P.harpers, from: s('split2b', 1), to: e('split2b', 0.4), kit: 'civilian', color: '#5a3a1c', name: 'JOHN BROWN', sub: 'abolitionist · hanged Dec 1859', s: 1.2, dx: -180, dy: 100, weapon: 'musket', beard: 'long' });
  char(x, { at: P.springfield, from: s('split3', 1), to: e('split3', 0.4), kit: 'tophat', color: '#3a3a3a', name: 'ABRAHAM LINCOLN', sub: 'elected Nov 6, 1860', s: 1.2, dx: 170, dy: 100, face: -1, beard: 'short' });
  counter(x, 'ev', s('split3', 4), e('split3', 0.3), 180, 'ELECTORAL VOTES', { color: c.us, sub: 'National Archives' });
  stamp(x, 'secede', s('split4', 3), e('split4', 0.3), 'SECESSION', c.csa, 380, 120);
  char(x, { at: P.montgomery, from: s('split5', 5), to: e('split5', 0.4), kit: 'civilian', color: '#7d7d7d', name: 'JEFFERSON DAVIS', sub: 'Confederate president', s: 1.15, dx: -180, dy: 100 });

  // CH2
  castle(x, { kind: 'fort', at: P.charleston, from: s('sumter1', 0.5), to: e('sumter2', 0.4), s: 0.6, dy: 10, flag: (tt) => (tt < s('sumter2', 8) ? c.us : c.csa), damage: (tt) => Math.max(0, Math.min(1, (tt - s('sumter2', 1)) / 7)) });
  counter(x, 'hours', s('sumter2', 2), s('sumter2', 7.5), 34, 'HOURS OF BOMBARDMENT', { color: c.csa });
  stamp(x, 'nodead', s('sumter2', 9), e('sumter2', 0.3), 'KILLED: 0', INK, 380, 100);
  counter(x, 'call', s('sumter3', 0.5), s('sumter3', 5), 75000, 'VOLUNTEERS CALLED', { color: c.us, sub: 'Lincoln, April 15, 1861' });
  counter(x, 'eleven', s('sumter3', 6), e('sumter3', 0.3), 11, 'CONFEDERATE STATES', { color: c.csa });
  bigT(x, 'kentucky', s('sumter4', 6), e('sumter4', 0.3), 'LOSE KENTUCKY = LOSE "THE WHOLE GAME" — LINCOLN', c.us, 42);

  // CH3 — the plan
  panel(x, 'odds', s('plan1', 1), e('plan1', 0.3), [['PEOPLE', 'NORTH 2× +', c.us], ['FACTORIES', 'MOSTLY NORTH', c.us], ['GOAL', 'SOUTH: SURVIVE', c.csa]], 2.5);
  panel(x, 'rails', s('plan1b', 1), e('plan1b', 0.3), [['NORTH · RAILROAD', '~22,000 MI', c.us], ['SOUTH · RAILROAD', '~9,000 MI', c.csa]], 2.5);
  counter(x, 'area', s('plan2', 0.5), s('plan2', 6), 750000, 'SQUARE MILES TO CONQUER', { prefix: '~', color: c.csa });
  char(x, { at: [-77.04, 38.9], from: s('plan3', 0.5), to: e('plan4', 0.4), kit: 'bicorne', color: c.us, name: 'GEN. WINFIELD SCOTT', sub: 'age 75', s: 1.15, dx: -170, dy: 100 });
  snake(x, 'coastSnake', ROAD.coast!, s('plan3', 3), e('plan3', -0.5), s('bull1', 0));
  snake(x, 'riverSnake', ROAD.snakeRiver!, s('plan4', 1), s('plan4', 7), s('bull1', 0));
  stamp(x, 'anaconda', s('plan4', 8), e('plan4', 0.3), '"ANACONDA PLAN"', c.snake, 380, 100);
  bigT(x, 'onrich', s('plan5', 2), e('plan5', 0.3), '"ON TO RICHMOND!"', c.us, 64);
  battle(x, { at: P.manassas, from: s('bull1', 3), to: e('bull2', 0.4), clash: s('bull1', 5), decide: s('bull2', 3), a: CS(6), b: UN(6), winner: 'a', K: 1.0, dy: 130 });
  char(x, { at: P.manassas, from: s('bull2', 1), to: e('bull2', 0.4), kit: 'kepi', color: '#7d7d7d', name: '"STONEWALL" JACKSON', s: 1.15, dx: -250, dy: 30, beard: 'long', weapon: 'sword' });
  pinMark(x, 'pBull', P.manassas, e('bull2', 0), END, 'swords', c.csa);

  // CH4 — rivers in the West: the snake creeps on
  inkLine(x, 'gRiver', ROAD.grantRiver!, s('west1', 1), s('west1', 5), { color: c.us, w: 6, to: END });
  fleet(x, { kind: 'galley', from: [-88.6, 37.05], to: [-88.08, 36.6], a: s('west1', 1), b: s('west1', 6), n: 3, flag: c.us, K: 0.85, show: [s('west1', 0.5), e('west1', 0.4)] });
  char(x, { at: P.fDonelson, from: s('west1', 5), to: e('west2', 0.4), kit: 'kepi', color: c.us, name: 'ULYSSES S. GRANT', sub: '"Unconditional Surrender"', s: 1.15, dx: 170, dy: 90, face: -1, beard: 'short' });
  inkLine(x, 'gCumb', ROAD.grantCumb!, s('west1', 6), e('west1', -0.5), { color: c.us, w: 6, to: END, arrow: true });
  counter(x, 'surr', s('west2', 3), e('west2', 0.3), 12000, 'CONFEDERATES SURRENDER', { suffix: '+', color: c.us, sub: 'Fort Donelson, Feb 16, 1862' });
  pinMark(x, 'pHenry', P.fHenry, s('west1', 5), END, 'star', c.us); pinMark(x, 'pDon', P.fDonelson, e('west2', 0), END, 'star', c.us);
  inkLine(x, 'gShiloh', ROAD.grantShiloh!, s('west3', 0.5), s('west3', 3), { color: c.us, w: 6, to: END, arrow: true });
  battle(x, { at: P.shiloh, from: s('west3', 1), to: e('west3', 0.4), clash: s('west3', 2), decide: s('west3', 7), a: UN(7), b: CS(7), winner: 'a', K: 1.0, dy: 130 });
  counter(x, 'shilohc', s('west3', 7.5), e('west3', 0.3), 23000, 'CASUALTIES IN TWO DAYS', { suffix: '+', color: c.csa, sub: 'killed, wounded or missing · NPS' });
  pinMark(x, 'pShiloh', P.shiloh, e('west3', 0), END, 'swords', c.us);
  inkLine(x, 'farragut', ROAD.farragut!, s('west4', 1), s('west4', 5), { color: c.us, w: 6, dash: true, to: END, arrow: true });
  fleet(x, { kind: 'ship', from: [-89.1, 28.7], to: [-89.9, 29.8], a: s('west4', 1), b: s('west4', 6), n: 3, flag: c.us, K: 0.9, show: [s('west4', 0.5), e('west4', 0.4)] });
  char(x, { at: P.neworleans, from: s('west4', 4), to: e('west4', 0.4), kit: 'sailor', color: c.us, name: 'ADM. DAVID FARRAGUT', s: 1.1, dx: -180, dy: 90 });
  snake(x, 'snakeNO', ROAD.snakeRiver!.slice(-5).reverse() as LL[], s('west4', 6), e('west4', -0.3), s('vicks1', 0));
  pinMark(x, 'pNO', P.neworleans, e('west4', 0), END, 'star', c.us);
  fleet(x, { kind: 'ship', from: [-76.0, 36.9], to: [-76.4, 37.0], a: s('west4b', 1), b: e('west4b'), n: 2, flag: c.us, K: 1.0, fire: true, show: [s('west4b', 0.5), e('west4b', 0.4)] });
  stamp(x, 'iron', s('west4b', 9.5), e('west4b', 0.3), 'IRON BEATS WOOD', '#555', 380, 100);

  // CH5 — the bloodiest day
  inkLine(x, 'mcc', ROAD.mcclellan!, s('east1', 1), s('east1', 6), { color: c.us, w: 6, to: e('east2', 0), arrow: true });
  char(x, { at: [-77.2, 37.55], from: s('east1', 4), to: e('east1', 0.4), kit: 'kepi', color: c.us, name: 'GEN. GEORGE McCLELLAN', s: 1.1, dx: 180, dy: 90, face: -1, beard: 'moustache' });
  char(x, { at: P.richmond, from: s('east2', 1), to: e('east2', 0.4), kit: 'slouch', color: '#7d7d7d', name: 'GEN. ROBERT E. LEE', sub: 'Army of Northern Virginia', s: 1.2, dx: -200, dy: 100, beard: 'short', horse: true, pose: 'ride' });
  battle(x, { at: [-77.25, 37.55], from: s('east2', 3), to: s('east2', 9), clash: s('east2', 3.5), decide: s('east2', 7), a: CS(6), b: UN(6), winner: 'a', K: 1.0, dy: 120 });
  inkLine(x, 'leeMd', ROAD.leeMd!, s('east2', 8), e('east2', -0.3), { color: '#7d7d7d', w: 6, to: e('east4', 0), arrow: true });
  battle(x, { at: P.antietam, from: s('east3', 0.5), to: e('east3', 0.4), clash: s('east3', 1.5), decide: s('east3', 7), a: UN(7), b: CS(7), winner: 'a', K: 1.0, dy: 130 });
  counter(x, 'ant', s('east3', 7.5), e('east3', 0.3), 23000, 'CASUALTIES IN ONE DAY', { prefix: '~', color: c.csa, sub: 'the bloodiest day in US history · NPS' });
  pinMark(x, 'pAnt', P.antietam, e('east3', 0), END, 'swords', c.us);
  char(x, { at: P.washington, from: s('east4', 3), to: e('east4', 0.4), kit: 'tophat', color: '#3a3a3a', name: 'LINCOLN', s: 1.15, dx: 170, dy: 100, face: -1, beard: 'short', pose: 'point' });
  stamp(x, 'eman', s('east4', 5), e('east4', 0.3), 'EMANCIPATION', c.us, 380, 110);
  bigT(x, 'free', s('eman1', 5), e('eman1', 0.3), 'NOW THE WAR WAS ABOUT FREEDOM', c.us, 52);
  counter(x, 'usct', s('eman2', 1), e('eman2', 0.3), 179000, 'BLACK SOLDIERS IN THE US ARMY', { prefix: '~', color: c.us, sub: '≈ 1 in 10 Union soldiers · National Archives' });
  battle(x, { at: P.wagner, from: s('eman2b', 1), to: e('eman2b', 0.4), clash: s('eman2b', 2.5), decide: s('eman2b', 7), a: CS(5), b: { ...UN(7), color: '#1f3a6a' }, winner: 'a', K: 1.0, dy: 130 });
  stamp(x, '54th', s('eman2b', 1), s('eman2b', 5), '54TH MASSACHUSETTS', c.us, 160, 56);

  // CH6 — one week in July
  battle(x, { at: P.chancellor, from: s('gett1', 0.5), to: s('gett1', 8), clash: s('gett1', 1.5), decide: s('gett1', 5), a: CS(6), b: UN(8), winner: 'a', K: 1.0, dy: 130 });
  char(x, { at: P.chancellor, from: s('gett1', 8), to: e('gett1', 0.4), kit: 'kepi', color: '#7d7d7d', name: 'STONEWALL JACKSON', sub: 'shot by his own men · died May 10', s: 1.15, dx: 0, dy: 100, beard: 'long', pose: 'fall' });
  inkLine(x, 'leePa', ROAD.leePa!, s('gett2', 1), s('gett2', 7), { color: '#7d7d7d', w: 6, to: e('gett4', 0), arrow: true });
  battle(x, { at: P.gettysburg, from: s('gett3', 0.5), to: e('gett3', 0.4), clash: s('gett3', 3), decide: s('gett3', 8), a: UN(7), b: CS(8), winner: 'a', K: 1.1, dy: 140 });
  counter(x, 'pickett', s('gett3', 1), s('gett3', 5), 12000, "MEN IN PICKETT'S CHARGE", { prefix: '~', color: '#7d7d7d' });
  stamp(x, 'failed', s('gett3', 9), e('gett3', 0.3), 'FAILED', c.csa, 380, 130);
  march(x, { from: [-77.24, 39.77], to: [-77.235, 39.79], a: s('gett3b', 3), b: e('gett3b'), side: { kit: 'kepi', color: c.us, n: 6, weapons: ['musket'], banner: true }, K: 1.0, dy: 60 });
  chips(x, 'maine', s('gett3b', 5), e('gett3b', 0.3), ['20TH MAINE', 'NO AMMUNITION', 'BAYONETS!'], 2, c.us);
  counter(x, 'gettc', s('gett4', 0.5), s('gett4', 6), 51000, 'CASUALTIES AT GETTYSBURG', { prefix: '~', color: c.csa, sub: 'National Park Service' });
  pinMark(x, 'pGett', P.gettysburg, e('gett4', 0), END, 'swords', c.us);
  inkLine(x, 'vroad', ROAD.vicksbg!, s('vicks1', 0.5), s('vicks1', 5), { color: c.us, w: 6, to: END, arrow: true });
  castle(x, { kind: 'fort', at: P.vicksburg, from: s('vicks1', 1), to: e('vicks2', 0.4), s: 0.6, dx: 40, dy: 10, flag: (tt) => (tt < s('vicks2', 2) ? c.csa : c.us) });
  camp(x);
  stamp(x, 'july4', s('vicks2', 1), s('vicks2', 5), 'JULY 4: SURRENDER', c.us, 380, 90);
  snake(x, 'snakeV', ROAD.snakeRiver!, s('vicks2', 3), s('vicks2', 8), END);
  snake(x, 'snakeCoast', ROAD.coast!, s('vicks2', 3), s('vicks2', 5), END);
  bigT(x, 'unvexed', s('vicks3', 1), e('vicks3', 0.3), '"THE FATHER OF WATERS AGAIN GOES UNVEXED TO THE SEA" — LINCOLN', c.us, 40);
  pinMark(x, 'pVicks', P.vicksburg, e('vicks2', 0), END, 'star', c.us);
  char(x, { at: P.gettysburg, from: s('gett5', 1), to: e('gett5', 0.4), kit: 'tophat', color: '#3a3a3a', name: 'LINCOLN', sub: 'Nov 19, 1863', s: 1.2, dx: 170, dy: 100, face: -1, beard: 'short' });
  counter(x, 'words', s('gett5', 3), s('gett5', 8), 272, 'WORDS · ~2 MINUTES', { color: INK });
  bigT(x, 'birth', s('gett5', 8.5), e('gett5', 0.3), '"A NEW BIRTH OF FREEDOM"', c.us, 58);

  // CH7 — Grant and Sherman
  pinMark(x, 'pChat', P.chattanooga, s('grant1', 3), END, 'star', c.us);
  char(x, { at: P.chattanooga, from: s('grant1', 1), to: e('grant1', 0.4), kit: 'kepi', color: c.us, name: 'GRANT', sub: 'general-in-chief, March 1864', s: 1.15, dx: 170, dy: 90, face: -1, beard: 'short' });
  chips(x, 'plan64', s('grant2', 1), e('grant2', 0.3), ['ATTACK EVERYWHERE', 'NEVER LET LEE REST', 'SHERMAN → ATLANTA'], -1, c.us);
  inkLine(x, 'overland', ROAD.overland!, s('grant3', 1), e('grant3', -0.5), { color: c.us, w: 6, to: END, arrow: true });
  pinMark(x, 'pWild', P.wilderness, s('grant3', 2), END, 'swords', c.csa); pinMark(x, 'pSpot', P.spotsy, s('grant3', 4), END, 'swords', c.csa); pinMark(x, 'pCold', P.coldharbor, s('grant3', 6), END, 'swords', c.csa);
  stamp(x, 'noretreat', s('grant3', 9), e('grant3', 0.3), 'NO RETREAT', c.us, 380, 110);
  camp2(x);
  stamp(x, 'siege', s('grant4', 5), e('grant4', 0.3), '~9½ MONTHS OF SIEGE', c.us, 380, 80);
  inkLine(x, 'sher1', ROAD.sherman1!, s('sher1', 0.5), s('sher1', 5), { color: c.us, w: 7, to: END, arrow: true });
  char(x, { at: P.atlanta, from: s('sher1', 2), to: e('sher1', 0.4), kit: 'kepi', color: c.us, name: 'GEN. W. T. SHERMAN', s: 1.15, dx: 170, dy: 90, face: -1, beard: 'short' });
  stamp(x, 'atl', s('sher1', 5.5), e('sher1', 0.3), 'ATLANTA FALLS', c.us, 380, 96);
  inkLine(x, 'sher2', ROAD.sherman2!, s('sher2', 1), e('sher2', -0.5), { color: c.us, w: 9, to: END, arrow: true });
  march(x, { from: [-83.6, 33.1], to: [-82.3, 32.6], a: s('sher2', 2), b: e('sher2'), side: UN(7), K: 1.0, dy: 70 });
  counter(x, 'miles', s('sher3', 0.5), s('sher3', 5), 300, 'MILES TO THE SEA', { prefix: '~', color: c.us });
  bigT(x, 'xmas', s('sher3', 6), e('sher3', 0.3), '"A CHRISTMAS GIFT, THE CITY OF SAVANNAH"', c.us, 46);
  inkLine(x, 'sher3', ROAD.sherman3!, s('sher4', 1), e('sher4', -0.5), { color: c.us, w: 7, to: END, arrow: true });
  march(x, { from: [-81.1, 33.0], to: [-81.0, 33.9], a: s('sher4', 4), b: e('sher4'), side: { kit: 'civilian', color: '#6b4a2a', n: 6, weapons: ['none'] }, K: 1.0, dy: 80 });
  fleet(x, { kind: 'ship', from: [-76.5, 33.2], to: [-77.8, 33.9], a: s('block1', 2), b: s('block1', 7), n: 3, flag: c.us, K: 0.9, show: [s('block1', 1.5), e('block1', 0.4)] });
  pinMark(x, 'pFisher', P.wilmington, s('block1', 6), END, 'star', c.us);
  stamp(x, 'squeezed', s('block1', 8), e('block1', 0.3), 'SQUEEZED SHUT', c.snake, 380, 100);

  // CH8 — Appomattox
  stamp(x, 'richfall', s('end1a', 4), e('end1a', 0.3), 'RICHMOND FALLS', c.us, 380, 100);
  castle(x, { kind: 'townhall', at: P.richmond, from: s('end1a', 0.5), to: e('end1a', 0.4), s: 0.6, dy: 20, flag: (tt) => (tt < s('end1a', 5) ? c.csa : c.us) });
  inkLine(x, 'leeRet', ROAD.leeRetreat!, s('end1b', 0.5), s('end1b', 4), { color: '#7d7d7d', w: 6, to: END, arrow: true });
  castle(x, { kind: 'townhall', at: P.appomattox, from: s('end1b', 4), to: e('end1c', 0.4), s: 0.55, dy: -20, flag: '#f3e6c6' });
  char(x, { at: P.appomattox, from: s('end1b', 5), to: e('end1c', 0.4), kit: 'kepi', color: c.us, name: 'GRANT', s: 1.15, dx: 170, dy: 100, face: -1, beard: 'short' });
  char(x, { at: P.appomattox, from: s('end1b', 5.3), to: e('end1c', 0.4), kit: 'slouch', color: '#7d7d7d', name: 'LEE', s: 1.15, dx: -170, dy: 100, beard: 'short', weapon: 'sword' });
  stamp(x, 'surr', s('end1b', 9), e('end1b', 0.3), 'SURRENDER', '#555', 380, 120);
  bigT(x, 'countrymen', s('end1c', 6), e('end1c', 0.3), '"THE REBELS ARE OUR COUNTRYMEN AGAIN" — GRANT', c.us, 44);
  char(x, { at: P.washington, from: s('end1d', 0.5), to: e('end1d', 0.4), kit: 'tophat', color: '#3a3a3a', name: 'ABRAHAM LINCOLN', sub: '1809 – 1865', s: 1.2, dx: 170, dy: 100, face: -1, beard: 'short', pose: (tt) => (tt < s('end1d', 3) ? 'stand' : 'fall') });
  stamp(x, '13th', s('end1d', 7), e('end1d', 0.3), '13TH AMENDMENT', c.us, 380, 100);

  // answer
  recap(x, 'answer', s('ans1', 0.5), e('ans3', 0.3), 'HOW THE UNION CUT IT APART', [['THE BLOCKADE', s('ans1', 3), c.snake], ['THE RIVERS · VICKSBURG', s('ans2', 1), c.us], ['SHERMAN · ATLANTA TO THE SEA', s('ans3', 1), c.us], ['GRANT · THE GRIP ON LEE', s('ans3', 4), c.us], ['FACTORIES · RAILROADS · PEOPLE', s('ans3', 7)]]);
  panel(x, 'cost', s('ans4', 1), e('ans4', 0.3), [['DEAD', '620,000 – 750,000', c.csa], ['FREED', '~4 MILLION', c.us], ['COUNTRY', 'STILL ONE', '#8a5a12']], 2.2);
}

/** Union lines around Vicksburg and Petersburg (siege camps). */
function camp(x: Ctx) {
  for (let i = 0; i < 4; i++) char(x, { at: P.vicksburg, from: s('vicks1', 3 + i * 0.3), to: e('vicks1', 0.4), kit: 'kepi', color: COL.us, s: 0.95, dx: 120 + i * 60, dy: 90 + (i % 2) * 25, weapon: 'musket', face: -1 });
}
function camp2(x: Ctx) {
  for (let i = 0; i < 4; i++) char(x, { at: P.petersburg, from: s('grant4', 1 + i * 0.3), to: e('grant4', 0.4), kit: 'kepi', color: COL.us, s: 0.95, dx: 110 + i * 60, dy: 100, weapon: 'musket', face: -1 });
  for (let i = 0; i < 3; i++) char(x, { at: P.petersburg, from: s('grant4', 1.5 + i * 0.3), to: e('grant4', 0.4), kit: 'slouch', color: '#7d7d7d', s: 0.95, dx: -110 - i * 60, dy: 100, weapon: 'musket' });
}

export const plan: Plan = {
  geo, timeline, colors: COL, hatchRoles: ['terr', 'occ', 'border', 'csa'], cam, layers, years, rewind: { a: e('hook4', -3), b: e('hook4', 1), from: 1865, to: 1860 },
  labels, cards, ills, arrows, scenes,
  endTitle: 'WHICH MOMENT DECIDED THE WAR?',
  sources: 'Sources: National Park Service, National Archives, Library of Congress, US Army Center of Military History, Yale Avalon Project, US Census 1860, J. D. Hacker (2011), PNAS (2024). Borders and fronts simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
