/** US batch film 7 — "D-Day on the Map: How the Allies Broke Hitler's Atlantic Wall" (1939 → 1944). Plan for MapFilm v2.1.
 * Facts: deliverables/dday/research (US Navy NHHC, CRS, US Army/CMH, Eisenhower Library, State Dept, UK National Archives, IWM, USHMM).
 * New in this film: 10m coastline for deep zooms on the five beaches (camera never below z 1.35: the region is small),
 * an H-HOUR clock that runs through the night and the landings, the beachhead growing day by day, fake vs real arrows. */
import React from 'react';
import geoRaw from '../../../../../deliverables/dday/assets/geo.json';
import timeline from '../../../../../deliverables/dday/assets/timeline.json';
import { type Ctx, type LL, type Side, battle, castle, char, fleet, march, setChibi, setGS, win } from '../../lib';
import { INK, PAPER, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, hookIntro, inkLine, panel, pinMark, recap, stamp } from '../../fx';
import { face } from '../../faces';

setGS(1.5); setChibi(true);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { ger: '#4f4f4f', occ: '#6f6f6f', us: '#24508f', uk: '#b0222f', ca: '#d35400', fr: '#3d6db0', neutral: '#b5a37f', allied: '#2f7a4a', fake: '#9b59b6', accent: '#d9a033', vichy: '#8a7a5a' };
const P = {
  berlin: [13.4, 52.52], paris: [2.35, 48.86], calais: [1.86, 50.95], dover: [1.31, 51.13], dunkirk: [2.38, 51.03], london: [-0.13, 51.5], portsmouth: [-1.09, 50.8], southwick: [-1.11, 50.87],
  slapton: [-3.65, 50.28], kent: [0.9, 51.2], utah: [-1.17, 49.42], omaha: [-0.87, 49.37], hoc: [-0.99, 49.40], gold: [-0.56, 49.34], juno: [-0.42, 49.34], sword: [-0.28, 49.30],
  pegasus: [-0.27, 49.24], steMere: [-1.32, 49.41], caen: [-0.37, 49.18], cherbourg: [-1.62, 49.64], stlo: [-1.09, 49.12], falaise: [-0.2, 48.9], arromanches: [-0.62, 49.34],
  rennes: [-1.68, 48.11], rocheGuyon: [1.63, 49.08], normandy: [-0.8, 49.3], europe: [4, 49.25], sttropez: [6.64, 43.27], channel: [-0.5, 50.2],
} satisfies Record<string, LL>;
const R: Record<string, LL[]> = {
  sickle: [[6.6, 50.2], [5.2, 49.9], [3.6, 49.9], [1.9, 50.8]], lowland: [[7.0, 51.9], [5.5, 52.0], [4.6, 51.4]],
  dunkirk: [[2.38, 51.06], [1.9, 51.15], [1.35, 51.12]],
  fortitude: [[0.9, 51.2], [1.4, 51.05], [1.85, 50.93]],
  fleetW: [[-1.3, 50.72], [-1.2, 50.2], [-1.15, 49.7], [-1.17, 49.45]], fleetO: [[-1.1, 50.72], [-1.0, 50.1], [-0.9, 49.6], [-0.87, 49.39]],
  fleetG: [[-0.95, 50.72], [-0.7, 50.1], [-0.56, 49.6], [-0.56, 49.36]], fleetJ: [[-0.85, 50.72], [-0.5, 50.1], [-0.42, 49.6], [-0.42, 49.36]],
  fleetS: [[-0.75, 50.72], [-0.35, 50.1], [-0.28, 49.6], [-0.28, 49.32]],
  paraUS: [[-1.8, 50.65], [-2.6, 50.1], [-2.3, 49.5], [-1.32, 49.41]], paraUK: [[-0.6, 50.75], [-0.25, 49.8], [-0.25, 49.25]],
  garbo: [[-0.13, 51.5], [-3, 46], [-3.7, 42.6]],
  cobra: [[-1.09, 49.1], [-1.3, 48.6], [-1.5, 48.1]], patton: [[-1.5, 48.1], [0.1, 48.0], [1.6, 48.5], [2.35, 48.86]],
  dragoon: [[7.2, 42.6], [6.9, 43.0], [6.64, 43.27]],
};
const US = (n = 6): Side => ({ kit: 'gi', color: COL.us, n, weapons: ['musket'], banner: true });
const UK = (n = 6): Side => ({ kit: 'gi', color: '#6b6b3a', n, weapons: ['musket'], banner: true });
const DE = (n = 6): Side => ({ kit: 'stahlhelm', color: COL.ger, n, weapons: ['musket'], banner: false });

/** H-HOUR clock badge (top right): date + time that runs between keyframes. */
function hClock(x: Ctx, a: number, b: number, keys: [number, number][]) {
  const o = win(x.t, a, b); if (o <= 0) return; const t = x.t;
  let m = keys[0]![1]; for (let i = 0; i < keys.length - 1; i++) { const [t0, m0] = keys[i]!, [t1, m1] = keys[i + 1]!; if (t >= t0 && t <= t1) m = m0 + (m1 - m0) * (t - t0) / Math.max(0.01, t1 - t0); if (t > t1) m = m1; }
  const mm = Math.floor(m) % 1440; const hh = String(Math.floor(mm / 60)).padStart(2, '0'), mi = String(mm % 60).padStart(2, '0'); const day = m >= 1440 ? '7' : m < 0 ? '5' : '6';
  x.html.push(<div key="hclock" style={{ position: 'absolute', right: 60, top: 140, opacity: o, zIndex: 8, fontFamily: 'Mont', fontWeight: 900, textAlign: 'center', background: INK, color: PAPER, border: `4px solid ${GOLD}`, padding: '6px 22px', boxShadow: '0 10px 26px rgba(0,0,0,0.4)' }}>
    <div style={{ fontSize: 18, letterSpacing: 3, color: GOLD }}>JUNE {day}, 1944</div><div style={{ fontSize: 58, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{hh}:{mi}</div></div>);
}

/** WWII coastal bunker: concrete casemate with a gun that fires toward the sea (muzzle flash + smoke every ~1.6 s). */
function bunker(x: Ctx, key: string, at: LL, a: number, b: number, phase = 0, dy = 0) {
  const o = win(x.t, a, b); if (o <= 0) return; const [bx, by0] = x.scr(at); const by = by0 + dy;
  const p = ((x.t + phase) % 1.6) / 1.6; const flash = p < 0.12 ? 1 - p / 0.12 : 0; const smoke = Math.min(1, p / 0.6);
  x.svg.push(<g key={key} opacity={o} transform={`translate(${bx},${by})`}>
    <ellipse cx={0} cy={22} rx={62} ry={10} fill="#000" opacity={0.22} />
    <path d="M-52,20 L-40,-14 Q0,-30 40,-14 L52,20 Z" fill="#9a968c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-40,-14 Q0,-30 40,-14" fill="none" stroke="#c9c4b6" strokeWidth={4} />
    <rect x={-22} y={-4} width={44} height={9} rx={2} fill={INK} />
    <rect x={-4} y={-6} width={46} height={7} rx={2} fill="#3b3b3b" stroke={INK} strokeWidth={2} transform="rotate(-12)" />
    {flash > 0 ? <g transform="rotate(-12)"><circle cx={52} cy={-3} r={10 + 16 * flash} fill="#ffd35a" opacity={flash} /><circle cx={52} cy={-3} r={6 + 8 * flash} fill="#fff6d0" opacity={flash} /></g> : null}
    <circle cx={60 + smoke * 40} cy={-14 - smoke * 30} r={8 + smoke * 16} fill="#cfc8b8" opacity={(1 - smoke) * 0.7} />
    <path d="M-30,-22 L-30,-48" stroke={INK} strokeWidth={3} /><path d="M-30,-48 L-8,-43 L-30,-38 Z" fill={COL.ger} stroke={INK} strokeWidth={2} />
  </g>);
}

const cam: Plan['cam'] = [
  [0, 4, 49.25, 1.4], [s('hook2', 0), -0.8, 49.6, 2.6], [s('hook2', 6), -0.7, 49.35, 5.0], [s('hook3', 1), 1.5, 49.8, 2.2], [s('hook4', 1), -0.95, 49.38, 9.0], [s('hook4', 9), 4, 49.25, 1.4],
  // CH1
  [s('eur1', 1), 6, 50, 1.4], [s('eur2', 1), 1.9, 51.0, 3.6], [s('eur3', 1), 3, 48.5, 1.4], [s('eur4', 1), 6, 50, 1.38], [s('eur5', 1), 4, 49.5, 1.4],
  // CH2
  [s('wall1', 1), 2, 49.5, 1.4], [s('wall2', 1), 1.2, 50.6, 2.8], [s('wall3', 1), 0.4, 49.5, 2.4], [s('wall4', 1), 0.8, 49.0, 1.9],
  // CH3
  [s('plan1', 1), -1.11, 50.87, 3.4], [s('plan2', 1), 0.6, 50.3, 2.0], [s('plan3', 1), -0.72, 49.38, 7.0], [s('plan4', 1), -0.62, 49.36, 8.0], [s('plan5', 1), -1.0, 50.1, 2.8], [s('plan5b', 1), -1.5, 51.2, 2.0],
  // CH4
  [s('fake1', 1), 1.2, 51.1, 3.2], [s('fake2', 1), 0.9, 51.2, 4.0], [s('fake3', 1), -0.13, 51.5, 3.0], [s('fake4', 1), 1.0, 50.2, 1.9], [s('tiger1', 1), -3.6, 50.25, 5.0],
  // CH5
  [s('wx1', 1), -0.8, 49.8, 2.4], [s('wx2', 1), -1.0, 50.3, 2.0], [s('wx3', 1), -1.11, 50.87, 3.6], [s('wx3b', 1), -3, 50, 1.4], [s('wx4', 1), -1.11, 50.87, 4.0], [s('wx5', 1), -1.11, 50.87, 3.6],
  // CH6
  [s('night1', 1), -0.27, 49.24, 12], [s('night2', 1), -1.6, 49.8, 3.2], [s('night2b', 1), -1.3, 49.4, 9], [s('night3', 1), -1.25, 49.38, 7.5], [s('night4', 1), -0.8, 49.8, 3.0],
  // CH7
  [s('beach1', 1), -1.17, 49.42, 11], [s('beach2', 1), -1.17, 49.42, 13], [s('beach3', 1), -0.87, 49.37, 13], [s('beach3b', 1), -0.85, 49.365, 15], [s('beach4', 1), -0.87, 49.37, 12],
  [s('beach5', 1), -0.87, 49.36, 10], [s('beach6', 1), -0.99, 49.395, 15], [s('beach7', 1), -0.42, 49.32, 8.5], [s('beach7b', 1), -0.35, 49.3, 10],
  // CH8
  [s('ger1', 1), -1.68, 48.6, 2.6], [s('ger2', 1), 3, 49.8, 1.45], [s('ger3', 1), 1.2, 50.4, 2.2], [s('cost1', 1), -0.72, 49.35, 6.5],
  // CH9
  [s('out1', 1), -0.62, 49.34, 9], [s('out2', 1), -1.2, 49.3, 4.0], [s('out3', 1), -0.9, 48.7, 2.2], [s('out4', 1), 0.8, 48.9, 2.0], [s('out4b', 1), 3.5, 46, 1.4],
  // answer
  [s('ans1', 1), 1, 50.3, 2.0], [s('ans2', 1), -0.8, 49.4, 5.5], [s('ans3', 1), -0.7, 49.6, 3.2], [s('ans4', 1), 4, 49.25, 1.4],
  [s('end1', 1), 4, 49.25, 1.4], [s('end2', 1), 4, 49.25, 1.38], [T, 4, 49.25, 1.38],
];

const layers: Layer[] = [
  { g: G('uk'), role: 'uk', from: 0, to: END, reveal: P.london, rd: 3 },
  { g: G('ireland'), role: 'neutral', from: 0, to: END },
  { g: G('spain'), role: 'neutral', from: 0, to: END }, { g: G('portugal'), role: 'neutral', from: 0, to: END }, { g: G('swiss'), role: 'neutral', from: 0, to: END }, { g: G('sweden'), role: 'neutral', from: 0, to: END },
  { g: G('germany'), role: 'ger', from: 0, to: END, reveal: P.berlin, rd: 4 },
  { g: G('italy'), role: 'ger', from: s('eur3', 2), to: END, hatch: true },
  // hook: occupied Europe
  { g: G('occupied'), role: 'occ', from: s('hook1', 1), to: e('hook4', 0) },
  // 1939-40
  { g: G('poland'), role: 'occ', from: s('eur1', 3), to: END, reveal: [18, 52], rd: 3 }, { g: G('czech'), role: 'occ', from: e('hook4', 0), to: END },
  { g: G('lowlands'), role: 'occ', from: s('eur1', 6), to: s('out4', 6), reveal: [6.5, 51.5], rd: 2 },
  { g: G('denmark'), role: 'occ', from: s('eur1', 6), to: END }, { g: G('norway'), role: 'occ', from: s('eur1', 6), to: END },
  { g: G('france'), role: 'fr', from: e('hook4', 0), to: s('eur3', 1) },
  { g: G('occZone'), role: 'occ', from: s('eur3', 1), to: s('out4', 6), reveal: P.paris, rd: 3 },
  { g: G('vichy'), role: 'vichy', from: s('eur3', 1), to: s('wall1', 1), hatch: true },
  { g: G('vichy'), role: 'occ', from: s('wall1', 1), to: s('out4', 6) },
  { g: G('calais'), role: 'ger', from: s('wall2', 3), to: e('wall2', 0), hatch: true },
  { g: G('calais'), role: 'fake', from: s('fake4', 1), to: e('fake4', 0), hatch: true },
  // the beachhead grows
  { g: G('utah'), role: 'us', from: s('beach2', 4), to: s('out1', 2), reveal: P.utah, rd: 0.3 },
  { g: G('omaha'), role: 'us', from: s('beach5', 6), to: s('out1', 2), reveal: P.omaha, rd: 0.3 },
  { g: G('british'), role: 'uk', from: s('beach7', 3), to: s('out1', 2), reveal: P.juno, rd: 0.4 },
  { g: G('bh12'), role: 'allied', from: s('out1', 2), to: s('out3', 2), reveal: P.omaha, rd: 1 },
  { g: G('bh24'), role: 'allied', from: s('out2', 5), to: s('out4', 2), reveal: P.omaha, rd: 1 },
  { g: G('aug25'), role: 'allied', from: s('out4', 2), to: END, reveal: P.stlo, rd: 4 },
  { g: G('pocket'), role: 'ger', from: s('out4', 2), to: e('out4', 0), hatch: true },
];

const years: [number, string][] = [
  [0, 'JUNE 6, 1944'], [s('eur1'), '1939 – 1940'], [s('eur2'), 'MAY 26 – JUNE 4, 1940'], [s('eur3'), 'JUNE 22, 1940'], [s('eur4'), '1941'], [s('eur5'), 'NOV 1943'],
  [s('wall1'), '1942 – 1944'], [s('wall3'), 'LATE 1943'], [s('plan1'), 'DEC 1943'], [s('plan5b'), 'SPRING 1944'], [s('fake1'), '1944'], [s('tiger1'), 'APRIL 28, 1944'],
  [s('wx1'), 'JUNE 1944'], [s('wx2'), 'JUNE 4, 1944'], [s('wx4'), 'JUNE 5, 1944'], [s('night1'), 'JUNE 6, 1944'], [s('ger1'), 'JUNE 6, 1944'], [s('out1'), 'JUNE 1944'],
  [s('out2'), 'JUNE – JULY 1944'], [s('out3'), 'JULY 25, 1944'], [s('out4'), 'AUGUST 1944'], [s('out4b'), 'AUG 15, 1944'], [s('ans1'), '1944'], [s('ans4'), 'MAY 1945'], [s('end1'), 'JUNE 6, 1944'],
];

const labels: Label[] = [
  { k: 'tag', ll: P.omaha, text: 'NORMANDY', a: s('hook2', 1), b: s('hook2', 6) }, { k: 'big', ll: [3.5, 47.6], text: 'OCCUPIED EUROPE', a: s('hook3', 1), b: e('hook3'), size: 40, color: COL.ger },
  { k: 'tag', ll: P.hoc, text: 'POINTE DU HOC', a: s('hook4', 2), b: s('hook4', 8) },
  // CH1
  { k: 'big', ll: [10.5, 51], text: 'GERMANY', a: s('eur1', 1), b: e('eur1'), size: 40, color: COL.ger }, { k: 'tag', ll: P.dunkirk, text: 'DUNKIRK', a: s('eur2', 1), b: e('eur2') },
  { k: 'big', ll: [0.5, 47.5], text: 'OCCUPIED', a: s('eur3', 2), b: e('eur3'), size: 34, color: COL.ger }, { k: 'big', ll: [3.2, 45.0], text: 'VICHY', a: s('eur3', 3), b: e('eur3'), size: 30, color: COL.vichy },
  { k: 'big', ll: [-2.0, 52.8], text: 'BRITAIN', a: s('eur3', 4), b: e('eur4'), size: 36, color: COL.uk }, { k: 'note', ll: [-4.0, 43.6], text: 'SPAIN · NEUTRAL', a: s('eur3', 4), b: e('eur3') },
  { k: 'note', ll: [11.0, 53.6], text: '→ USSR: THE EASTERN FRONT', a: s('eur5', 1), b: e('eur5') },
  // CH2
  { k: 'tag', ll: P.calais, text: 'PAS-DE-CALAIS · STRONGEST', a: s('wall2', 3), b: e('wall2') }, { k: 'tag', ll: P.rocheGuyon, text: "ROMMEL'S HQ", a: s('wall3', 1), b: e('wall4') },
  // CH3
  { k: 'tag', ll: P.southwick, text: 'SOUTHWICK HOUSE · ALLIED HQ', a: s('plan1', 1), b: e('plan1') }, { k: 'note', ll: [1.6, 50.6], text: '~20 MILES', a: s('plan2', 1), b: s('plan2', 6) },
  { k: 'tag', ll: P.utah, text: 'UTAH', a: s('plan3', 2), b: e('plan3') }, { k: 'tag', ll: P.omaha, text: 'OMAHA', a: s('plan3', 3), b: e('plan3') }, { k: 'tag', ll: P.gold, text: 'GOLD', a: s('plan3', 4), b: e('plan3') },
  { k: 'tag', ll: P.juno, text: 'JUNO', a: s('plan3', 5), b: e('plan3') }, { k: 'tag', ll: P.sword, text: 'SWORD', a: s('plan3', 4.5), b: e('plan3') }, { k: 'tag', ll: P.arromanches, text: 'MULBERRY B · ARROMANCHES', a: s('plan4', 3), b: e('plan4') },
  // CH4
  { k: 'tag', ll: P.kent, text: 'KENT · "FIRST US ARMY GROUP"', a: s('fake1', 2), b: e('fake2') }, { k: 'tag', ll: P.slapton, text: 'SLAPTON SANDS', a: s('tiger1', 1), b: e('tiger1') },
  // CH6-7
  { k: 'tag', ll: P.pegasus, text: 'PEGASUS BRIDGE', a: s('night1', 2), b: e('night1') }, { k: 'tag', ll: P.steMere, text: 'SAINTE-MÈRE-ÉGLISE', a: s('night2', 4), b: e('night3') },
  { k: 'tag', ll: P.utah, text: 'UTAH BEACH', a: s('beach1', 1), b: e('beach2') }, { k: 'tag', ll: P.omaha, text: 'OMAHA BEACH', a: s('beach3', 1), b: e('beach5') }, { k: 'tag', ll: P.hoc, text: 'POINTE DU HOC', a: s('beach6', 1), b: e('beach6') },
  { k: 'tag', ll: [-0.62, 49.36], text: 'GOLD · BRITISH', a: s('beach7', 1), b: e('beach7') }, { k: 'tag', ll: [-0.42, 49.27], text: 'JUNO · CANADIAN', a: s('beach7', 2), b: e('beach7b') }, { k: 'tag', ll: [-0.22, 49.18], text: 'SWORD · BRITISH', a: s('beach7', 3), b: e('beach7b') },
  // CH8-9
  { k: 'tag', ll: P.rennes, text: 'RENNES · WAR GAME', a: s('ger1', 2), b: e('ger1') }, { k: 'tag', ll: P.cherbourg, text: 'CHERBOURG', a: s('out2', 6), b: e('out2') }, { k: 'tag', ll: P.stlo, text: 'SAINT-LÔ', a: s('out3', 1), b: e('out3') },
  { k: 'tag', ll: P.falaise, text: 'FALAISE POCKET', a: s('out4', 2), b: s('out4', 7) }, { k: 'tag', ll: P.paris, text: 'PARIS · LIBERATED', a: s('out4', 7), b: e('out4') }, { k: 'tag', ll: P.sttropez, text: 'OPERATION DRAGOON', a: s('out4b', 2), b: e('out4b') },
];

const cards: CardDef[] = [];
const ills: IllDef[] = [
  { img: 'ill/wall.png', a: s('wall3', 4), d: 5.5 }, { img: 'ill/fake.png', a: s('fake2', 2), d: 5.5 }, { img: 'ill/storm.png', a: s('wx3', 2), d: 5.5 },
  { img: 'ill/paras.png', a: s('night2', 3), d: 5.5 }, { img: 'ill/omaha.png', a: s('beach3', 4), d: 6 }, { img: 'ill/paris.png', a: s('out4', 9), d: 5.5 },
];
const arrows: ArrowDef[] = [
  { from: [15.5, 52.5], to: [18.5, 52.2], a: s('eur1', 2), d: 1.5, bend: 0, hold: 4, color: COL.ger },
];

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  // hook
  hookIntro(x, { img: 'ill/omaha.png', a: s('hook1', -0.2), land: s('hook1', 1.0), end: e('hook1', 0.35), value: 156115, step: 1000, line: <>ALLIED TROOPS LANDED IN <span style={{ color: GOLD }}>ONE DAY</span></>, foot: 'June 6, 1944 · 156,115 troops incl. 23,400 airborne · Congressional Research Service · AI illustration' });
  for (const [k, pts, col] of [['hf1', R.fleetW, c.us], ['hf2', R.fleetO, c.us], ['hf3', R.fleetG, c.uk], ['hf4', R.fleetJ, c.ca], ['hf5', R.fleetS, c.uk]] as const)
    inkLine(x, k, pts as LL[], s('hook2', 0.5), s('hook2', 5), { color: col, w: 6, dash: true, to: e('hook2', 0), arrow: true });
  counter(x, 'front', s('hook2', 7), e('hook2', 0.3), 50, 'MILE FRONT', { prefix: '~', color: c.us, sub: 'the largest seaborne invasion in history' });
  chips(x, 'wallc', s('hook3', 2), e('hook3', 0.3), ['MINES', 'BUNKERS', 'CANNONS', 'STEEL OBSTACLES'], -1, c.ger);
  chips(x, 'deps', s('hook4', 1), s('hook4', 9), ['A WEATHER FORECAST', 'AN ARMY THAT DID NOT EXIST', 'CLIFFS UNDER FIRE'], -1, c.us);
  bigT(x, 'break', s('hook4', 10), e('hook4', 0.3), 'HOW DO YOU BREAK A WALL?', INK, 50);
  // hook v2 (2026-12-18): living hook — the fleet sails, the beach fight starts, bunkers wait, rangers climb under fire
  fleet(x, { kind: 'ship', from: [-1.15, 50.45], to: [-1.0, 49.55], a: s('hook2', 0.3), b: s('hook2', 6.5), n: 4, flag: c.us, K: 0.85, show: [s('hook2', 0), s('hook2', 7)] });
  fleet(x, { kind: 'ship', from: [-0.6, 50.45], to: [-0.5, 49.5], a: s('hook2', 0.6), b: s('hook2', 6.5), n: 3, flag: c.uk, K: 0.85, show: [s('hook2', 0), s('hook2', 7)] });
  fleet(x, { kind: 'galley', from: [-0.95, 49.52], to: [-0.88, 49.4], a: s('hook2', 6), b: e('hook2'), n: 4, flag: c.us, K: 0.9, fire: true, show: [s('hook2', 5.8), e('hook2', 0.3)] });
  battle(x, { at: P.omaha, from: s('hook2', 7), to: e('hook2', 0.3), clash: s('hook2', 9), decide: e('hook4'), a: US(7), b: DE(4), winner: 'a', K: 0.95, dy: 120 });
  ([P.calais, [1.08, 49.93], [0.1, 49.5], [-0.6, 49.35], [-1.62, 49.64]] as LL[]).forEach((at, i) => bunker(x, 'bk' + i, at, s('hook3', 1 + i * 0.45), e('hook3', 0.3), i * 0.37));
  march(x, { from: [2.6, 50.7], to: [2.0, 50.85], a: s('hook3', 3), b: e('hook3'), side: DE(6), K: 0.95, dy: 70 });
  march(x, { from: [-0.99, 49.402], to: [-0.988, 49.395], a: s('hook4', 1), b: s('hook4', 9), side: { kit: 'gi', color: c.us, n: 5, weapons: ['musket'], banner: true }, K: 1.0, dy: 90 });
  bunker(x, 'bkHoc', [-0.985, 49.394], s('hook4', 0.5), s('hook4', 9.2), 0.2, 150);
  fleet(x, { kind: 'ship', from: [-1.12, 49.52], to: [-1.07, 49.5], a: s('hook4', 1), b: s('hook4', 9), n: 2, flag: c.us, K: 0.9, fire: true, show: [s('hook4', 0.5), s('hook4', 9.2)] });
  // living map (v2.2): Britain sets out, occupied Europe sneers behind its wall, then worries
  face(x, { key: 'ukF', at: [-1.6, 52.2], a: s('hook2', 0.4), b: s('hook2', 6), mood: 'angry', look: P.normandy, s: 1.6 });
  face(x, { key: 'ukF2', at: [-1.9, 51.5], a: s('hook3', 0.6), b: e('hook3', 0.2), mood: (tt) => (tt < s('hook3', 7) ? 'worried' : 'angry'), look: [1.8, 49.0], s: 1.6 });
  face(x, { key: 'deF', at: [2.2, 48.4], a: s('hook3', 1.2), b: e('hook3', 0.2), mood: 'smug', look: [-1.9, 51.5], s: 1.8 });
  face(x, { key: 'deF2', at: [3.6, 48.2], a: s('hook4', 9.6), b: e('hook4', 0.2), mood: 'worried', look: [-1.5, 52.4], s: 1.7 });
  face(x, { key: 'ukF3', at: [-1.6, 52.4], a: s('hook4', 9.8), b: e('hook4', 0.2), mood: 'angry', look: [3.6, 48.2], s: 1.6 });

  // CH1
  inkLine(x, 'lowl', R.lowland!, s('eur1', 5), s('eur1', 8), { color: c.ger, w: 6, to: e('eur2', 0), arrow: true });
  inkLine(x, 'sickle', R.sickle!, s('eur1', 6), s('eur1', 10), { color: c.ger, w: 8, to: e('eur2', 0), arrow: true });
  inkLine(x, 'dunk', R.dunkirk!, s('eur2', 2), s('eur2', 6), { color: c.uk, w: 6, dash: true, to: e('eur2', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [2.3, 51.1], to: [1.4, 51.12], a: s('eur2', 2), b: e('eur2'), n: 5, flag: c.uk, K: 0.8, show: [s('eur2', 1.5), e('eur2', 0.4)] });
  counter(x, 'dunkn', s('eur2', 5), e('eur2', 0.3), 338226, 'SOLDIERS EVACUATED', { color: c.uk, sub: 'Imperial War Museums' });
  stamp(x, 'armistice', s('eur3', 1), s('eur3', 5), 'FRANCE FALLS', c.ger, 380, 100);
  chips(x, 'three', s('eur4', 2), e('eur4', 0.3), ['BRITAIN', 'USA', 'USSR'], -1, c.allied);
  char(x, { at: [1, 52.5], from: s('eur5', 3), to: e('eur5', 0.4), kit: 'civilian', color: '#3a3a3a', name: 'ROOSEVELT · CHURCHILL · STALIN', sub: 'Tehran, Nov 28 – Dec 1, 1943', s: 1.1, dx: 0, dy: 90 });
  stamp(x, 'second', s('eur5', 7), e('eur5', 0.3), 'SECOND FRONT: 1944', c.allied, 380, 90);

  // CH2 — the wall
  inkLine(x, 'wallLine', [[-4.7, 48.4], [-2.0, 48.65], [-1.6, 49.65], [-0.2, 49.3], [0.1, 49.45], [1.5, 50.1], [1.6, 50.9], [2.6, 51.1], [4.0, 51.9], [4.8, 52.95], [7.0, 53.5], [8.6, 54.9]], s('wall1', 2), s('wall1', 8), { color: c.ger, w: 9, to: e('wall2', 0), head: false });
  stamp(x, 'propaganda', s('wall1', 8.5), e('wall1', 0.3), '"ATLANTIC WALL"', c.ger, 380, 100);
  char(x, { at: P.rocheGuyon, from: s('wall3', 1), to: e('wall4', 0.4), kit: 'kepi', color: c.ger, name: 'FIELD MARSHAL ERWIN ROMMEL', s: 1.15, dx: 170, dy: 100, face: -1 });
  bigT(x, 'beaches', s('wall3', 2), s('wall3', 7), 'WON OR LOST ON THE BEACHES', c.ger, 46);
  chips(x, 'mines', s('wall3', 9), e('wall3', 0.3), ['MILLIONS OF MINES', 'STEEL OBSTACLES', 'ANTI-GLIDER POLES'], -1, c.ger);
  panel(x, 'tanks', s('wall4', 2), e('wall4', 0.3), [['ROMMEL', 'TANKS ON THE COAST', c.ger], ['OTHERS', 'TANKS INLAND', INK], ['HITLER', 'KEEPS THE RESERVE', c.ger]], 2.5);

  // CH3 — Overlord
  char(x, { at: P.southwick, from: s('plan1', 1), to: e('plan1', 0.4), kit: 'kepi', color: c.us, name: 'GEN. DWIGHT D. EISENHOWER', sub: 'Supreme Allied Commander', s: 1.2, dx: -190, dy: 100 });
  chips(x, 'ops', s('plan1', 5), e('plan1', 0.3), ['OVERLORD = THE INVASION', 'NEPTUNE = THE FLEET'], -1, c.us);
  inkLine(x, 'calaisArrow', [[1.31, 51.13], [1.86, 50.95]], s('plan2', 2), s('plan2', 4), { color: c.us, w: 6, to: s('plan2', 7), arrow: true });
  stamp(x, 'tooobv', s('plan2', 4.5), s('plan2', 7), 'TOO OBVIOUS', c.ger, 380, 100);
  inkLine(x, 'normArrow', [[-1.0, 50.75], [-0.75, 49.4]], s('plan2', 7.5), s('plan2', 10), { color: c.us, w: 7, to: e('plan2', 0), arrow: true });
  pinMark(x, 'bUtah', P.utah, s('plan3', 2), END, 'star', c.us); pinMark(x, 'bOmaha', P.omaha, s('plan3', 3), END, 'star', c.us); pinMark(x, 'bGold', P.gold, s('plan3', 4), END, 'star', c.uk);
  pinMark(x, 'bSword', P.sword, s('plan3', 4.5), END, 'star', c.uk); pinMark(x, 'bJuno', P.juno, s('plan3', 5), END, 'star', c.ca);
  { const o = win(t, s('plan4', 1), e('plan4', 0.3)); if (o > 0) { const [mx, my] = x.scr(P.arromanches); x.svg.push(<g key="mulb" opacity={o}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={mx - 160 + i * 36} y={my - 70 - Math.abs(i - 4) * 10} width={28} height={14} fill="#8a8a8a" stroke={INK} strokeWidth={2.5} />)}</g>); } }
  chips(x, 'mulb', s('plan4', 5), e('plan4', 0.3), ['2 ARTIFICIAL HARBORS', 'BUILT IN PIECES', 'TOWED ACROSS'], 0, '#555');
  fleet(x, { kind: 'galley', from: [-1.1, 50.3], to: [-0.9, 49.7], a: s('plan5', 1), b: e('plan5'), n: 4, flag: c.us, K: 0.85, show: [s('plan5', 0.5), e('plan5', 0.4)] });
  char(x, { at: [-1.0, 50.1], from: s('plan5', 5), to: e('plan5', 0.4), kit: 'civilian', color: '#5a3a1c', name: 'ANDREW HIGGINS', sub: 'boat builder, New Orleans', s: 1.1, dx: 180, dy: 60, face: -1 });
  counter(x, 'gis', s('plan5b', 1), e('plan5b', 0.3), 1500000, 'AMERICANS IN BRITAIN', { prefix: '~', color: c.us, sub: 'National WWII Museum' });

  // CH4 — fake army
  for (let i = 0; i < 5; i++) char(x, { at: P.kent, from: s('fake1', 3 + i * 0.3), to: e('fake2', 0.4), kit: 'gi', color: c.fake, s: 1.0, dx: -200 + i * 90, dy: 100, weapon: 'none', name: i === 2 ? 'FIRST US ARMY GROUP' : undefined });
  char(x, { at: P.kent, from: s('fake1', 6), to: e('fake1', 0.4), kit: 'gi', color: c.us, name: 'GEN. GEORGE S. PATTON', sub: 'commander of… nothing', s: 1.2, dx: 0, dy: -60 });
  stamp(x, 'fakeS', s('fake2', 1), s('fake2', 5), 'FAKE', c.fake, 380, 140);
  chips(x, 'fakes', s('fake2', 5), e('fake2', 0.3), ['RUBBER TANKS', 'WOODEN PLANES', 'FAKE RADIO'], -1, c.fake);
  inkLine(x, 'garbo', R.garbo!, s('fake3', 3), s('fake3', 8), { color: c.fake, w: 5, dash: true, to: e('fake4', 0), arrow: true });
  char(x, { at: P.london, from: s('fake3', 1), to: e('fake3', 0.4), kit: 'civilian', color: c.fake, name: 'JUAN PUJOL GARCÍA · "GARBO"', sub: 'double agent', s: 1.15, dx: -160, dy: 100 });
  inkLine(x, 'fort', R.fortitude!, s('fake4', 1), s('fake4', 4), { color: c.fake, w: 8, dash: true, to: e('fake4', 0), arrow: true });
  stamp(x, 'waited', s('fake4', 6), e('fake4', 0.3), 'GERMANS WAIT AT CALAIS', c.ger, 380, 76);
  fleet(x, { kind: 'ship', from: [-3.2, 50.05], to: [-3.6, 50.22], a: s('tiger1', 2), b: s('tiger1', 6), n: 3, flag: c.us, K: 0.9, fire: true, show: [s('tiger1', 1.5), e('tiger1', 0.4)] });
  counter(x, 'tiger', s('tiger1', 6), e('tiger1', 0.3), 700, 'KILLED IN A REHEARSAL', { prefix: '~', suffix: '+', color: c.uk, sub: 'US Navy estimate · kept secret' });

  // CH5 — weather
  chips(x, 'needs', s('wx1', 1), e('wx1', 0.3), ['MOONLIGHT', 'LOW TIDE AT DAWN', 'CALM SEA'], -1, c.us);
  { const o = win(t, s('wx2', 0.5), e('wx3', 0.3)); if (o > 0) x.html.push(<div key="rain" style={{ position: 'absolute', inset: 0, zIndex: 6, opacity: o * 0.55, background: `repeating-linear-gradient(105deg, rgba(40,55,70,0) 0px, rgba(40,55,70,0) 14px, rgba(40,55,70,0.5) 15px, rgba(40,55,70,0) 17px)`, backgroundPositionY: `${t * 900}px`, pointerEvents: 'none' }} />); }
  stamp(x, 'post', s('wx2', 4), e('wx2', 0.3), 'POSTPONED', c.uk, 380, 120);
  char(x, { at: P.southwick, from: s('wx3', 1), to: e('wx4', 0.4), kit: 'kepi', color: '#5a6a8a', name: 'GROUP CAPT. JAMES STAGG', sub: 'chief meteorologist', s: 1.15, dx: 180, dy: 100, face: -1, pose: 'point' });
  char(x, { at: P.southwick, from: s('wx3', 1), to: e('wx5', 0.4), kit: 'kepi', color: c.us, name: 'EISENHOWER', s: 1.15, dx: -180, dy: 100 });
  inkLine(x, 'atl', [[-7.8, 48], [-5, 49], [-2, 49.8]], s('wx3b', 1), s('wx3b', 5), { color: '#5a6a8a', w: 6, dash: true, to: e('wx3b', 0), arrow: true });
  bigT(x, 'go', s('wx4', 4), e('wx4', 0.3), '"OK, LET\'S GO."', c.us, 76);
  bigT(x, 'failure', s('wx5', 3), e('wx5', 0.3), 'IN CASE OF FAILURE: "…IT IS MINE ALONE"', INK, 40);

  // CH6–7 — the night and the beaches (H-HOUR clock)
  hClock(x, s('night1', 0), e('beach7b', 0), [[s('night1', 0), 16], [e('night1', 0), 60], [s('night2', 0), 75], [e('night3', 0), 240], [e('night4', 0), 330], [s('beach1', 2), 390], [e('beach2', 0), 480], [s('beach3', 0), 390], [e('beach4', 0), 660], [e('beach5', 0), 1200], [s('beach6', 0), 430], [e('beach6', 0), 480], [s('beach7', 0), 445], [e('beach7b', 0), 1260]]);
  inkLine(x, 'paraUK', R.paraUK!, s('night1', 0.5), s('night1', 3), { color: c.uk, w: 5, dash: true, to: e('night1', 0), arrow: true });
  castle(x, { kind: 'stockade', at: P.pegasus, from: s('night1', 2), to: e('night1', 0.4), s: 0.5, dx: 50, dy: 10, flag: (tt) => (tt < s('night1', 6) ? c.ger : c.uk) });
  stamp(x, 'tenmin', s('night1', 6), e('night1', 0.3), 'CAPTURED IN MINUTES', c.uk, 380, 80);
  inkLine(x, 'paraUS', R.paraUS!, s('night2', 0.5), s('night2', 5), { color: c.us, w: 6, dash: true, to: e('night3', 0), arrow: true });
  counter(x, 'paras', s('night2', 4), e('night2', 0.3), 13000, 'US PARATROOPERS · 82ND & 101ST', { suffix: '+', color: c.us });
  { const o = win(t, s('night2', 6), e('night3', 0.3)); if (o > 0) { const pts: LL[] = Array.from({ length: 14 }, (_, i) => [-1.55 + ((i * 37) % 13) * 0.04, 49.25 + ((i * 53) % 11) * 0.03]); x.svg.push(<g key="chutes" opacity={o}>{pts.map((p, i) => { const [px, py] = x.scr(p); const k = Math.max(0, Math.min(1, (t - s('night2', 6) - i * 0.15) / 1.2)); return <g key={i} transform={`translate(${px},${py - (1 - k) * 80})`} opacity={k}><path d="M-14,0 Q0,-20 14,0 Z" fill="#f3e6c6" stroke={INK} strokeWidth={2} /><line x1={-12} y1={0} x2={0} y2={14} stroke={INK} strokeWidth={1.5} /><line x1={12} y1={0} x2={0} y2={14} stroke={INK} strokeWidth={1.5} /><circle cx={0} cy={17} r={4} fill={c.us} stroke={INK} strokeWidth={1.5} /></g>; })}</g>); } }
  bigT(x, 'cricket', s('night2b', 3), e('night2b', 0.3), 'CLICK… CLICK-CLICK', c.us, 64);
  stamp(x, 'scatter', s('night3', 1), s('night3', 5), 'SCATTERED', c.uk, 380, 110);
  counter(x, 'ships', s('night4', 5), e('night4', 0.3), 7000, 'SHIPS AND CRAFT', { prefix: 'NEARLY ', color: c.us, sub: 'US Navy · NHHC' });
  for (const [k, pts, col] of [['f1', R.fleetW, c.us], ['f2', R.fleetO, c.us], ['f3', R.fleetG, c.uk], ['f4', R.fleetJ, c.ca], ['f5', R.fleetS, c.uk]] as const)
    inkLine(x, k, pts as LL[], s('night4', 4), e('night4', -0.5), { color: col, w: 6, dash: true, to: e('beach7b', 0), arrow: true });
  // beaches
  battle(x, { at: P.utah, from: s('beach1', 3), to: e('beach2', 0.4), clash: s('beach1', 5), decide: s('beach1', 8), a: US(6), b: DE(3), winner: 'a', K: 0.9, dy: 120 });
  char(x, { at: P.utah, from: s('beach2', 1), to: e('beach2', 0.4), kit: 'gi', color: c.us, name: 'BRIG. GEN. THEODORE ROOSEVELT JR.', sub: 'age 56 · with a cane', s: 1.15, dx: -220, dy: 40, pose: 'point' });
  bigT(x, 'righthere', s('beach2', 4), e('beach2', 0.3), '"WE\'LL START THE WAR FROM RIGHT HERE!"', c.us, 46);
  battle(x, { at: P.omaha, from: s('beach3', 1), to: e('beach4', 0.4), clash: s('beach3', 2.5), decide: s('beach4', 6), a: DE(5), b: US(8), winner: 'a', K: 1.0, dy: 120 });
  stamp(x, 'bloody', s('beach4', 3), e('beach4', 0.3), 'THE BLOODIEST BEACH', c.uk, 380, 100);
  chips(x, 'divs', s('beach3', 6), e('beach3', 0.3), ['1ST INFANTRY DIVISION', '29TH INFANTRY DIVISION'], -1, c.us);
  march(x, { from: [-0.87, 49.372], to: [-0.86, 49.36], a: s('beach5', 1), b: e('beach5'), side: US(7), K: 1.0, dy: 40 });
  fleet(x, { kind: 'ship', from: [-0.95, 49.41], to: [-0.85, 49.395], a: s('beach5', 4), b: e('beach5'), n: 2, flag: c.us, K: 0.9, fire: true, show: [s('beach5', 3.5), e('beach5', 0.4)] });
  march(x, { from: [-0.99, 49.402], to: [-0.988, 49.395], a: s('beach6', 3), b: e('beach6', -2), side: { kit: 'gi', color: c.us, n: 5, weapons: ['musket'], banner: true }, K: 1.0, dy: 30 });
  counter(x, 'cliff', s('beach6', 1), s('beach6', 5), 100, 'FOOT CLIFFS', { prefix: '~', color: c.us, sub: '2nd Ranger Battalion' });
  stamp(x, 'gunsgone', s('beach6', 8), s('beach6', 11), 'THE GUNS ARE GONE!', c.ger, 380, 80);
  battle(x, { at: P.juno, from: s('beach7', 2), to: e('beach7b', 0.4), clash: s('beach7', 3), decide: s('beach7', 7), a: { ...UK(6), color: c.ca }, b: DE(4), winner: 'a', K: 0.9, dy: 120 });
  battle(x, { at: P.sword, from: s('beach7', 3), to: e('beach7', 0.4), clash: s('beach7', 4), decide: s('beach7', 8), a: UK(6), b: DE(4), winner: 'a', K: 0.9, dx: 120, dy: 150 });
  char(x, { at: P.sword, from: s('beach7b', 4), to: e('beach7b', 0.4), kit: 'gi', color: '#6b6b3a', name: 'PIPER BILL MILLIN', sub: 'playing under fire', s: 1.1, dx: 200, dy: 60, face: -1 });
  stamp(x, 'foothold', s('beach7', 9), e('beach7', 0.3), 'FOOTHOLD: ALL 5 BEACHES', c.allied, 380, 80);

  // CH8 — why the Germans were slow
  chips(x, 'away', s('ger1', 3), e('ger1', 0.3), ['STORM = "NO INVASION"', 'OFFICERS AWAY'], -1, c.ger);
  char(x, { at: [10, 50.5], from: s('ger2', 1), to: e('ger2', 0.4), kit: 'kepi', color: c.ger, name: 'ROMMEL', sub: 'in Germany that day', s: 1.15, dx: 0, dy: 100 });
  stamp(x, 'waithitler', s('ger2', 5), e('ger2', 0.3), 'PANZERS: WAIT FOR HITLER', c.ger, 380, 72);
  march(x, { from: [1.3, 50.6], to: [1.6, 50.7], a: s('ger3', 1), b: e('ger3'), side: DE(6), K: 1.0, dy: 60 });
  panel(x, 'cost', s('cost1', 1), e('cost1', 0.3), [['ALLIED CASUALTIES', '~10,000', c.uk], ['CONFIRMED DEAD', '~4,400', INK], ['AMERICAN SHARE', 'MORE THAN HALF', c.us]], 2.5);

  // CH9 — breakout
  fleet(x, { kind: 'ship', from: [-0.75, 49.5], to: [-0.62, 49.37], a: s('out1', 1), b: e('out1'), n: 3, flag: c.uk, K: 0.9, show: [s('out1', 0.5), e('out1', 0.4)] });
  stamp(x, 'storm2', s('out1', 6), e('out1', 0.3), 'STORM: MULBERRY A WRECKED', c.uk, 380, 66);
  chips(x, 'bocage', s('out2', 1), s('out2', 6), ['HEDGEROWS', 'EVERY FIELD A FORTRESS', 'YARDS PER DAY'], 1, c.ger);
  pinMark(x, 'pCher', P.cherbourg, s('out2', 7), END, 'star', c.us);
  inkLine(x, 'cobra', R.cobra!, s('out3', 3), s('out3', 7), { color: c.us, w: 9, to: END, arrow: true });
  inkLine(x, 'patton', R.patton!, s('out3', 7), e('out3', -0.3), { color: c.us, w: 7, to: END, arrow: true });
  stamp(x, 'cobraS', s('out3', 1), s('out3', 4), 'OPERATION COBRA', c.us, 380, 90);
  stamp(x, 'freeP', s('out4', 8), e('out4', 0.3), 'PARIS IS FREE', c.fr, 380, 110);
  inkLine(x, 'dragoon', R.dragoon!, s('out4b', 1), s('out4b', 4), { color: c.us, w: 7, to: END, arrow: true });

  // answer
  recap(x, 'answer', s('ans1', 0.5), e('ans3', 0.3), 'HOW THEY BROKE THE WALL', [['THE PLACE THEY DID NOT EXPECT', s('ans1', 2), c.us], ['AN ARMY OF RUBBER AND LIES', s('ans1', 5), c.fake], ['A BREAK IN THE WEATHER', s('ans2', 1), '#5a6a8a'], ['COURAGE ON BEACHES AND CLIFFS', s('ans2', 5), c.uk], ['SUPPLY: HARBORS, SHIPS, FUEL', s('ans3', 1), c.allied]]);
  bigT(x, 'twofronts', s('ans4', 5), e('ans4', 0.3), 'GERMANY: TRAPPED BETWEEN TWO FRONTS', c.allied, 50);
}

export const plan: Plan = {
  drift: true, punch: [[s('hook2', 9), 2.6, 0.4], [s('hook3', 2.2), 1.8, 0.3], [s('hook4', 1.2), 2.4, 0.3], [s('hook4', 10), 2.0, 0.22]],
  geo, timeline, colors: COL, hatchRoles: ['ger', 'vichy', 'fake'], cam, layers, years, rewind: { a: e('hook4', -3), b: e('hook4', 1), from: 1944, to: 1939 },
  labels, cards, ills, arrows, scenes,
  endTitle: 'DECEPTION, WEATHER OR COURAGE?',
  sources: 'Sources: US Navy (NHHC), Congressional Research Service, US Army Center of Military History, Eisenhower Presidential Library, US State Department, UK National Archives, Imperial War Museums, USHMM, National WWII Museum. Borders simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
