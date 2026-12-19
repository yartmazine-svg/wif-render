/** "The Spanish Empire vs the World" (1492 → 1598). Plan for MapFilm v2.2 — first film made with all v2.2 upgrades from the start:
 * action-trailer cold open (Pavia, Lepanto, Antwerp, Armada), punch-ins + handheld drift, living-map faces, chibi 16th-century kits
 * (morion, gendarme, janissary, turban, crown, beret, sailor, feathers). Facts: deliverables/spain/research (Britannica, LoC, UNESCO,
 * Royal Museums Greenwich, UK National Archives, UPF debt papers, CVC Cervantes). Borders simplified; Morocco one merged shape. */
import React from 'react';
import geoRaw from '../../../../../deliverables/spain/assets/geo.json';
import timeline from '../../../../../deliverables/spain/assets/timeline.json';
import { type Ctx, type LL, type Side, battle, camp, castle, char, fleet, march, ramp, setChibi, setGS, win } from '../../lib';
import { INK, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, hookIntro, inkLine, panel, pinMark, recap, stamp } from '../../fx';
import { face } from '../../faces';

setGS(1.4); setChibi(true);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = {
  spain: '#b0222f', habs: '#c9a227', fr: '#3d6db0', ott: '#2e7d5b', mor: '#a0522d', por: '#1f8a8a', eng: '#7b3f8c', dutch: '#e07b22',
  venice: '#5b7fa6', pope: '#e3c565', granada: '#4c8c4a', prot: '#6d6d6d', native: '#6f8f3a', neutral: '#b5a37f', colony: '#b0222f', silver: '#8f99a3', accent: '#d9a033',
};
const P = {
  granada: [-3.6, 37.18], santafe: [-3.72, 37.19], palos: [-6.89, 37.23], canary: [-15.6, 28.3], bahamas: [-74.5, 24.0], madrid: [-3.7, 40.42], seville: [-5.99, 37.39],
  naples: [14.27, 40.85], cerignola: [15.9, 41.27], pavia: [9.16, 45.18], milan: [9.19, 45.46], rome: [12.5, 41.9], paris: [2.35, 48.86], vienna: [16.37, 48.21],
  tenoch: [-99.13, 19.43], cuzco: [-71.97, -13.52], cajamarca: [-78.5, -7.16], potosi: [-65.75, -19.59], arica: [-70.3, -18.48], panama: [-79.5, 9.0], havana: [-82.36, 23.13],
  genoa: [8.93, 44.41], augsburg: [10.9, 48.37], antwerp: [4.4, 51.22], ghent: [3.72, 51.05], brussels: [4.35, 50.85], tunis: [10.18, 36.8], algiers: [3.06, 36.75],
  muhlberg: [13.24, 51.43], sq: [3.29, 49.85], messina: [15.55, 38.19], lepanto: [21.0, 38.3], cyprus: [33.2, 35.0], istanbul: [28.97, 41.01], ksar: [-5.9, 35.0],
  larache: [-6.15, 35.19], lisbon: [-9.14, 38.72], cadiz: [-6.29, 36.53], calais: [1.86, 50.95], tilbury: [0.36, 51.46], escorial: [-4.13, 40.58], rocroi: [4.52, 49.93],
  europe: [8, 46], atlantic: [-40, 20], ireland: [-8.5, 53.3], scotland: [-4.5, 57],
} satisfies Record<string, LL>;
const R: Record<string, LL[]> = {
  columbus: [[-6.89, 37.23], [-10, 33], [-15.6, 28.3], [-35, 26], [-55, 25], [-74.5, 24.0]],
  silver: [[-65.75, -19.59], [-70.3, -18.48], [-78, -8], [-79.5, 9.0], [-82.36, 23.13], [-60, 30], [-30, 37], [-10, 37], [-5.99, 37.39]],
  loans: [[8.93, 44.41], [2, 41.5], [-3.7, 40.42]], loans2: [[10.9, 48.37], [4, 45], [-3.7, 40.42]],
  pavia: [[-3.7, 40.42], [-1.0, 41.8], [2.9, 42.4], [6.0, 43.4], [9.16, 45.18]], frIt: [[2.35, 48.86], [5.5, 46.5], [7.5, 45.5], [9.0, 45.2]],
  frNL: [[2.35, 48.86], [3.2, 50.2]], vienna: [[28.97, 41.01], [24, 43.5], [20.5, 45.2], [16.37, 48.21]],
  rome: [[9.19, 45.46], [11.2, 44.3], [11.9, 43.0], [12.5, 41.9]], tunis: [[2.6, 39.5], [7, 38], [10.18, 36.8]], algiers: [[2.6, 39.5], [3.06, 36.75]],
  sqParis: [[3.29, 49.85], [2.35, 48.86]], marseille: [[2.35, 48.86], [4.8, 45.7], [5.4, 43.3]],
  armada: [[-9.14, 38.72], [-9.6, 43.5], [-5.5, 48.6], [-2, 50.1], [1.86, 50.95]],
  armadaHome: [[1.86, 51.2], [3, 54], [1, 58.6], [-6, 59], [-11, 56], [-11.5, 52], [-10, 47], [-8.4, 43.4]],
  parma: [[4.4, 51.22], [3.2, 51.1], [2.4, 51.05]], sebastian: [[-9.14, 38.72], [-9.6, 37], [-6.6, 35.5], [-6.15, 35.19]],
  portugal: [[-6.0, 39.2], [-8.0, 38.9], [-9.14, 38.72]], drake: [[-4, 50.3], [-9.5, 44], [-8, 37.5], [-6.4, 36.55]],
};
const ES = (n = 6, w: Side['weapons'] = ['spear', 'musket']): Side => ({ kit: 'helm', color: COL.spain, n, weapons: w, banner: true });
const FR = (n = 5, horse = false): Side => ({ kit: 'knight', color: COL.fr, n, weapons: ['spear'], banner: true, horse });
const OT = (n = 6): Side => ({ kit: 'janissary', color: COL.ott, n, weapons: ['musket', 'kilij'], banner: true });

/** Animated flames + smoke at a place (Antwerp, Cádiz, Rome, fireships). */
function flames(x: Ctx, key: string, at: LL, a: number, b: number, n = 5, spread = 90, dy = 0) {
  const o = win(x.t, a, b); if (o <= 0) return; const [fx, fy0] = x.scr(at); const fy = fy0 + dy; const t = x.t;
  x.svg.push(<g key={key} opacity={o}>{Array.from({ length: n }, (_, i) => {
    const px = fx + ((i * 53) % spread) - spread / 2, py = fy + ((i * 29) % 30) - 15; const f = 1 + 0.18 * Math.sin(t * 9 + i * 2.1); const sm = ((t * 0.5 + i * 0.37) % 1);
    return <g key={i}>
      <circle cx={px + sm * 20} cy={py - 40 - sm * 70} r={10 + sm * 22} fill="#5a4a3a" opacity={(1 - sm) * 0.45} />
      <path d={`M${px - 14},${py} Q${px - 16},${py - 22 * f} ${px},${py - 44 * f} Q${px + 16},${py - 22 * f} ${px + 14},${py} Z`} fill="#e8572a" stroke={INK} strokeWidth={2} />
      <path d={`M${px - 7},${py} Q${px - 8},${py - 12 * f} ${px},${py - 26 * f} Q${px + 8},${py - 12 * f} ${px + 7},${py} Z`} fill="#ffd35a" />
    </g>;
  })}</g>);
}
/** Potosí: the silver mountain (a cone with glinting veins) + a llama train. */
function silverMountain(x: Ctx, a: number, b: number) {
  const o = win(x.t, a, b); if (o <= 0) return; const [mx, my] = x.scr(P.potosi); const t = x.t;
  x.svg.push(<g key="potosiMt" opacity={o} transform={`translate(${mx},${my})`}>
    <path d="M-170,30 L-20,-170 Q0,-185 20,-170 L170,30 Z" fill="#b4553a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-60,-60 L-20,-120 M10,-30 L40,-110 M-110,10 L-60,-50 M60,0 L100,-50" stroke="#e8ecef" strokeWidth={5} strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => { const k = ((t * 0.9 + i * 0.6) % 2.4) / 2.4; return <circle key={i} cx={-80 + i * 55} cy={-40 - (i % 2) * 50} r={6 + 10 * Math.sin(k * Math.PI)} fill="#ffffff" opacity={Math.sin(k * Math.PI) * 0.9} />; })}
    {[0, 1, 2, 3, 4].map((i) => { const px = 120 + i * 34 + ((t * 18) % 34); return <g key={'l' + i} transform={`translate(${px},${40 + i * 4})`}><ellipse cx={0} cy={-10} rx={12} ry={7} fill="#efe2c8" stroke={INK} strokeWidth={2} /><path d="M10,-14 L14,-30" stroke={INK} strokeWidth={4} /><rect x={-8} y={-22} width={14} height={8} fill="#c0c6cc" stroke={INK} strokeWidth={1.5} /></g>; })}
  </g>);
}
/** A royal bill / IOU note that drops onto the map. */
function iou(x: Ctx, key: string, at: LL, a: number, b: number, text: string, color = COL.spain) {
  const o = win(x.t, a, b); if (o <= 0) return; const [ix, iy] = x.scr(at); const k = ramp(x.t, a, 0.35);
  x.html.push(<div key={key} style={{ position: 'absolute', left: ix, top: iy - (1 - k) * 80, transform: `translate(-50%,-50%) rotate(${-6 + (key.length % 5) * 3}deg)`, opacity: o, zIndex: 6, background: '#fbf3dc', border: `3px solid ${INK}`, boxShadow: '0 8px 18px rgba(0,0,0,0.35)', padding: '8px 16px', fontFamily: 'Mont', fontWeight: 900, fontSize: 24, color, letterSpacing: 1 }}>{text}</div>);
}
/** Storm overlay (rain streaks + flashes). */
function storm(x: Ctx, key: string, a: number, b: number) {
  const o = win(x.t, a, b); if (o <= 0) return; const t = x.t; const flash = ((t * 0.7) % 3) < 0.08 ? 0.35 : 0;
  x.html.push(<div key={key} style={{ position: 'absolute', inset: 0, zIndex: 6, opacity: o * 0.6, background: `repeating-linear-gradient(105deg, rgba(40,55,70,0) 0px, rgba(40,55,70,0) 14px, rgba(40,55,70,0.5) 15px, rgba(40,55,70,0) 17px)`, backgroundPositionY: `${t * 900}px`, pointerEvents: 'none' }} />);
  if (flash) x.html.push(<div key={key + 'f'} style={{ position: 'absolute', inset: 0, zIndex: 6, background: '#fff', opacity: flash * o }} />);
}

const cam: Plan['cam'] = [
  [0, 9.16, 45.18, 4.0], [s('hook2', 0), 9.16, 45.18, 5.5], [s('hook2', 6), 8, 44, 2.6], [s('hook3', 0.5), 20.4, 38.4, 4.2], [s('hook3', 5), -10, 20, 0.33], [s('hook4', 0.3), 4.4, 51.2, 5.5], [s('hook4', 6), -5, 53, 1.6], [s('hook4', 12), 5, 45, 0.85],
  // CH1
  [s('gra1', 1), -4, 39.5, 2.6], [s('gra1b', 1), -3.65, 37.2, 7.5], [s('gra2', 1), -3.6, 37.25, 9], [s('gra3', 1), -8, 33, 1.5], [s('gra3', 7), -38, 28, 0.36], [s('gra4', 1), -74, 21, 2.0],
  // CH2
  [s('cap1', 1), 7, 41, 1.25], [s('cap2', 1), 15.2, 40.8, 3.2], [s('cap2b', 1), 15.9, 41.27, 6.5], [s('cap3', 1), 14.5, 40, 2.4], [s('cap4', 1), 10, 42, 1.6],
  // CH3
  [s('pav1', 1), 5, 46, 0.95], [s('pav2', 1), 7.5, 45.6, 3.2], [s('pav3', 1), 9.16, 45.18, 7], [s('pav4', 1), 9.16, 45.2, 9], [s('cta', 1.5), 4, 45, 1.05], [s('pav5', 1), 3, 43, 1.5],
  // CH4
  [s('sil1', 1), -99.1, 19.4, 5.5], [s('sil2', 1), -75.5, -10.2, 2.0], [s('sil3', 1), -65.75, -19.4, 5.5], [s('sil4', 1), -40, 12, 0.33], [s('sil4b', 1), -6, 37.4, 4.5], [s('sil5', 1), 2, 43, 1.4],
  // CH5
  [s('cha1', 1), 8, 45, 0.9], [s('cha2', 1), 3, 46.5, 1.6], [s('cha3', 1), 22, 43, 1.1], [s('cha3b', 1), 6, 38, 2.4], [s('cha4', 1), 10.5, 50.5, 2.2], [s('cha4b', 1), 13.2, 51.4, 5],
  [s('rome1', 1), 11, 43.6, 2.8], [s('rome2', 1), 12.5, 41.9, 8], [s('debt1', 1), 4, 45, 1.1], [s('debt2', 1), 2, 44, 0.95],
  // CH6
  [s('sq1', 1), 3.29, 49.85, 6.5], [s('sq2', 1), 2.8, 49.3, 4], [s('sq3', 1), 0, 44, 1.3], [s('sq4', 1), 0, 44, 1.2],
  // CH7
  [s('lep1', 1), 24, 37, 1.5], [s('lep2', 1), 21.0, 38.3, 5.5], [s('lep3', 1), 21.0, 38.3, 9], [s('lep3b', 1), 21.0, 38.3, 10.5], [s('lep4', 1), 24, 37, 1.6],
  // CH8
  [s('ant1', 1), 4.8, 51.6, 4.2], [s('ant1b', 1), 4.4, 50.9, 5.5], [s('ant2', 1), 4.6, 51.3, 4.5], [s('ant3', 1), 4.4, 51.22, 10], [s('ant4', 1), 4.6, 51.6, 4.2],
  // CH9
  [s('mor1', 1), -7.5, 36.5, 2.6], [s('mor2', 1), -5.9, 35.0, 7.5], [s('mor3', 1), -6, 34, 3.2], [s('por1', 1), -6, 39.5, 3.0], [s('por2', 1), -30, 25, 0.38],
  // CH10
  [s('arm1', 1), -6.3, 36.6, 6], [s('arm2', 1), -4, 46, 1.3], [s('arm3', 1), 1.86, 51.0, 6.5], [s('arm3b', 1), 0.5, 51.4, 6], [s('arm4', 1), -4, 54, 1.1], [s('arm5', 1), -2, 50, 1.4],
  // CH11
  [s('bill1', 1), 2, 46, 1.0], [s('bill1b', 1), -4.13, 40.58, 6], [s('bill2', 1), -4, 40.4, 3.2],
  [s('ans1', 1), -30, 20, 0.35], [s('ans2', 1), 4.4, 51.0, 3.0], [s('ans3', 1), 8, 45, 0.9], [s('epi1', 1), 2, 47, 1.3], [s('end1', 1), 2, 44, 0.9], [T, 2, 44, 0.88],
];

// realms (simplified): Spain itself, the Habsburg crowns, rivals
const layers: Layer[] = [
  { g: G('castile'), role: 'spain', from: 0, to: END, reveal: P.madrid, rd: 6 },
  { g: G('granada'), role: 'granada', from: 0, to: s('gra2', 3) },
  { g: G('granada'), role: 'spain', from: s('gra2', 3), to: END, reveal: P.granada, rd: 2 },
  { g: G('portugal'), role: 'por', from: 0, to: s('por1', 5) },
  { g: G('portugal'), role: 'spain', from: s('por1', 5), to: END, hatch: true, reveal: P.lisbon, rd: 3 },
  { g: G('france'), role: 'fr', from: 0, to: END }, { g: G('franche'), role: 'spain', from: s('pav1', 3), to: END, hatch: true },
  { g: G('england'), role: 'eng', from: 0, to: END }, { g: G('ireland'), role: 'eng', from: 0, to: END, hatch: true },
  { g: G('swiss'), role: 'neutral', from: 0, to: END }, { g: G('poland'), role: 'neutral', from: 0, to: END }, { g: G('denmark'), role: 'neutral', from: 0, to: END },
  { g: G('sweden'), role: 'neutral', from: 0, to: END }, { g: G('norway'), role: 'neutral', from: 0, to: END }, { g: G('italyRest'), role: 'neutral', from: 0, to: END },
  { g: G('venice'), role: 'venice', from: 0, to: END }, { g: G('hungary'), role: 'neutral', from: 0, to: END },
  { g: G('germany'), role: 'neutral', from: 0, to: s('cha4', 1) }, { g: G('germany'), role: 'prot', from: s('cha4', 1), to: END, hatch: true },
  { g: G('bohemia'), role: 'habs', from: s('pav1', 4), to: END },
  { g: G('morocco'), role: 'mor', from: 0, to: END },
  // Italy: Naples contested, then Spanish
  { g: G('sicily'), role: 'spain', from: 0, to: END, hatch: true }, { g: G('sardinia'), role: 'spain', from: 0, to: END, hatch: true },
  { g: G('naples'), role: 'neutral', from: 0, to: s('cap1', 2) }, { g: G('naples'), role: 'fr', from: s('cap1', 2), to: s('cap3', 4), hatch: true },
  { g: G('naples'), role: 'spain', from: s('cap3', 4), to: END, hatch: true, reveal: P.naples, rd: 3 },
  { g: G('milan'), role: 'fr', from: 0, to: s('pav4', 4), hatch: true }, { g: G('milan'), role: 'spain', from: s('pav4', 4), to: END, hatch: true },
  // Charles V's inheritance
  { g: G('lowlands'), role: 'neutral', from: 0, to: s('pav1', 3) },
  { g: G('lowlands'), role: 'spain', from: s('pav1', 3), to: s('ant1', 2), hatch: true, reveal: P.brussels, rd: 3 },
  { g: G('southNL'), role: 'spain', from: s('ant1', 2), to: s('ant4', 2), hatch: true }, { g: G('dutchNorth'), role: 'dutch', from: s('ant1', 2), to: END, reveal: [5.5, 52.6], rd: 2 },
  { g: G('southNL'), role: 'dutch', from: s('ant4', 2), to: s('arm2', 1), hatch: true, reveal: P.ghent, rd: 2 }, { g: G('southNL'), role: 'spain', from: s('arm2', 1), to: END, hatch: true },
  { g: G('austria'), role: 'neutral', from: 0, to: s('pav1', 4) }, { g: G('austria'), role: 'habs', from: s('pav1', 4), to: END, reveal: P.vienna, rd: 3 },
  // Ottomans and North Africa
  { g: G('ottoman1500'), role: 'ott', from: 0, to: s('cha3', 1) }, { g: G('ottomanSule'), role: 'ott', from: s('cha3', 1), to: END, reveal: P.istanbul, rd: 8 },
  { g: G('hungaryOtt'), role: 'ott', from: s('cha3', 3), to: END, hatch: true },
  { g: G('algiers'), role: 'ott', from: s('cha3', 4), to: END, hatch: true }, { g: G('tripoli'), role: 'ott', from: s('cha3', 4), to: END, hatch: true },
  { g: G('tunis'), role: 'spain', from: s('cha3b', 3), to: s('lep4', 4), hatch: true }, { g: G('tunis'), role: 'ott', from: s('lep4', 4), to: END, hatch: true },
  { g: G('cyprus'), role: 'venice', from: 0, to: s('lep1', 3) }, { g: G('cyprus'), role: 'ott', from: s('lep1', 3), to: END, reveal: P.cyprus, rd: 1.5 },
  { g: G('crete'), role: 'venice', from: 0, to: END },
  // the Americas
  { g: G('caribbean'), role: 'native', from: s('gra4', 1), to: s('sil1', 1) }, { g: G('caribbean'), role: 'colony', from: s('sil1', 1), to: END, hatch: true },
  { g: G('newSpain'), role: 'native', from: s('gra4', 2), to: s('sil1', 6) }, { g: G('newSpain'), role: 'colony', from: s('sil1', 6), to: END, hatch: true, reveal: P.tenoch, rd: 6 },
  { g: G('peru'), role: 'native', from: s('gra4', 2), to: s('sil2', 5) }, { g: G('peru'), role: 'colony', from: s('sil2', 5), to: END, hatch: true, reveal: P.cuzco, rd: 8 },
];

const years: [number, string][] = [
  [0, '1525'], [s('hook3'), '1571 · 1545'], [s('hook4'), '1576 · 1588'], [s('gra1'), '1482 – 1492'], [s('gra2'), 'JANUARY 2, 1492'], [s('gra3'), '1492'],
  [s('cap1'), '1495 – 1504'], [s('cap2b'), '1503'], [s('cap3'), '1504'], [s('pav1'), '1519'], [s('pav2'), '1524'], [s('pav3'), 'FEBRUARY 24, 1525'], [s('pav5'), '1526'],
  [s('sil1'), '1521'], [s('sil2'), '1532 – 1533'], [s('sil3'), '1545'], [s('sil4'), '1550s'], [s('cha1'), '1520s – 1550s'], [s('cha3'), '1529'], [s('cha3b'), '1535 · 1541'],
  [s('cha4'), '1530s – 1540s'], [s('cha4b'), '1547 · 1555'], [s('rome1'), 'MAY 1527'], [s('debt1'), '1550s'], [s('debt2'), '1556'], [s('sq1'), 'AUGUST 10, 1557'], [s('sq3'), '1557'],
  [s('lep1'), '1570'], [s('lep2'), 'OCTOBER 7, 1571'], [s('lep4'), '1572'], [s('ant1'), '1560s'], [s('ant1b'), '1567'], [s('ant2'), '1575'], [s('ant3'), 'NOVEMBER 4, 1576'],
  [s('ant4'), 'NOVEMBER 1576'], [s('mor1'), '1578'], [s('mor2'), 'AUGUST 4, 1578'], [s('por1'), '1580'], [s('arm1'), '1587'], [s('arm2'), '1588'], [s('bill1'), '1596'],
  [s('bill2'), 'SEPTEMBER 13, 1598'], [s('ans1'), '1492 – 1598'], [s('epi1'), '1643 · 1648 · 1659'], [s('end1'), '1598'],
];

const labels: Label[] = [
  { k: 'tag', ll: P.pavia, text: 'PAVIA', a: s('hook2', 0.5), b: s('hook2', 6) }, { k: 'tag', ll: P.lepanto, text: 'LEPANTO', a: s('hook3', 0.5), b: s('hook3', 4.5) },
  { k: 'tag', ll: P.antwerp, text: 'ANTWERP', a: s('hook4', 0.5), b: s('hook4', 5.5) },
  // CH1
  { k: 'big', ll: [-4.2, 40.6], text: 'CASTILE & ARAGON', a: s('gra1', 1), b: e('gra1'), size: 34, color: COL.spain }, { k: 'tag', ll: P.granada, text: 'EMIRATE OF GRANADA', a: s('gra1', 3), b: e('gra1') },
  { k: 'tag', ll: P.santafe, text: 'SANTA FE · SIEGE TOWN', a: s('gra1b', 2), b: e('gra1b') }, { k: 'tag', ll: P.granada, text: 'THE ALHAMBRA', a: s('gra2', 1), b: e('gra2') },
  { k: 'tag', ll: P.palos, text: 'PALOS', a: s('gra3', 1), b: s('gra3', 7) }, { k: 'tag', ll: P.canary, text: 'CANARY ISLANDS', a: s('gra3', 3), b: e('gra3') }, { k: 'big', ll: [-73, 16.5], text: 'THE CARIBBEAN', a: s('gra4', 1), b: e('gra4'), size: 30, color: COL.native },
  // CH2
  { k: 'big', ll: [15.8, 40.3], text: 'KINGDOM OF NAPLES', a: s('cap1', 2), b: e('cap1'), size: 28, color: INK }, { k: 'tag', ll: P.cerignola, text: 'CERIGNOLA', a: s('cap2b', 1), b: e('cap2b') },
  // CH3
  { k: 'big', ll: [2.4, 46.6], text: 'FRANCE', a: s('pav1', 2), b: e('pav1'), size: 40, color: COL.fr }, { k: 'tag', ll: P.pavia, text: 'PAVIA', a: s('pav2', 1), b: e('pav4') }, { k: 'tag', ll: P.madrid, text: 'MADRID', a: s('pav5', 1), b: e('pav5') },
  // CH4
  { k: 'tag', ll: P.tenoch, text: 'TENOCHTITLAN', a: s('sil1', 1), b: e('sil1') }, { k: 'tag', ll: P.cajamarca, text: 'CAJAMARCA', a: s('sil2', 1), b: s('sil2', 6) }, { k: 'tag', ll: P.cuzco, text: 'CUZCO', a: s('sil2', 5), b: e('sil2') },
  { k: 'tag', ll: P.potosi, text: 'POTOSÍ', a: s('sil3', 1), b: e('sil3') }, { k: 'tag', ll: P.seville, text: 'SEVILLE', a: s('sil4', 4), b: e('sil4b') }, { k: 'tag', ll: P.havana, text: 'HAVANA', a: s('sil4', 2), b: e('sil4') },
  { k: 'tag', ll: P.genoa, text: 'GENOA · BANKERS', a: s('sil5', 2), b: e('sil5') }, { k: 'tag', ll: P.augsburg, text: 'AUGSBURG · BANKERS', a: s('sil5', 3), b: e('sil5') },
  // CH5
  { k: 'big', ll: [30, 39.5], text: 'OTTOMAN EMPIRE', a: s('cha3', 1), b: e('cha3b'), size: 34, color: COL.ott }, { k: 'tag', ll: P.vienna, text: 'VIENNA', a: s('cha3', 2), b: e('cha3') },
  { k: 'tag', ll: P.tunis, text: 'TUNIS', a: s('cha3b', 1), b: s('cha3b', 6) }, { k: 'tag', ll: P.algiers, text: 'ALGIERS', a: s('cha3b', 6), b: e('cha3b') },
  { k: 'big', ll: [10.2, 51.2], text: 'PROTESTANT PRINCES', a: s('cha4', 1), b: e('cha4'), size: 28, color: COL.prot }, { k: 'tag', ll: P.muhlberg, text: 'MÜHLBERG', a: s('cha4b', 1), b: s('cha4b', 7) },
  { k: 'tag', ll: P.rome, text: 'ROME', a: s('rome1', 1), b: e('rome2') }, { k: 'big', ll: [14.5, 47.9], text: 'AUSTRIA · FERDINAND', a: s('debt2', 2), b: e('debt2'), size: 24, color: COL.habs },
  // CH6-7
  { k: 'tag', ll: P.sq, text: 'SAINT-QUENTIN', a: s('sq1', 1), b: e('sq2') }, { k: 'tag', ll: P.paris, text: 'PARIS', a: s('sq2', 1), b: e('sq2') },
  { k: 'tag', ll: P.cyprus, text: 'CYPRUS', a: s('lep1', 1), b: e('lep1') }, { k: 'big', ll: [12.5, 41.0], text: 'HOLY LEAGUE', a: s('lep1', 5), b: e('lep1'), size: 26, color: COL.spain },
  { k: 'tag', ll: [21.3, 38.05], text: 'GULF OF PATRAS', a: s('lep2', 1), b: e('lep2') },
  // CH8
  { k: 'tag', ll: P.antwerp, text: 'ANTWERP', a: s('ant1', 1), b: e('ant3') }, { k: 'big', ll: [5.6, 52.7], text: 'REBELS', a: s('ant1', 3), b: e('ant1b'), size: 28, color: COL.dutch }, { k: 'tag', ll: P.ghent, text: 'GHENT', a: s('ant4', 1), b: e('ant4') },
  // CH9
  { k: 'big', ll: [-6.5, 31.0], text: 'MOROCCO', a: s('mor1', 1), b: e('mor3'), size: 40, color: COL.mor }, { k: 'tag', ll: P.ksar, text: 'KSAR EL-KEBIR', a: s('mor2', 1), b: e('mor2') }, { k: 'tag', ll: P.lisbon, text: 'LISBON', a: s('por1', 1), b: e('por1') },
  // CH10
  { k: 'tag', ll: P.cadiz, text: 'CÁDIZ', a: s('arm1', 1), b: e('arm1') }, { k: 'tag', ll: P.calais, text: 'CALAIS', a: s('arm3', 1), b: e('arm3') }, { k: 'tag', ll: P.tilbury, text: 'TILBURY', a: s('arm3b', 1), b: e('arm3b') },
  { k: 'big', ll: [-2.0, 52.6], text: 'ENGLAND', a: s('arm1', 1), b: e('arm5'), size: 34, color: COL.eng },
  // CH11
  { k: 'tag', ll: P.escorial, text: 'EL ESCORIAL', a: s('bill1b', 1), b: e('bill2') }, { k: 'tag', ll: P.rocroi, text: 'ROCROI 1643', a: s('epi1', 2), b: e('epi1') },
];

const cards: CardDef[] = [];
const ills: IllDef[] = [
  { img: 'ill/granada.png', a: s('gra2', 4), d: 5.5 }, { img: 'ill/pavia.png', a: s('pav4', 1), d: 5.5 }, { img: 'ill/potosi.png', a: s('sil3', 4), d: 5.5 },
  { img: 'ill/rome.png', a: s('rome2', 2), d: 5.5 }, { img: 'ill/lepanto.png', a: s('lep3', 3), d: 5.5 }, { img: 'ill/antwerp.png', a: s('ant3', 4), d: 5.5 },
  { img: 'ill/ksar.png', a: s('mor2', 6), d: 5.5 }, { img: 'ill/armada.png', a: s('arm4', 4), d: 5.5 },
];
const arrows: ArrowDef[] = [];

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  // ── cold open: action trailer ──
  hookIntro(x, { img: 'ill/pavia.png', a: s('hook1', -0.2), land: s('hook1', 1.4), end: e('hook1', 0.25), value: 4, step: 1, suffix: '×', line: <>THE RICHEST KING IN EUROPE <span style={{ color: GOLD }}>COULD NOT PAY</span></>, foot: 'Philip II suspended payments in 1557, 1560, 1575 and 1596 · Universitat Pompeu Fabra debt studies · AI illustration' });
  battle(x, { at: P.pavia, from: s('hook2', 0.2), to: e('hook2', 0.3), clash: s('hook2', 1.6), decide: s('hook2', 4.5), a: ES(7, ['musket']), b: FR(4, true), winner: 'a', K: 1.0, dy: 110 });
  face(x, { key: 'hFr', at: [2.4, 46.6], a: s('hook2', 6.2), b: e('hook2', 0.2), mood: 'shock', look: P.pavia, s: 1.6 });
  fleet(x, { kind: 'galley', from: [19.6, 38.4], to: [20.7, 38.3], a: s('hook3', 0.3), b: s('hook3', 4.5), n: 4, flag: c.spain, K: 1.0, fire: true, show: [s('hook3', 0), s('hook3', 4.8)] });
  fleet(x, { kind: 'galley', from: [22.6, 38.3], to: [21.3, 38.3], a: s('hook3', 0.3), b: s('hook3', 4.5), n: 4, flag: c.ott, K: 1.0, fire: true, show: [s('hook3', 0), s('hook3', 4.8)] });
  inkLine(x, 'hSilver', R.silver!, s('hook3', 5), e('hook3', -0.5), { color: c.silver, w: 9, to: e('hook3', 0.3), arrow: true });
  face(x, { key: 'hEs', at: [-4, 40], a: s('hook3', 6), b: e('hook3', 0.2), mood: 'smug', look: [-60, 0], s: 0.9 });
  flames(x, 'hAnt', P.antwerp, s('hook4', 0.3), s('hook4', 6), 7, 160, 20);
  march(x, { from: [4.25, 51.17], to: [4.4, 51.22], a: s('hook4', 0.3), b: s('hook4', 6), side: ES(6, ['spear', 'musket']), K: 1.0, dy: 80 });
  fleet(x, { kind: 'ship', from: [-3, 55.5], to: [-8, 55], a: s('hook4', 6), b: s('hook4', 12), n: 5, flag: c.spain, K: 0.9, show: [s('hook4', 5.8), s('hook4', 12.2)] });
  storm(x, 'hStorm', s('hook4', 6), s('hook4', 12));
  face(x, { key: 'hEs2', at: [-4, 40.2], a: s('hook4', 12.2), b: e('hook4', 0.2), mood: 'worried', look: [4, 51], s: 1.0 });
  bigT(x, 'hQ', s('hook4', 12.5), e('hook4', 0.3), 'HOW DO YOU GO BROKE WHILE WINNING?', INK, 52);

  // ── CH1 Granada ──
  face(x, { key: 'fCas', at: [-4.2, 41.4], a: s('gra1', 2), b: e('gra1', 0.2), mood: 'angry', look: P.granada, s: 0.9 });
  face(x, { key: 'fGra', at: [-3.4, 37.05], a: s('gra1', 3.5), b: e('gra1', 0.2), mood: 'worried', look: [-4.2, 41.4], s: 0.5 });
  march(x, { from: [-4.3, 38.2], to: [-3.85, 37.4], a: s('gra1', 4), b: e('gra1'), side: ES(6, ['spear', 'musket']), K: 0.9, dy: 40 });
  camp(x, { at: P.santafe, from: s('gra1b', 1), to: e('gra1b', 0.3), color: c.spain, n: 4, cannons: 2, face: 1, dx: -120, dy: 40 });
  castle(x, { kind: 'fezPalace', at: P.granada, from: s('gra1b', 1), to: e('gra2', 0.3), s: 0.55, dx: 90, dy: 10, flag: (tt) => (tt < s('gra2', 3) ? c.granada : c.spain) });
  char(x, { at: P.granada, from: s('gra2', 1), to: e('gra2', 0.3), kit: 'king', color: '#7a1f2b', name: 'QUEEN ISABELLA I', sub: 'of Castile', s: 1.05, dx: -260, dy: 80 });
  char(x, { at: P.granada, from: s('gra2', 1.4), to: e('gra2', 0.3), kit: 'king', color: '#3a2a5a', name: 'KING FERDINAND II', sub: 'of Aragon', s: 1.05, dx: -120, dy: 80, beard: 'short' });
  stamp(x, 'graS', s('gra2', 3), s('gra2', 6.5), 'GRANADA SURRENDERS', c.spain, 380, 92);
  inkLine(x, 'col', R.columbus!, s('gra3', 3), e('gra3', -0.5), { color: c.spain, w: 6, dash: true, to: e('gra4', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-8, 35], to: [-60, 25], a: s('gra3', 3), b: e('gra3'), n: 3, flag: c.spain, K: 0.7, show: [s('gra3', 2.5), e('gra3', 0.3)] });
  char(x, { at: P.palos, from: s('gra3', 1), to: s('gra3', 6.5), kit: 'sailor', color: '#5a3a1c', name: 'CHRISTOPHER COLUMBUS', s: 1.05, dx: -140, dy: 60, pose: 'point', weapon: 'none' });
  face(x, { key: 'fCar', at: [-77.5, 21.6], a: s('gra4', 1.5), b: e('gra4', 0.2), mood: 'shock', look: [-60, 25], s: 0.9 });
  for (let i = 0; i < 3; i++) char(x, { at: [-72, 19], from: s('gra4', 2 + i * 0.3), to: e('gra4', 0.3), kit: 'native', color: c.native, s: 0.9, dx: -60 + i * 70, dy: 120, weapon: 'none', face: 1 });

  // ── CH2 The Great Captain ──
  fleet(x, { kind: 'galley', from: [2.5, 39.5], to: [13.5, 40.0], a: s('cap1', 2), b: e('cap1'), n: 3, flag: c.spain, K: 0.85, show: [s('cap1', 1.5), e('cap1', 0.3)] });
  march(x, { from: [8.5, 44.6], to: [13.5, 41.6], a: s('cap1', 2), b: e('cap1'), side: FR(5), K: 0.85, dy: 40 });
  face(x, { key: 'fFr2', at: [2.4, 46.6], a: s('cap1', 3), b: e('cap1', 0.2), mood: 'angry', look: P.naples, s: 0.9 });
  char(x, { at: P.naples, from: s('cap2', 1), to: e('cap3', 0.3), kit: 'helm', color: c.spain, name: 'GONZALO FERNÁNDEZ DE CÓRDOBA', sub: '"the Great Captain"', s: 1.1, dx: 150, dy: 90, beard: 'short', weapon: 'sword', face: -1 });
  chips(x, 'pike', s('cap2', 4), e('cap2', 0.3), ['DIG IN', 'WALL OF PIKES', 'GUNS BEHIND'], -1, c.spain);
  battle(x, { at: P.cerignola, from: s('cap2b', 0.5), to: e('cap2b', 0.3), clash: s('cap2b', 2.5), decide: s('cap2b', 6), a: ES(7, ['musket', 'spear']), b: FR(4, true), winner: 'a', K: 1.0, dy: 110 });
  inkLine(x, 'trench', [[15.6, 41.22], [15.9, 41.3], [16.2, 41.22]], s('cap2b', 0.8), s('cap2b', 2.2), { color: INK, w: 7, head: false, to: e('cap2b', 0) });
  stamp(x, 'napS', s('cap3', 4), e('cap3', 0.3), 'NAPLES: SPANISH', c.spain, 380, 96);
  bigT(x, 'payday', s('cap4', 0.5), e('cap4', 0.3), <>PROFESSIONAL SOLDIERS = <span style={{ color: c.spain }}>PAID EVERY MONTH</span></>, INK, 50);
  iou(x, 'iou1', [6, 41], s('cap4', 2), e('cap4', 0.3), 'WAGES DUE');

  // ── CH3 Pavia ──
  char(x, { at: [-2.2, 41.5], from: s('pav1', 1), to: e('pav1', 0.3), kit: 'king', color: '#1c1c1c', name: 'CHARLES V', sub: 'King of Spain · Emperor', s: 1.1, dx: 0, dy: 90 });
  chips(x, 'realms', s('pav1', 4), e('pav1', 0.3), ['SPAIN', 'LOW COUNTRIES', 'AUSTRIA', 'NAPLES & SICILY', 'THE NEW WORLD'], -1, c.spain);
  face(x, { key: 'fFr3', at: [2.4, 46.6], a: s('pav1', 6), b: e('pav1', 0.2), mood: 'worried', look: [4.4, 50.8], s: 1.0 });
  inkLine(x, 'frIt', R.frIt!, s('pav2', 1), s('pav2', 4), { color: c.fr, w: 8, to: e('pav4', 0), arrow: true });
  castle(x, { kind: 'europeCastle', at: P.pavia, from: s('pav2', 2), to: e('pav4', 0.3), s: 0.45, dx: 120, dy: -10, flag: c.spain });
  camp(x, { at: P.pavia, from: s('pav2', 3), to: s('pav3', 3), color: c.fr, n: 4, cannons: 2, face: 1, dx: -230, dy: 40 });
  battle(x, { at: P.pavia, from: s('pav3', 1), to: e('pav3', 0.3), clash: s('pav3', 3), decide: e('pav3', -1), a: FR(5, true), b: ES(7, ['musket', 'spear']), winner: 'b', K: 1.0, dy: 120 });
  march(x, { from: [9.35, 45.27], to: [9.22, 45.2], a: s('pav3', 5), b: e('pav3'), side: { kit: 'militia', color: '#8a5a2a', n: 5, weapons: ['spear'], banner: true }, K: 0.9, dy: 30 });
  char(x, { at: P.pavia, from: s('pav4', 1), to: e('pav4', 0.3), kit: 'king', color: c.fr, name: 'FRANCIS I', sub: 'King of France · captured', s: 1.15, dx: 0, dy: 110, pose: (tt) => (tt < s('pav4', 3) ? 'stand' : 'fall'), fallK: (tt) => ramp(tt, s('pav4', 3), 0.8) * 0.5 });
  stamp(x, 'capt', s('pav4', 3.5), e('pav4', 0.3), 'KING CAPTURED', c.spain, 380, 110);
  face(x, { key: 'fFr4', at: [2.4, 46.6], a: s('pav5', 1), b: e('pav5', 0.2), mood: (tt) => (tt < s('pav5', 6) ? 'worried' : 'angry'), look: P.madrid, s: 0.95 });
  face(x, { key: 'fEsCta', at: [-4, 40.2], a: s('cta', 2), b: e('cta', 0.2), mood: 'smug', look: [2.4, 46.6], s: 1.0 });
  face(x, { key: 'fFrCta', at: [2.4, 46.6], a: s('cta', 2.4), b: e('cta', 0.2), mood: 'angry', look: [-4, 40.2], s: 1.0 });
  char(x, { at: [-3.7, 40.4], from: s('cta', 2.5), to: e('cta', 0.3), kit: 'king', color: '#1c1c1c', name: 'CHARLES V', s: 1.0, dx: 0, dy: -150, beard: 'short' });
  char(x, { at: P.madrid, from: s('cta', 3), to: e('cta', 0.3), kit: 'king', color: c.fr, name: 'FRANCIS I', sub: 'prisoner in Madrid', s: 1.0, dx: 140, dy: -150, face: -1, weapon: 'none' });
  inkLine(x, 'prisoner', R.pavia!.slice().reverse() as LL[], s('pav5', 1), s('pav5', 4), { color: c.spain, w: 6, dash: true, to: s('pav5', 7), arrow: true });
  chips(x, 'again', s('pav5', 7), e('pav5', 0.3), ['WAR', 'PEACE', 'WAR', 'PEACE', 'WAR…'], -1, c.fr);

  // ── CH4 Silver ──
  battle(x, { at: P.tenoch, from: s('sil1', 2), to: e('sil1', 0.3), clash: s('sil1', 4), decide: e('sil1', -2), a: { kit: 'native', color: '#3a6a8a', n: 6, weapons: ['spear'], banner: true }, b: { kit: 'helm', color: c.spain, n: 6, weapons: ['musket', 'spear'], banner: true }, winner: 'b', K: 1.0, dy: 120 });
  char(x, { at: P.tenoch, from: s('sil1', 2), to: e('sil1', 0.3), kit: 'helm', color: c.spain, name: 'HERNÁN CORTÉS', s: 1.05, dx: 260, dy: -60, beard: 'short', weapon: 'sword', face: -1 });
  for (let i = 0; i < 4; i++) char(x, { at: P.tenoch, from: s('sil1', 6 + i * 0.25), to: e('sil1', 0.3), kit: 'native', color: '#b0452a', s: 0.9, dx: 150 + i * 70, dy: 230, weapon: 'spear', face: -1, name: i === 1 ? 'TLAXCALAN ALLIES' : undefined });
  char(x, { at: P.cajamarca, from: s('sil2', 1), to: e('sil2', 0.3), kit: 'helm', color: c.spain, name: 'FRANCISCO PIZARRO', s: 1.05, dx: -170, dy: 60, beard: 'long', weapon: 'sword' });
  char(x, { at: P.cajamarca, from: s('sil2', 1.5), to: e('sil2', 0.3), kit: 'native', color: '#c9a227', name: 'ATAHUALPA', sub: 'Inca emperor', s: 1.05, dx: 120, dy: 60, face: -1, weapon: 'none' });
  silverMountain(x, s('sil3', 1), e('sil3', 0.3));
  stamp(x, 'potS', s('sil3', 2), s('sil3', 5), 'A MOUNTAIN OF SILVER', c.silver, 170, 80);
  inkLine(x, 'silverR', R.silver!, s('sil4', 0.5), s('sil4', 6), { color: c.silver, w: 9, to: e('sil5', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-80, 24], to: [-10, 37], a: s('sil4', 2), b: e('sil4'), n: 5, flag: c.spain, K: 0.7, show: [s('sil4', 1.5), e('sil4', 0.3)] });
  panel(x, 'fifth', s('sil4b', 3), e('sil4b', 0.3), [['THE KING', '1/5 · "ROYAL FIFTH"', c.spain], ['MINERS, MERCHANTS, OFFICIALS', 'THE REST', INK]], 2.2);
  inkLine(x, 'loans', R.loans!, s('sil5', 2), s('sil5', 4), { color: GOLD, w: 7, to: e('sil5', 0), arrow: true });
  inkLine(x, 'loans2', R.loans2!, s('sil5', 3), s('sil5', 5), { color: GOLD, w: 7, to: e('sil5', 0), arrow: true });
  iou(x, 'iou2', [2, 42.6], s('sil5', 4), e('sil5', 0.3), 'LOAN · REPAID IN SILVER (LATER)');
  bigT(x, 'spent', s('sil5', 8), e('sil5', 0.3), 'SPENT BEFORE IT ARRIVED', c.spain, 54);
  face(x, { key: 'fEs5', at: [-4, 40.2], a: s('sil5', 6), b: e('sil5', 0.2), mood: 'worried', look: P.genoa, s: 0.75 });

  // ── CH5 Charles against everyone ──
  face(x, { key: 'fEs6', at: [-4, 40.2], a: s('cha1', 1), b: e('cha4', 0.2), mood: (tt) => (tt < s('cha2', 0) ? 'smug' : tt < s('cha4', 4) ? 'worried' : 'shock'), look: (P.paris), s: 1.0 });
  face(x, { key: 'fFr6', at: [2.4, 46.6], a: s('cha2', 0.5), b: e('cha4', 0.2), mood: 'angry', look: [-4, 40.2], s: 1.0 });
  inkLine(x, 'frIt2', R.frIt!, s('cha2', 1), s('cha2', 3), { color: c.fr, w: 8, to: e('cha2', 0), arrow: true });
  inkLine(x, 'frNL', R.frNL!, s('cha2', 1.5), s('cha2', 3), { color: c.fr, w: 8, to: e('cha2', 0), arrow: true });
  inkLine(x, 'vienna', R.vienna!, s('cha3', 2), s('cha3', 5), { color: c.ott, w: 9, to: e('cha3', 0), arrow: true });
  face(x, { key: 'fOt', at: [33, 39.2], a: s('cha3', 1), b: e('cha3b', 0.2), mood: (tt) => (tt < s('cha3b', 6) ? 'angry' : 'smug'), look: P.vienna, s: 1.3 });
  march(x, { from: [19.5, 46.2], to: [16.6, 48.1], a: s('cha3', 3), b: e('cha3'), side: OT(6), K: 0.85, dy: 40 });
  char(x, { at: P.istanbul, from: s('cha3', 1), to: e('cha3', 0.3), kit: 'sultan', color: c.ott, name: 'SULTAN SULEIMAN', s: 1.05, dx: -60, dy: 90, beard: 'short' });
  fleet(x, { kind: 'galley', from: [6, 37.5], to: [2.5, 40.0], a: s('cha3', 5), b: e('cha3'), n: 3, flag: c.ott, K: 0.8, show: [s('cha3', 4.5), e('cha3', 0.3)] });
  fleet(x, { kind: 'galley', from: [2.6, 39.5], to: [9.8, 37.0], a: s('cha3b', 1), b: s('cha3b', 5), n: 4, flag: c.spain, K: 0.85, fire: true, show: [s('cha3b', 0.5), s('cha3b', 5.5)] });
  stamp(x, 'tunisS', s('cha3b', 4), s('cha3b', 6.5), 'TUNIS TAKEN · 1535', c.spain, 380, 80);
  fleet(x, { kind: 'galley', from: [2.6, 39.5], to: [3.0, 37.2], a: s('cha3b', 6.5), b: e('cha3b'), n: 4, flag: c.spain, K: 0.85, show: [s('cha3b', 6.3), e('cha3b', 0.3)] });
  storm(x, 'algStorm', s('cha3b', 7.5), e('cha3b', 0.2));
  stamp(x, 'algS', s('cha3b', 9), e('cha3b', 0.3), 'ALGIERS 1541: WRECKED', c.ott, 380, 80);
  face(x, { key: 'fDe', at: [10.2, 51.8], a: s('cha4', 1), b: e('cha4', 0.2), mood: 'angry', look: P.vienna, s: 0.9 });
  stamp(x, 'three', s('cha4', 5), e('cha4', 0.3), 'THREE FRONTS AT ONCE', c.spain, 380, 86);
  battle(x, { at: P.muhlberg, from: s('cha4b', 0.5), to: s('cha4b', 7), clash: s('cha4b', 2), decide: s('cha4b', 4.5), a: ES(6, ['musket', 'spear']), b: { kit: 'militia', color: c.prot, n: 5, weapons: ['spear'], banner: true }, winner: 'a', K: 1.0, dy: 110 });
  stamp(x, 'augs', s('cha4b', 9), e('cha4b', 0.3), 'PEACE OF AUGSBURG · 1555', c.prot, 380, 70);
  inkLine(x, 'romeM', R.rome!, s('rome1', 1), s('rome1', 5), { color: c.spain, w: 8, to: e('rome2', 0), arrow: true });
  march(x, { from: [11.0, 44.0], to: [12.2, 42.4], a: s('rome1', 1.5), b: e('rome1'), side: { kit: 'militia', color: '#8a5a2a', n: 6, weapons: ['spear', 'musket'], banner: true }, K: 0.85, dy: 40 });
  iou(x, 'iou3', [9.5, 44.8], s('rome1', 3), e('rome1', 0.3), 'MONTHS WITHOUT PAY');
  castle(x, { kind: 'citadel', at: P.rome, from: s('rome2', 0.5), to: e('rome2', 0.3), s: 0.5, dx: 120, dy: 20, flag: c.pope });
  flames(x, 'romeF', P.rome, s('rome2', 1), e('rome2', 0.3), 6, 220, 40);
  char(x, { at: P.rome, from: s('rome2', 3), to: e('rome2', 0.3), kit: 'mitre', color: '#f3e6c6', name: 'POPE CLEMENT VII', sub: 'trapped in Castel Sant\'Angelo', s: 1.0, dx: 120, dy: -110, weapon: 'none', beard: 'short' });
  stamp(x, 'sackS', s('rome2', 7), e('rome2', 0.3), 'THE SACK OF ROME', c.spain, 380, 100);
  ([[[-3.7, 40.4], 0], [[4.4, 50.9], 0.8], [[14.3, 40.9], 1.6], [[9.2, 45.5], 2.4], [[16.3, 48.2], 3.2]] as [LL, number][]).forEach(([at, d], i) => iou(x, 'debtN' + i, at, s('debt1', 1 + d), e('debt1', 0.3), 'LOAN'));
  char(x, { at: [-3.7, 40.4], from: s('debt2', 1), to: e('debt2', 0.3), kit: 'king', color: '#1c1c1c', name: 'CHARLES V', sub: 'abdicates · 1556', s: 1.05, dx: -150, dy: 90, beard: 'short' });
  char(x, { at: [-3.7, 40.4], from: s('debt2', 3), to: e('debt2', 0.3), kit: 'king', color: '#262a3a', name: 'PHILIP II', sub: 'Spain, Netherlands, Italy, Americas', s: 1.05, dx: 80, dy: 90, face: -1, beard: 'short' });
  iou(x, 'debtAll', [-3.7, 38.6], s('debt2', 7), e('debt2', 0.3), '+ ALL THE DEBTS');

  // ── CH6 Saint-Quentin ──
  battle(x, { at: P.sq, from: s('sq1', 1), to: e('sq1', 0.3), clash: s('sq1', 3), decide: e('sq1', -1.5), a: ES(7, ['musket', 'spear']), b: FR(5, true), winner: 'a', K: 1.0, dy: 120 });
  char(x, { at: P.sq, from: s('sq1', 2), to: e('sq1', 0.3), kit: 'knight', color: '#24508f', name: 'EMMANUEL PHILIBERT', sub: 'Duke of Savoy', s: 1.05, dx: -270, dy: -40, weapon: 'sword', beard: 'short' });
  inkLine(x, 'sqParis', R.sqParis!, s('sq2', 0.5), s('sq2', 2.5), { color: c.spain, w: 8, dash: true, to: e('sq2', 0), arrow: true });
  stamp(x, 'noMoney', s('sq2', 3), e('sq2', 0.3), 'NO MONEY TO MARCH', c.spain, 380, 86);
  stamp(x, 'susp1', s('sq3', 1), s('sq3', 5), 'PAYMENTS SUSPENDED', c.spain, 380, 96);
  face(x, { key: 'fEs7', at: [-4, 40.2], a: s('sq3', 1), b: e('sq4', 0.2), mood: (tt) => (tt < s('sq4', 0) ? 'shock' : 'worried'), look: P.genoa, s: 1.0 });
  iou(x, 'genoaN', P.genoa, s('sq3', 5), e('sq3', 0.3), 'PAY LATER', INK);
  chips(x, 'four', s('sq4', 0.5), e('sq4', 0.3), ['1557', '1560', '1575', '1596'], Math.min(3, Math.floor((t - s('sq4', 0.5)) / 1.4)), c.spain);

  // ── CH7 Lepanto ──
  fleet(x, { kind: 'galley', from: [29, 36.2], to: [33.0, 35.3], a: s('lep1', 1), b: s('lep1', 4), n: 4, flag: c.ott, K: 0.8, show: [s('lep1', 0.5), s('lep1', 4.5)] });
  face(x, { key: 'fVe', at: [12.2, 45.8], a: s('lep1', 4), b: e('lep1', 0.2), mood: 'angry', look: P.cyprus, s: 0.6 });
  chips(x, 'league', s('lep1', 6), e('lep1', 0.3), ['SPAIN', 'VENICE', 'THE POPE'], -1, c.spain);
  fleet(x, { kind: 'galley', from: [19.6, 38.6], to: [20.75, 38.3], a: s('lep2', 1), b: e('lep2'), n: 5, flag: c.spain, K: 1.0, show: [s('lep2', 0.5), e('lep3b', 0.3)] });
  fleet(x, { kind: 'galley', from: [22.4, 38.25], to: [21.25, 38.3], a: s('lep2', 1), b: e('lep2'), n: 5, flag: c.ott, K: 1.0, show: [s('lep2', 0.5), e('lep3', 0.3)] });
  char(x, { at: P.lepanto, from: s('lep2', 4), to: e('lep2', 0.3), kit: 'knight', color: c.spain, name: 'DON JOHN OF AUSTRIA', sub: "Philip's half-brother · age 24", s: 1.05, dx: -260, dy: -120, weapon: 'sword' });
  fleet(x, { kind: 'galley', from: [20.75, 38.3], to: [20.85, 38.3], a: s('lep3', 0), b: e('lep3b'), n: 5, flag: c.spain, K: 1.0, fire: true, show: [s('lep3', 0), e('lep3b', 0.3)] });
  fleet(x, { kind: 'galley', from: [21.25, 38.3], to: [21.15, 38.3], a: s('lep3', 0), b: e('lep3'), n: 5, flag: c.ott, K: 1.0, fire: true, show: [s('lep3', 0), e('lep3', 0.3)] });
  battle(x, { at: P.lepanto, from: s('lep3', 3), to: e('lep3', 0.3), clash: s('lep3', 4), decide: e('lep3', -1), a: ES(6, ['musket', 'spear']), b: OT(6), winner: 'a', K: 0.95, dy: 160 });
  char(x, { at: P.lepanto, from: s('lep3b', 1), to: e('lep3b', 0.3), kit: 'helm', color: c.spain, name: 'MIGUEL DE CERVANTES', sub: 'future author of Don Quixote', s: 1.1, dx: -120, dy: 120, weapon: 'musket' });
  stamp(x, 'lepW', s('lep4', 0.5), s('lep4', 4), 'OTTOMAN FLEET DESTROYED', c.spain, 380, 80);
  fleet(x, { kind: 'galley', from: [28.9, 40.9], to: [26, 38.5], a: s('lep4', 4.5), b: e('lep4'), n: 5, flag: c.ott, K: 0.8, show: [s('lep4', 4.3), e('lep4', 0.3)] });
  face(x, { key: 'fOt2', at: [33, 39.2], a: s('lep4', 5), b: e('lep4', 0.2), mood: 'smug', look: [12.5, 41.9], s: 1.1 });

  // ── CH8 Antwerp ──
  face(x, { key: 'fNl', at: [5.6, 52.3], a: s('ant1', 3), b: e('ant1b', 0.2), mood: 'angry', look: P.brussels, s: 0.7 });
  char(x, { at: P.brussels, from: s('ant1b', 1), to: e('ant1b', 0.3), kit: 'helm', color: '#1c1c1c', name: 'DUKE OF ALBA', s: 1.05, dx: -80, dy: 100, beard: 'long', weapon: 'sword' });
  stamp(x, 'blood', s('ant1b', 5), e('ant1b', 0.3), '"COUNCIL OF BLOOD"', c.spain, 380, 86);
  stamp(x, 'susp2', s('ant2', 4), s('ant2', 8), 'PAYMENTS SUSPENDED · 1575', c.spain, 380, 76);
  for (let i = 0; i < 5; i++) char(x, { at: [4.5, 51.05], from: s('ant2', 6 + i * 0.25), to: e('ant2', 0.3), kit: 'helm', color: c.spain, s: 0.95, dx: -160 + i * 80, dy: 60, weapon: 'spear', pose: 'stand' });
  iou(x, 'unpaid', [4.5, 50.75], s('ant2', 8), e('ant2', 0.3), 'UNPAID FOR MONTHS');
  march(x, { from: [4.62, 51.12], to: [4.42, 51.21], a: s('ant3', 0.5), b: s('ant3', 5), side: ES(7, ['spear', 'musket']), K: 1.0, dy: 60 });
  flames(x, 'antF', P.antwerp, s('ant3', 2), e('ant3', 0.3), 8, 260, 10);
  castle(x, { kind: 'townhall', at: P.antwerp, from: s('ant3', 0.5), to: e('ant3', 0.3), s: 0.45, dx: 0, dy: -30, damage: (tt) => ramp(tt, s('ant3', 3), 4) });
  stamp(x, 'fury', s('ant3', 7), e('ant3', 0.3), 'THE SPANISH FURY', c.spain, 380, 100);
  stamp(x, 'ghent', s('ant4', 2), e('ant4', 0.3), 'PACIFICATION OF GHENT', c.dutch, 380, 80);
  face(x, { key: 'fNl2', at: [4.9, 51.9], a: s('ant4', 3), b: e('ant4', 0.2), mood: 'angry', look: [-4, 40.2], s: 0.7 });

  // ── CH9 Morocco & Portugal ──
  inkLine(x, 'seb', R.sebastian!, s('mor1', 1), s('mor1', 4), { color: c.por, w: 7, dash: true, to: e('mor2', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-9.6, 37.5], to: [-6.4, 35.3], a: s('mor1', 1), b: e('mor1'), n: 4, flag: c.por, K: 0.85, show: [s('mor1', 0.5), e('mor1', 0.3)] });
  char(x, { at: P.lisbon, from: s('mor1', 1), to: e('mor1', 0.3), kit: 'knight', color: c.por, name: 'KING SEBASTIAN', sub: 'of Portugal · age 24', s: 1.05, dx: 140, dy: 60, weapon: 'sword', face: -1 });
  face(x, { key: 'fMa', at: [-6.5, 32.5], a: s('mor1', 3), b: e('mor3', 0.2), mood: (tt) => (tt < s('mor2', 5) ? 'angry' : 'happy'), look: P.lisbon, s: 1.1 });
  battle(x, { at: P.ksar, from: s('mor2', 0.5), to: e('mor2', 0.3), clash: s('mor2', 2.5), decide: s('mor2', 6), a: { kit: 'saadian', color: c.mor, n: 7, weapons: ['musket', 'sword'], banner: true, horse: true }, b: { kit: 'knight', color: c.por, n: 5, weapons: ['spear'], banner: true }, winner: 'a', K: 1.0, dy: 120 });
  char(x, { at: P.ksar, from: s('mor2', 1), to: e('mor2', 0.3), kit: 'saadian', color: c.mor, name: 'SULTAN ABD AL-MALIK', s: 1.05, dx: 280, dy: -60, beard: 'short', face: -1 });
  stamp(x, 'threeK', s('mor2', 7), e('mor2', 0.3), 'BATTLE OF THE THREE KINGS', c.mor, 380, 76);
  chips(x, 'kings', s('mor3', 1), s('mor3', 7), ['SEBASTIAN †', 'AL-MUTAWAKKIL †', 'ABD AL-MALIK †'], -1, c.mor);
  char(x, { at: [-7.0, 33.6], from: s('mor3', 6), to: e('mor3', 0.3), kit: 'saadian', color: c.mor, name: 'AHMAD AL-MANSUR', sub: 'the new sultan', s: 1.1, dx: 0, dy: 90, beard: 'short', weapon: 'none', pose: 'cheer' });
  face(x, { key: 'fPo', at: [-8.0, 39.8], a: s('mor2', 6), b: e('por1', 0.2), mood: (tt) => (tt < s('por1', 4) ? 'shock' : 'worried'), look: [-4, 40.2], s: 0.55 });
  inkLine(x, 'toLis', R.portugal!, s('por1', 2), s('por1', 5), { color: c.spain, w: 8, to: e('por1', 0), arrow: true });
  march(x, { from: [-6.8, 39.0], to: [-8.4, 38.8], a: s('por1', 2), b: e('por1'), side: ES(6, ['spear', 'musket']), K: 0.9, dy: 60 });
  stamp(x, 'porS', s('por1', 6), e('por1', 0.3), 'PHILIP II · KING OF PORTUGAL', c.spain, 380, 64);
  bigT(x, 'sun', s('por2', 4), e('por2', 0.3), '"THE EMPIRE ON WHICH THE SUN NEVER SETS"', c.spain, 46);
  ([['fP1', [2.4, 46.6], 'angry'], ['fP2', [-2.0, 53.2], 'angry'], ['fP3', [5.6, 52.3], 'angry'], ['fP4', [33, 39.2], 'smug']] as [string, LL, 'angry' | 'smug'][]).forEach(([k, at, m], i) => face(x, { key: k, at, a: s('por2', 6 + i * 0.4), b: e('por2', 0.2), mood: m, look: [-4, 40.2], s: 0.45 }));

  // ── CH10 Armada ──
  inkLine(x, 'drake', R.drake!, s('arm1', 0.5), s('arm1', 3), { color: c.eng, w: 6, dash: true, to: e('arm1', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-6.8, 36.8], to: [-6.35, 36.55], a: s('arm1', 1), b: s('arm1', 5), n: 3, flag: c.eng, K: 1.0, fire: true, show: [s('arm1', 0.5), e('arm1', 0.3)] });
  flames(x, 'cadizF', P.cadiz, s('arm1', 4), e('arm1', 0.3), 6, 200, 30);
  char(x, { at: P.cadiz, from: s('arm1', 2), to: e('arm1', 0.3), kit: 'sailor', color: c.eng, name: 'FRANCIS DRAKE', s: 1.05, dx: -260, dy: -90, beard: 'short', weapon: 'sword' });
  inkLine(x, 'armada', R.armada!, s('arm2', 1), s('arm2', 6), { color: c.spain, w: 9, to: e('arm3', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-9.6, 43.5], to: [-2, 50.0], a: s('arm2', 1), b: e('arm2'), n: 6, flag: c.spain, K: 0.75, show: [s('arm2', 0.5), e('arm2', 0.3)] });
  inkLine(x, 'parma', R.parma!, s('arm2', 5), s('arm2', 8), { color: c.spain, w: 7, dash: true, to: e('arm3', 0), arrow: true });
  camp(x, { at: P.antwerp, from: s('arm2', 5), to: e('arm2', 0.3), color: c.spain, n: 4, cannons: 1, face: -1, dx: 0, dy: 40, K: 0.8 });
  fleet(x, { kind: 'ship', from: [1.4, 51.1], to: [1.75, 51.0], a: s('arm3', 0), b: e('arm3'), n: 5, flag: c.spain, K: 1.0, show: [s('arm3', 0), s('arm3', 7)] });
  fleet(x, { kind: 'ship', from: [1.2, 51.3], to: [1.6, 51.08], a: s('arm3', 1), b: s('arm3', 5), n: 3, flag: c.eng, K: 1.0, fire: true, show: [s('arm3', 0.5), s('arm3', 6)] });
  flames(x, 'fireships', [1.65, 51.05], s('arm3', 3), e('arm3', 0.3), 5, 220, 10);
  stamp(x, 'fireS', s('arm3', 4), e('arm3', 0.3), 'FIRESHIPS!', c.eng, 380, 110);
  char(x, { at: P.tilbury, from: s('arm3b', 1), to: e('arm3b', 0.3), kit: 'king', color: '#e9e2d0', name: 'QUEEN ELIZABETH I', sub: 'Tilbury, 1588', s: 1.15, dx: 0, dy: 90, pose: 'point', weapon: 'none' });
  inkLine(x, 'home', R.armadaHome!, s('arm4', 0.5), s('arm4', 7), { color: c.spain, w: 7, dash: true, to: e('arm5', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [2, 55], to: [-11, 54.5], a: s('arm4', 1), b: e('arm4'), n: 5, flag: c.spain, K: 0.7, show: [s('arm4', 0.5), e('arm4', 0.3)] });
  storm(x, 'armStorm', s('arm4', 2), e('arm4', 0.2));
  ([[-10.0, 52.5], [-9.6, 54.2], [-6.2, 57.2], [-10.2, 51.7], [-9.9, 53.5]] as LL[]).forEach((at, i) => pinMark(x, 'wreck' + i, at, s('arm4', 4 + i * 0.6), e('arm5', 0), 'cross', c.spain));
  stamp(x, 'lost', s('arm4', 9), e('arm4', 0.3), 'DOZENS OF SHIPS LOST', c.spain, 380, 80);
  face(x, { key: 'fEn', at: [-1.6, 52.4], a: s('arm4', 2), b: e('arm5', 0.2), mood: 'happy', look: [-9, 55], s: 0.8 });
  face(x, { key: 'fEs8', at: [-4, 40.2], a: s('arm4', 3), b: e('arm5', 0.2), mood: 'worried', look: [-9, 55], s: 0.9 });
  chips(x, 'after', s('arm5', 2), e('arm5', 0.3), ['NEW FLEETS', 'ENGLAND NEVER INVADED', 'THE DUTCH FIGHT ON'], -1, c.eng);

  // ── CH11 The bills come due ──
  ([['fB1', [2.4, 46.6]], ['fB2', [-1.6, 52.4]], ['fB3', [5.6, 52.3]]] as [string, LL][]).forEach(([k, at], i) => face(x, { key: k, at, a: s('bill1', 1 + i * 0.4), b: e('bill1', 0.2), mood: 'angry', look: [-4, 40.2], s: 0.9 }));
  face(x, { key: 'fEs9', at: [-4, 40.2], a: s('bill1', 2), b: e('bill1', 0.2), mood: 'shock', look: [2.4, 46.6], s: 1.0 });
  stamp(x, 'susp4', s('bill1', 4), e('bill1', 0.3), 'SUSPENDED · 4TH TIME', c.spain, 380, 90);
  castle(x, { kind: 'palace', at: P.escorial, from: s('bill1b', 0.5), to: e('bill2', 0.3), s: 0.5, dx: 150, dy: 0, flag: c.spain });
  char(x, { at: P.escorial, from: s('bill1b', 1), to: e('bill1b', 0.3), kit: 'king', color: '#1c1c1c', name: 'PHILIP II', sub: '"the king of paperwork"', s: 1.1, dx: -150, dy: 90, beard: 'short', weapon: 'none' });
  ([[-4.6, 40.9], [-4.4, 40.2], [-3.7, 40.8], [-4.9, 40.4]] as LL[]).forEach((at, i) => iou(x, 'paper' + i, at, s('bill1b', 3 + i * 0.6), e('bill1b', 0.3), ['REPORT', 'LETTER', 'BILL', 'LOAN'][i]!, INK));
  stamp(x, 'died', s('bill2', 2), e('bill2', 0.3), 'PHILIP II · 1527 – 1598', INK, 380, 80);
  iou(x, 'mount', [-4.13, 39.6], s('bill2', 5), e('bill2', 0.3), '+ A MOUNTAIN OF DEBT');
  recap(x, 'answer', s('ans1', 0.5), e('ans3', 0.3), 'WHY SPAIN WENT BROKE WINNING', [['SILVER SPENT BEFORE IT ARRIVED', s('ans1', 2), c.silver], ['ARMIES THAT HAD TO BE PAID', s('ans2', 1), c.spain], ['EVERY VICTORY MADE NEW ENEMIES', s('ans3', 1), c.fr]]);
  chips(x, 'epi', s('epi1', 2), e('epi1', 0.3), ['1643 · ROCROI', '1648 · DUTCH INDEPENDENCE', '1659 · PEACE WITH FRANCE'], Math.min(2, Math.floor((t - s('epi1', 3)) / 3)), c.spain);
  face(x, { key: 'fEsEnd', at: [-4, 40.2], a: s('end1', 1), b: e('end1', 0.2), mood: 'worried', look: [2.4, 46.6], s: 1.0 });
}

export const plan: Plan = {
  drift: true,
  punch: [[s('hook2', 1.7), 2.2, 0.4], [s('hook3', 1.2), 2.0, 0.35], [s('hook4', 1.0), 2.4, 0.3], [s('hook4', 12.5), 2.0, 0.22],
    [s('gra2', 3), 2.0, 0.25], [s('cap2b', 2.6), 2.2, 0.3], [s('pav3', 3.1), 2.4, 0.35], [s('pav4', 3.5), 2.0, 0.3], [s('sil3', 2), 2.0, 0.25], [s('rome2', 7), 1.8, 0.25],
    [s('sq3', 1), 2.0, 0.25], [s('lep3', 1), 2.4, 0.35], [s('ant3', 7), 2.0, 0.3], [s('mor2', 2.6), 2.4, 0.35], [s('arm3', 4), 2.0, 0.3], [s('bill1', 4), 1.8, 0.22]],
  geo, timeline, colors: COL, hatchRoles: ['prot', 'spain', 'colony', 'ott', 'fr', 'dutch', 'eng'], cam, layers, years, rewind: { a: e('hook4', -2.5), b: e('hook4', 1), from: 1588, to: 1492 },
  labels, cards, ills, arrows, scenes,
  endTitle: 'ITS ENEMIES, OR ITS OWN BILLS?',
  sources: 'Sources: Encyclopaedia Britannica, Library of Congress, UNESCO World Heritage Centre, Royal Museums Greenwich, UK National Archives, Universitat Pompeu Fabra (Drelichman & Voth debt studies), Centro Virtual Cervantes. Borders simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
