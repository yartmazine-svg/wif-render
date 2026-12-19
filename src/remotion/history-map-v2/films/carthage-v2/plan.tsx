/** Film 7 — "Rome vs Carthage: The War for the Mediterranean" (814 → 146 BC). Plan for the MapFilm engine.
 * Ancient numbers are shown as "ancient estimates"; Cannae shows both Polybius and Livy; "salted earth" is shown as a myth. */
import React from 'react';
import { Img, staticFile } from 'remotion';
import geoRaw from '../../../../../deliverables/carthage-v2/assets/geo.json';
import timeline from '../../../../../deliverables/carthage-v2/assets/timeline.json';
import { type Ctx, type LL, type Side, battle, castle, char, fleet, lin, march, ramp, setGS, win } from '../../lib';
import { INK, PAPER, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';

setGS(1.6);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { rome: '#b0222f', carth: '#6a3d8f', numid: '#c4881e', mor: '#1f7a4c', greek: '#2f5f9e', gaul: '#5a7a3a', accent: '#6a3d8f', neutral: '#9b8a6a' };
const P = {
  carthage: [10.32, 36.85], tunis: [10.18, 36.8], rome: [12.5, 41.9], tyre: [35.2, 33.27], messana: [15.55, 38.19], mylae: [15.24, 38.22], aegates: [12.3, 37.97], gibraltar: [-5.6, 36.0],
  lixus: [-6.12, 35.2], hannoEnd: [-11, 27.5], cartagena: [-0.98, 37.6], saguntum: [-0.27, 39.68], ebro: [0.8, 40.7], pyrenees: [1.5, 42.5], rhone: [4.7, 43.9], alps: [6.9, 45.2],
  trebia: [9.6, 45.0], trasimene: [12.1, 43.15], cannae: [16.13, 41.3], capua: [14.25, 41.08], syracuse: [15.29, 37.07], metaurus: [12.9, 43.7], zama: [9.3, 36.3], cirta: [6.6, 36.36],
  libyssa: [29.4, 40.8], sardinia: [9, 40], spainMines: [-4, 38.2], sicily: [14.2, 37.5], ephesus: [27.3, 37.9],
} satisfies Record<string, LL>;

const legion = (n = 6): Side => ({ kit: 'legion', color: COL.rome, n, weapons: ['spear', 'sword'], shield: 'scutum', banner: true });
const punic = (n = 6): Side => ({ kit: 'punic', color: COL.carth, n, weapons: ['spear', 'sword'], shield: 'round', banner: true });
const eles = (n = 4): Side => ({ kit: 'punic', color: COL.carth, n, weapons: ['spear'], elephant: true });
const numid = (n = 5, color: string = COL.numid): Side => ({ kit: 'numidian', color, n, weapons: ['spear'], horse: true, shield: 'round' });
const gauls = (n = 6): Side => ({ kit: 'chief', color: COL.gaul, n, weapons: ['sword', 'spear'], shield: 'round', banner: true });

const cam: Plan['cam'] = [
  [0, 15.0, 41.8, 1.4], [s('hook2', 0), 16.13, 41.3, 2.2], [s('hook2', 1), 16.13, 41.3, 3.4], [s('hook3', 1), 12, 39, 0.9], [s('hook3', 7), 6, 42, 0.9], [s('hook4', 1), 12, 38, 0.75], [s('hook4', 9), 12, 37, 0.66],
  [s('shores1', 1), 22, 36, 0.55], [s('shores1b', 1), 10.32, 36.85, 4.2], [s('shores2', 1), 4, 38, 0.8], [s('shores2b', 1), 10.32, 36.85, 4.6], [s('shores3', 1), -4, 33, 0.95], [s('shores4', 1), -6, 34.4, 2.2],
  [s('shores5', 1), 12, 40, 0.9],
  [s('sicily1', 1), 14.2, 37.8, 2.0], [s('sicily2', 1), 12.5, 39.5, 1.2], [s('sicily3', 1), 15, 38.4, 2.6], [s('sicily4', 1), 15.3, 38.3, 2.6], [s('sicily5', 1), 11, 37.4, 1.8], [s('sicily6', 1), 12.4, 38, 2.4],
  [s('sicily7', 1), 10, 39, 1.1],
  [s('barca1', 1), 4, 38.5, 0.9], [s('barca2', 1), -3.5, 38.5, 1.6], [s('barca3', 1), -1, 37.8, 2.6], [s('barca4', 1), -1, 40, 1.5],
  [s('sagunt1', 1), -0.3, 39.6, 2.8], [s('sagunt2', 1), 10.32, 37, 2.4], [s('sagunt3', 2), 10.32, 37, 2.8], [s('sagunt4', 1), 5, 39, 0.8],
  [s('alps1', 1), -1, 40, 1.1], [s('alps2', 1), 3, 43, 1.5], [s('alps2', 7), 4.7, 43.9, 2.6], [s('alps3', 1), 6.9, 45.2, 2.4], [s('alps4', 1), 6.9, 45.2, 1.8], [s('alps5', 1), 9, 45, 1.5],
  [s('trebia1', 1), 9.6, 45.0, 2.8], [s('trebia2b', 1), 11, 44, 1.6], [s('trasimene1', 1), 12.1, 43.15, 3.2], [s('fabius1', 1), 13.5, 42, 1.6], [s('fabius2', 1), 14.5, 42, 1.4],
  [s('cannae1', 1), 16.13, 41.3, 2.4], [s('cannae2', 0), 16.13, 41.3, 3.0], [s('cannae5', 1), 16.13, 41.3, 2.2], [s('cannae6', 1), 14.5, 41.6, 1.5],
  [s('hold1', 1), 13, 42, 1.2], [s('hold2', 1), 14.5, 41.5, 1.5], [s('hold2b', 1), 13.3, 41.5, 2.4], [s('hold3', 1), 4, 40, 0.9], [s('hold3b', 1), 15.29, 37.07, 3.0], [s('hold4', 1), -0.98, 37.6, 3.0],
  [s('hold5', 1), 9, 44, 1.2], [s('hold6', 1), 15, 41, 1.8],
  [s('numidia1', 1), 3, 35, 1.0], [s('numidia2', 1), 5, 35.5, 1.4], [s('numidia3', 1), 12, 38.5, 1.0], [s('zama1', 1), 9.3, 36.3, 3.0], [s('zama4', 1), 8, 38, 0.8],
  [s('end1', 1), 20, 38, 0.6], [s('end1', 6), 29.4, 40.8, 2.4], [s('end2', 1), 11, 39, 1.0], [s('end3', 1), 10, 36.5, 2.2], [s('end4', 1), 10.32, 36.85, 4.2], [s('end6', 1), 12, 38, 0.8],
  [s('why1', 1), 12, 38, 0.68], [s('why2', 0), 13, 41.5, 1.4], [s('why3', 0), 13, 42, 1.1], [s('why4', 0), 12, 38, 0.75], [s('why5', 0), 9.3, 36.3, 1.8],
  [s('fin1', 1), 10.32, 36.85, 4.0], [s('fin2', 1), 12, 38, 0.66], [T, 12, 38, 0.67],
];

const layers: Layer[] = [
  { g: G('phoenicia'), role: 'carth', from: s('shores1', 1), to: e('shores1b', 0), reveal: P.tyre, rd: 2 },
  { g: G('carthage264'), role: 'carth', from: s('hook3', 2), to: e('hook4', 0), reveal: P.carthage, rd: 6 },
  { g: G('carthage264'), role: 'carth', from: s('shores2', 0), to: e('sicily6', 0), reveal: P.carthage, rd: 8 },
  { g: G('carthage201'), role: 'carth', from: e('sicily6', 0), to: s('barca2', 1) },
  { g: G('carthage218'), role: 'carth', from: s('barca2', 1), to: e('hold4', 0), reveal: P.cartagena, rd: 4 },
  { g: G('carthage201'), role: 'carth', from: e('hold4', 0), to: s('end5', 4) },
  { g: G('peninsula'), role: 'rome', from: s('hook1', 1), to: e('hook4', 0), reveal: P.rome, rd: 6 },
  { g: G('rome264'), role: 'rome', from: s('shores5', 1), to: e('sicily6', 0), reveal: P.rome, rd: 6 },
  { g: G('rome241'), role: 'rome', from: e('sicily6', 0), to: s('sicily7', 3), reveal: P.sicily, rd: 3 },
  { g: G('rome237'), role: 'rome', from: s('sicily7', 3), to: e('hold4', 0), reveal: P.sardinia, rd: 3 },
  { g: G('rome201'), role: 'rome', from: e('hold4', 0), to: END, reveal: P.cartagena, rd: 6 },
  { g: G('africaProv'), role: 'rome', from: s('end6', 1), to: END, reveal: P.carthage, rd: 3 },
  { g: G('southOfEbro'), role: 'carth', from: s('barca4', 3), to: e('barca4', 0), hatch: true },
  { g: G('cisalpine'), role: 'gaul', from: s('alps5', 4), to: e('trasimene2', 0), hatch: true },
  { g: G('gaul'), role: 'gaul', from: s('alps2', 1), to: e('alps3', 0), hatch: true },
  { g: G('numidia'), role: 'numid', from: s('numidia1', 1), to: e('end6', 0), reveal: P.cirta, rd: 4 },
  { g: geo.morocco as MP, role: 'mor', from: s('shores3', 4), to: e('shores4', 0), reveal: P.lixus, rd: 4 },
  { g: G('bithynia'), role: 'numid', from: s('end1', 6), to: e('end1', 0), hatch: true },
  { g: G('greece'), role: 'greek', from: s('hold3b', 1), to: e('hold3b', 0), hatch: true },
];

const years: [number, string][] = [
  [0, '216 BC'], [s('shores1'), '814 BC'], [s('shores2'), '600s – 300s BC'], [s('shores5'), '260s BC'], [s('sicily1'), '264 BC'], [s('sicily4'), '260 BC'], [s('sicily5'), '255 BC'], [s('sicily6'), '241 BC'],
  [s('sicily7'), '241 – 237 BC'], [s('barca1'), '237 BC'], [s('barca3'), 'c. 227 BC'], [s('barca4'), '221 BC'], [s('sagunt1'), '219 BC'], [s('alps1'), '218 BC'], [s('trasimene1'), '217 BC'],
  [s('cannae1'), '216 BC'], [s('hold2b'), '211 BC'], [s('hold3b'), '212 BC'], [s('hold4'), '209 BC'], [s('hold5'), '207 BC'], [s('numidia3'), '204 BC'], [s('zama1'), '202 BC'], [s('end1'), 'c. 183 BC'],
  [s('end3'), '149 BC'], [s('end4'), '146 BC'], [s('fin1'), 'TODAY'],
];

const labels: Label[] = [
  { k: 'tag', ll: P.cannae, text: 'CANNAE', a: 0.8, b: e('hook2') }, { k: 'big', ll: [12.6, 42.6], text: 'ROME', a: s('hook1', 3), b: e('hook2'), size: 40, color: COL.rome },
  { k: 'big', ll: [9.6, 34.2], text: 'CARTHAGE', a: s('hook3', 3), b: e('hook4'), size: 44, color: COL.carth },
  { k: 'tag', ll: P.tyre, text: 'TYRE', a: s('shores1', 2), b: e('shores1b') }, { k: 'tag', ll: P.carthage, text: 'CARTHAGE', a: s('shores1b', 1), b: e('shores2b') },
  { k: 'note', ll: [10.3, 36.4], text: 'TODAY: TUNIS, TUNISIA', a: s('shores1b', 4), b: e('shores1b') },
  { k: 'tag', ll: P.gibraltar, text: 'STRAIT OF GIBRALTAR', a: s('shores3', 2), b: e('shores3') }, { k: 'tag', ll: P.lixus, text: 'LIXUS · LARACHE', a: s('shores4', 1), b: e('shores4') },
  { k: 'big', ll: [-7, 31.5], text: 'MOROCCO', a: s('shores3', 5), b: e('shores4'), size: 34, color: COL.mor },
  { k: 'big', ll: [14.2, 36.6], text: 'SICILY', a: s('shores5', 5), b: e('sicily2'), size: 36, color: INK },
  { k: 'tag', ll: P.messana, text: 'MESSANA', a: s('sicily1', 1), b: e('sicily1') }, { k: 'tag', ll: P.mylae, text: 'MYLAE', a: s('sicily4', 1), b: e('sicily4') },
  { k: 'tag', ll: P.tunis, text: 'TUNIS', a: s('sicily5', 2), b: e('sicily5') }, { k: 'tag', ll: P.aegates, text: 'AEGATES ISLANDS', a: s('sicily6', 1), b: e('sicily6') },
  { k: 'tag', ll: [9, 40.3], text: 'SARDINIA', a: s('sicily7', 3), b: e('sicily7') }, { k: 'tag', ll: [9.1, 42.2], text: 'CORSICA', a: s('sicily7', 3), b: e('sicily7') },
  { k: 'big', ll: [-4, 40], text: 'SPAIN', a: s('barca1', 2), b: e('barca2'), size: 40, color: COL.carth }, { k: 'note', ll: P.spainMines, text: 'SILVER MINES', a: s('barca1', 4), b: e('barca2') },
  { k: 'tag', ll: P.cartagena, text: 'NEW CARTHAGE · CARTAGENA', a: s('barca3', 1), b: e('barca4') }, { k: 'tag', ll: P.ebro, text: 'EBRO RIVER', a: s('barca4', 1), b: e('sagunt1') },
  { k: 'tag', ll: P.saguntum, text: 'SAGUNTUM', a: s('sagunt1', 0.5), b: e('sagunt1') },
  { k: 'tag', ll: P.pyrenees, text: 'PYRENEES', a: s('alps2', 1), b: s('alps2', 6) }, { k: 'tag', ll: P.rhone, text: 'RHÔNE', a: s('alps2', 5), b: e('alps2') },
  { k: 'big', ll: [7.5, 46.3], text: 'THE ALPS', a: s('alps3', 1), b: e('alps4'), size: 44, color: INK }, { k: 'note', ll: [6.9, 44.5], text: 'EXACT PASS: UNKNOWN', a: s('alps4', 2), b: e('alps4') },
  { k: 'tag', ll: P.trebia, text: 'TREBIA', a: s('trebia1', 1), b: e('trebia2b') }, { k: 'tag', ll: P.trasimene, text: 'LAKE TRASIMENE', a: s('trasimene1', 1), b: e('trasimene2') },
  { k: 'tag', ll: P.cannae, text: 'CANNAE', a: s('cannae1', 1), b: e('cannae1') }, { k: 'tag', ll: P.capua, text: 'CAPUA', a: s('hold2', 1), b: e('hold2b') }, { k: 'tag', ll: P.rome, text: 'ROME', a: s('hold2b', 1), b: e('hold2b') },
  { k: 'tag', ll: P.syracuse, text: 'SYRACUSE', a: s('hold3b', 1), b: e('hold3b') }, { k: 'tag', ll: P.cartagena, text: 'NEW CARTHAGE', a: s('hold4', 1), b: e('hold4') },
  { k: 'tag', ll: P.metaurus, text: 'METAURUS', a: s('hold5', 4), b: e('hold5') },
  { k: 'big', ll: [3, 34], text: 'NUMIDIA', a: s('numidia1', 2), b: e('numidia2'), size: 40, color: COL.numid }, { k: 'tag', ll: P.zama, text: 'ZAMA', a: s('zama1', 1), b: e('zama4') },
  { k: 'tag', ll: P.libyssa, text: 'BITHYNIA', a: s('end1', 7), b: e('end1') }, { k: 'tag', ll: P.carthage, text: 'CARTHAGE', a: s('end3', 1), b: e('end5') },
  { k: 'big', ll: [9.9, 35.9], text: 'PROVINCE OF AFRICA', a: s('end6', 2), b: e('end6'), size: 34, color: COL.rome },
  { k: 'note', ll: [10.3, 35.3], text: 'UNESCO WORLD HERITAGE SITE', a: s('fin1', 3), b: e('fin1') },
];

const cards: CardDef[] = [
  { img: 'img/hannibal.jpg', name: 'Hannibal Barca', dates: '247 – c. 183 BC · 19th-century illustration', a: s('hook4', 0.5), b: s('hook4', 6) },
  { img: 'img/scipio.jpg', name: 'Scipio Africanus', dates: '236 – 183 BC', a: s('hold3', 2), b: e('hold3') },
  { img: 'img/hannibalbust.jpg', name: 'Hannibal', dates: 'bust traditionally said to show him', a: s('end1', 1), b: s('end1', 6) },
];
const ills: IllDef[] = [
  { img: 'ill/harbour.png', a: s('shores2b', 6), d: 5.5 }, { img: 'ill/corvus.png', a: s('sicily3', 6), d: 5 }, { img: 'ill/alps.png', a: s('alps3', 5), d: 5.5 },
  { img: 'ill/cannae.png', a: s('cannae5', 1), d: 5.5 }, { img: 'ill/zama.png', a: s('zama3', 5), d: 5 }, { img: 'ill/burning.png', a: s('end5', 1), d: 5 },
];
const arrows: ArrowDef[] = [
  { from: P.tyre, to: P.carthage, a: s('shores1', 3), d: 4, bend: 0.12, hold: 6, color: COL.carth },
  { from: P.carthage, to: P.gibraltar, a: s('shores3', 1), d: 3, bend: -0.08, hold: 10, color: COL.carth }, { from: P.gibraltar, to: P.hannoEnd, a: s('shores3', 4), d: 4, bend: 0.12, hold: 8, color: COL.carth },
  { from: P.rome, to: P.messana, a: s('sicily1', 2), d: 2.5, bend: -0.1, hold: 6, color: COL.rome }, { from: P.carthage, to: [13, 37.6], a: s('sicily1', 3), d: 2.5, bend: 0.1, hold: 6, color: COL.carth },
  { from: P.sicily, to: P.tunis, a: s('sicily5', 1), d: 3, bend: 0.15, hold: 6, color: COL.rome },
  { from: P.rome, to: [9, 40.6], a: s('sicily7', 3), d: 2.5, bend: -0.15, hold: 6, color: COL.rome },
  { from: P.carthage, to: P.spainMines, a: s('barca1', 1), d: 3.5, bend: 0.12, hold: 8, color: COL.carth },
  { from: P.cartagena, to: P.saguntum, a: s('sagunt1', 1), d: 2.5, bend: 0.1, hold: 8, color: COL.carth },
  { from: P.rome, to: P.carthage, a: s('sagunt2', 0.5), d: 3, bend: 0.15, hold: 6, color: COL.rome },
  { from: P.rome, to: P.cartagena, a: s('sagunt4', 1), d: 3.5, bend: 0.15, hold: 6, color: COL.rome }, { from: [11, 38], to: P.carthage, a: s('sagunt4', 2), d: 2.5, bend: -0.1, hold: 5, color: COL.rome },
  { from: P.cartagena, to: P.pyrenees, a: s('alps1', 2), d: 3, bend: -0.12, hold: 20, color: COL.carth }, { from: P.pyrenees, to: P.rhone, a: s('alps2', 1), d: 3, bend: 0.1, hold: 18, color: COL.carth },
  { from: P.rhone, to: P.alps, a: s('alps3', 1), d: 3, bend: -0.1, hold: 14, color: COL.carth }, { from: P.alps, to: [8.4, 45.2], a: s('alps4', 6), d: 2.5, bend: 0.1, hold: 10, color: COL.carth },
  { from: P.trebia, to: P.trasimene, a: s('trasimene1', 0.5), d: 3, bend: 0.12, hold: 5, color: COL.carth }, { from: P.trasimene, to: P.cannae, a: s('fabius2', 4), d: 3, bend: 0.12, hold: 6, color: COL.carth },
  { from: P.cannae, to: P.rome, a: s('cannae6', 2), d: 3, bend: -0.12, hold: 6, color: '#555' },
  { from: P.capua, to: P.rome, a: s('hold2b', 1), d: 2.5, bend: 0.1, hold: 6, color: COL.carth },
  { from: P.rome, to: P.cartagena, a: s('hold3', 3), d: 4, bend: 0.12, hold: 6, color: COL.rome },
  { from: P.cartagena, to: P.pyrenees, a: s('hold5', 1), d: 2.5, bend: -0.1, hold: 6, color: COL.carth }, { from: P.pyrenees, to: P.metaurus, a: s('hold5', 3), d: 3, bend: 0.1, hold: 6, color: COL.carth },
  { from: P.sicily, to: [10, 37], a: s('numidia3', 1), d: 2.5, bend: -0.1, hold: 8, color: COL.rome }, { from: [16.3, 39.5], to: [10.5, 36.6], a: s('numidia3', 6), d: 3, bend: 0.12, hold: 6, color: COL.carth },
  { from: P.carthage, to: P.ephesus, a: s('end1', 2), d: 3.5, bend: -0.1, hold: 6, color: COL.carth }, { from: P.ephesus, to: P.libyssa, a: s('end1', 5), d: 2.5, bend: 0.1, hold: 5, color: COL.carth },
  { from: P.rome, to: P.carthage, a: s('end3', 0.5), d: 3, bend: 0.15, hold: 8, color: COL.rome },
];

const Big: React.FC<{ o: number; children: React.ReactNode; top?: number; size?: number; color?: string }> = ({ o, children, top = 150, size = 64, color = INK }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: o, fontFamily: "'Mont'", fontWeight: 900, fontStyle: 'italic', fontSize: size, color, textShadow: `0 0 16px ${PAPER}, 0 0 6px ${PAPER}`, zIndex: 6 }}>{children}</div>
);
const bigT = (x: Ctx, key: string, a: number, b: number, text: string, color: string = INK, size = 56, top = 140) => { const o = win(x.t, a, b); if (o > 0) x.html.push(<Big key={key} o={o} top={top} size={size} color={color}>{text}</Big>); };
const Snow: React.FC<{ t: number; o: number }> = ({ t, o }) => (o <= 0 ? null : (
  <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none', zIndex: 4 }}>{Array.from({ length: 90 }, (_, i) => { const x0 = (i * 211) % 1920, sp = 40 + (i % 7) * 12; return <circle key={i} cx={(x0 + Math.sin(t * 0.8 + i) * 30 + 1920) % 1920} cy={((i * 97) % 1080 + t * sp) % 1080} r={2 + (i % 3)} fill="#fff" opacity={0.85} />; })}</svg>
));

/** Panel diagram on a parchment card (screen space). */
const Panel: React.FC<{ o: number; title: string; children: React.ReactNode }> = ({ o, title, children }) => (
  <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: o, zIndex: 7, pointerEvents: 'none' }}>
    <rect x={460} y={200} width={1000} height={720} rx={18} fill="rgba(243,230,198,0.94)" stroke={INK} strokeWidth={5} />
    <text x={960} y={262} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontStyle="italic" fontSize={40} fill={INK}>{title}</text>
    {children}
  </svg>
);
const unit = (k: string, x: number, y: number, w: number, h: number, fill: string, rot = 0) => <rect key={k} x={x - w / 2} y={y - h / 2} width={w} height={h} fill={fill} stroke={INK} strokeWidth={3} transform={`rotate(${rot},${x},${y})`} />;
const tag = (k: string, x: number, y: number, text: string, color: string = INK, size = 22) => <text key={k} x={x} y={y} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={size} fill={color} stroke={PAPER} strokeWidth={5} paintOrder="stroke">{text}</text>;

/** Cannae: crescent → concave → double envelopment. */
function cannaeDiagram(x: Ctx) {
  const t = x.t; const o = win(t, s('cannae2', 0.5), e('cannae4', 0.6)); if (o <= 0) return;
  const p3 = ramp(t, s('cannae3', 0.5), 5), p4 = ramp(t, s('cannae4', 0.5), 5);
  const romY = 420 + p3 * 130; const bulge = 470 - 0 + p3 * 300; // crescent control point
  const els: React.ReactNode[] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) els.push(unit(`r${r}${c}`, 720 + c * 60, romY - r * 34, 46, 24, COL.rome));
  els.push(tag('rt', 960, romY + 48, 'ROMANS', COL.rome, 26));
  els.push(<path key="cres" d={`M640,${600 + p3 * 40} Q960,${bulge + 80} 1280,${600 + p3 * 40}`} stroke={COL.gaul} strokeWidth={30} fill="none" strokeLinecap="round" />);
  els.push(tag('ct', 960, 620 + p3 * 170, 'WEAK CENTRE · GAULS & SPANIARDS', COL.gaul, 22));
  const wl: [number, number] = [580 + p4 * 70, 620 - p4 * 220], wr: [number, number] = [1340 - p4 * 70, 620 - p4 * 220];
  els.push(unit('wl', wl[0], wl[1], 46, 130, COL.carth, p4 * -10), unit('wr', wr[0], wr[1], 46, 130, COL.carth, p4 * 10));
  els.push(tag('at', 960, 870, 'AFRICAN INFANTRY ON THE WINGS', COL.carth, 22));
  const cv = ramp(t, s('cannae4', 2), 4);
  const cl: [number, number] = [520 + cv * 330, 520 - cv * 220], cr: [number, number] = [1400 - cv * 330, 520 - cv * 220];
  els.push(<g key="cav">{[cl, cr].map(([cx, cy], i) => <g key={i}>{[0, 1, 2].map((j) => <circle key={j} cx={cx + j * 26 - 26} cy={cy} r={14} fill={COL.numid} stroke={INK} strokeWidth={3} />)}</g>)}</g>);
  if (p4 > 0.8) els.push(<circle key="ring" cx={960} cy={romY - 50} r={300} fill="none" stroke={COL.carth} strokeWidth={8} strokeDasharray="20 12" opacity={ramp(t, s('cannae4', 5), 1)} />);
  x.html.push(<Panel key="cannae" o={o} title={p4 > 0.3 ? 'SURROUNDED' : p3 > 0.3 ? 'THE CENTRE GIVES WAY…' : "HANNIBAL'S STRANGE LINE"}>{els}</Panel>);
}
/** Zama: lanes open, elephants pass through. */
function zamaDiagram(x: Ctx) {
  const t = x.t; const o = win(t, s('zama2', 0.5), e('zama2', 0.6)); if (o <= 0) return;
  const lanes = ramp(t, s('zama2', 1), 2), ep = ramp(t, s('zama2', 3), 5);
  const els: React.ReactNode[] = [];
  for (let c = 0; c < 5; c++) for (let r = 0; r < 3; r++) els.push(unit(`z${c}${r}`, 620 + c * 170 + (c - 2) * lanes * 20, 640 + r * 60, 90, 36, COL.rome));
  [0, 1, 2, 3].forEach((i) => { const lx = 705 + i * 170 + (i - 1.5) * lanes * 20; const ey = 340 + ep * 580; els.push(<g key={'e' + i} opacity={ep < 0.98 ? 1 : 0}><ellipse cx={lx} cy={ey} rx={28} ry={20} fill="#8a8a8a" stroke={INK} strokeWidth={3} /><path d={`M${lx},${ey + 18} q4,18 -6,26`} stroke={INK} strokeWidth={4} fill="none" /></g>); });
  els.push(tag('zl', 960, 330, 'ELEPHANTS', '#555', 26), tag('zr', 960, 860, 'ROMAN LINES · LANES LEFT OPEN', COL.rome, 24));
  x.html.push(<Panel key="zama" o={o} title="SCIPIO'S ANSWER">{els}</Panel>);
}
/** Carthage's two harbours (cothon) drawn at the city. */
function cothon(x: Ctx, a: number, b: number) {
  const o = win(x.t, a, b); if (o <= 0) return; const [cx, cy] = x.scr(P.carthage); const k = ramp(x.t, a, 1.5);
  x.svg.push(<g key="cothon" opacity={o} transform={`translate(${cx + 40},${cy + 80}) scale(${0.7 + 0.3 * k})`}>
    <rect x={-150} y={20} width={150} height={70} fill="#7fa6b8" stroke={INK} strokeWidth={4} />
    <circle cx={90} cy={-40} r={110} fill="#7fa6b8" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 36 }, (_, i) => { const an = (i / 36) * Math.PI * 2; return <line key={i} x1={90 + Math.cos(an) * 110} y1={-40 + Math.sin(an) * 110} x2={90 + Math.cos(an) * 90} y2={-40 + Math.sin(an) * 90} stroke={INK} strokeWidth={3} opacity={lin(x.t, a + 1 + i * 0.05, 0.3)} />; })}
    <circle cx={90} cy={-40} r={36} fill="#cdbd98" stroke={INK} strokeWidth={3} /><rect x={78} y={-58} width={24} height={20} fill="#e8d9b0" stroke={INK} strokeWidth={2} />
    <path d="M0,40 L18,10" stroke="#7fa6b8" strokeWidth={16} /><text x={-75} y={120} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={20} fill={INK}>TRADE PORT</text>
    <text x={90} y={100} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={20} fill={INK}>NAVY HARBOUR</text>
  </g>);
}

/** v2 hook: 0–4 s full-screen battle art + a huge dimensional "70,000" that counts up and slams, then a flash cut to the map. */
const GOLD = '#F2B134';
const dim = (c1: string, c2: string, n: number) => Array.from({ length: n }, (_, i) => `0 ${(i + 1) * 2}px 0 ${i < n / 2 ? c1 : c2}`).join(', ') + ', 0 30px 50px rgba(0,0,0,0.65)';
function hookIntro(x: Ctx) {
  const t = x.t; const end = e('hook1', 0.25); if (t > end + 0.5) return;
  const out = ramp(t, end, 0.4);
  const land = s('hook1', 0.55), cnt = ramp(t, s('hook1', -0.2), land - s('hook1', -0.2));
  const n = Math.round(70000 * cnt / 100) * 100;
  const slam = t > land ? Math.max(0, 1 - (t - land) / 0.35) : 0; const shake = slam * 14;
  const sx = Math.sin(t * 91) * shake, sy = Math.cos(t * 73) * shake;
  const l2 = ramp(t, s('hook1', 1.35), 0.4);
  x.html.push(<div key="hookIntro" style={{ position: 'absolute', inset: 0, zIndex: 25, overflow: 'hidden', opacity: 1 - out, background: '#140d06' }}>
    <div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px) scale(${1.16 - lin(t, 0, 4) * 0.1 + out * 0.15})` }}>
      <Img src={staticFile('ill/cannae.png')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.35) brightness(0.5) contrast(1.15)' }} />
    </div>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(20,13,6,0.15) 30%, rgba(20,13,6,0.85) 100%)' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', transform: `translate(${sx * 0.6}px,${sy * 0.6}px) scale(${0.82 + 0.18 * cnt + slam * 0.1})`, fontFamily: 'Mont', fontWeight: 900, fontStyle: 'italic', fontSize: 270, lineHeight: 1, color: GOLD, letterSpacing: -6, textShadow: dim('#c98a1e', '#8a5a12', 9) }}>{n.toLocaleString('en-US')}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center', opacity: l2, transform: `translateY(${(1 - l2) * 30}px)`, fontFamily: 'Mont', fontWeight: 900, fontStyle: 'italic', fontSize: 78, color: '#fff', letterSpacing: 2, textShadow: '0 6px 0 rgba(0,0,0,0.5), 0 0 30px rgba(0,0,0,0.6)' }}>ROMANS DEAD · <span style={{ color: GOLD }}>ONE AFTERNOON</span></div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', opacity: l2 * 0.9, fontFamily: 'Mont', fontWeight: 700, fontSize: 24, color: '#e9dcc0' }}>Cannae, 216 BC · Polybius, ancient estimate (Livy: ~48,000) · AI illustration</div>
    <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: Math.max(slam * 0.55, win(t, end - 0.12, end + 0.3, 0.15)) }} />
  </div>);
}
/** v2: rubber-stamp word that slams onto the screen. */
function stamp(x: Ctx, key: string, a: number, b: number, text: string, color: string) {
  const o = win(x.t, a, b, 0.2); if (o <= 0) return; const k = ramp(x.t, a, 0.22);
  x.html.push(<div key={key} style={{ position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', opacity: o, zIndex: 12 }}>
    <div style={{ transform: `rotate(-7deg) scale(${2.2 - 1.2 * k})`, border: `10px solid ${color}`, color, padding: '6px 40px', fontFamily: 'Mont', fontWeight: 900, fontSize: 130, letterSpacing: 4, background: 'rgba(243,230,198,0.85)', boxShadow: '0 12px 40px rgba(42,29,16,0.5)' }}>{text}</div></div>);
}

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  // HOOK (v2: cold-open number slam before the map)
  hookIntro(x);
  march(x, { from: [15.4, 41.6], to: [16.0, 41.35], a: s('hook1', 1), b: e('hook1', -1), side: legion(10), K: 1.2, show: [s('hook1', 0.5), e('hook1', 0.4)] });
  battle(x, { at: P.cannae, from: s('hook2', 0.5), to: e('hook2', 0.4), clash: s('hook2', 1.5), decide: s('hook2', 5), a: punic(8), b: legion(10), winner: 'a', K: 1.25, dy: 120 });
  { const o = win(t, s('hook2', 4), e('hook2', 0.3)); if (o > 0) x.html.push(<div key="toll" style={{ position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center', gap: 30, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {[['POLYBIUS', '~70,000'], ['LIVY', '~48,000']].map(([w, n]) => <div key={w} style={{ background: PAPER, border: `4px solid ${INK}`, padding: '10px 26px', textAlign: 'center' }}><div style={{ fontSize: 24, color: INK }}>{w}</div><div style={{ fontSize: 56, color: c.rome }}>{n}</div><div style={{ fontSize: 18, color: INK }}>ROMAN DEAD · ANCIENT ESTIMATE</div></div>)}</div>); }
  march(x, { from: [5, 44.6], to: [8.5, 45.2], a: s('hook3', 6), b: e('hook3'), side: eles(4), K: 1.1, show: [s('hook3', 5.5), e('hook3', 0.4)] });
  char(x, { at: P.carthage, from: s('hook4', 6), to: e('hook4', 0.4), kit: 'punic', color: c.carth, name: 'CARTHAGE BURNED', weapon: 'none', s: 0.01, dy: 0 });
  castle(x, { kind: 'theodosian', at: P.carthage, from: s('hook4', 4), to: e('hook4', 0.4), s: 0.6, dy: 30, flag: c.carth, damage: (tt) => lin(tt, s('hook4', 6), 3) * 0.8 });
  castle(x, { kind: 'roman', at: P.rome, from: s('hook4', 4), to: e('hook4', 0.4), s: 0.6, dy: 30, flag: c.rome });
  stamp(x, 'notrome', s('hook4', 9.4), s('hook4', 11.2), 'NOT ROME.', c.rome);
  bigT(x, 'erased', s('hook4', 11), e('hook4', -2.6), 'HOW DID THAT HAPPEN?', INK, 56);

  // CH1 — shores
  fleet(x, { kind: 'galley', from: [33, 33.6], to: [11, 37.2], a: s('shores1', 3), b: e('shores1'), n: 3, flag: c.carth, K: 1.0, show: [s('shores1', 2.5), e('shores1', 0.4)] });
  char(x, { at: P.carthage, from: s('shores1b', 0.5), to: e('shores1b', 0.4), kit: 'civilian', color: c.carth, name: 'DIDO', sub: 'legend', s: 1.15, dx: -240, dy: 100 });
  { const o = win(t, s('shores1b', 3), e('shores1b', 0.4)); if (o > 0) { const [hx, hy] = x.scr(P.carthage); const p = ramp(t, s('shores1b', 4), 5); const L = 2 * Math.PI * 140;
    x.svg.push(<g key="hide" opacity={o}><path d={`M${hx - 40},${hy - 20} q30,-40 70,-10 q40,-10 30,40 q-10,40 -60,30 q-50,0 -40,-60 Z`} fill="#b08a5a" stroke={INK} strokeWidth={3} opacity={1 - p} />
      <circle cx={hx} cy={hy} r={140} fill="none" stroke="#8a5a35" strokeWidth={6} strokeDasharray={`${L * p} ${L}`} transform={`rotate(-90,${hx},${hy})`} /></g>); } }
  bigT(x, 'legend', s('shores1b', 9), e('shores1b', 0.3), 'A LEGEND · BUT THE CITY WAS REAL', INK, 46);
  { const o = win(t, s('shores2', 2), e('shores2', 0.4)); if (o > 0) x.html.push(<div key="goods" style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', gap: 16, opacity: o, zIndex: 6 }}>{['METALS', 'PURPLE DYE', 'WINE', 'GRAIN'].map((w, i) => <div key={w} style={{ opacity: ramp(t, s('shores2', 2 + i * 0.7), 0.4), background: i === 1 ? c.carth : PAPER, color: i === 1 ? PAPER : INK, border: `3px solid ${INK}`, padding: '8px 18px', fontFamily: 'Mont', fontWeight: 900, fontSize: 28 }}>{w}</div>)}</div>); }
  fleet(x, { kind: 'galley', from: [10.5, 37.2], to: [-0.5, 37.4], a: s('shores2', 3), b: e('shores2'), n: 2, flag: c.carth, K: 1.0, show: [s('shores2', 2.5), e('shores2', 0.4)] });
  fleet(x, { kind: 'galley', from: [10.5, 37.3], to: [8.4, 39.4], a: s('shores2', 4), b: e('shores2'), n: 1, flag: c.carth, K: 1.0, show: [s('shores2', 3.5), e('shores2', 0.4)] });
  cothon(x, s('shores2b', 0.5), s('shores2b', 6.5));
  fleet(x, { kind: 'galley', from: [-1, 36.4], to: [-9.8, 30], a: s('shores3', 4), b: e('shores3'), n: 2, flag: c.carth, K: 1.1, show: [s('shores3', 3.5), e('shores3', 0.4)] });
  char(x, { at: [-8, 31], from: s('shores3', 2), to: e('shores3', 0.4), kit: 'punic', color: c.carth, name: 'HANNO THE NAVIGATOR', sub: '"is said to have sailed"', beard: 'long', s: 1.05, dx: 230, dy: 0, face: -1 });
  castle(x, { kind: 'fort', at: P.lixus, from: s('shores4', 0.5), to: e('shores4', 0.4), s: 0.5, dy: 20, flag: c.carth });
  fleet(x, { kind: 'galley', from: [-5.4, 36.1], to: [-6.3, 35.3], a: s('shores4', 2), b: e('shores4'), n: 1, flag: c.carth, K: 1.2, show: [s('shores4', 1.5), e('shores4', 0.4)] });
  castle(x, { kind: 'roman', at: P.rome, from: s('shores5', 1), to: e('shores5', 0.4), s: 0.6, dy: 30, flag: c.rome });
  march(x, { from: [12.8, 42.5], to: [14.8, 41], a: s('shores5', 2), b: s('shores5', 7), side: legion(6), K: 1.0, show: [s('shores5', 1.5), e('shores5', 0.4)] });
  fleet(x, { kind: 'galley', from: [10.6, 37.4], to: [12.4, 37.9], a: s('shores5', 6), b: e('shores5'), n: 3, flag: c.carth, K: 1.0, show: [s('shores5', 5.5), e('shores5', 0.4)] });
  bigT(x, 'armynavy', s('shores5', 7), e('shores5', 0.3), 'ROME: AN ARMY · CARTHAGE: A NAVY', INK, 50);

  // CH2 — First Punic War
  battle(x, { at: P.messana, from: s('sicily1', 2), to: e('sicily1', 0.4), clash: s('sicily1', 3), decide: 999, a: legion(6), b: punic(6), winner: 'a', K: 1.1, dy: 110 });
  bigT(x, 'punic', s('sicily1', 6), e('sicily1', 0.3), 'PUNIC = PHOENICIAN', c.carth, 48);
  { const o = win(t, s('sicily3', 1), e('sicily3', 0.4)); if (o > 0) { const n = Math.floor(ramp(t, s('sicily3', 1), 4) * 12); x.html.push(<div key="build" style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: o, zIndex: 6, fontFamily: 'Mont', fontWeight: 900, fontSize: 34, color: c.rome, textShadow: `0 0 10px ${PAPER}` }}>NEW ROMAN WARSHIPS {'⛵'.repeat(0)}{Array.from({ length: n }, () => '▮').join(' ')}</div>); } }
  { const o = win(t, s('sicily3', 6), e('sicily3', 0.4)); if (o > 0) { const [mx, my] = x.scr([15.3, 38.35]); const d = ramp(t, s('sicily3', 7), 1.5);
    x.svg.push(<g key="corvus" opacity={o} transform={`translate(${mx},${my}) scale(1.3)`}><line x1={-60} y1={0} x2={-60} y2={-90} stroke={INK} strokeWidth={6} /><g transform={`rotate(${-70 + d * 70},-60,-80)`}><rect x={-60} y={-86} width={130} height={14} fill="#8a5a35" stroke={INK} strokeWidth={3} /><path d="M70,-86 l14,7 l-14,7 Z" fill="#555" stroke={INK} strokeWidth={2} /></g><text x={0} y={40} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={22} fill={INK} stroke={PAPER} strokeWidth={5} paintOrder="stroke">CORVUS · "THE RAVEN"</text></g>); } }
  fleet(x, { kind: 'galley', from: [15.8, 38.6], to: [15.3, 38.3], a: s('sicily4', 1), b: s('sicily4', 4), n: 4, flag: c.rome, K: 1.1, show: [s('sicily4', 0.5), e('sicily4', 0.4)] });
  fleet(x, { kind: 'galley', from: [14.6, 38.5], to: [15.1, 38.3], a: s('sicily4', 1), b: s('sicily4', 4), n: 4, flag: c.carth, K: 1.1, fire: true, show: [s('sicily4', 0.5), e('sicily4', 0.4)] });
  battle(x, { at: P.tunis, from: s('sicily5', 2), to: s('sicily5', 8), clash: s('sicily5', 3), decide: s('sicily5', 5), a: { ...eles(4) }, b: legion(6), winner: 'a', K: 1.15, dy: 110 });
  fleet(x, { kind: 'galley', from: [13, 37], to: [14.5, 36.4], a: s('sicily5', 8), b: e('sicily5'), n: 4, flag: c.rome, K: 1.0, fire: true, show: [s('sicily5', 7.5), e('sicily5', 0.4)] });
  { const o = win(t, s('sicily5', 8), e('sicily5', 0.4)); if (o > 0) x.html.push(<svg key="storm" width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: o * 0.7, pointerEvents: 'none' }}>{Array.from({ length: 70 }, (_, i) => { const x0 = (i * 173) % 1920, y0 = ((i * 91) % 1080 + t * 600) % 1080; return <line key={i} x1={x0} y1={y0} x2={x0 - 14} y2={y0 + 34} stroke="#5a6a7a" strokeWidth={2.5} />; })}</svg>); }
  fleet(x, { kind: 'galley', from: [11.4, 38.4], to: [12.2, 38.0], a: s('sicily6', 1), b: s('sicily6', 4), n: 5, flag: c.rome, K: 1.1, show: [s('sicily6', 0.5), e('sicily6', 0.4)] });
  fleet(x, { kind: 'galley', from: [11.0, 37.6], to: [12.0, 37.9], a: s('sicily6', 1), b: s('sicily6', 4), n: 4, flag: c.carth, K: 1.1, fire: true, show: [s('sicily6', 0.5), e('sicily6', 0.4)] });
  bigT(x, 'peace241', s('sicily6', 7), e('sicily6', 0.3), 'CARTHAGE LOSES SICILY · PAYS A HUGE SUM', c.carth, 46);
  battle(x, { at: P.carthage, from: s('sicily7', 0.5), to: e('sicily7', 0.4), clash: s('sicily7', 1.5), decide: 999, a: gauls(6), b: punic(6), winner: 'a', K: 1.1, dy: 110 });
  bigT(x, 'merc', s('sicily7', 1), s('sicily7', 4), 'THE MERCENARIES REVOLT', INK, 46);

  // CH3 — Barca
  char(x, { at: P.carthage, from: s('barca1', 1), to: e('barca1', 0.4), kit: 'punic', color: c.carth, name: 'HAMILCAR BARCA', sub: 'never beaten in Sicily', beard: 'long', weapon: 'sword', s: 1.2, dx: 220, dy: 110, face: -1 });
  fleet(x, { kind: 'galley', from: [10, 37.2], to: [-1, 37.4], a: s('barca1', 2), b: e('barca1'), n: 3, flag: c.carth, K: 1.0, show: [s('barca1', 1.5), e('barca1', 0.4)] });
  char(x, { at: [-3.5, 38.5], from: s('barca2', 2), to: e('barca2', 0.4), kit: 'punic', color: c.carth, name: 'HAMILCAR', beard: 'long', s: 1.25, dx: -140, dy: 100 });
  char(x, { at: [-3.5, 38.5], from: s('barca2', 4), to: e('barca2', 0.4), kit: 'punic', color: '#8a5aa8', name: 'HANNIBAL', sub: 'a boy · the oath', beard: 'none', weapon: 'none', s: 0.85, dx: 60, dy: 120, face: -1 });
  { const o = win(t, s('barca2', 4), e('barca2', 0.4)); if (o > 0) { const [ax, ay] = x.scr([-3.5, 38.5]); x.svg.push(<g key="altar" opacity={o}><rect x={ax - 30} y={ay + 60} width={60} height={50} fill="#c9b48a" stroke={INK} strokeWidth={3} /><path d={`M${ax - 12},${ay + 60} q12,-${30 + Math.sin(t * 9) * 6} 24,0`} fill="#e0702a" stroke={INK} strokeWidth={2} /></g>); } }
  castle(x, { kind: 'fort', at: P.cartagena, from: s('barca3', 1), to: e('barca4', 0.4), s: 0.6, dy: 30, flag: c.carth });
  char(x, { at: P.cartagena, from: s('barca3', 2), to: e('barca3', 0.4), kit: 'punic', color: c.carth, name: 'HASDRUBAL THE FAIR', sub: "Hamilcar's son-in-law", beard: 'short', s: 1.1, dx: -230, dy: 110 });
  bigT(x, 'ebro', s('barca4', 2), s('barca4', 7), 'DO NOT CROSS THE EBRO', c.rome, 50);
  char(x, { at: P.cartagena, from: s('barca4', 8), to: e('barca4', 0.4), kit: 'punic', color: c.carth, name: 'HANNIBAL', sub: '26 years old', beard: 'short', weapon: 'sword', pose: 'cheer', s: 1.25, dx: 220, dy: 100, face: -1 });

  // CH4 — Saguntum
  castle(x, { kind: 'fort', at: P.saguntum, from: s('sagunt1', 0.5), to: e('sagunt1', 0.4), s: 0.6, dy: 30, flag: (tt) => (tt < s('sagunt1', 7) ? '#e8d9b0' : c.carth), damage: (tt) => lin(tt, s('sagunt1', 3), 4) * 0.6 });
  battle(x, { at: P.saguntum, from: s('sagunt1', 2), to: e('sagunt1', 0.4), clash: s('sagunt1', 3), decide: s('sagunt1', 7), a: punic(8), b: { kit: 'chief', color: '#8a7a5a', n: 5, weapons: ['spear'], shield: 'round' }, winner: 'a', K: 1.15, dy: 130 });
  char(x, { at: P.carthage, from: s('sagunt2', 1), to: e('sagunt3', 0.4), kit: 'legion', color: c.rome, name: 'ROMAN ENVOY', sub: 'a fold of his toga', coat: '#f0e9d6', weapon: 'none', pose: (tt) => (tt > s('sagunt2', 5) ? 'point' : 'stand'), s: 1.25, dx: -200, dy: 100 });
  char(x, { at: P.carthage, from: s('sagunt2', 2), to: e('sagunt3', 0.4), kit: 'punic', color: c.carth, name: 'CARTHAGE SENATE', beard: 'long', weapon: 'none', s: 1.15, dx: 200, dy: 110, face: -1 });
  bigT(x, 'peacewar', s('sagunt2', 6), e('sagunt2', 0.3), '"PEACE OR WAR? CHOOSE."', INK, 60);
  bigT(x, 'war', s('sagunt3', 3), e('sagunt3', 0.3), 'WAR · 218 BC', c.rome, 80);
  bigT(x, 'idea', s('sagunt4', 6), e('sagunt4', 0.3), 'HANNIBAL HAD ANOTHER IDEA', c.carth, 52);

  // CH5 — Alps
  march(x, { from: [-1.6, 38.6], to: [0.5, 41.4], a: s('alps1', 2), b: e('alps1'), side: punic(8), K: 1.1, show: [s('alps1', 1.5), e('alps1', 0.4)] });
  march(x, { from: [-1.2, 38.3], to: [0.8, 41.1], a: s('alps1', 3), b: e('alps1'), side: eles(4), K: 1.1, show: [s('alps1', 2.5), e('alps1', 0.4)] });
  { const o = win(t, s('alps1', 6), e('alps1', 0.3)); if (o > 0) x.html.push(<Big key="notsea" o={o} top={140} size={54}>NOT BY SEA · BY LAND</Big>); }
  { const o = win(t, s('alps2', 6), e('alps2', 0.4)); if (o > 0) { const [rx, ry] = x.scr(P.rhone); x.svg.push(<g key="raft" opacity={o}><rect x={rx - 130} y={ry + 10} width={260} height={40} fill="#8a6a3a" stroke={INK} strokeWidth={3} /><rect x={rx - 120} y={ry + 2} width={240} height={14} fill="#a88a5a" /></g>); } }
  march(x, { from: [4.0, 43.85], to: [5.2, 43.95], a: s('alps2', 6), b: e('alps2'), side: eles(4), K: 1.2, show: [s('alps2', 5.5), e('alps2', 0.4)] });
  { const o = win(t, s('alps2', 8), e('alps2', 0.3)); if (o > 0) x.html.push(<Big key="37" o={o} top={140} size={60} color={c.carth}>37 ELEPHANTS · POLYBIUS</Big>); }
  x.html.push(<Snow key="snow" t={t} o={win(t, s('alps3', 0.5), e('alps4', 0.4))} />);
  march(x, { from: [6.0, 44.8], to: [7.6, 45.3], a: s('alps3', 1), b: e('alps3'), side: eles(4), K: 1.15, show: [s('alps3', 0.5), e('alps3', 0.4)] });
  march(x, { from: [6.2, 44.6], to: [7.8, 45.1], a: s('alps3', 1), b: e('alps3'), side: punic(8), K: 1.15, show: [s('alps3', 0.5), e('alps3', 0.4)] });
  battle(x, { at: [7.2, 45.6], from: s('alps3', 4), to: e('alps3', 0.4), clash: 999, decide: 999, a: gauls(5), b: punic(0), winner: 'a', K: 1.0, dy: -60 });
  { const o = win(t, s('alps4', 1), e('alps4', 0.4)); if (o > 0) x.html.push(<div key="pass" style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: o, zIndex: 7 }}><span style={{ fontFamily: 'Mont', fontWeight: 900, fontSize: 90, color: c.carth, textShadow: `0 0 14px ${PAPER}` }}>?</span><div style={{ fontFamily: 'Mont', fontWeight: 900, fontSize: 34, color: INK, textShadow: `0 0 10px ${PAPER}` }}>WHICH PASS? NOBODY KNOWS FOR SURE</div></div>); }
  march(x, { from: [7.8, 45.2], to: [9.0, 45.1], a: s('alps5', 1), b: s('alps5', 5), side: punic(5), K: 1.1, show: [s('alps5', 0.5), e('alps5', 0.4)] });
  march(x, { from: [10.6, 45.8], to: [9.3, 45.2], a: s('alps5', 5), b: e('alps5'), side: gauls(6), K: 1.1, show: [s('alps5', 4.5), e('alps5', 0.4)] });

  // CH6 — Trebia, Trasimene, Fabius
  march(x, { from: [9.1, 44.8], to: [9.4, 44.85], a: s('trebia1', 1), b: s('trebia1', 4), side: { ...punic(4), color: '#8a5aa8' }, K: 1.0, show: [s('trebia1', 0.5), s('trebia2', 3)], endPose: 'stand' });
  march(x, { from: [10.2, 45.2], to: [9.75, 45.05], a: s('trebia1', 5), b: e('trebia1'), side: legion(8), K: 1.1, show: [s('trebia1', 4.5), e('trebia1', 0.4)] });
  battle(x, { at: P.trebia, from: s('trebia2', 0.5), to: e('trebia2', 0.4), clash: s('trebia2', 1.5), decide: s('trebia2', 4), a: punic(8), b: legion(8), winner: 'a', K: 1.2, dy: 120 });
  { const o = win(t, s('trebia2', 2.5), e('trebia2', 0.3)); if (o > 0) x.html.push(<Big key="mago" o={o} top={140} size={50} color={c.carth}>MAGO STRIKES FROM BEHIND</Big>); }
  { const o = win(t, s('trebia2b', 1), e('trebia2b', 0.4)); if (o > 0) { const n = Math.round(37 - ramp(t, s('trebia2b', 1), 4) * 36); x.html.push(<Big key="elecount" o={o} top={140} size={72} color={c.carth}>{n} {n === 1 ? 'ELEPHANT' : 'ELEPHANTS'}</Big>); } }
  char(x, { at: [11, 44], from: s('trebia2b', 6), to: e('trebia2b', 0.4), kit: 'punic', color: c.carth, name: 'HANNIBAL', sub: 'loses the sight of one eye', beard: 'short', s: 1.25, dx: 0, dy: 110 });
  { const o = win(t, s('trasimene1', 2), e('trasimene2', 0.4)); if (o > 0) x.html.push(<svg key="fog" width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: o * 0.55, pointerEvents: 'none' }}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(300 + i * 450 + t * 25) % 2200 - 140} cy={380 + i * 110} rx={460} ry={80} fill="#f3ead2" />)}</svg>); }
  march(x, { from: [11.85, 43.32], to: [12.25, 43.2], a: s('trasimene1', 3), b: e('trasimene1'), side: legion(10), K: 1.15, show: [s('trasimene1', 2.5), e('trasimene1', 0.4)] });
  battle(x, { at: P.trasimene, from: s('trasimene2', 0.5), to: e('trasimene2', 0.4), clash: s('trasimene2', 1.5), decide: s('trasimene2', 4), a: punic(9), b: legion(8), winner: 'a', K: 1.2, dy: -110 });
  char(x, { at: P.trasimene, from: s('trasimene2', 4), to: e('trasimene2', 0.4), kit: 'legion', color: c.rome, name: 'FLAMINIUS', sub: 'consul · killed', pose: 'fall', s: 1.1, dx: 230, dy: 130 });
  char(x, { at: [13.5, 42], from: s('fabius1', 2), to: e('fabius2', 0.4), kit: 'legion', color: c.rome, name: 'FABIUS MAXIMUS', sub: t > s('fabius2', 2) ? '"CUNCTATOR" · THE DELAYER' : 'do not fight · follow · wait', beard: 'short', coat: '#f0e9d6', s: 1.25, dx: -260, dy: 110 });
  march(x, { from: [13.0, 42.2], to: [14.6, 41.5], a: s('fabius1', 4), b: e('fabius1'), side: punic(6), K: 1.0, show: [s('fabius1', 3.5), e('fabius1', 0.4)] });
  march(x, { from: [12.6, 42.5], to: [14.0, 41.8], a: s('fabius1', 5), b: e('fabius1'), side: legion(5), K: 1.0, show: [s('fabius1', 4.5), e('fabius1', 0.4)] });

  // CH7 — Cannae
  march(x, { from: [15.6, 41.6], to: [16.05, 41.35], a: s('cannae1', 1), b: e('cannae1'), side: legion(12), K: 1.25, show: [s('cannae1', 0.5), e('cannae1', 0.4)] });
  bigT(x, 'largest', s('cannae1', 4), e('cannae1', 0.3), 'THE LARGEST ARMY IN ROME\'S HISTORY', c.rome, 48);
  cannaeDiagram(x);
  bigT(x, 'studied', s('cannae5', 7), e('cannae5', 0.3), 'STILL STUDIED BY GENERALS TODAY', INK, 50);
  char(x, { at: [14.5, 41.6], from: s('cannae6', 1), to: e('cannae6', 0.4), kit: 'numidian', color: c.numid, name: 'MAHARBAL', sub: '"march on Rome"', horse: true, weapon: 'spear', s: 1.15, dx: -240, dy: 100 });
  char(x, { at: [14.5, 41.6], from: s('cannae6', 3), to: e('cannae6', 0.4), kit: 'punic', color: c.carth, name: 'HANNIBAL', sub: 'did not', beard: 'short', s: 1.2, dx: 200, dy: 110, face: -1 });
  bigT(x, 'usevic', s('cannae6', 8), e('cannae6', 0.3), '"YOU KNOW HOW TO WIN A VICTORY, NOT HOW TO USE ONE"', INK, 40);

  // CH8 — Rome holds
  march(x, { from: [12.6, 42.4], to: [13.8, 41.8], a: s('hold1', 1), b: e('hold1'), side: legion(10), K: 1.1, show: [s('hold1', 0.5), e('hold1', 0.4)] });
  bigT(x, 'nopeace', s('hold1', 1), s('hold1', 5), 'NO PEACE', c.rome, 72);
  castle(x, { kind: 'roman', at: P.capua, from: s('hold2', 1), to: e('hold2b', 0.4), s: 0.5, dy: 30, flag: (tt) => (tt < s('hold2b', 7) ? c.carth : c.rome) });
  bigT(x, 'everybattle', s('hold2', 5), e('hold2', 0.3), 'WIN EVERY BATTLE · STILL NOT WIN THE WAR', INK, 46);
  castle(x, { kind: 'roman', at: P.rome, from: s('hold2b', 1), to: e('hold2b', 0.4), s: 0.65, dy: 30, flag: c.rome });
  march(x, { from: [13.8, 41.4], to: [12.75, 41.85], a: s('hold2b', 1), b: s('hold2b', 5), side: punic(6), K: 1.1, show: [s('hold2b', 0.5), e('hold2b', 0.4)] });
  bigT(x, 'gates', s('hold2b', 5), e('hold2b', -2), '"HANNIBAL AD PORTAS" · HANNIBAL AT THE GATES', c.carth, 44);
  char(x, { at: P.syracuse, from: s('hold3b', 2), to: e('hold3b', 0.4), kit: 'civilian', color: COL.greek, name: 'ARCHIMEDES', sub: 'killed when Syracuse fell, 212 BC', beard: 'long', s: 1.15, dx: 230, dy: 100, face: -1 });
  castle(x, { kind: 'fort', at: P.syracuse, from: s('hold3b', 1), to: e('hold3b', 0.4), s: 0.55, dy: 30, flag: (tt) => (tt < s('hold3b', 8) ? COL.greek : c.rome), damage: (tt) => lin(tt, s('hold3b', 6), 3) * 0.4 });
  char(x, { at: P.rome, from: s('hold3', 2), to: e('hold3', 0.4), kit: 'legion', color: c.rome, name: 'SCIPIO', sub: 'asks for Spain', s: 1.2, dx: 220, dy: 100, face: -1 });
  castle(x, { kind: 'fort', at: P.cartagena, from: s('hold4', 0.5), to: e('hold4', 0.4), s: 0.6, dy: 30, flag: (tt) => (tt < s('hold4', 9) ? c.carth : c.rome) });
  { const o = win(t, s('hold4', 4), e('hold4', 0.4)); if (o > 0) { const [lx, ly] = x.scr([-0.9, 37.62]); const tide = ramp(t, s('hold4', 4), 3); x.svg.push(<g key="lagoon" opacity={o}><ellipse cx={lx} cy={ly - 90} rx={170} ry={46} fill="#7fa6b8" opacity={1 - tide * 0.6} stroke={INK} strokeWidth={3} /><text x={lx} y={ly - 150} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={22} fill={INK} stroke={PAPER} strokeWidth={5} paintOrder="stroke">LOW TIDE</text></g>); } }
  march(x, { from: [-1.1, 37.75], to: [-0.98, 37.62], a: s('hold4', 6), b: e('hold4'), side: legion(6), K: 1.1, show: [s('hold4', 5.5), e('hold4', 0.4)] });
  march(x, { from: [3, 43], to: [8, 45], a: s('hold5', 2), b: s('hold5', 6), side: { ...punic(6), color: '#8a5aa8' }, K: 1.0, show: [s('hold5', 1.5), s('hold5', 7)] });
  battle(x, { at: P.metaurus, from: s('hold5', 6), to: e('hold5', 0.4), clash: s('hold5', 7), decide: s('hold5', 9), a: legion(8), b: { ...punic(6), color: '#8a5aa8' }, winner: 'a', K: 1.15, dy: 120 });
  char(x, { at: [15, 41], from: s('hold6', 1), to: e('hold6', 0.4), kit: 'punic', color: c.carth, name: 'HANNIBAL', sub: 'learns his brother is dead', beard: 'short', weapon: 'none', s: 1.25, dy: 110 });

  // CH9 — Numidia & Zama
  char(x, { at: [2, 35], from: s('numidia1', 3), to: e('numidia2', 0.4), kit: 'numidian', color: '#8a6a2a', name: 'SYPHAX', sub: t > s('numidia2', 4) ? 'defeated · captured' : 'Numidian king', horse: true, weapon: 'spear', s: 1.15, dx: -200, dy: 90, pose: (tt) => (tt > s('numidia2', 4) ? 'fall' : 'ride') });
  char(x, { at: [6.6, 35.5], from: s('numidia1', 4), to: e('numidia2', 0.4), kit: 'numidian', color: c.numid, name: 'MASINISSA', sub: t > s('numidia2', 1) ? 'joins Rome' : 'Numidian king', horse: true, weapon: 'spear', s: 1.15, dx: 160, dy: 90, face: -1 });
  battle(x, { at: [5, 36], from: s('numidia1', 6), to: e('numidia1', 0.4), clash: 999, decide: 999, a: numid(6), b: numid(0), winner: 'a', K: 1.0, dy: 60 });
  fleet(x, { kind: 'galley', from: [13.5, 37.6], to: [10.4, 37.1], a: s('numidia3', 1), b: s('numidia3', 5), n: 5, flag: c.rome, K: 1.0, show: [s('numidia3', 0.5), e('numidia3', 0.4)] });
  fleet(x, { kind: 'galley', from: [16.4, 39.4], to: [10.8, 36.8], a: s('numidia3', 6), b: e('numidia3'), n: 3, flag: c.carth, K: 1.0, show: [s('numidia3', 5.5), e('numidia3', 0.4)] });
  bigT(x, '15y', s('numidia3', 6), e('numidia3', 0.3), 'AFTER 15 YEARS IN ITALY, HANNIBAL GOES HOME', c.carth, 44);
  march(x, { from: [8.6, 36.3], to: [9.15, 36.3], a: s('zama1', 1), b: e('zama1'), side: eles(6), K: 1.2, show: [s('zama1', 0.5), e('zama1', 0.4)] });
  bigT(x, '80', s('zama1', 5), e('zama1', 0.3), '80 ELEPHANTS · ANCIENT WRITERS', c.carth, 50);
  zamaDiagram(x);
  battle(x, { at: P.zama, from: s('zama3', 0.5), to: e('zama3', 0.4), clash: s('zama3', 1.5), decide: s('zama3', 5), a: legion(8), b: punic(8), winner: 'a', K: 1.2, dy: 120 });
  march(x, { from: [10.1, 36.7], to: [9.6, 36.35], a: s('zama3', 4), b: e('zama3'), side: numid(6), K: 1.15, show: [s('zama3', 3.5), e('zama3', 0.4)] });
  bigT(x, 'reverse', s('zama3', 7), e('zama3', 0.3), 'CANNAE, IN REVERSE', c.rome, 60);
  char(x, { at: P.zama, from: s('zama4', 3), to: e('zama4', 0.4), kit: 'legion', color: c.rome, name: 'SCIPIO AFRICANUS', weapon: 'sword', pose: 'cheer', s: 1.2, dx: 0, dy: 110 });
  { const o = win(t, s('zama4', 1), e('zama4', 0.4)); if (o > 0) x.html.push(<div key="lost" style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', gap: 16, opacity: o, zIndex: 6 }}>{['SPAIN ✕', 'FLEET ✕', 'RIGHT TO MAKE WAR ✕'].map((w, i) => <div key={w} style={{ opacity: ramp(t, s('zama4', 1 + i * 0.8), 0.4), background: c.carth, color: PAPER, border: `3px solid ${INK}`, padding: '8px 18px', fontFamily: 'Mont', fontWeight: 900, fontSize: 28 }}>{w}</div>)}</div>); }

  // CH10 — the end
  char(x, { at: P.libyssa, from: s('end1', 7), to: e('end1', 0.4), kit: 'punic', color: c.carth, name: 'HANNIBAL', sub: 'takes poison · c. 183 BC', beard: 'short', weapon: 'none', pose: (tt) => (tt > s('end1', 10) ? 'fall' : 'stand'), s: 1.2, dy: 110 });
  char(x, { at: [12.5, 41.9], from: s('end2', 4), to: e('end2', 0.4), kit: 'civilian', color: c.rome, name: 'CATO THE ELDER', sub: 'senator', coat: '#f0e9d6', beard: 'none', pose: 'point', s: 1.2, dx: 220, dy: 100, face: -1 });
  bigT(x, 'delenda', s('end2', 6), e('end2', 0.3), '"CARTHAGE MUST BE DESTROYED"', c.rome, 58);
  battle(x, { at: [9.6, 36.6], from: s('end3', 2), to: s('end3', 6), clash: s('end3', 3), decide: 999, a: punic(5), b: numid(5), winner: 'a', K: 1.0, dy: 60 });
  { const o = win(t, s('end3', 6), e('end3', 0.3)); if (o > 0) x.html.push(<Big key="move" o={o} top={140} size={48} color={c.rome}>"LEAVE YOUR CITY · MOVE INLAND" — REFUSED</Big>); }
  castle(x, { kind: 'theodosian', at: P.carthage, from: s('end3', 1), to: e('end5', 0.4), s: 0.75, dy: 30, flag: (tt) => (tt < s('end5', 1) ? c.carth : c.rome), damage: (tt) => lin(tt, s('end4', 3), 10) * 0.95 });
  battle(x, { at: P.carthage, from: s('end4', 1), to: e('end4', 0.4), clash: s('end4', 2), decide: s('end4', 7), a: legion(10), b: punic(7), winner: 'a', K: 1.25, dy: 140 });
  char(x, { at: P.carthage, from: s('end4', 2), to: e('end4', 0.4), kit: 'legion', color: c.rome, name: 'SCIPIO AEMILIANUS', sub: 'adoptive grandson of Africanus', weapon: 'sword', s: 1.15, dx: -280, dy: 60 });
  fleet(x, { kind: 'galley', from: [10.5, 37.0], to: [10.4, 36.95], a: s('end5', 0), b: e('end5'), n: 3, flag: c.carth, K: 1.0, fire: true, show: [s('end5', 0), e('end5', 0.4)] });
  { const o = win(t, s('end5', 6), e('end5', 0.4)); if (o > 0) x.html.push(<div key="salt" style={{ position: 'absolute', right: 70, top: 150, opacity: o, transform: 'rotate(-6deg)', border: `5px solid ${c.rome}`, color: c.rome, padding: '10px 24px', fontFamily: 'Mont', fontWeight: 900, fontSize: 34, background: 'rgba(243,230,198,0.92)', zIndex: 8, textAlign: 'center' }}>"SALTED EARTH"<div style={{ fontSize: 22, color: INK }}>NO ANCIENT EVIDENCE · A LATER MYTH</div></div>); }
  bigT(x, 'africa', s('end6', 5), e('end6', 0.3), 'AFRICA · ONE PROVINCE → A WHOLE CONTINENT', c.rome, 44);

  // WHY
  { const o = win(t, s('why1', 0.5), e('why5', 1)); if (o > 0) { const reasons = ['ROME NEVER GAVE UP', 'ALLIES STAYED LOYAL', 'ROME RULED THE SEA', 'ROME LEARNED FROM ITS ENEMY']; const rT = [s('why2'), s('why3'), s('why4'), s('why5')];
    x.html.push(<div key="reasons" style={{ position: 'absolute', left: 50, top: 150, opacity: o, fontFamily: "'Mont'", display: 'flex', flexDirection: 'column', gap: 10, zIndex: 7 }}>
      <div style={{ fontWeight: 900, fontStyle: 'italic', fontSize: 40, color: INK, textShadow: `0 0 10px ${PAPER}` }}>HOW DID <span style={{ color: COL.rome }}>ROME</span> WIN?</div>
      {reasons.map((r, i) => { const on = ramp(t, rT[i]!, 0.5); const cur = t >= rT[i]! && (i === 3 || t < rT[i + 1]!); return (
        <div key={r} style={{ opacity: 0.25 + on * 0.75, transform: `translateX(${(1 - on) * -30}px)`, background: cur ? INK : 'rgba(243,230,198,0.92)', color: cur ? PAPER : INK, border: `2.5px solid ${INK}`, padding: '6px 16px', fontWeight: 900, fontSize: 28, width: 'fit-content' }}>{i + 1}. {r}</div>); })}
    </div>); } }
  march(x, { from: [12.6, 42.3], to: [14, 41.6], a: s('why2', 1), b: e('why2'), side: legion(10), K: 1.1, show: [s('why2', 0.5), e('why2', 0.4)] });
  fleet(x, { kind: 'galley', from: [12.5, 40], to: [9.5, 37.8], a: s('why4', 1), b: e('why4'), n: 5, flag: c.rome, K: 1.0, show: [s('why4', 0.5), e('why4', 0.4)] });
  march(x, { from: [10.0, 36.6], to: [9.45, 36.35], a: s('why5', 1), b: e('why5'), side: numid(6), K: 1.15, show: [s('why5', 0.5), e('why5', 0.4)] });
  // FIN
  castle(x, { kind: 'roman', at: P.carthage, from: s('fin1', 1), to: e('fin1', 0.4), s: 0.7, dy: 30, flag: c.rome, damage: () => 0.5 });
  cothon(x, s('fin1', 3), e('fin1', 0.4));
  char(x, { at: [12, 38], from: s('fin2', 0.5), to: T + 1, kit: 'punic', color: c.carth, name: 'HANNIBAL', sub: 'his name outlived his city', beard: 'short', s: 1.3, dx: 0, dy: 130 });
}

export const plan: Plan = {
  geo, timeline, colors: COL, hatchRoles: ['gaul'], cam, layers, years, rewind: { a: e('hook4', -3), b: e('hook4', 1), from: 216, to: 814, suffix: ' BC' },
  labels, cards, ills, arrows, scenes,
  endTitle: 'WHICH RIVALRY SHOULD WE MAP NEXT?',
  sources: 'Sources: Polybius, Livy, Appian (Perseus, Livius), Britannica, Dickinson College Commentaries, Stanford Alpine Archaeology Project, UNESCO. Ancient numbers are ancient estimates. Borders simplified.',
  cover: 'cover/cover.jpg',
};
