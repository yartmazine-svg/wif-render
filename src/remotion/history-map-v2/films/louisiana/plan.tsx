/** US batch film 2 — "The Louisiana Purchase: How America Doubled in Size Overnight" (1682 → 1819). Plan for the MapFilm v2.1 engine.
 * Facts: deliverables/louisiana/research (National Archives, LoC, State Dept, NPS, Census Bureau). Borders simplified; France sold a claim. */
import React from 'react';
import geoRaw from '../../../../../deliverables/louisiana/assets/geo.json';
import timeline from '../../../../../deliverables/louisiana/assets/timeline.json';
import { type Ctx, type LL, type Side, battle, castle, char, fleet, march, ramp, setGS, win } from '../../lib';
import { INK, PAPER, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, hookIntro, stamp } from '../../fx';

setGS(1.5);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { purch: '#d9a033', us: '#24508f', fr: '#7a4fa0', sp: '#c4622a', brit: '#b0222f', haiti: '#1f7a4c', native: '#8a6a3a', accent: '#d9a033', neutral: '#9b8a6a' };
const P = {
  neworleans: [-90.07, 29.95], stlouis: [-90.2, 38.63], washington: [-77.04, 38.91], paris: [2.35, 48.86], cap: [-72.2, 19.76], portau: [-72.34, 18.54], mouth: [-89.25, 29.15],
  ohio: [-84, 39.5], kentucky: [-85, 37.8], madrid: [-3.7, 40.4], london: [-0.12, 51.5], joux: [6.4, 46.87], matagorda: [-96.3, 28.6], pittsburgh: [-80, 40.44],
  rockies: [-108, 42], baton: [-91.15, 30.45], osage: [-93.5, 37.5], center: [-98, 40], quebec: [-71.2, 46.8], midAtl: [-40, 35], ildefonso: [-4.0, 40.9],
} satisfies Record<string, LL>;

const french = (n = 5): Side => ({ kit: 'tricorn', color: COL.fr, n, weapons: ['musket'], banner: true });
const british = (n = 5): Side => ({ kit: 'tricorn', color: COL.brit, n, weapons: ['musket'], banner: true });
const haitians = (n = 6): Side => ({ kit: 'shako', color: COL.haiti, n, weapons: ['musket', 'sword'], banner: true });
const leclercs = (n = 6): Side => ({ kit: 'bicorne', color: COL.fr, n, weapons: ['musket'], banner: true });
const farmers = (n = 5): Side => ({ kit: 'militia', color: '#6b4a2a', n, weapons: ['musket', 'none'] });

const cam: Plan['cam'] = [
  [0, -96, 39, 0.7], [s('hook2', 0), -96, 39, 0.75], [s('hook2', 6), -88, 38, 0.5], [s('hook3', 1), -90.07, 30.3, 2.4], [s('hook3', 7), -45, 40, 0.34],
  [s('hook4', 1), 2.35, 48, 1.4], [s('hook4', 7), -72.3, 19.5, 1.6], [s('hook4', 13), -89.6, 30, 1.6],
  // CH1
  [s('river1', 1), -90, 35, 0.9], [s('river1b', 1), -93, 28.6, 1.6], [s('river2', 1), -96, 40, 0.62], [s('river3', 1), -90.07, 30.2, 3.0], [s('river4', 1), -88, 36, 0.85],
  // CH2
  [s('hands1', 1), -60, 42, 0.42], [s('hands1b', 1), -80, 40.4, 1.9], [s('hands2', 1), -92, 38, 0.62], [s('hands3', 1), -88, 38, 0.65], [s('hands4', 1), -89.5, 33, 1.1],
  // CH3
  [s('secret1', 1), 2.35, 48.5, 1.4], [s('secret2', 1), -40, 38, 0.34], [s('secret3', 1), -80, 36, 0.8], [s('secret3b', 1), -45, 42, 0.36], [s('secret4', 1), -90.07, 30.3, 2.6], [s('secret5', 1), -38, 42, 0.36],
  // CH4
  [s('haiti1', 1), -80, 24, 0.75], [s('haiti2', 1), -72.6, 19, 2.4], [s('haiti3', 1), -72.6, 19.1, 2.8], [s('haiti3b', 1), -72.4, 19, 2.4], [s('haiti4', 1), -40, 32, 0.38], [s('haiti5', 1), -30, 33, 0.36],
  [s('haiti6', 1), -72.4, 19.2, 2.6], [s('haiti6b', 1), -72.6, 19, 2.2], [s('haiti7', 1), -45, 38, 0.34],
  // CH5
  [s('offer1', 1), 2.35, 48.86, 3.0], [s('offer2', 1), 1.5, 48.5, 2.2], [s('offer3', 1), -95, 39, 0.62], [s('offer3b', 1), 2.35, 48.86, 2.8], [s('offer4', 1), -50, 42, 0.36], [s('offer5', 1), 1.5, 50.5, 2.0],
  [s('offer6', 1), 2.35, 48.86, 2.6], [s('offer6b', 1), 2.0, 48.7, 2.0],
  // CH6
  [s('legal1', 1), -77.04, 38.91, 2.6], [s('legal2', 1), -77.04, 38.91, 2.2], [s('legal2b', 1), -72, 42.5, 1.7], [s('legal3', 1), -90.07, 29.95, 3.4], [s('legal3b', 1), -90.07, 30.0, 2.8], [s('legal4', 1), -90.2, 38.63, 3.2],
  // CH7
  [s('bought1', 1), -100, 39, 0.62], [s('bought2', 1), -100, 40, 0.55], [s('bought2b', 1), -88.5, 30.5, 2.0], [s('bought3', 1), -97, 40, 0.65], [s('bought3b', 1), -93, 37.2, 1.6], [s('bought4', 1), -95, 42, 0.8],
  // CH8
  [s('ans1', 1), -98, 40, 0.68], [s('ans2', 1), -40, 32, 0.34], [s('ans3', 1), -86, 36, 1.0], [s('ans3b', 1), -95, 39, 0.55], [s('ans4', 1), -72.4, 19, 2.0],
  [s('end1', 1), -95, 39, 0.55], [s('end2', 1), -96, 40, 0.62], [T, -96, 40, 0.64],
];

const layers: Layer[] = [
  // hook: the purchase floods in over the young US
  { g: G('us1803'), role: 'us', from: s('hook1', 1), to: e('hook4', 0), reveal: P.washington, rd: 2 },
  { g: G('purchase'), role: 'purch', from: s('hook2', 3), to: e('hook4', 0), reveal: P.neworleans, rd: 3 },
  // CH1 — New France
  { g: G('newFrance'), role: 'fr', from: s('river1', 4), to: e('hands1b', 0), reveal: P.mouth, rd: 4 },
  { g: G('thirteen'), role: 'brit', from: s('river2', 1), to: e('hands1b', 0), reveal: [-77, 39], rd: 2 },
  { g: G('newSpain'), role: 'sp', from: s('river2', 1), to: e('hands2', 0), reveal: [-99, 19.4], rd: 3 },
  { g: G('purchase'), role: 'native', from: s('river2', 3), to: e('river2', 0), hatch: true },
  // CH2 — 1763
  { g: G('purchase'), role: 'sp', from: e('hands1b', 0), to: s('offer4', 2), reveal: P.neworleans, rd: 3 },
  { g: G('newSpain'), role: 'sp', from: e('hands2', 0), to: END },
  { g: G('usEast'), role: 'brit', from: s('hands2', 3), to: s('hands3', 1), reveal: [-77, 39], rd: 3 },
  { g: G('canada'), role: 'brit', from: s('hands2', 3), to: END, reveal: P.quebec, rd: 3 },
  { g: G('us1803'), role: 'us', from: s('hands3', 1), to: END, reveal: [-77, 39], rd: 3 },
  { g: G('florida'), role: 'sp', from: s('hands3', 1), to: s('bought2b', 6) },
  // CH3–5 — French claim (hatched) over Spanish rule, then sold
  { g: G('purchase'), role: 'fr', from: s('secret2', 2), to: s('offer4', 2), hatch: true },
  { g: G('haiti'), role: 'haiti', from: s('haiti3', 1), to: END, reveal: P.cap, rd: 1.5 },
  { g: G('hispaniolaE'), role: 'sp', from: s('haiti2', 1), to: END },
  { g: G('france'), role: 'fr', from: s('secret1', 1), to: END, reveal: P.paris, rd: 2 },
  { g: G('britain'), role: 'brit', from: s('haiti7', 2), to: END, reveal: P.london, rd: 2 },
  { g: G('spain'), role: 'sp', from: s('secret2', 1), to: END, reveal: P.madrid, rd: 2 },
  { g: G('purchase'), role: 'purch', from: s('offer4', 2), to: END, reveal: P.neworleans, rd: 4 },
  { g: G('westFlorida'), role: 'us', from: s('bought2b', 5), to: END, reveal: P.baton, rd: 1.5 },
  { g: G('osage'), role: 'native', from: s('bought3b', 2), to: e('bought3b', 0), hatch: true },
];

const years: [number, string][] = [
  [0, '1803'], [s('river1'), '1682'], [s('river1b'), '1687'], [s('river2'), '1700s'], [s('river3'), '1718'], [s('hands1'), '1754 – 1763'], [s('hands2'), '1762 – 1763'],
  [s('hands3'), '1783'], [s('hands4'), '1795'], [s('secret1'), '1799'], [s('secret2'), 'OCT 1, 1800'], [s('secret3'), '1802'], [s('secret4'), 'OCT 1802'], [s('secret5'), '1803'],
  [s('haiti1'), '1791'], [s('haiti3b'), '1801'], [s('haiti4'), '1801 – 1802'], [s('haiti5'), '1802 – 1803'], [s('haiti6'), 'NOV 1802'], [s('haiti6b'), 'JAN 1, 1804'], [s('haiti7'), '1803'],
  [s('offer1'), 'APR 11, 1803'], [s('offer4'), 'APR 30, 1803'], [s('legal2'), 'OCT 20, 1803'], [s('legal2b'), '1803'], [s('legal3'), 'DEC 20, 1803'], [s('legal4'), 'MAR 9–10, 1804'],
  [s('bought1'), '1803'], [s('bought2'), '1818 – 1819'], [s('bought2b'), '1810 – 1819'], [s('bought3'), '1803'], [s('bought3b'), '1808'], [s('bought4'), 'MAY 1804'], [s('ans1'), 'TODAY'], [s('ans2'), '1803'], [s('end1'), '1803'],
];

const labels: Label[] = [
  { k: 'big', ll: [-98, 41], text: 'LOUISIANA', a: s('hook2', 4), b: e('hook2'), size: 54, color: '#8a5a12' }, { k: 'big', ll: [-80, 36.5], text: 'UNITED STATES', a: s('hook1', 2), b: e('hook2'), size: 30, color: COL.us },
  { k: 'note', ll: [-98, 38.6], text: '~828,000 SQUARE MILES', a: s('hook2', 6), b: e('hook2') },
  { k: 'tag', ll: P.neworleans, text: 'NEW ORLEANS', a: s('hook3', 1), b: e('hook3') }, { k: 'tag', ll: P.paris, text: 'PARIS', a: s('hook4', 1), b: s('hook4', 6) }, { k: 'tag', ll: P.cap, text: 'SAINT-DOMINGUE · HAITI', a: s('hook4', 7), b: s('hook4', 12) },
  // CH1
  { k: 'tag', ll: P.mouth, text: 'MOUTH OF THE MISSISSIPPI', a: s('river1', 3), b: e('river1') }, { k: 'big', ll: [-95, 42], text: 'LOUISIANA', a: s('river1', 5), b: e('river1'), size: 50, color: COL.fr },
  { k: 'note', ll: [-95, 40.6], text: 'A FRENCH CLAIM', a: s('river1', 6), b: e('river1') }, { k: 'tag', ll: P.matagorda, text: 'LA SALLE LANDS · TEXAS', a: s('river1b', 3), b: e('river1b') },
  { k: 'big', ll: [-104, 23], text: 'NEW SPAIN', a: s('river2', 2), b: e('river2'), size: 36, color: COL.sp }, { k: 'big', ll: [-76, 41.5], text: '13 BRITISH COLONIES', a: s('river2', 2), b: e('river2'), size: 26, color: COL.brit },
  { k: 'note', ll: [-98, 44.5], text: 'NATIVE NATIONS: OSAGE · SIOUX · PAWNEE · NATCHEZ · CHOCTAW…', a: s('river2', 4), b: e('river2') },
  { k: 'tag', ll: P.neworleans, text: 'NEW ORLEANS', a: s('river3', 1), b: e('river4') },
  // CH2
  { k: 'tag', ll: P.pittsburgh, text: 'OHIO VALLEY', a: s('hands1b', 1), b: e('hands1b') }, { k: 'big', ll: [-100, 41], text: 'SPAIN', a: s('hands2', 2), b: e('hands2'), size: 50, color: COL.sp }, { k: 'big', ll: [-84, 42], text: 'BRITAIN', a: s('hands2', 4), b: e('hands2'), size: 40, color: COL.brit },
  { k: 'big', ll: [-83, 37.5], text: 'UNITED STATES', a: s('hands3', 2), b: e('hands3'), size: 36, color: COL.us }, { k: 'tag', ll: P.kentucky, text: 'KENTUCKY', a: s('hands3', 5), b: e('hands4') },
  { k: 'tag', ll: P.neworleans, text: 'NEW ORLEANS · SPANISH', a: s('hands4', 1), b: e('hands4') },
  // CH3
  { k: 'tag', ll: P.paris, text: 'PARIS', a: s('secret1', 1), b: e('secret1') }, { k: 'tag', ll: P.ildefonso, text: 'SAN ILDEFONSO', a: s('secret2', 1), b: e('secret2') },
  { k: 'tag', ll: P.washington, text: 'WASHINGTON', a: s('secret3', 1), b: e('secret3') }, { k: 'tag', ll: P.neworleans, text: 'NEW ORLEANS', a: s('secret4', 1), b: e('secret4') },
  // CH4
  { k: 'big', ll: [-72.6, 20.6], text: 'SAINT-DOMINGUE', a: s('haiti2', 1), b: e('haiti3'), size: 34, color: COL.haiti }, { k: 'note', ll: [-72.6, 17.8], text: 'TODAY: HAITI', a: s('haiti2', 2), b: e('haiti2') },
  { k: 'tag', ll: P.joux, text: 'FORT DE JOUX', a: s('haiti5', 3), b: e('haiti5') }, { k: 'big', ll: [-72.6, 20.6], text: 'HAITI', a: s('haiti6b', 2), b: e('haiti6b'), size: 50, color: COL.haiti },
  // CH5
  { k: 'tag', ll: P.paris, text: 'PARIS', a: s('offer1', 0.5), b: e('offer3b') }, { k: 'tag', ll: P.london, text: 'LONDON · BARINGS', a: s('offer5', 3), b: e('offer5') }, { k: 'tag', ll: [4.9, 52.37], text: 'AMSTERDAM · HOPE & CO.', a: s('offer5', 4), b: e('offer5') },
  // CH6
  { k: 'tag', ll: P.washington, text: 'WASHINGTON', a: s('legal1', 0.5), b: e('legal2') }, { k: 'tag', ll: P.neworleans, text: 'NEW ORLEANS', a: s('legal3', 0.5), b: e('legal3b') }, { k: 'tag', ll: P.stlouis, text: 'ST. LOUIS', a: s('legal4', 0.5), b: e('legal4') },
  { k: 'big', ll: [-71.5, 44.5], text: 'NEW ENGLAND', a: s('legal2b', 1), b: e('legal2b'), size: 34, color: COL.us },
  // CH7
  { k: 'note', ll: [-109, 44], text: 'WESTERN BORDER: ???', a: s('bought1', 2), b: e('bought1') }, { k: 'note', ll: [-100, 49.6], text: '49TH PARALLEL · 1818', a: s('bought2', 3), b: e('bought2') },
  { k: 'note', ll: [-103, 33], text: 'ADAMS–ONÍS TREATY · 1819', a: s('bought2', 1), b: e('bought2') }, { k: 'tag', ll: P.baton, text: 'WEST FLORIDA', a: s('bought2b', 1), b: e('bought2b') },
  { k: 'big', ll: [-93.5, 36.6], text: 'OSAGE', a: s('bought3b', 2), b: e('bought3b'), size: 36, color: COL.native }, { k: 'tag', ll: P.stlouis, text: 'ST. LOUIS', a: s('bought4', 1), b: e('bought4') },
  // CH8
  { k: 'note', ll: [-92, 33], text: 'LA · AR · MO · IA · OK · KS · NE · MN · ND · SD · MT · WY · CO · NM · TX', a: s('ans1', 2), b: e('ans1') },
];

const cards: CardDef[] = [];
const ills: IllDef[] = [
  { img: 'ill/lasalle.png', a: s('river1', 6), d: 5.5 }, { img: 'ill/neworleans.png', a: s('river4', 3), d: 5.5 }, { img: 'ill/haiti.png', a: s('haiti3', 4), d: 5.5 },
  { img: 'ill/fever.png', a: s('haiti6', 4), d: 5.5 }, { img: 'ill/paris.png', a: s('offer4', 4), d: 5.5 }, { img: 'ill/flags.png', a: s('legal3', 4), d: 5.5 },
];
const arrows: ArrowDef[] = [
  { from: P.paris, to: P.neworleans, a: s('hook3', 2), d: 3.5, bend: 0.12, hold: 6, color: COL.us },
  { from: [-89.5, 45], to: P.mouth, a: s('river1', 1), d: 4, bend: 0.08, hold: 6, color: COL.fr },
  { from: P.mouth, to: P.matagorda, a: s('river1b', 1), d: 2.5, bend: 0.15, hold: 6, color: COL.fr },
  { from: P.kentucky, to: P.neworleans, a: s('river4', 1), d: 3, bend: 0.1, hold: 6, color: '#6b4a2a' }, { from: P.stlouis, to: P.neworleans, a: s('river4', 1.6), d: 3, bend: -0.06, hold: 6, color: '#6b4a2a' },
  { from: P.kentucky, to: P.neworleans, a: s('hands4', 1), d: 3, bend: 0.1, hold: 8, color: COL.us },
  { from: P.madrid, to: P.paris, a: s('secret2', 2), d: 2.5, bend: -0.2, hold: 6, color: COL.sp },
  { from: P.washington, to: P.paris, a: s('secret5', 2), d: 4, bend: 0.15, hold: 6, color: COL.us },
  { from: [-1.7, 47.2], to: P.cap, a: s('haiti4', 2), d: 4, bend: 0.15, hold: 6, color: COL.fr }, { from: P.cap, to: P.joux, a: s('haiti5', 2), d: 4, bend: 0.15, hold: 4, color: '#555' },
  { from: P.neworleans, to: P.cap, a: s('haiti4', 5), d: 2.5, bend: -0.1, hold: 4, color: '#6b4a2a' },
  { from: P.london, to: P.paris, a: s('offer5', 5), d: 2, bend: 0.2, hold: 4, color: GOLD },
  { from: P.washington, to: [-71, 42.4], a: s('legal2b', 2), d: 2, bend: 0.2, hold: 4, color: COL.us },
  { from: P.stlouis, to: [-97, 41], a: s('bought4', 2), d: 3, bend: -0.12, hold: 8, color: COL.us },
];

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  // HOOK — number slam over the treaty art
  hookIntro(x, { img: 'ill/paris.png', a: s('hook1', -0.2), land: s('hook1', 1.0), end: e('hook1', 0.35), value: 15000000, prefix: '$', step: 100000, line: <>FOR <span style={{ color: GOLD }}>HALF A CONTINENT</span></>, foot: 'Louisiana Purchase, 1803 · about $15 million · National Archives · AI illustration' });
  counter(x, 'double', s('hook2', 7), e('hook2', 0.3), 2, 'THE UNITED STATES OVERNIGHT', { suffix: '× BIGGER', color: '#8a5a12', sub: 'about 828,000 square miles · National Archives' });
  chips(x, 'askfor', s('hook3', 1), s('hook3', 7.5), ['ORDERS: BUY NEW ORLEANS', 'LIMIT: $10 MILLION'], 0, c.us);
  castle(x, { kind: 'townhall', at: P.neworleans, from: s('hook3', 0.5), to: s('hook3', 7.5), s: 0.6, dy: 30, flag: c.sp });
  stamp(x, 'everything', s('hook3', 9), e('hook3', 0.3), 'FRANCE OFFERED EVERYTHING', c.fr, 380, 84);
  char(x, { at: P.paris, from: s('hook4', 1), to: s('hook4', 6.5), kit: 'bicorne', color: c.fr, name: 'NAPOLEON BONAPARTE', sub: 'First Consul of France', s: 1.15, dx: -170, dy: 110, pose: 'point' });
  battle(x, { at: P.cap, from: s('hook4', 7), to: s('hook4', 12.5), clash: s('hook4', 8), decide: s('hook4', 10.5), a: haitians(6), b: leclercs(6), winner: 'a', K: 1.0, dy: 120 });
  bigT(x, 'why', s('hook4', 13), e('hook4', 0.3), 'WHY SELL HALF A CONTINENT?', INK, 54);

  // CH1 — La Salle
  fleet(x, { kind: 'longship', from: [-89.6, 40], to: [-89.4, 30], a: s('river1', 1), b: s('river1', 6), n: 2, flag: c.fr, K: 0.9, show: [s('river1', 0.5), e('river1', 0.3)] });
  char(x, { at: P.mouth, from: s('river1', 6), to: e('river1', 0.4), kit: 'tricorn', color: c.fr, name: 'LA SALLE', sub: 'French explorer', s: 1.1, dx: -160, dy: 100, weapon: 'banner', pose: 'cheer' });
  fleet(x, { kind: 'ship', from: [-86, 27], to: [-95.6, 28.4], a: s('river1b', 1), b: s('river1b', 5), n: 2, flag: c.fr, K: 1.0, show: [s('river1b', 0.5), e('river1b', 0.4)] });
  char(x, { at: P.matagorda, from: s('river1b', 6), to: e('river1b', 0.4), kit: 'tricorn', color: c.fr, name: 'LA SALLE', sub: 'killed by his own men, 1687', s: 1.1, dx: -120, dy: 110, pose: 'dead' });
  char(x, { at: [-98, 41.5], from: s('river2', 4), to: e('river2', 0.4), kit: 'native', color: c.native, name: 'NATIVE NATIONS', sub: 'the land was theirs', s: 1.15, dx: 0, dy: 110 });
  castle(x, { kind: 'fort', at: P.neworleans, from: s('river3', 1), to: e('river3', 0.4), s: 0.65, dy: 30, flag: c.fr });
  chips(x, 'goods', s('river4', 1), s('river4', 6.5), ['WHEAT', 'CORN', 'COTTON', 'FURS'], -1);
  fleet(x, { kind: 'galley', from: [-89.9, 33], to: [-90.07, 30.6], a: s('river4', 1), b: s('river4', 6), n: 2, flag: '#6b4a2a', K: 0.8, show: [s('river4', 0.5), s('river4', 6.5)] });
  bigT(x, 'door', s('river4', 9), e('river4', 0.3), 'NEW ORLEANS = THE DOOR TO THE WORLD', '#8a5a12', 48);

  // CH2 — hands
  battle(x, { at: [-80, 40.4], from: s('hands1b', 0.5), to: e('hands1b', 0.4), clash: s('hands1b', 2), decide: s('hands1b', 8), a: british(5), b: french(5), winner: 'a', K: 1.0, dy: 130 });
  char(x, { at: [-80, 40.4], from: s('hands1b', 3), to: e('hands1b', 0.4), kit: 'tricorn', color: c.brit, name: 'GEORGE WASHINGTON', sub: 'Virginia officer, age 22', s: 1.1, dx: -260, dy: 0, weapon: 'sword' });
  stamp(x, 'francegone', s('hands2', 7), e('hands2', 0.3), 'FRANCE: GONE', c.fr, 380, 100);
  march(x, { from: [-79, 38], to: [-85, 38], a: s('hands3', 4), b: e('hands3'), side: farmers(5), K: 1.0, dy: 110 });
  { const o = win(t, s('hands4', 4), e('hands4', 0.3)); if (o > 0) x.html.push(<div key="pinck" style={{ position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center', gap: 22, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {[['1795 · PINCKNEY\'S TREATY', 'USE THE RIVER ✓'], ['NEW ORLEANS', 'STORE GOODS ✓']].map(([a, b], i) => <div key={a} style={{ opacity: ramp(t, s('hands4', 4 + i * 2), 0.4), background: PAPER, border: `4px solid ${INK}`, padding: '10px 24px', textAlign: 'center' }}><div style={{ fontSize: 22, color: INK }}>{a}</div><div style={{ fontSize: 40, color: c.us }}>{b}</div></div>)}</div>); }

  // CH3 — secret
  char(x, { at: P.paris, from: s('secret1', 1), to: e('secret1', 0.4), kit: 'bicorne', color: c.fr, name: 'NAPOLEON', sub: 'dreams of a new French America', s: 1.2, dx: -200, dy: 110, pose: 'point' });
  stamp(x, 'secretdeal', s('secret2', 3), s('secret2', 9), 'SECRET TREATY', c.sp, 380, 100);
  char(x, { at: P.washington, from: s('secret3', 1), to: e('secret3b', 0.4), kit: 'civilian', color: '#5a3a1c', name: 'THOMAS JEFFERSON', sub: '3rd president', s: 1.15, dx: 180, dy: 110, face: -1 });
  bigT(x, 'enemy', s('secret3', 6), e('secret3', 0.3), <>"ONE SINGLE SPOT… <span style={{ color: c.fr }}>NEW ORLEANS</span>"</>, INK, 48);
  bigT(x, 'marry', s('secret3b', 4), e('secret3b', 0.3), <>"…MARRY OURSELVES TO THE <span style={{ color: c.brit }}>BRITISH FLEET</span>"</>, INK, 46);
  castle(x, { kind: 'townhall', at: P.neworleans, from: s('secret4', 0.5), to: e('secret4', 0.4), s: 0.7, dy: 30, flag: c.sp });
  stamp(x, 'closed', s('secret4', 3), s('secret4', 8), 'CLOSED', c.sp, 380, 120);
  march(x, { from: [-89, 33.5], to: [-89.9, 31.4], a: s('secret4', 7), b: e('secret4'), side: farmers(6), K: 1.0, dy: 110 });
  char(x, { at: P.paris, from: s('secret5', 3), to: e('secret5', 0.4), kit: 'tricorn', color: c.us, name: 'JAMES MONROE', sub: 'sent to Paris', s: 1.05, dx: -150, dy: 100 });
  char(x, { at: P.paris, from: s('secret5', 4), to: e('secret5', 0.4), kit: 'tricorn', color: c.us, name: 'ROBERT LIVINGSTON', sub: 'US minister', s: 1.05, dx: 120, dy: 100, face: -1 });
  chips(x, 'orders', s('secret5', 6), e('secret5', 0.3), ['BUY: NEW ORLEANS', 'MAYBE: FLORIDA', 'MAX: $10 MILLION'], 2, c.us);

  // CH4 — Haiti
  chips(x, 'sugar', s('haiti2', 2), e('haiti2', 0.3), ['SUGAR', 'COFFEE', 'ENSLAVED LABOR'], 2, c.brit);
  battle(x, { at: [-72.4, 19.3], from: s('haiti3', 1), to: s('haiti3', 9), clash: s('haiti3', 2.5), decide: s('haiti3', 6), a: haitians(6), b: leclercs(5), winner: 'a', K: 1.0, dy: 120 });
  char(x, { at: [-72.4, 19.3], from: s('haiti3', 6), to: e('haiti3b', 0.4), kit: 'bicorne', color: c.haiti, name: 'TOUSSAINT LOUVERTURE', sub: 'formerly enslaved · general', s: 1.2, dx: -220, dy: 100, weapon: 'sword', pose: 'point' });
  chips(x, 'const', s('haiti3b', 2), e('haiti3b', 0.3), ['1801 CONSTITUTION', 'GOVERNOR FOR LIFE', 'SLAVERY ENDED'], 2, c.haiti);
  fleet(x, { kind: 'ship', from: [-20, 42], to: [-68, 21], a: s('haiti4', 2), b: e('haiti4'), n: 4, flag: c.fr, K: 0.9, show: [s('haiti4', 1.5), e('haiti4', 0.4)] });
  char(x, { at: [-30, 33], from: s('haiti4', 3), to: e('haiti4', 0.4), kit: 'bicorne', color: c.fr, name: 'GEN. CHARLES LECLERC', sub: "Napoleon's brother-in-law", s: 1.1, dx: 0, dy: 100 });
  fleet(x, { kind: 'ship', from: [-68, 21], to: [-10, 45], a: s('haiti5', 3), b: e('haiti5'), n: 1, flag: c.fr, K: 0.9, show: [s('haiti5', 2.5), e('haiti5', 0.4)] });
  battle(x, { at: [-72.4, 19.3], from: s('haiti6', 0.5), to: e('haiti6', 0.4), clash: s('haiti6', 1.5), decide: s('haiti6', 5), a: haitians(6), b: leclercs(6), winner: 'a', K: 1.0, dy: 120 });
  char(x, { at: [-72.4, 19.3], from: s('haiti6', 5), to: e('haiti6', 0.4), kit: 'bicorne', color: c.haiti, name: 'JEAN-JACQUES DESSALINES', s: 1.15, dx: -240, dy: 100, weapon: 'sword', pose: 'cheer' });
  stamp(x, 'fever', s('haiti6', 7), e('haiti6', 0.3), 'YELLOW FEVER', '#8a7a1a', 380, 110);
  stamp(x, 'indep', s('haiti6b', 3), e('haiti6b', 0.3), 'HAITI · INDEPENDENT', c.haiti, 380, 96);
  chips(x, 'why1', s('haiti7', 1), e('haiti7', 0.3), ['NO SAINT-DOMINGUE', 'WAR WITH BRITAIN COMING', "LOUISIANA CAN'T BE DEFENDED"], 2, c.fr);
  fleet(x, { kind: 'ship', from: [-5, 47], to: [-60, 30], a: s('haiti7', 4), b: e('haiti7'), n: 3, flag: c.brit, K: 0.85, show: [s('haiti7', 3.5), e('haiti7', 0.4)] });

  // CH5 — offer
  char(x, { at: P.paris, from: s('offer1', 0.5), to: e('offer1', 0.4), kit: 'civilian', color: c.fr, name: 'TALLEYRAND', sub: 'French foreign minister', s: 1.1, dx: 160, dy: 110, face: -1 });
  char(x, { at: P.paris, from: s('offer1', 1), to: e('offer1', 0.4), kit: 'tricorn', color: c.us, name: 'LIVINGSTON', sub: 'stunned', s: 1.1, dx: -160, dy: 110, pose: (tt) => (tt > s('offer1', 5) ? 'cheer' : 'stand') });
  bigT(x, 'whatpay', s('offer1', 3), e('offer1', 0.3), '"WHAT WOULD YOU PAY FOR ALL OF LOUISIANA?"', c.fr, 44);
  char(x, { at: P.paris, from: s('offer2', 1), to: e('offer2', 0.4), kit: 'civilian', color: c.fr, name: 'BARBÉ-MARBOIS', sub: 'finance minister', s: 1.1, dx: 180, dy: 110, face: -1 });
  bigT(x, 'weeks', s('offer2', 5), e('offer2', 0.3), 'A LETTER TO WASHINGTON = WEEKS', INK, 46);
  { const o = win(t, s('offer3', 1), e('offer3', 0.3)); if (o > 0) x.html.push(<div key="cmp" style={{ position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center', gap: 24, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {[['THEIR ORDERS', 'ONE CITY', INK], ['THE OFFER', 'HALF A CONTINENT', '#8a5a12']].map(([a, b, col], i) => <div key={a} style={{ opacity: ramp(t, s('offer3', 1 + i * 2.5), 0.4), background: PAPER, border: `4px solid ${INK}`, padding: '10px 24px', textAlign: 'center' }}><div style={{ fontSize: 22, color: INK }}>{a}</div><div style={{ fontSize: 44, color: col }}>{b}</div></div>)}</div>); }
  { const o = win(t, s('offer3b', 1), e('offer3b', 0.3)); if (o > 0) x.html.push(<div key="haggle" style={{ position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center', gap: 20, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {[['ASKED', '100M FRANCS', c.fr], ['NAPOLEON\'S MINIMUM', '50M', INK], ['DEAL', '60M + 20M', '#8a5a12']].map(([a, b, col], i) => <div key={a} style={{ opacity: ramp(t, s('offer3b', 1 + i * 3), 0.4), background: PAPER, border: `4px solid ${INK}`, padding: '10px 22px', textAlign: 'center' }}><div style={{ fontSize: 20, color: INK }}>{a}</div><div style={{ fontSize: 40, color: col }}>{b}</div></div>)}</div>); }
  { const o = win(t, s('offer4', 1), e('offer4', 0.3)); if (o > 0) x.html.push(<div key="price" style={{ position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center', gap: 20, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {[['TO FRANCE (BONDS)', '$11.25M', c.fr], ['US CITIZENS\' CLAIMS', '$3.75M', c.us], ['TOTAL', '~$15M', '#8a5a12']].map(([a, b, col], i) => <div key={a} style={{ opacity: ramp(t, s('offer4', 1 + i * 2.5), 0.4), background: PAPER, border: `4px solid ${INK}`, padding: '10px 22px', textAlign: 'center' }}><div style={{ fontSize: 20, color: INK }}>{a}</div><div style={{ fontSize: 44, color: col }}>{b}</div></div>)}</div>); }
  counter(x, 'cents', s('offer5', 0.5), s('offer5', 6), 4, 'PRICE PER ACRE', { prefix: '~3–', suffix: '¢', color: '#8a5a12', sub: 'Census Bureau: 3¢ · National Archives: ~4¢' });
  stamp(x, 'borrowed', s('offer5', 7), e('offer5', 0.3), 'PAID WITH BORROWED MONEY', c.brit, 380, 78);
  bigT(x, 'noblest', s('offer6', 1), s('offer6', 7), '"THE NOBLEST WORK OF OUR WHOLE LIVES" — LIVINGSTON', c.us, 40);
  char(x, { at: P.paris, from: s('offer6', 7), to: e('offer6', 0.4), kit: 'bicorne', color: c.fr, name: 'NAPOLEON', sub: '"a maritime rival" for England (reported)', s: 1.15, dx: -160, dy: 110 });
  char(x, { at: P.paris, from: s('offer6b', 0.5), to: e('offer6b', 0.4), kit: 'tricorn', color: c.us, name: 'LIVINGSTON', s: 1.1, dx: -160, dy: 110, pose: 'point', face: 1 });
  char(x, { at: P.paris, from: s('offer6b', 0.5), to: e('offer6b', 0.4), kit: 'tricorn', color: c.us, name: 'MONROE', s: 1.1, dx: 160, dy: 110, pose: 'point', face: -1 });
  bigT(x, 'credit', s('offer6b', 2), e('offer6b', 0.3), 'WHO GETS THE CREDIT?', INK, 52);

  // CH6 — legal
  char(x, { at: P.washington, from: s('legal1', 0.5), to: e('legal2', 0.4), kit: 'civilian', color: '#5a3a1c', name: 'JEFFERSON', sub: 'is this constitutional?', s: 1.2, dx: 190, dy: 110, face: -1 });
  { const o = win(t, s('legal1', 3), e('legal1', 0.3)); if (o > 0) { const [wx, wy] = x.scr(P.washington); x.svg.push(<g key="const" opacity={o} transform={`translate(${wx - 230},${wy + 40}) rotate(-5)`}><rect x={-70} y={-90} width={140} height={180} fill={PAPER} stroke={INK} strokeWidth={3} /><text x={0} y={-55} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={16} fill={INK}>CONSTITUTION</text>{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={-50} x2={50} y1={-30 + i * 18} y2={-30 + i * 18} stroke={INK} strokeWidth={2} opacity={0.5} />)}<text x={0} y={140} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={34} fill={c.brit}>?</text></g>); } }
  counter(x, 'senate', s('legal2', 4), e('legal2', 0.3), 24, 'SENATE VOTE · OCT 20, 1803', { suffix: ' – 7', color: c.us, sub: 'treaty approved' });
  char(x, { at: [-72, 42.5], from: s('legal2b', 1), to: e('legal2b', 0.4), kit: 'tophat', color: '#3a3a3a', name: 'FEDERALISTS', sub: '"a wilderness"', s: 1.1, dx: 160, dy: 100, pose: 'point', face: -1 });
  castle(x, { kind: 'townhall', at: P.neworleans, from: s('legal3', 0.5), to: e('legal3b', 0.4), s: 0.7, dy: 30, flag: (tt) => (tt < s('legal3', 3) ? c.fr : c.us) });
  char(x, { at: P.neworleans, from: s('legal3b', 0.5), to: e('legal3b', 0.4), kit: 'tricorn', color: c.us, name: 'WILLIAM CLAIBORNE', sub: 'new governor', s: 1.1, dx: -220, dy: 100 });
  chips(x, 'lang', s('legal3b', 3), e('legal3b', 0.3), ['FRENCH', 'SPANISH', 'ENGLISH?'], 2, c.us);
  castle(x, { kind: 'fort', at: P.stlouis, from: s('legal4', 0.5), to: e('legal4', 0.4), s: 0.7, dy: 30, flag: (tt) => (tt < s('legal4', 4) ? c.sp : tt < s('legal4', 7) ? c.fr : c.us) });
  stamp(x, 'threeflags', s('legal4', 8), e('legal4', 0.3), 'THREE FLAGS DAY', '#8a5a12', 380, 96);

  // CH7 — what did America buy
  stamp(x, 'nobody', s('bought1', 1), s('bought1', 4.5), 'NOBODY KNEW', INK, 380, 110);
  fleet(x, { kind: 'ship', from: [-91, 29.6], to: [-89.6, 30.2], a: s('bought2b', 1), b: s('bought2b', 6), n: 1, flag: c.us, K: 1.0, show: [s('bought2b', 0.5), e('bought2b', 0.4)] });
  char(x, { at: P.baton, from: s('bought2b', 3), to: e('bought2b', 0.4), kit: 'militia', color: '#6b4a2a', name: 'WEST FLORIDA REBELS', sub: '1810', s: 1.0, dx: 180, dy: 100, weapon: 'musket', pose: 'cheer' });
  counter(x, 'people', s('bought3', 1), e('bought3', 0.3), 100000, 'PEOPLE ALREADY LIVED THERE', { prefix: 'NEARLY ', color: c.native, sub: 'US Census Bureau estimate · not counting many Native nations' });
  char(x, { at: [-100, 41.5], from: s('bought3', 3), to: e('bought3', 0.4), kit: 'native', color: c.native, name: 'NATIVE NATIONS', sub: 'France sold a claim to their land', s: 1.15, dx: 0, dy: 110 });
  char(x, { at: P.osage, from: s('bought3b', 2), to: e('bought3b', 0.4), kit: 'native', color: c.native, name: 'OSAGE', sub: '1808 · most land given up', s: 1.1, dx: -160, dy: 100 });
  bigT(x, 'newpower', s('bought3b', 9), e('bought3b', 0.3), '1803: A NEW POWER ARRIVED', c.native, 48);
  fleet(x, { kind: 'galley', from: [-90.2, 38.7], to: [-94.5, 39.2], a: s('bought4', 2), b: e('bought4'), n: 1, flag: c.us, K: 1.1, show: [s('bought4', 1.5), e('bought4', 0.4)] });
  char(x, { at: P.stlouis, from: s('bought4', 3), to: e('bought4', 0.4), kit: 'coonskin', color: '#6b4a2a', name: 'LEWIS & CLARK', sub: 'May 1804', s: 1.1, dx: 170, dy: 100, weapon: 'musket' });

  // CH8 — answer
  counter(x, 'fifteen', s('ans1', 0.5), s('ans1', 6), 15, 'TODAY: ALL OR PART OF', { suffix: ' STATES', color: '#8a5a12', sub: 'National Park Service' });
  { const o = win(t, s('ans2', 0.5), e('ans3', 0.3)); if (o > 0) { const steps = ['HAITI: REVOLUTION + YELLOW FEVER', 'WAR WITH BRITAIN COMING', 'NAPOLEON NEEDED MONEY', 'A FARMER NEEDED A RIVER']; const st = [s('ans2', 2), s('ans2', 6), s('ans2', 10), s('ans3', 1)];
    x.html.push(<div key="answer" style={{ position: 'absolute', left: 50, top: 150, opacity: o, fontFamily: "'Mont'", display: 'flex', flexDirection: 'column', gap: 10, zIndex: 7 }}>
      <div style={{ fontWeight: 900, fontStyle: 'italic', fontSize: 40, color: INK, textShadow: `0 0 10px ${PAPER}` }}>WHY THE DEAL HAPPENED</div>
      {steps.map((r, i) => { const on = ramp(t, st[i]!, 0.5); return <div key={r} style={{ opacity: 0.2 + on * 0.8, transform: `translateX(${(1 - on) * -30}px)`, background: 'rgba(243,230,198,0.94)', color: INK, border: `2.5px solid ${INK}`, padding: '6px 16px', fontWeight: 900, fontSize: 28, width: 'fit-content' }}>{i + 1}. {r}</div>; })}
    </div>); } }
  march(x, { from: [-86, 37.6], to: [-89.6, 33], a: s('ans3', 2), b: e('ans3'), side: farmers(4), K: 1.0, dy: 110 });
  bigT(x, 'empire', s('ans3b', 1), s('ans3b', 7), '"AN EMPIRE OF LIBERTY"', '#8a5a12', 54);
  bigT(x, 'whose', s('ans3b', 8), e('ans3b', 0.3), 'WHOSE LIBERTY? WHOSE LAND?', c.native, 48);
  char(x, { at: [-72.4, 19.3], from: s('ans4', 1), to: e('ans4', 0.4), kit: 'shako', color: c.haiti, name: 'HAITIAN REBELS', sub: 'never set foot in Louisiana', s: 1.15, dx: -200, dy: 100, weapon: 'musket', pose: 'cheer' });
  stamp(x, 'noshot', s('ans4', 1), s('ans4', 5), 'WITHOUT FIRING A SHOT', c.us, 160, 70);
  march(x, { from: [-90, 38.6], to: [-104, 40], a: s('end1', 2), b: e('end1'), side: farmers(5), K: 1.0, dy: 110 });
}

export const plan: Plan = {
  geo, timeline, colors: COL, hatchRoles: ['native', 'fr'], cam, layers, years, rewind: { a: e('hook4', -3), b: e('hook4', 1), from: 1803, to: 1682 },
  labels, cards, ills, arrows, scenes,
  endTitle: 'DO YOU LIVE IN ONE OF THE 15 STATES?',
  sources: 'Sources: National Archives, Library of Congress, US Department of State (Office of the Historian), National Park Service, US Census Bureau, Founders Online. Borders simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
