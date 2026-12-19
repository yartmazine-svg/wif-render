/** US batch film 4 — "How America Took the Southwest: The Alamo and the Mexican-American War" (1821 → 1853). Plan for MapFilm v2.1.
 * Facts: deliverables/texas/research (National Archives, State Dept Historian, US Army CMH, NPS, Texas State Library). Borders simplified.
 * New in this film: every army's road inks itself on the map (Santa Anna north, Houston's retreat, Taylor, Kearny, Scott),
 * the two rival borders (Nueces vs Rio Grande) are drawn as competing lines, battle pins stay behind. */
import React from 'react';
import geoRaw from '../../../../../deliverables/texas/assets/geo.json';
import timeline from '../../../../../deliverables/texas/assets/timeline.json';
import { type Ctx, type LL, type Side, battle, castle, char, fleet, march, setGS, win } from '../../lib';
import { INK, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, hookIntro, inkLine, panel, pinMark, recap, stamp } from '../../fx';

setGS(1.5);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { us: '#24508f', mex: '#2f7a4a', tex: '#b0222f', gain: '#d9a033', contest: '#c4622a', native: '#8a6a3a', oregon: '#6f7f4f', accent: '#d9a033', neutral: '#9b8a6a' };
const P = {
  mexcity: [-99.13, 19.43], sanantonio: [-98.49, 29.42], gonzales: [-97.45, 29.5], goliad: [-97.39, 28.67], sanjacinto: [-95.08, 29.75], brazos: [-96.15, 30.33], velasco: [-95.35, 28.95],
  washington: [-77.04, 38.9], corpus: [-97.4, 27.8], fortTexas: [-97.49, 25.92], matamoros: [-97.5, 25.87], thornton: [-97.75, 26.1], paloalto: [-97.48, 26.02], monterrey: [-100.31, 25.67],
  buenavista: [-101.05, 25.33], santafe: [-105.94, 35.69], sonoma: [-122.46, 38.29], monterey: [-121.89, 36.6], la: [-118.24, 34.05], veracruz: [-96.13, 19.17], cerrogordo: [-96.65, 19.45],
  puebla: [-98.2, 19.04], chapultepec: [-99.18, 19.42], sutter: [-120.89, 38.8], nashville: [-86.78, 36.16], sabine: [-93.8, 30.1], springfield: [-89.65, 39.8], austin: [-96.1, 29.8],
} satisfies Record<string, LL>;

// army roads (hand-traced, approximate)
const ROAD: Record<string, LL[]> = {
  santaAnna: [[-99.13, 19.43], [-100.98, 22.15], [-101.0, 25.42], [-101.42, 26.9], [-100.37, 28.3], [-98.49, 29.42]],
  houston: [[-97.45, 29.5], [-96.6, 29.75], [-96.1, 29.8], [-96.0, 30.1], [-95.6, 29.9], [-95.08, 29.75]],
  chase: [[-98.49, 29.42], [-97.45, 29.5], [-96.1, 29.65], [-95.5, 29.6], [-95.15, 29.72]],
  taylor1: [[-97.4, 27.8], [-97.6, 27.0], [-97.49, 25.95]],
  taylor2: [[-97.49, 25.92], [-98.3, 26.2], [-99.5, 26.2], [-100.31, 25.67], [-101.0, 25.42], [-101.05, 25.33]],
  kearny: [[-94.92, 39.35], [-98.5, 38.4], [-103.43, 38.04], [-105.94, 35.69], [-106.9, 34.0], [-109.5, 33.0], [-112.5, 33.0], [-114.6, 32.7], [-117.16, 32.72]],
  scottSea: [[-90.0, 28.4], [-94.0, 24.0], [-96.0, 19.4]],
  scott: [[-96.13, 19.17], [-96.65, 19.45], [-96.92, 19.53], [-97.24, 19.56], [-98.2, 19.04], [-98.9, 19.3], [-99.13, 19.43]],
  navy: [[-125, 34], [-122.6, 36.4], [-121.95, 36.6]],
  settlers: [[-90.5, 35.5], [-93.5, 32.5], [-96.1, 29.8]],
  scrape: [[-96.1, 29.8], [-94.8, 30.1], [-93.8, 30.1]],
  // borders: the line Texas claimed (Rio Grande) and the line Mexico held (Nueces)
  rioGrande: [[-97.15, 25.95], [-98.3, 26.2], [-99.1, 26.5], [-99.5, 27.5], [-100.5, 28.7], [-100.9, 29.36], [-101.6, 29.8], [-103.2, 29.0], [-104.4, 29.7], [-105.0, 30.6], [-106.45, 31.78], [-106.65, 33.0], [-106.8, 34.5], [-106.6, 35.6], [-106.0, 37.0], [-106.6, 37.8]],
  nuecesR: [[-97.4, 27.85], [-98.2, 28.3], [-99.0, 28.6], [-99.7, 29.2], [-100.3, 29.6]],
};
const TEX: Side = { kit: 'slouch', color: '#6b4a2a', n: 6, weapons: ['musket'], banner: true };
const MEX = (n = 6): Side => ({ kit: 'shako', color: COL.mex, n, weapons: ['musket'], banner: true });
const USA = (n = 6): Side => ({ kit: 'kepi', color: COL.us, n, weapons: ['musket'], banner: true });

const cam: Plan['cam'] = [
  [0, -104, 32, 0.55], [s('hook2', 0), -105, 31, 0.55], [s('hook2', 8), -110, 35, 0.7], [s('hook3', 1), -112, 36, 0.75], [s('hook3', 8), -100, 31, 0.6], [s('hook4', 1), -98.49, 29.5, 2.6], [s('hook4', 6), -95.2, 29.7, 2.6], [s('hook4', 11), -102, 31, 0.56],
  // CH1
  [s('mex1', 1), -104, 30, 0.5], [s('mex2', 1), -108, 32, 0.65], [s('mex2b', 1), -101, 33, 0.95], [s('mex3', 1), -97.5, 30, 1.5], [s('mex4', 1), -94, 31.5, 1.1], [s('mex5', 1), -99.13, 19.6, 2.0], [s('mex6', 1), -97, 30, 1.6],
  // CH2
  [s('rev1', 1), -99.13, 19.6, 2.0], [s('rev2', 1), -97.45, 29.5, 3.0], [s('rev3', 1), -98.2, 29.4, 2.4], [s('rev4', 1), -100.3, 24.5, 0.85],
  // CH3
  [s('alamo1', 1), -98.49, 29.42, 3.4], [s('alamo2', 1), -98.49, 29.42, 3.6], [s('alamo2b', 1), -92, 33, 1.0], [s('alamo3', 1), -98.49, 29.42, 3.2], [s('alamo4', 1), -98.0, 29.45, 2.6],
  [s('alamo5', 1), -96.15, 30.33, 3.0], [s('alamo6', 1), -98.49, 29.42, 3.6], [s('alamo7', 1), -98.49, 29.42, 3.0], [s('goliad1', 1), -97.39, 28.67, 3.2],
  // CH4
  [s('sj1', 1), -95.8, 29.9, 1.8], [s('sj1b', 1), -86.78, 34, 0.95], [s('sj2', 1), -96.2, 29.6, 2.0], [s('sj3', 1), -95.08, 29.75, 3.6], [s('sj4', 1), -95.08, 29.75, 3.2], [s('sj5', 1), -95.1, 29.78, 3.6], [s('sj6', 1), -95.35, 28.95, 3.0],
  // CH5
  [s('rep1', 1), -99, 31.5, 1.1], [s('rep2', 1), -98.49, 29.42, 2.6], [s('rep3', 1), -85, 35, 0.75], [s('rep4', 1), -92, 36, 0.62], [s('rep4b', 1), -77.04, 38.9, 2.4], [s('rep5', 1), -98.8, 27.6, 2.4],
  // CH6
  [s('war1', 1), -112, 33, 0.7], [s('war2', 1), -97.5, 26.8, 2.6], [s('war3', 1), -97.6, 26.0, 3.4], [s('war4', 1), -77.04, 38.9, 2.4], [s('war5', 1), -77.04, 38.9, 2.2],
  // CH7
  [s('camp1', 1), -98.8, 26.2, 1.7], [s('camp2', 1), -103, 36.5, 1.0], [s('camp3', 1), -120.5, 36, 1.3], [s('camp4', 1), -101.05, 25.4, 2.8], [s('camp5', 1), -94, 22, 0.95], [s('camp5b', 1), -96.13, 19.2, 2.8],
  [s('camp6', 1), -97.6, 19.3, 1.8], [s('camp7', 1), -99.18, 19.42, 4.0], [s('camp8', 1), -99.13, 19.43, 3.4],
  // CH8
  [s('peace1', 1), -99.12, 19.5, 3.4], [s('peace2', 1), -106, 32, 0.6], [s('peace3', 1), -120.89, 38.8, 3.0], [s('peace4', 1), -110, 33, 0.85], [s('peace5', 1), -110.5, 32.2, 2.2],
  // answer
  [s('ans1', 1), -98, 29, 1.2], [s('ans2', 1), -97, 27.5, 1.5], [s('ans3', 1), -100, 32, 0.6], [s('ans4', 1), -104, 31, 0.56],
  [s('end1', 1), -104, 31, 0.55], [s('end2', 1), -103, 32, 0.53], [T, -103, 32, 0.54],
];

const layers: Layer[] = [
  // hook (1848 view): US + the cession lighting up
  { g: G('usPre'), role: 'us', from: 0, to: END, reveal: P.washington, rd: 3 },
  { g: G('mexico'), role: 'mex', from: 0, to: END, reveal: P.mexcity, rd: 3 },
  { g: G('texasClaim'), role: 'us', from: s('hook1', 1), to: e('hook4', 0) },
  { g: G('cession'), role: 'gain', from: s('hook2', 3), to: e('hook4', 0), reveal: [-118, 37], rd: 3 },
  // 1821: Mexico's north
  { g: G('mexNorth'), role: 'mex', from: e('hook4', 0), to: s('peace2', 2) },
  { g: G('texasClaim'), role: 'mex', from: e('hook4', 0), to: s('alamo5', 2) },
  { g: G('oregon'), role: 'oregon', from: s('mex1', 2), to: END, hatch: true },
  { g: G('comanche'), role: 'native', from: s('mex2', 4), to: e('mex3', 0), hatch: true },
  { g: G('texas'), role: 'contest', from: s('rev2', 1), to: s('alamo5', 2), hatch: true },
  // 1836: the Republic of Texas (claim to the Rio Grande)
  { g: G('texas'), role: 'tex', from: s('alamo5', 2), to: s('sj6', 1), reveal: P.brazos, rd: 3 },
  { g: G('texasClaim'), role: 'tex', from: s('sj6', 1), to: s('rep4', 4), reveal: P.sanjacinto, rd: 4 },
  { g: G('texasClaim'), role: 'us', from: s('rep4', 4), to: END, reveal: P.washington, rd: 4 },
  { g: G('nueces'), role: 'contest', from: s('rep5', 2), to: s('peace1', 3), hatch: true },
  // 1846–47: occupied (hatched US over Mexican land)
  { g: G('mexNorth'), role: 'us', from: s('camp2', 3), to: s('peace2', 2), hatch: true },
  // 1848: the cession
  { g: G('cession'), role: 'gain', from: s('peace2', 2), to: s('peace4', 1), reveal: P.santafe, rd: 4 },
  { g: G('cession'), role: 'us', from: s('peace4', 1), to: END },
  { g: G('gadsden'), role: 'mex', from: s('peace2', 2), to: s('peace5', 2) },
  { g: G('gadsden'), role: 'gain', from: s('peace5', 2), to: END, reveal: [-110.9, 32.2], rd: 1.5 },
  { g: G('southStates'), role: 'contest', from: s('ans3', 7), to: e('ans3', 0), hatch: true },
];

const years: [number, string][] = [
  [0, '1848'], [s('mex1'), '1821'], [s('mex3'), '1820s'], [s('mex5'), '1829'], [s('mex6'), '1834'], [s('rev1'), '1835'], [s('rev2'), 'OCT 2, 1835'], [s('rev3'), 'DEC 1835'], [s('rev4'), 'WINTER 1836'],
  [s('alamo1'), 'FEB 23, 1836'], [s('alamo3'), 'FEB 24, 1836'], [s('alamo5'), 'MAR 2, 1836'], [s('alamo6'), 'MAR 6, 1836'], [s('goliad1'), 'MAR 27, 1836'], [s('sj1'), 'MARCH – APRIL 1836'],
  [s('sj3'), 'APR 21, 1836'], [s('sj5'), 'APR 22, 1836'], [s('sj6'), 'MAY 14, 1836'], [s('rep1'), '1836 – 1845'], [s('rep2'), '1842'], [s('rep4'), '1844'], [s('rep4b'), 'MAR 1, 1845'], [s('rep5'), 'DEC 1845'],
  [s('war1'), '1845'], [s('war2'), 'MARCH 1846'], [s('war3'), 'APR 25, 1846'], [s('war4'), 'MAY 13, 1846'], [s('war5'), 'DEC 1847'], [s('camp1'), 'MAY – SEPT 1846'], [s('camp2'), 'AUG 1846'],
  [s('camp3'), '1846 – 1847'], [s('camp4'), 'FEB 1847'], [s('camp5'), 'MAR 9, 1847'], [s('camp6'), 'APR – AUG 1847'], [s('camp7'), 'SEPT 13, 1847'], [s('camp8'), 'SEPT 14, 1847'],
  [s('peace1'), 'FEB 2, 1848'], [s('peace3'), 'JAN 24, 1848'], [s('peace4'), '1848 →'], [s('peace5'), '1853'], [s('ans1'), '1821 – 1853'], [s('ans4'), '1885'], [s('end1'), '1848'],
];

const labels: Label[] = [
  { k: 'big', ll: [-117, 37.5], text: 'MEXICAN CESSION', a: s('hook2', 4), b: e('hook2'), size: 36, color: '#8a5a12' }, { k: 'note', ll: [-117, 35.6], text: '~525,000 SQ MI · NATIONAL ARCHIVES', a: s('hook2', 6), b: e('hook2') },
  { k: 'note', ll: [-114, 36.5], text: 'CA · NV · UT · most of AZ & NM · parts of CO & WY', a: s('hook3', 1), b: s('hook3', 8) }, { k: 'big', ll: [-99, 31.5], text: 'TEXAS', a: s('hook3', 8), b: e('hook3'), size: 40, color: COL.tex },
  { k: 'tag', ll: P.sanantonio, text: 'THE ALAMO', a: s('hook4', 1), b: s('hook4', 6) }, { k: 'tag', ll: P.sanjacinto, text: 'SAN JACINTO', a: s('hook4', 6), b: s('hook4', 11) },
  // CH1
  { k: 'big', ll: [-103, 24], text: 'MEXICO', a: s('mex1', 1), b: e('mex2'), size: 50, color: COL.mex }, { k: 'big', ll: [-85, 37], text: 'UNITED STATES', a: s('mex1', 2), b: e('mex1'), size: 30, color: COL.us },
  { k: 'tag', ll: P.mexcity, text: 'MEXICO CITY', a: s('mex2', 1), b: e('mex2') }, { k: 'note', ll: [-112, 38.5], text: 'TEXAS · NEW MEXICO · CALIFORNIA', a: s('mex2', 3), b: e('mex2') },
  { k: 'big', ll: [-101.2, 34.8], text: 'COMANCHERIA', a: s('mex2b', 1), b: e('mex2b'), size: 34, color: COL.native }, { k: 'tag', ll: P.austin, text: "AUSTIN'S COLONY", a: s('mex4', 1), b: e('mex4') },
  { k: 'tag', ll: P.mexcity, text: 'MEXICO CITY', a: s('mex5', 0.5), b: e('mex5') },
  // CH2-3
  { k: 'tag', ll: P.mexcity, text: 'MEXICO CITY', a: s('rev1', 0.5), b: e('rev1') }, { k: 'tag', ll: P.gonzales, text: 'GONZALES', a: s('rev2', 1), b: e('rev2') }, { k: 'tag', ll: P.sanantonio, text: 'SAN ANTONIO', a: s('rev3', 3), b: e('rev3') },
  { k: 'tag', ll: P.sanantonio, text: 'THE ALAMO · SAN ANTONIO', a: s('alamo1', 1), b: e('alamo4') }, { k: 'tag', ll: P.nashville, text: 'TENNESSEE', a: s('alamo2b', 1), b: e('alamo2b') },
  { k: 'tag', ll: P.brazos, text: 'WASHINGTON-ON-THE-BRAZOS', a: s('alamo5', 1), b: e('alamo5') }, { k: 'big', ll: [-97.6, 31.2], text: 'REPUBLIC OF TEXAS', a: s('alamo5', 4), b: e('alamo5'), size: 30, color: COL.tex },
  { k: 'tag', ll: P.sanantonio, text: 'THE ALAMO', a: s('alamo6', 0.5), b: e('alamo7') }, { k: 'tag', ll: P.goliad, text: 'GOLIAD', a: s('goliad1', 0.5), b: e('goliad1') },
  // CH4
  { k: 'note', ll: [-94.6, 30.6], text: 'THE RUNAWAY SCRAPE', a: s('sj1', 2), b: e('sj1') }, { k: 'tag', ll: P.nashville, text: 'TENNESSEE', a: s('sj1b', 1), b: e('sj1b') },
  { k: 'tag', ll: P.sanjacinto, text: 'SAN JACINTO', a: s('sj2', 3), b: e('sj5') }, { k: 'tag', ll: P.velasco, text: 'VELASCO', a: s('sj6', 0.5), b: e('sj6') },
  // CH5
  { k: 'tag', ll: P.sanantonio, text: 'SAN ANTONIO', a: s('rep2', 2), b: e('rep2') }, { k: 'tag', ll: P.washington, text: 'WASHINGTON', a: s('rep4b', 0.5), b: e('rep4b') },
  { k: 'note', ll: [-98.9, 29.9], text: 'NUECES RIVER · MEXICO: "THE BORDER"', a: s('rep5', 3), b: e('rep5') }, { k: 'note', ll: [-99.2, 26.0], text: 'RIO GRANDE · TEXAS: "THE BORDER"', a: s('rep5', 5), b: e('rep5') },
  // CH6
  { k: 'tag', ll: P.sonoma, text: 'SAN FRANCISCO BAY', a: s('war1', 2), b: e('war1') }, { k: 'tag', ll: P.matamoros, text: 'MATAMOROS', a: s('war2', 4), b: e('war2') }, { k: 'tag', ll: P.thornton, text: "THORNTON'S PATROL", a: s('war3', 1), b: e('war3') },
  { k: 'tag', ll: P.washington, text: 'WASHINGTON', a: s('war4', 0.5), b: e('war5') },
  // CH7
  { k: 'tag', ll: P.paloalto, text: 'PALO ALTO', a: s('camp1', 1), b: e('camp1') }, { k: 'tag', ll: P.monterrey, text: 'MONTERREY', a: s('camp1', 5), b: e('camp1') }, { k: 'tag', ll: P.santafe, text: 'SANTA FE', a: s('camp2', 3), b: e('camp2') },
  { k: 'tag', ll: P.sonoma, text: 'SONOMA · BEAR FLAG', a: s('camp3', 1), b: e('camp3') }, { k: 'tag', ll: P.la, text: 'LOS ANGELES', a: s('camp3', 5), b: e('camp3') }, { k: 'tag', ll: P.buenavista, text: 'BUENA VISTA', a: s('camp4', 1), b: e('camp4') },
  { k: 'tag', ll: P.veracruz, text: 'VERACRUZ', a: s('camp5', 3), b: e('camp5b') }, { k: 'tag', ll: P.cerrogordo, text: 'CERRO GORDO', a: s('camp6', 2), b: e('camp6') }, { k: 'tag', ll: P.puebla, text: 'PUEBLA', a: s('camp6', 4), b: e('camp6') },
  { k: 'tag', ll: P.chapultepec, text: 'CHAPULTEPEC', a: s('camp7', 0.5), b: e('camp7') }, { k: 'tag', ll: P.mexcity, text: 'MEXICO CITY', a: s('camp8', 0.5), b: e('camp8') },
  // CH8
  { k: 'tag', ll: P.mexcity, text: 'GUADALUPE HIDALGO', a: s('peace1', 0.5), b: e('peace1') }, { k: 'big', ll: [-116, 37.5], text: 'MEXICAN CESSION', a: s('peace2', 3), b: e('peace2'), size: 36, color: '#8a5a12' },
  { k: 'tag', ll: P.sutter, text: "SUTTER'S MILL", a: s('peace3', 0.5), b: e('peace3') }, { k: 'tag', ll: [-110.9, 31.9], text: 'GADSDEN PURCHASE · ~30,000 SQ MI', a: s('peace5', 3), b: e('peace5') },
];

const cards: CardDef[] = [];
const ills: IllDef[] = [
  { img: 'ill/alamo.png', a: s('alamo6', 2), d: 6 }, { img: 'ill/sanjacinto.png', a: s('sj3', 3), d: 5.5 }, { img: 'ill/captured.png', a: s('sj5', 3), d: 5.5 },
  { img: 'ill/veracruz.png', a: s('camp5', 4), d: 5.5 }, { img: 'ill/chapultepec.png', a: s('camp7', 4), d: 6 }, { img: 'ill/gold.png', a: s('peace3', 3), d: 5.5 },
];
const arrows: ArrowDef[] = [
  { from: [-86, 35.5], to: [-96, 30.3], a: s('mex4', 2), d: 3, bend: 0.12, hold: 6, color: '#6b4a2a' }, { from: [-90, 32.5], to: [-95.5, 29.6], a: s('mex4', 3), d: 3, bend: -0.1, hold: 6, color: '#6b4a2a' },
  { from: P.nashville, to: P.sanantonio, a: s('alamo2b', 2), d: 3.5, bend: 0.12, hold: 5, color: '#6b4a2a' },
  { from: [-100, 28.5], to: P.sanantonio, a: s('rep2', 2), d: 2, bend: 0.1, hold: 4, color: COL.mex },
  { from: P.washington, to: P.mexcity, a: s('war1', 3), d: 3.5, bend: 0.15, hold: 5, color: COL.us },
];

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  // hook
  hookIntro(x, { img: 'ill/chapultepec.png', a: s('hook1', -0.2), land: s('hook1', 1.2), end: e('hook1', 0.35), value: 525000, suffix: ' SQ MI', step: 5000, line: <>GIVEN UP BY <span style={{ color: GOLD }}>MEXICO</span> IN ONE TREATY</>, foot: 'Treaty of Guadalupe Hidalgo, 1848 · about 525,000 square miles · National Archives · AI illustration' });
  counter(x, 'pct', s('hook2', 7), e('hook2', 0.3), 55, "OF MEXICO'S PREWAR TERRITORY", { prefix: '~', suffix: '%', color: COL.mex, sub: 'National Archives' });
  stamp(x, 'twelve', s('hook3', 9), e('hook3', 0.3), '12 YEARS', COL.tex, 380, 120);
  castle(x, { kind: 'fort', at: P.sanantonio, from: s('hook4', 1), to: s('hook4', 6), s: 0.6, dy: 30, flag: COL.tex });
  battle(x, { at: P.sanjacinto, from: s('hook4', 6), to: s('hook4', 11), clash: s('hook4', 7), decide: s('hook4', 9.5), a: TEX, b: MEX(6), winner: 'a', K: 1.0, dy: 120 });
  bigT(x, 'whole', s('hook4', 11), e('hook4', 0.3), 'HOW DID MEXICO LOSE ITS WHOLE NORTH?', INK, 52);

  // CH1
  chips(x, 'indep', s('mex1', 2), s('mex1', 8), ['1810 – 1821', 'WAR OF INDEPENDENCE', 'FROM SPAIN'], 1, c.mex);
  stamp(x, 'faraway', s('mex2', 1), s('mex2', 5), 'FAR, FAR AWAY', c.mex, 380, 100);
  char(x, { at: [-101.2, 34.5], from: s('mex2b', 0.5), to: e('mex2b', 0.4), kit: 'native', color: c.native, name: 'COMANCHE', sub: 'power of the southern plains', s: 1.2, dx: 0, dy: 110, horse: true, pose: 'ride', weapon: 'spear' });
  chips(x, 'offer', s('mex3', 4), e('mex3', 0.3), ['CHEAP LAND', 'BECOME MEXICAN', 'BE CATHOLIC'], 0, c.mex);
  char(x, { at: P.austin, from: s('mex4', 1), to: e('mex4', 0.4), kit: 'civilian', color: '#6b4a2a', name: 'STEPHEN F. AUSTIN', sub: 'empresario', s: 1.15, dx: 180, dy: 100, face: -1 });
  char(x, { at: P.mexcity, from: s('mex5', 1), to: e('mex5', 0.4), kit: 'bicorne', color: c.mex, name: 'VICENTE GUERRERO', sub: 'president of Mexico', s: 1.15, dx: -180, dy: 100 });
  stamp(x, 'abol', s('mex5', 4), s('mex5', 9), 'SLAVERY ABOLISHED', c.mex, 380, 90);
  panel(x, 'pop', s('mex6', 1), e('mex6', 0.3), [['ANGLO SETTLERS', '~30,000', '#6b4a2a'], ['ENSLAVED PEOPLE', '~5,000', INK], ['TEJANOS', '~3,500', c.mex]], 2.2);

  // CH2
  char(x, { at: P.mexcity, from: s('rev1', 0.5), to: e('rev1', 0.4), kit: 'bicorne', color: c.mex, name: 'ANTONIO LÓPEZ DE SANTA ANNA', sub: 'general · president', s: 1.2, dx: -200, dy: 100, pose: 'point' });
  chips(x, 'central', s('rev1', 5), e('rev1', 0.3), ['ONE CENTRAL POWER', 'STATES LOSE RIGHTS', 'REVOLTS'], 0, c.mex);
  battle(x, { at: P.gonzales, from: s('rev2', 1), to: e('rev2', 0.4), clash: s('rev2', 3), decide: s('rev2', 6), a: { ...TEX, n: 5 }, b: MEX(4), winner: 'a', K: 0.9, dy: 120 });
  stamp(x, 'cannon', s('rev2', 6.5), e('rev2', 0.3), '"COME AND TAKE IT"', c.tex, 380, 80);
  chips(x, 'sides', s('rev3', 1), s('rev3', 7), ['TEJANOS FOR TEXAS', 'TEJANOS FOR MEXICO', 'JUST SURVIVING'], -1, c.mex);
  inkLine(x, 'roadSA', ROAD.santaAnna!, s('rev4', 1), e('rev4', -0.5), { color: c.mex, w: 7, to: e('alamo1', 0), arrow: true });
  march(x, { from: [-101.0, 25.42], to: [-101.4, 26.9], a: s('rev4', 3), b: e('rev4'), side: MEX(7), K: 1.0, dy: 60 });

  // CH3 — Alamo
  castle(x, { kind: 'fort', at: P.sanantonio, from: s('alamo1', 0.5), to: e('alamo7', 0.4), s: 0.7, dy: 20, flag: (tt) => (tt < s('alamo6', 8) ? c.tex : c.mex), damage: (tt) => Math.max(0, Math.min(1, (tt - s('alamo6', 2)) / 6)) });
  counter(x, 'defenders', s('alamo2', 0.5), s('alamo2', 5), 200, 'DEFENDERS', { prefix: '< ', color: c.tex, sub: '150 in Travis\'s letter · later counts ~180–190 · Texas State Library / NPS' });
  char(x, { at: P.sanantonio, from: s('alamo2', 5), to: e('alamo4', 0.4), kit: 'kepi', color: c.tex, name: 'WILLIAM B. TRAVIS', sub: 'commander · age 26', s: 1.1, dx: -230, dy: 90, weapon: 'sword' });
  char(x, { at: P.sanantonio, from: s('alamo2', 8), to: e('alamo2', 0.4), kit: 'slouch', color: '#6b4a2a', name: 'JIM BOWIE', s: 1.05, dx: 220, dy: 90, face: -1, weapon: 'sword' });
  char(x, { at: P.sanantonio, from: s('alamo2', 10), to: e('alamo2b', 0.4), kit: 'coonskin', color: '#6b4a2a', name: 'DAVY CROCKETT', sub: 'ex-congressman, Tennessee', s: 1.1, dx: 330, dy: 90, face: -1, weapon: 'musket' });
  bigT(x, 'hell', s('alamo2b', 6), e('alamo2b', 0.3), '"YOU MAY ALL GO TO HELL, AND I WILL GO TO TEXAS"', '#6b4a2a', 40);
  bigT(x, 'vod', s('alamo3', 6), e('alamo3', 0.3), '"VICTORY OR DEATH" — TRAVIS, FEB 24, 1836', c.tex, 46);
  for (let i = 0; i < 6; i++) char(x, { at: P.sanantonio, from: s('alamo4', 0.5 + i * 0.2), to: e('alamo4', 0.4), kit: 'shako', color: c.mex, s: 0.9, dx: -260 + i * 104, dy: 150 + (i % 2) * 20, weapon: 'musket' });
  char(x, { at: [-98.0, 29.45], from: s('alamo4', 3), to: e('alamo4', 0.4), kit: 'slouch', color: c.mex, name: 'JUAN SEGUÍN', sub: 'Tejano captain · courier', s: 1.05, dx: 160, dy: 100, horse: true, pose: 'ride', face: 1 });
  stamp(x, 'indepTX', s('alamo5', 5), e('alamo5', 0.3), 'INDEPENDENCE', c.tex, 380, 110);
  battle(x, { at: P.sanantonio, from: s('alamo6', 0.5), to: s('alamo6', 9), clash: s('alamo6', 1.5), decide: s('alamo6', 7), a: MEX(7), b: { ...TEX, n: 5, banner: true }, winner: 'a', K: 1.0, dy: 130 });
  stamp(x, 'allkilled', s('alamo6', 9), e('alamo6', 0.3), 'NO DEFENDER SURVIVED', INK, 380, 80);
  counter(x, 'mexloss', s('alamo7', 0.5), s('alamo7', 6), 1600, 'MEXICAN LOSSES (DISPUTED)', { prefix: '600 – ', color: c.mex, sub: 'National Park Service range' });
  bigT(x, 'cry', s('alamo7', 7), e('alamo7', 0.3), 'A BATTLE CRY', c.tex, 60);
  pinMark(x, 'pAlamo', P.sanantonio, e('alamo7', 0), END, 'swords', c.mex);
  stamp(x, 'goliad', s('goliad1', 4), e('goliad1', 0.3), '300+ PRISONERS EXECUTED', INK, 380, 70);
  pinMark(x, 'pGoliad', P.goliad, e('goliad1', 0), END, 'cross');

  // CH4 — San Jacinto
  inkLine(x, 'scrape', ROAD.scrape!, s('sj1', 1), s('sj1', 5), { color: '#6b4a2a', w: 5, dash: true, to: e('sj1', 0), arrow: true });
  inkLine(x, 'houston', ROAD.houston!, s('sj1', 4), e('sj1', -0.5), { color: c.tex, w: 6, to: e('sj4', 0), arrow: true });
  stamp(x, 'coward', s('sj1', 9), e('sj1', 0.3), '"COWARD?"', c.tex, 380, 110);
  char(x, { at: P.nashville, from: s('sj1b', 0.5), to: e('sj1b', 0.4), kit: 'slouch', color: c.tex, name: 'SAM HOUSTON', sub: 'ex-governor of Tennessee · lived among the Cherokee', s: 1.2, dx: 0, dy: 110 });
  inkLine(x, 'chase', ROAD.chase!, s('sj2', 1), e('sj2', -0.5), { color: c.mex, w: 6, to: e('sj4', 0), arrow: true });
  stamp(x, 'split', s('sj2', 6), e('sj2', 0.3), 'ARMY SPLIT UP', c.mex, 380, 90);
  camp(x);
  battle(x, { at: P.sanjacinto, from: s('sj3', 1), to: e('sj3', 0.4), clash: s('sj3', 3), decide: s('sj3', 6), a: { ...TEX, n: 8 }, b: MEX(7), winner: 'a', K: 1.1, dy: 130 });
  bigT(x, 'remember', s('sj3', 7.5), e('sj3', 0.3), '"REMEMBER THE ALAMO! REMEMBER GOLIAD!"', c.tex, 50);
  counter(x, 'mins', s('sj4', 0.5), s('sj4', 5), 18, 'MINUTES OF FIGHTING', { prefix: '~', color: c.tex, sub: "Sam Houston's report · Texas State Library" });
  panel(x, 'sjloss', s('sj4', 6), e('sj4', 0.3), [['MEXICAN KILLED', '~630', c.mex], ['CAPTURED', '~730', c.mex], ['TEXANS KILLED', '9', c.tex]], 2, 140);
  pinMark(x, 'pSJ', P.sanjacinto, e('sj4', 0), END, 'swords', c.tex);
  char(x, { at: P.sanjacinto, from: s('sj5', 2), to: e('sj5', 0.4), kit: 'civilian', color: '#7a6a4a', name: 'A "COMMON SOLDIER"', sub: '…saluted as El Presidente', s: 1.15, dx: -140, dy: 100, pose: (tt) => (tt > s('sj5', 8) ? 'stand' : 'dead') });
  for (let i = 0; i < 2; i++) char(x, { at: P.sanjacinto, from: s('sj5', 3 + i * 0.3), to: e('sj5', 0.4), kit: 'slouch', color: '#6b4a2a', s: 1.05, dx: 80 + i * 90, dy: 100, face: -1, weapon: 'musket' });
  char(x, { at: P.velasco, from: s('sj6', 0.5), to: e('sj6', 0.4), kit: 'bicorne', color: c.mex, name: 'SANTA ANNA', sub: 'prisoner · signs', s: 1.1, dx: -170, dy: 100 });
  stamp(x, 'rejected', s('sj6', 7), e('sj6', 0.3), 'MEXICO: REJECTED', c.mex, 380, 90);

  // CH5 — the Lone Star
  { const o = win(t, s('rep1', 2), e('rep1', 0.3)); if (o > 0) { const [fx, fy] = x.scr([-99, 31]); x.svg.push(<g key="lonestar" opacity={o} transform={`translate(${fx - 120},${fy - 70})`}><rect width={240} height={140} fill={COL.tex} stroke={INK} strokeWidth={4} /><rect width={80} height={140} fill="#24508f" /><rect x={80} width={160} height={70} fill="#f3e6c6" /><path transform="translate(40,70) scale(1.6)" d="M0,-15 L4.4,-5 L15,-4.6 L6.8,2.6 L9.3,13 L0,7.2 L-9.3,13 L-6.8,2.6 L-15,-4.6 L-4.4,-5 Z" fill="#f3e6c6" /></g>); } }
  chips(x, 'republic', s('rep1', 5), e('rep1', 0.3), ['OWN PRESIDENT', 'OWN ARMY', 'OWN FLAG'], -1, c.tex);
  chips(x, 'poor', s('rep2', 1), s('rep2', 6), ['POOR', 'IN DEBT', 'STILL AT WAR'], -1, c.tex);
  stamp(x, 'join', s('rep2', 8), e('rep2', 0.3), 'JOIN THE USA?', c.us, 380, 100);
  panel(x, 'balance', s('rep3', 1), e('rep3', 0.3), [['FREE STATES', 'NORTH', c.us], ['+ TEXAS =', 'SLAVE STATE', c.tex], ['SENATE', 'TIPPED?', INK]], 2.5);
  char(x, { at: [-86.8, 36.2], from: s('rep4', 1), to: e('rep4', 0.4), kit: 'civilian', color: '#3a3a3a', name: 'JAMES K. POLK', sub: '11th president · "expand!"', s: 1.15, dx: 0, dy: 110, pose: 'point' });
  counter(x, 'state28', s('rep4', 6), e('rep4', 0.3), 28, 'TEXAS BECOMES STATE Nº', { color: c.us, sub: 'December 29, 1845' });
  chips(x, 'joint', s('rep4b', 2), e('rep4b', 0.3), ['TREATY: NEEDS 2/3 ✗', 'JOINT RESOLUTION: 50% + 1 ✓'], 1, c.us);
  inkLine(x, 'bNueces', ROAD.nuecesR!, s('rep5', 2), s('rep5', 5), { color: c.mex, w: 7, to: s('peace1', 3), head: false });
  inkLine(x, 'bRio', ROAD.rioGrande!, s('rep5', 4), s('rep5', 8), { color: c.us, w: 7, to: s('peace1', 3), head: false });
  stamp(x, 'disputed', s('rep5', 9), e('rep5', 0.3), 'DISPUTED', c.contest, 380, 120);

  // CH6 — American blood
  chips(x, 'want', s('war1', 3), s('war1', 8), ['CALIFORNIA', 'NEW MEXICO', 'PACIFIC HARBORS'], 0, c.us);
  stamp(x, 'refused', s('war1', 9), e('war1', 0.3), 'MEXICO: NO', c.mex, 380, 110);
  inkLine(x, 'taylor1', ROAD.taylor1!, s('war2', 1), s('war2', 5), { color: c.us, w: 6, to: END, arrow: true });
  char(x, { at: P.fortTexas, from: s('war2', 2), to: e('war2', 0.4), kit: 'slouch', color: c.us, name: 'GEN. ZACHARY TAYLOR', sub: '"Old Rough and Ready"', s: 1.15, dx: 170, dy: 60, face: -1, horse: true, pose: 'ride' });
  castle(x, { kind: 'stockade', at: P.fortTexas, from: s('war2', 5), to: e('war3', 0.4), s: 0.5, dx: 40, dy: -40, flag: c.us });
  battle(x, { at: P.thornton, from: s('war3', 1), to: e('war3', 0.4), clash: s('war3', 2.5), decide: s('war3', 5), a: { kit: 'shako', color: c.mex, n: 6, weapons: ['spear', 'sword'], banner: true }, b: USA(3), winner: 'a', K: 1.0, dy: 120 });
  pinMark(x, 'pThornton', P.thornton, e('war3', 0), END, 'swords', c.mex);
  bigT(x, 'blood', s('war4', 1), s('war4', 7), '"AMERICAN BLOOD UPON THE AMERICAN SOIL" — POLK', c.us, 44);
  bigT(x, 'whose', s('war4', 7.5), s('war4', 11), 'WHOSE SOIL?', c.contest, 64);
  stamp(x, 'decl', s('war4', 11.5), e('war4', 0.3), 'WAR DECLARED', c.us, 380, 110);
  char(x, { at: P.washington, from: s('war5', 1), to: e('war5', 0.4), kit: 'tophat', color: '#3a3a3a', name: 'ABRAHAM LINCOLN', sub: 'congressman, Illinois · age 38', s: 1.2, dx: -170, dy: 110, pose: 'point' });
  bigT(x, 'spot', s('war5', 5), e('war5', 0.3), '"SHOW ME THE SPOT"', INK, 60);

  // CH7 — three armies
  inkLine(x, 'taylor2', ROAD.taylor2!, s('camp1', 2), e('camp1', -0.5), { color: c.us, w: 6, to: END, arrow: true });
  battle(x, { at: P.paloalto, from: s('camp1', 0.5), to: s('camp1', 6), clash: s('camp1', 1.5), decide: s('camp1', 4.5), a: USA(6), b: MEX(6), winner: 'a', K: 0.9, dy: 120 });
  pinMark(x, 'pPalo', P.paloalto, s('camp1', 5), END, 'swords', c.us); pinMark(x, 'pMonterrey', P.monterrey, e('camp1', -1), END, 'swords', c.us);
  inkLine(x, 'kearny', ROAD.kearny!, s('camp2', 1), e('camp2', -0.5), { color: c.us, w: 6, to: END, arrow: true });
  char(x, { at: P.santafe, from: s('camp2', 4), to: e('camp2', 0.4), kit: 'kepi', color: c.us, name: 'GEN. STEPHEN KEARNY', sub: 'Army of the West', s: 1.1, dx: 160, dy: 90, face: -1, horse: true, pose: 'ride' });
  stamp(x, 'noshot', s('camp2', 7), s('camp2', 11), 'NO SHOT FIRED', c.us, 380, 90);
  { const o = win(t, s('camp3', 0.5), s('camp3', 6)); if (o > 0) { const [fx, fy] = x.scr(P.sonoma); x.svg.push(<g key="bear" opacity={o} transform={`translate(${fx + 40},${fy - 160})`}><rect width={200} height={120} fill="#f3e6c6" stroke={INK} strokeWidth={4} /><rect y={100} width={200} height={20} fill={COL.tex} /><path transform="translate(30,30) scale(1.1)" d="M0,-15 L4.4,-5 L15,-4.6 L6.8,2.6 L9.3,13 L0,7.2 L-9.3,13 L-6.8,2.6 L-15,-4.6 L-4.4,-5 Z" fill={COL.tex} /><text x={115} y={68} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={24} fill="#5a3a1c">BEAR FLAG</text><rect x={-6} y={-10} width={6} height={200} fill={INK} /></g>); } }
  inkLine(x, 'navy', ROAD.navy!, s('camp3', 4), s('camp3', 8), { color: c.us, w: 5, dash: true, to: e('camp3', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-124.5, 34.5], to: [-122.3, 36.5], a: s('camp3', 4), b: s('camp3', 9), n: 2, flag: c.us, K: 0.9, show: [s('camp3', 3.5), e('camp3', 0.4)] });
  char(x, { at: P.buenavista, from: s('camp4', 0.5), to: e('camp4', 0.4), kit: 'bicorne', color: c.mex, name: 'SANTA ANNA', sub: 'back in power', s: 1.15, dx: -190, dy: 100, pose: 'point' });
  battle(x, { at: P.buenavista, from: s('camp4', 3), to: e('camp4', 0.4), clash: s('camp4', 4), decide: s('camp4', 8), a: USA(5), b: MEX(8), winner: 'a', K: 1.0, dy: 140 });
  pinMark(x, 'pBV', P.buenavista, e('camp4', 0), END, 'swords', c.us);
  inkLine(x, 'scottSea', ROAD.scottSea!, s('camp5', 1), s('camp5', 5), { color: c.us, w: 5, dash: true, to: END, arrow: true });
  fleet(x, { kind: 'ship', from: [-93, 23.5], to: [-95.8, 19.4], a: s('camp5', 1), b: s('camp5', 6), n: 4, flag: c.us, K: 0.9, show: [s('camp5', 0.5), e('camp5', 0.4)] });
  char(x, { at: P.veracruz, from: s('camp5', 6), to: e('camp5', 0.4), kit: 'bicorne', color: c.us, name: 'GEN. WINFIELD SCOTT', sub: '"Old Fuss and Feathers"', s: 1.15, dx: 170, dy: 60, face: -1 });
  stamp(x, 'amphib', s('camp5', 9), e('camp5', 0.3), 'LARGEST US LANDING YET', c.us, 380, 72);
  char(x, { at: P.veracruz, from: s('camp5b', 1), to: e('camp5b', 0.4), kit: 'kepi', color: '#7a7a7a', name: 'CAPT. ROBERT E. LEE', s: 1.05, dx: -220, dy: 90 });
  char(x, { at: P.veracruz, from: s('camp5b', 3), to: e('camp5b', 0.4), kit: 'kepi', color: c.us, name: 'LT. ULYSSES GRANT', s: 1.05, dx: 200, dy: 90, face: -1 });
  bigT(x, 'future', s('camp5b', 6), e('camp5b', 0.3), '15 YEARS LATER: ENEMIES', INK, 50);
  inkLine(x, 'scott', ROAD.scott!, s('camp6', 1), e('camp6', -0.5), { color: c.us, w: 6, to: END, arrow: true });
  march(x, { from: [-96.7, 19.45], to: [-98.1, 19.1], a: s('camp6', 1), b: e('camp6'), side: USA(6), K: 1.0, dy: 70 });
  pinMark(x, 'pCG', P.cerrogordo, s('camp6', 3), END, 'swords', c.us);
  castle(x, { kind: 'europeCastle', at: P.chapultepec, from: s('camp7', 0.5), to: e('camp7', 0.4), s: 0.7, dx: -60, dy: 20, flag: (tt) => (tt < s('camp7', 8) ? c.mex : c.us), damage: (tt) => Math.max(0, Math.min(1, (tt - s('camp7', 2)) / 6)) });
  battle(x, { at: P.chapultepec, from: s('camp7', 1), to: s('camp7', 9), clash: s('camp7', 2), decide: s('camp7', 7), a: USA(7), b: MEX(5), winner: 'a', K: 1.0, dx: 120, dy: 140 });
  stamp(x, 'ninos', s('camp7', 10), e('camp7', 0.3), 'NIÑOS HÉROES', c.mex, 380, 100);
  castle(x, { kind: 'palace', at: P.mexcity, from: s('camp8', 0.5), to: e('camp8', 0.4), s: 0.7, dy: 20, flag: c.us });
  stamp(x, 'occupied', s('camp8', 3), e('camp8', 0.3), 'MEXICO CITY OCCUPIED', c.us, 380, 80);

  // CH8 — the treaty
  char(x, { at: P.mexcity, from: s('peace1', 0.5), to: e('peace1', 0.4), kit: 'civilian', color: c.us, name: 'NICHOLAS TRIST', sub: 'US negotiator', s: 1.1, dx: 180, dy: 100, face: -1 });
  char(x, { at: P.mexcity, from: s('peace1', 1), to: e('peace1', 0.4), kit: 'civilian', color: c.mex, name: 'MEXICAN COMMISSIONERS', s: 1.1, dx: -180, dy: 100 });
  panel(x, 'price', s('peace2', 5), e('peace2', 0.3), [['LAND', '~525,000 SQ MI', '#8a5a12'], ['US PAID', '$15 MILLION', c.us], ['+ CLAIMS', 'UP TO $3.25M', INK]], 2.5);
  counter(x, 'nine', s('peace3', 0.5), s('peace3', 5), 9, 'DAYS BEFORE THE TREATY', { color: '#8a5a12', sub: 'gold at Sutter\'s Mill · Jan 24, 1848 · NPS' });
  stamp(x, 'gold', s('peace3', 9), e('peace3', 0.3), 'GOLD!', '#b8860b', 380, 140);
  chips(x, 'promise', s('peace4', 3), e('peace4', 0.3), ['CITIZENSHIP ✓', 'PROPERTY "PROTECTED"', 'LAND LOST IN COURT'], 2, c.mex);

  // answer
  recap(x, 'answer', s('ans1', 0.5), e('ans2', 0.3), 'HOW MEXICO LOST ITS NORTH', [['AN INVITATION IT COULD NOT CONTROL', s('ans1', 2), c.mex], ['THE ALAMO · GOLIAD · SAN JACINTO', s('ans2', 0.5)], ['A DISPUTED STRIP OF LAND', s('ans2', 4), c.contest], ['A PRESIDENT WHO WANTED CALIFORNIA', s('ans2', 6.5), c.us]]);
  panel(x, 'costs', s('ans3', 1), s('ans3', 7), [['US KILLED IN ACTION', '~1,500', c.us], ['US DEATHS FROM DISEASE', '10,000+', INK], ['MEXICO', 'FAR MORE', c.mex]], 2, 140);
  bigT(x, 'civil', s('ans3', 8), e('ans3', 0.3), 'NEXT STOP: CIVIL WAR', c.tex, 56);
  char(x, { at: [-96, 33], from: s('ans4', 0.5), to: e('ans4', 0.4), kit: 'kepi', color: c.us, name: 'ULYSSES S. GRANT', sub: 'Personal Memoirs, 1885', s: 1.25, dx: 0, dy: 110 });
  bigT(x, 'unjust', s('ans4', 3), e('ans4', 0.3), '"ONE OF THE MOST UNJUST EVER WAGED BY A STRONGER AGAINST A WEAKER NATION"', INK, 38);
}

/** Santa Anna's camp at San Jacinto, resting before the attack. */
function camp(x: Ctx) {
  const t = x.t; const o = win(t, s('sj2', 6), s('sj3', 4)); if (o <= 0) return;
  for (let i = 0; i < 4; i++) char(x, { at: P.sanjacinto, from: s('sj2', 6 + i * 0.3), to: s('sj3', 4), kit: 'shako', color: COL.mex, s: 0.95, dx: 60 + i * 70, dy: 110, pose: 'stand' });
}

export const plan: Plan = {
  geo, timeline, colors: COL, hatchRoles: ['native', 'contest', 'oregon', 'us'], cam, layers, years, rewind: { a: e('hook4', -3), b: e('hook4', 1), from: 1848, to: 1821 },
  labels, cards, ills, arrows, scenes,
  endTitle: 'DESTINY OR LAND GRAB?',
  sources: 'Sources: National Archives, US Department of State (Office of the Historian), US Army Center of Military History, National Park Service, Texas State Library and Archives, Naval History and Heritage Command. Borders simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
