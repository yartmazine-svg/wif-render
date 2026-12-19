/** "The Seven Years' War" (1754 → 1763) — first "atlas rihla" film: dark atlas map (theme 'atlas') + rihla soldiers on
 * ChatGPT top-down battle boards (fx2.battleBoard), raised theatre plates, gold sparks, PD portraits, key-scene tears.
 * Facts: deliverables/seven-years/research (NPS, National Army Museum, Britannica, Plains of Abraham, RMG, U.S. Army
 * University Press, U.S. State Dept, Oxford/Cambridge). Borders simplified. Spec: codex-styles/atlas-rihla (memory). */
import React from 'react';
import geoRaw from '../../../../../deliverables/seven-years/assets/geo.json';
import timeline from '../../../../../deliverables/seven-years/assets/timeline.json';
import posesRaw from '../../../../../deliverables/seven-years/assets/img/poses.json';
import { type Ctx, type LL } from '../../lib';
import { type Geo, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, inkLine, link, panel, portrait, recap, stamp } from '../../fx';
import { type BoardDef, type PoseMeta, type Soldier, battleBoard, battleIcon, block, boardSfx, figure, legend, plate, scene, sfx, spark, title3d } from '../../fx2';
import { face } from '../../faces';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const POSES = posesRaw as PoseMeta;
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { br: '#d42a35', fr: '#3b78d8', sp: '#e0b12a', pr: '#2b3f7a', au: '#e6d9a8', ru: '#2f8f6f', swe: '#7fb3d5', sax: '#8a5cc2', bengal: '#f08a24',
  neutral: '#9aa0a6', native: '#4f9e3a', company: '#b5452c', accent: GOLD, hre: '#b9a37a' };
const RED = '#e8392e', BLUE = '#3d7bff';
const P = {
  jumon: [-79.65, 39.88], necessity: [-79.59, 39.81], duquesne: [-80.0, 40.44], forks: [-80.0, 40.44], monong: [-79.91, 40.41], cumberland: [-78.76, 39.65],
  montreal: [-73.57, 45.5], quebec: [-71.21, 46.81], neworleans: [-90.07, 29.95], williamsburg: [-76.7, 37.27], halifax: [-63.57, 44.65], grandPre: [-64.31, 45.1],
  london: [-0.13, 51.5], paris: [2.35, 48.86], berlin: [13.4, 52.52], vienna: [16.37, 48.21], stpete: [30.3, 59.94], stockholm: [18.07, 59.33], dresden: [13.74, 51.05],
  minorca: [4.0, 39.95], rossbach: [11.88, 51.25], leuthen: [16.84, 51.08], breslau: [17.03, 51.11], kunersdorf: [14.66, 52.34], minden: [8.92, 52.29], lagos: [-8.67, 37.1],
  quiberon: [-3.0, 47.45], brest: [-4.49, 48.39], hubertusburg: [13.12, 51.17], calcutta: [88.36, 22.57], murshidabad: [88.27, 24.18], plassey: [88.25, 23.8], madras: [80.27, 13.08],
  havana: [-82.37, 23.14], manila: [120.98, 14.6], senegal: [-16.5, 15.0],
} satisfies Record<string, LL>;

// ── camera: [t, lon, lat, zoom] (MapFilm: 60 px/deg at zoom 1) ──
const WORLD = [12, 26, 0.13] as const;
const cam: Plan['cam'] = [
  [0, -79.65, 39.88, 6], [s('hook3', 0), -79.65, 39.88, 5], [s('hook3', 2.5), -40, 38, 0.5], [s('hook3', 6), ...WORLD], [s('hook4', 4.3), 12, 50, 0.85], [s('hook4', 8.8), 12, 50, 0.9],
  [s('hook5', 0), -40, 38, 0.3], [s('hook5', 4), ...WORLD],
  // CH1 Ohio
  [s('ohio1', 1), -82, 40, 0.62], [s('ohio2', 1), -82, 40.5, 1.6], [s('ohio3', 1), -80.0, 40.2, 3.2], [s('ohio3', 9), -78.5, 39.2, 2.3], [s('ohio4', 1), -79.8, 40.1, 4.2], [s('ohio5', 1), -79.6, 39.85, 4.5],
  [s('neces2', 0.5), -79.6, 39.85, 4.2], [s('neces2', 8), -45, 42, 0.45],
  // CH2 forest
  [s('brad1', 1), -78.6, 39.9, 2.6], [s('brad1', 9), -79.6, 40.2, 3.8], [s('brad4', 0.5), -79.9, 40.3, 3.8], [s('acad1', 1), -65.5, 45.2, 2.2], [s('acad1', 10), -70, 40, 0.8],
  // CH3 Europe
  [s('dipl1', 1), 12, 50, 0.62], [s('dipl2', 1), 0, 46, 0.7], [s('dipl2', 9), 4, 40.5, 2.4], [s('sax1', 1), 14, 51, 0.95], [s('sax2', 1), 13.5, 51.2, 2.3],
  // CH4 Frederick
  [s('ross1', 0), 12.5, 51.5, 2.2], [s('leut1', 0), 16, 51.2, 2.0],
  // CH5 Bengal
  [s('beng1', 0.5), 82, 20, 0.6], [s('beng1', 6), 88.3, 23.3, 2.4], [s('beng2', 1), 84, 18, 1.0], [s('beng2', 9), 88.3, 23.5, 2.6], [s('plas4', 0.5), 87, 23.5, 1.4],
  // CH6 1759
  [s('pitt1', 0.5), -30, 40, 0.3], [s('queb1', 1), -71.3, 46.8, 3.4], [s('queb2', 1), -71.25, 46.8, 5], [s('queb4', 6), -75, 46, 0.9],
  [s('sea1', 1), 0, 46, 0.7], [s('sea1', 9), -4.5, 48, 2.0], [s('quib1', 0), -3.2, 47.5, 3.2],
  // CH7 Prussia on the edge
  [s('kun1', 0), 14.6, 52.3, 2.6], [s('berl1', 0.5), 14.5, 52, 2.2], [s('mir1', 1), 22, 55, 0.75], [s('mir2', 1), 14, 52, 0.85],
  // CH8 Spain
  [s('spa1', 1), ...WORLD], [s('spa2', 1), -82.4, 23.1, 2.6], [s('spa2', 9), ...WORLD], [s('spa2', 12), 121, 14.6, 2.6],
  // CH9 price
  [s('paris1', 0.5), -60, 38, 0.55], [s('paris2', 1), 10, 45, 0.6], [s('paris2', 9), 15, 51, 1.6], [s('paris3', 0.5), ...WORLD], [s('debt1', 1), -40, 40, 0.5],
  [s('debt2', 1), -79, 38, 1.15], [s('debt3', 1), -74, 40, 1.4], [s('fra1', 1), 2.35, 47.5, 1.6], [s('end1', 1), -79.65, 39.88, 4], [s('end1', 6), ...WORLD], [T, ...WORLD],
];

// ── territories (simplified) ──
const L = (k: string, role: string, from = 0, to = END, extra: Partial<Layer> = {}): Layer => ({ g: G(k), role, from, to, ...extra });
const PARIS = s('paris1', 4);
const layers: Layer[] = [
  L('britain', 'br'), L('ireland', 'br', 0, END, { hatch: true }), L('france', 'fr'), L('spain', 'sp'), L('portugal', 'neutral'), L('dutch', 'neutral'), L('denmark', 'neutral'),
  L('sweden', 'swe'), L('italyRest', 'neutral'), L('swiss', 'neutral'), L('poland', 'neutral'), L('ottomans', 'neutral'), L('hre', 'hre'),
  L('prussia', 'pr'), L('saxony', 'sax', 0, s('sax2', 6)), L('saxony', 'pr', s('sax2', 6), PARIS + 8, { hatch: true }), L('saxony', 'sax', PARIS + 8),
  L('silesia', 'au', s('leut1', 1), s('leut3', 6)), L('hanover', 'br', 0, END, { hatch: true }), L('austria', 'au'), L('russia', 'ru'),
  L('thirteen', 'br'), L('novaScotia', 'br'), L('canada', 'fr', 0, s('queb4', 9)), L('canada', 'br', s('queb4', 9), END, { reveal: P.quebec, rd: 4 }),
  L('louisianaE', 'fr', 0, PARIS), L('louisianaE', 'br', PARIS, END, { reveal: P.forks, rd: 4 }), L('louisianaW', 'fr', 0, PARIS), L('louisianaW', 'sp', PARIS, END, { reveal: P.neworleans, rd: 4 }),
  L('ohioValley', 'native', s('ohio2', 2), s('ohio3', 8), { hatch: true }), L('ohioValley', 'fr', s('ohio3', 8), PARIS, { hatch: true }),
  L('florida', 'sp', 0, PARIS), L('florida', 'br', PARIS, END, { reveal: [-81.6, 30.3], rd: 3 }), L('newSpain', 'sp'),
  L('cuba', 'sp', 0, s('spa2', 8)), L('cuba', 'br', s('spa2', 8), PARIS, { hatch: true }), L('cuba', 'sp', PARIS),
  L('india', 'neutral'), L('carnatic', 'neutral'), L('bengal', 'bengal', 0, s('plas4', 3)), L('bengal', 'company', s('plas4', 3), END, { hatch: true, reveal: P.calcutta, rd: 3 }),
  L('senegal', 'fr'), L('philippines', 'sp'), L('luzon', 'br', s('spa2', 13), PARIS, { hatch: true }),
];

const years: [number, string][] = [
  [0, 'MAY 28, 1754'], [s('hook3', 2), '1754 – 1763'], [s('hook4', 0), '1755'], [s('hook4', 4.3), '1757'], [s('hook4', 8.8), '1759'], [s('hook5', 0), '1763'],
  [s('ohio1'), '1750'], [s('ohio3', 5), '1753'], [s('ohio4'), 'MAY 1754'], [s('ohio5'), 'JULY 1754'], [s('neces1'), 'JULY 3, 1754'],
  [s('brad1'), '1755'], [s('brad2'), 'JULY 9, 1755'], [s('acad1'), '1755'], [s('dipl1'), '1756'], [s('dipl2', 9), 'MAY 1756'], [s('sax2'), 'AUGUST 1756'],
  [s('ross1'), 'NOVEMBER 5, 1757'], [s('leut1'), 'DECEMBER 5, 1757'], [s('beng1'), '1756'], [s('beng2'), '1757'], [s('plas1'), 'JUNE 23, 1757'],
  [s('pitt1'), '1759'], [s('queb2'), 'SEPTEMBER 12, 1759'], [s('queb3'), 'SEPTEMBER 13, 1759'], [s('queb4', 9), '1760'], [s('sea1'), 'AUGUST 1759'], [s('quib1'), 'NOVEMBER 20, 1759'],
  [s('kun1'), 'AUGUST 12, 1759'], [s('berl1'), 'OCTOBER 1760'], [s('mir1'), 'JANUARY 1762'], [s('spa1'), '1762'], [s('spa2'), 'JUNE – AUGUST 1762'], [s('spa2', 12), 'OCTOBER 1762'],
  [s('paris1'), 'FEBRUARY 10, 1763'], [s('paris2', 6), 'FEBRUARY 15, 1763'], [s('debt1'), '1763'], [s('debt3'), '1764 – 1775'], [s('fra1'), '1789'], [s('end1'), '1754'], [s('end1', 6), '1754 – 1763'],
];

const labels: Label[] = [
  { k: 'big', ll: [-86, 46], text: 'NEW FRANCE', a: s('ohio1', 2), b: e('ohio1'), size: 46 }, { k: 'big', ll: [-77.5, 38.5], text: 'BRITISH COLONIES', a: s('ohio1', 7), b: e('ohio1'), size: 30 },
  { k: 'tag', ll: P.quebec, text: 'QUEBEC', a: s('ohio1', 3), b: e('ohio1') }, { k: 'tag', ll: P.neworleans, text: 'NEW ORLEANS', a: s('ohio1', 4), b: e('ohio1') },
  { k: 'big', ll: [-82.6, 39.6], text: 'OHIO COUNTRY', a: s('ohio2', 1), b: e('ohio2'), size: 34 }, { k: 'note', ll: [-83.2, 38.6], text: 'SHAWNEE · LENAPE · HAUDENOSAUNEE', a: s('ohio2', 4), b: e('ohio2') },
  { k: 'tag', ll: P.forks, text: 'FORT DUQUESNE · TODAY PITTSBURGH', a: s('ohio3', 9), b: e('ohio4') }, { k: 'tag', ll: P.williamsburg, text: 'VIRGINIA', a: s('ohio3', 4), b: s('ohio3', 9) },
  { k: 'tag', ll: P.necessity, text: 'FORT NECESSITY', a: s('ohio5', 3), b: e('ohio5') }, { k: 'tag', ll: P.cumberland, text: 'FORT CUMBERLAND', a: s('brad1', 1), b: s('brad1', 9) },
  { k: 'tag', ll: P.grandPre, text: 'ACADIA · NOVA SCOTIA', a: s('acad1', 2), b: s('acad1', 12) },
  { k: 'big', ll: [-2.5, 53.3], text: 'BRITAIN', a: s('dipl1', 1), b: e('dipl2', -12), size: 34 }, { k: 'big', ll: [13.3, 53.6], text: 'PRUSSIA', a: s('dipl1', 1.5), b: e('sax2'), size: 34 },
  { k: 'big', ll: [2.4, 46.6], text: 'FRANCE', a: s('dipl1', 4), b: e('dipl1'), size: 34 }, { k: 'big', ll: [15.8, 48.0], text: 'AUSTRIA', a: s('dipl1', 5), b: e('sax2'), size: 34 },
  { k: 'big', ll: [34, 56], text: 'RUSSIA', a: s('dipl1', 8), b: e('sax2'), size: 34 }, { k: 'big', ll: [16, 62.5], text: 'SWEDEN', a: s('dipl1', 9.5), b: e('dipl1'), size: 30 },
  { k: 'tag', ll: P.minorca, text: 'MINORCA', a: s('dipl2', 9), b: e('dipl2') }, { k: 'big', ll: [13.3, 50.9], text: 'SAXONY', a: s('sax2', 1), b: e('sax2'), size: 26 },
  { k: 'tag', ll: P.rossbach, text: 'ROSSBACH', a: s('ross1', 0.5), b: s('ross1', 4.5) }, { k: 'tag', ll: P.leuthen, text: 'LEUTHEN', a: s('leut1', 0.5), b: s('leut1', 4.5) },
  { k: 'big', ll: [16.6, 50.6], text: 'SILESIA', a: s('leut1', 1), b: s('leut1', 4.5), size: 28 },
  { k: 'big', ll: [88.6, 24.7], text: 'BENGAL', a: s('beng1', 5), b: e('beng2'), size: 34 }, { k: 'tag', ll: P.calcutta, text: 'CALCUTTA', a: s('beng1', 6), b: e('beng1') },
  { k: 'tag', ll: P.madras, text: 'MADRAS', a: s('beng2', 1), b: s('beng2', 8) }, { k: 'tag', ll: P.murshidabad, text: "MURSHIDABAD · NAWAB'S CAPITAL", a: s('beng2', 9), b: e('beng2') },
  { k: 'tag', ll: P.plassey, text: 'PLASSEY', a: s('plas4', 1), b: e('plas4') },
  { k: 'tag', ll: P.quebec, text: 'QUEBEC', a: s('queb1', 1), b: s('queb2', 14) }, { k: 'note', ll: [-71.0, 46.95], text: 'SAINT LAWRENCE RIVER', a: s('queb1', 3), b: e('queb1') },
  { k: 'tag', ll: P.minden, text: 'MINDEN', a: s('sea1', 1), b: s('sea1', 7) }, { k: 'tag', ll: P.lagos, text: 'LAGOS', a: s('sea1', 4), b: s('sea1', 10) }, { k: 'tag', ll: P.brest, text: 'BREST', a: s('sea1', 10), b: e('sea1') },
  { k: 'tag', ll: P.kunersdorf, text: 'KUNERSDORF', a: s('kun1', 0.5), b: s('kun1', 4.5) }, { k: 'tag', ll: P.berlin, text: 'BERLIN', a: s('berl1', 1), b: e('berl1') },
  { k: 'tag', ll: P.stpete, text: 'ST PETERSBURG', a: s('mir1', 1), b: e('mir1') },
  { k: 'tag', ll: P.havana, text: 'HAVANA', a: s('spa2', 1), b: s('spa2', 10) }, { k: 'tag', ll: P.manila, text: 'MANILA', a: s('spa2', 12), b: e('spa2') },
  { k: 'big', ll: [-95, 52], text: 'BRITISH', a: s('paris3', 1), b: e('paris3'), size: 44 },
  { k: 'note', ll: [-84.5, 36.8], text: 'NO SETTLERS BEYOND THIS LINE', a: s('debt2', 5), b: e('debt2') },
];

// ── battle boards (board pixels 1536 × 1024; side a = red ring, side b = blue ring) ──
const BW = 1536, BH = 1024;
const src = (t: string) => `Source: ${t} · numbers are estimates`;
function boards(): BoardDef[] {
  const out: BoardDef[] = [];
  // HOOK — Jumonville Glen (French camp in the glen; Virginians from the left, Seneca allies from the right)
  { const A = 0, F = s('hook2', 0.4);
    const french: Soldier[] = ([[690, 500], [735, 545], [800, 540], [850, 515], [705, 580], [780, 585], [835, 580], [880, 555]] as [number, number][]).map(([x, y], i) => ({ pose: 's_fr', side: 'b', flip: i % 2 === 0, path: [[0, x, y], [F + 0.6 + (i % 3) * 0.2, x, y], [F + 2.5, x + 30, y - 20]], fall: i < 3 ? F + 1.2 + i * 0.6 : i === 7 ? s('hook2', 6.5) : undefined, h: 84 }));
    const va = block({ pose: 's_va', side: 'a', n: 6, from: [180, 700], to: [520, 640], go: [A + 4, s('hook1', 15)], cols: 3, gap: 60, fire: [F, F + 2.2, F + 4.4] });
    const gw: Soldier = { pose: 's_gw', side: 'a', path: [[0, 140, 790], [A + 5, 140, 790], [s('hook1', 16), 470, 720]], h: 100 };
    const sen = block({ pose: 's_native', side: 'a', n: 4, from: [1350, 380], to: [1000, 440], go: [A + 6, s('hook1', 16)], flip: true, cols: 2, gap: 60, fire: [F + 1.1, F + 3.3] });
    const units = [...french, ...va, gw, ...sen];
    out.push({ key: 'jum', img: 'boards/board_jumonville.png', bw: BW, bh: BH, a: 0.02, b: s('hook3', 0.6), poses: POSES, units,
      cam: [[0, 768, 512, 1.3], [s('hook1', 6), 760, 520, 1.6], [s('hook1', 13), 600, 600, 1.9], [F, 720, 560, 2.2], [s('hook2', 6), 860, 540, 2.6], [e('hook2'), 760, 520, 1.4]],
      fires: [[755, 515]], tags: [{ text: 'GEORGE WASHINGTON · AGE 22', unit: french.length + va.length, a: s('hook1', 7), b: s('hook1', 14) }, { text: 'SENECA ALLIES · TANAGHRISSON', unit: french.length + va.length + 1, a: s('hook1', 9), b: s('hook1', 15) },
        { text: 'FRENCH PATROL', unit: 3, a: s('hook1', 15), b: e('hook1') }, { text: 'JUMONVILLE', unit: 7, a: s('hook2', 5), b: e('hook2') }],
      date: 'MAY 28, 1754', result: { text: '≈ 15 MINUTES · JUMONVILLE DEAD', a: s('hook2', 7.5) }, source: 'Source: National Park Service, Jumonville Glen' });
  }
  // HOOK — Monongahela flash
  { const A = s('hook4', 0), F = A + 0.8;
    out.push({ key: 'monF', img: 'boards/board_monongahela.png', bw: BW, bh: BH, a: A, b: s('hook4', 4.4), poses: POSES,
      units: [...block({ pose: 's_br', side: 'a', n: 12, from: [520, 620], cols: 6, gap: 44, fire: [F + 0.4], fallN: 5, fallAt: F + 0.6, seed: 3 }),
        ...block({ pose: 's_fr', side: 'b', n: 4, from: [760, 300], flip: true, cols: 4, gap: 70, fire: [F, F + 1.6] }), ...block({ pose: 's_native', side: 'b', n: 4, from: [1060, 640], flip: true, cols: 2, gap: 70, fire: [F + 0.3, F + 1.9] })],
      cam: [[A, 700, 520, 1.6], [A + 4.4, 640, 560, 2.0]], date: '1755' });
  }
  // Fort Necessity
  { const A = s('neces1', 0), F = s('neces1', 3);
    out.push({ key: 'nec', img: 'boards/board_necessity.png', bw: BW, bh: BH, a: A - 0.3, b: e('neces1', 0.4), poses: POSES,
      units: [...block({ pose: 's_va', side: 'a', n: 8, from: [700, 520], cols: 4, gap: 46, fire: [F + 1, F + 4], fallN: 2, fallAt: F + 5 }), { pose: 's_gw', side: 'a', path: [[0, 790, 470]], h: 100 },
        ...block({ pose: 's_fr', side: 'b', n: 6, from: [1250, 380], to: [1150, 420], go: [A, A + 3], flip: true, cols: 2, gap: 60, fire: [F, F + 2.5, F + 5] }),
        ...block({ pose: 's_native', side: 'b', n: 4, from: [640, 160], to: [660, 230], go: [A + 1, A + 3.5], cols: 4, gap: 70, fire: [F + 1.5, F + 4.5] })],
      cam: [[A, 768, 480, 1.3], [A + 5, 820, 460, 1.7], [e('neces1'), 760, 480, 2.0]], tags: [{ text: 'WASHINGTON', unit: 8, a: A + 2, b: A + 7 }],
      date: 'JULY 3, 1754', title: 'FORT NECESSITY', result: { text: 'WASHINGTON SURRENDERS', a: s('neces1', 10.5) }, source: 'Source: National Park Service' });
  }
  // Monongahela
  { const A = s('brad2', 0), F = s('brad2', 9);
    const col = block({ pose: 's_br', side: 'a', n: 16, from: [300, 860], to: [700, 560], go: [A, A + 8], cols: 4, gap: 46, fire: [F + 1, F + 4, F + 7], fallN: 6, fallAt: F + 5, flee: { at: s('brad3', 9), to: [260, 900] }, seed: 4 });
    out.push({ key: 'mon', img: 'boards/board_monongahela.png', bw: BW, bh: BH, a: A - 0.3, b: e('brad3', 0.3), poses: POSES,
      units: [...col, { pose: 's_br', side: 'a', path: [[0, 250, 900], [A + 8, 630, 640], [s('brad3', 8), 630, 640]], fall: s('brad3', 8.5), h: 100 },
        ...block({ pose: 's_fr', side: 'b', n: 6, from: [700, 220], to: [760, 330], go: [F - 2, F], flip: true, cols: 3, gap: 60, fire: [F, F + 3, F + 6, F + 9] }),
        ...block({ pose: 's_native', side: 'b', n: 6, from: [1150, 640], to: [1000, 600], go: [F - 1, F + 1], flip: true, cols: 3, gap: 60, fire: [F + 0.5, F + 3.5, F + 6.5] }),
        ...block({ pose: 's_native', side: 'b', n: 4, from: [380, 420], to: [450, 470], go: [F + 2, F + 4], cols: 2, gap: 60, fire: [F + 4.5, F + 7.5], seed: 9 })],
      cam: [[A, 640, 640, 1.3], [A + 8, 680, 560, 1.7], [F + 2, 720, 480, 1.4], [s('brad3', 4), 640, 560, 1.8], [e('brad3'), 520, 680, 1.5]],
      tags: [{ text: 'BRADDOCK', unit: 16, a: A + 6, b: s('brad3', 9) }, { text: 'FRENCH & CANADIANS', unit: 17, a: F + 1, b: F + 6 }, { text: 'NATIVE WARRIORS', unit: 23, a: F + 2, b: F + 7 }],
      date: 'JULY 9, 1755', title: 'THE MONONGAHELA', result: { text: 'BRITISH ARMY ROUTED', a: s('brad3', 10) }, source: src('National Park Service') });
  }
  // Rossbach — Prussians hidden behind the Janus Hill ridge, sweep onto the marching allied column
  { const A = s('ross1', 0), M = s('ross2', 0), F = s('ross3', 0);
    out.push({ key: 'ros', img: 'boards/board_rossbach.png', bw: BW, bh: BH, a: A + 4.5, b: e('ross3', 0.3), poses: POSES,
      units: [...block({ pose: 's_fr', side: 'b', n: 12, from: [220, 640], to: [720, 600], go: [A + 5, M + 8], cols: 6, gap: 44, fallN: 4, fallAt: F + 1, flee: { at: F + 4, to: [150, 900] } }),
        ...block({ pose: 's_au', side: 'b', n: 8, from: [150, 760], to: [600, 720], go: [A + 5, M + 8], cols: 4, gap: 44, fallN: 2, fallAt: F + 1.5, flee: { at: F + 4.2, to: [120, 960] }, seed: 5 }),
        ...block({ pose: 's_pr', side: 'a', n: 12, from: [1300, 170], to: [1000, 460], go: [M + 4, M + 10], flip: true, cols: 6, gap: 44, fire: [F, F + 2.4, F + 4.8] }),
        { pose: 's_fred', side: 'a', flip: true, path: [[0, 1400, 140], [M + 4, 1400, 140], [M + 10, 1150, 380]], h: 100 }],
      cam: [[A + 4.5, 768, 512, 1.3], [M, 1100, 300, 1.6], [M + 9, 850, 520, 1.5], [F + 3, 700, 620, 1.7], [e('ross3'), 600, 700, 1.4]],
      tags: [{ text: 'FREDERICK THE GREAT', unit: 32, a: M + 1, b: M + 8 }, { text: 'FRANCO-IMPERIAL ARMY', unit: 3, a: A + 7, b: M }, { text: 'JANUS HILL', unit: 26, a: M + 1, b: M + 4 }],
      date: 'NOVEMBER 5, 1757', title: 'ROSSBACH', result: { text: 'PRUSSIAN VICTORY · ~90 MINUTES', a: s('ross3', 7) }, source: src('Britannica: ≈22,000 Prussians vs ≈41,000') });
  }
  // Leuthen — snow; Austrian line through the village; Prussians appear from behind the hills on the left, oblique attack
  { const A = s('leut1', 0), M = s('leut2', 0), F = s('leut3', 0);
    out.push({ key: 'leu', img: 'boards/board_leuthen.png', bw: BW, bh: BH, a: A + 4.5, b: e('leut3', 0.3), poses: POSES,
      units: [...block({ pose: 's_au', side: 'b', n: 18, from: [920, 520], cols: 9, gap: 50, fire: [M + 8, F + 1], fallN: 6, fallAt: F + 2, flee: { at: F + 6, to: [1450, 560] } }),
        ...block({ pose: 's_pr', side: 'a', n: 14, from: [140, 260], to: [480, 640], go: [M, M + 9], cols: 7, gap: 46, fire: [M + 9, F, F + 2.5] }),
        { pose: 's_fred', side: 'a', path: [[0, 120, 380], [M, 120, 380], [M + 9, 380, 700]], h: 100 }],
      cam: [[A + 4.5, 768, 470, 1.3], [M, 400, 420, 1.6], [M + 9, 640, 560, 1.6], [F + 2, 760, 480, 1.8], [e('leut3'), 900, 500, 1.4]],
      tags: [{ text: 'AUSTRIAN LINE', unit: 4, a: A + 6, b: M + 3 }, { text: 'FREDERICK', unit: 32, a: M + 2, b: M + 9 }, { text: 'LEUTHEN CHURCH', unit: 13, a: F + 1, b: F + 6 }],
      date: 'DECEMBER 5, 1757', title: 'LEUTHEN', result: { text: 'PRUSSIA WINS BACK SILESIA', a: s('leut3', 7) }, source: src('Britannica: ≈35,000 Prussians vs 60,000+ Austrians') });
  }
  // Plassey — Company in the mango grove; Nawab's army on the plain; rain; Mir Jafar's wing stands still
  { const A = s('plas1', 0), R = s('plas2', 0), C = s('plas3', 0);
    out.push({ key: 'pla', img: 'boards/board_plassey.png', bw: BW, bh: BH, a: A + 1, b: e('plas3', 0.3), poses: POSES,
      units: [...block({ pose: 's_sepoy', side: 'a', n: 10, from: [520, 330], cols: 5, gap: 46, fire: [C + 1.5, C + 4], seed: 2 }), ...block({ pose: 's_br', side: 'a', n: 4, from: [640, 230], cols: 4, gap: 46, fire: [C + 2, C + 4.5] }),
        { pose: 's_clive', side: 'a', path: [[0, 420, 230]], h: 100 },
        ...block({ pose: 's_bengal', side: 'b', n: 12, from: [1150, 420], to: [820, 430], go: [C, C + 2.5], flip: true, cols: 6, gap: 46, fallN: 5, fallAt: C + 2.6, flee: { at: C + 6, to: [1450, 300] } }),
        ...block({ pose: 's_bengal', side: 'b', n: 10, from: [1220, 800], flip: true, cols: 5, gap: 46, seed: 6 })],
      cam: [[A + 1, 768, 512, 1.3], [A + 8, 700, 360, 1.6], [R + 8, 1100, 600, 1.5], [C, 900, 450, 1.6], [C + 8, 1200, 760, 1.6], [e('plas3'), 800, 500, 1.3]],
      fires: [[1300, 230], [880, 560]], tags: [{ text: 'ROBERT CLIVE', unit: 14, a: A + 6, b: R + 2 }, { text: 'EAST INDIA COMPANY ≈3,000', unit: 2, a: A + 8, b: R + 6 }, { text: "NAWAB'S ARMY ≈50,000", unit: 17, a: A + 11, b: R + 10 }, { text: "MIR JAFAR'S WING · WAITS", unit: 30, a: C + 6, b: e('plas3') }],
      date: 'JUNE 23, 1757', title: 'PLASSEY', result: { text: 'THE COMPANY WINS BENGAL', a: s('plas3', 10) }, source: src('National Army Museum') });
  }
  // Quebec — British line on the plateau (after the cliff path), French line marching from the city
  { const A = s('queb3', 0), F = s('queb3', 9), B2 = s('queb4', 0);
    out.push({ key: 'que', img: 'boards/board_quebec.png', bw: BW, bh: BH, a: A - 0.3, b: s('queb4', 9), poses: POSES,
      units: [...block({ pose: 's_br', side: 'a', n: 14, from: [520, 260], cols: 2, gap: 48, fire: [F, F + 2, B2 + 1], seed: 8 }), { pose: 's_wolfe', side: 'a', path: [[0, 430, 420]], fall: B2 + 3, h: 100 },
        ...block({ pose: 's_fr', side: 'b', n: 14, from: [1200, 260], to: [800, 300], go: [A + 1, F - 0.3], flip: true, cols: 2, gap: 48, fire: [F - 1.2], fallN: 5, fallAt: F + 0.3, flee: { at: B2 + 1.5, to: [1320, 420] } }),
        { pose: 's_montcalm', side: 'b', flip: true, path: [[0, 1290, 420], [A + 1, 1290, 420], [F - 0.3, 900, 420], [B2 + 1.5, 900, 420], [B2 + 4, 1300, 460]], h: 100 }],
      cam: [[A - 0.3, 768, 480, 1.3], [A + 6, 800, 420, 1.5], [F, 700, 400, 1.8], [B2 + 2, 700, 440, 1.5], [s('queb4', 9), 900, 440, 1.4]],
      tags: [{ text: 'WOLFE', unit: 14, a: A + 1, b: B2 + 4 }, { text: 'MONTCALM', unit: 29, a: A + 2, b: B2 + 6 }, { text: 'PLAINS OF ABRAHAM', unit: 3, a: A + 0.5, b: A + 5 }],
      date: 'SEPTEMBER 13, 1759', title: 'THE PLAINS OF ABRAHAM', result: { text: 'QUEBEC FALLS', a: s('queb4', 5.5) }, source: src('Plains of Abraham: ≈4,400 British vs ≈3,600 French') });
  }
  // Quiberon Bay — French fleet runs into the reef-filled bay in a gale; Hawke follows
  { const A = s('quib1', 0), Q = s('quib2', 0);
    const fr = ([[720, 520], [880, 600], [620, 640], [980, 500], [800, 720]] as [number, number][]).map(([x, y], i): Soldier => ({ pose: 'ship_fr', side: 'b', path: [[0, x - 500, y + 60], [A + 1, x - 500, y + 60], [A + 12, x, y], [Q + 8, x + 120, y - 60 - i * 20]], fire: [Q + 2 + i * 0.7], fall: i < 3 ? Q + 6 + i * 1.6 : undefined, h: 230 }));
    const br = ([[200, 760], [120, 600], [320, 880], [40, 820]] as [number, number][]).map(([x, y], i): Soldier => ({ pose: 'ship_br', side: 'a', path: [[0, x - 300, y], [A + 4, x - 300, y], [Q + 1, x + 250, y - 120], [Q + 9, x + 520, y - 220]], fire: [Q + 1.4 + i * 0.6, Q + 5 + i * 0.5], fall: i === 3 ? Q + 11 : undefined, h: 220 }));
    out.push({ key: 'qui', img: 'boards/board_quiberon.png', bw: BW, bh: BH, a: A - 0.3, b: e('quib2', 0.3), poses: POSES, units: [...fr, ...br],
      cam: [[A, 768, 512, 1.3], [A + 10, 760, 560, 1.4], [Q + 4, 820, 520, 1.6], [e('quib2'), 900, 460, 1.4]],
      tags: [{ text: 'CONFLANS · FRENCH FLEET', unit: 0, a: A + 3, b: A + 10 }, { text: 'HAWKE · BRITISH FLEET', unit: 5, a: A + 9, b: Q + 4 }],
      date: 'NOVEMBER 20, 1759', title: 'QUIBERON BAY', result: { text: 'NO INVASION OF BRITAIN', a: s('quib2', 11) }, source: 'Source: Royal Museums Greenwich · ship counts not shown' });
  }
  // Kunersdorf — Russians in redoubts on the sandy hill; Prussians attack from the lower left, then Laudon's counterattack
  { const A = s('kun1', 0), M = s('kun2', 0), F = s('kun3', 0);
    out.push({ key: 'kun', img: 'boards/board_kunersdorf.png', bw: BW, bh: BH, a: A + 4.5, b: e('kun3', 0.3), poses: POSES,
      units: [...block({ pose: 's_ru', side: 'b', n: 14, from: [1000, 230], cols: 7, gap: 50, fire: [M + 4, M + 6.5, M + 9], fallN: 2, fallAt: M + 1 }),
        ...block({ pose: 's_pr', side: 'a', n: 16, from: [250, 760], to: [760, 420], go: [A + 6, M + 3], cols: 8, gap: 46, fire: [M + 2, M + 5], fallN: 7, fallAt: M + 6, flee: { at: F + 1, to: [150, 900] }, seed: 7 }),
        { pose: 's_fred', side: 'a', path: [[0, 200, 860], [A + 6, 200, 860], [M + 3, 560, 560], [F + 1, 560, 560], [F + 4, 160, 900]], h: 100 },
        ...block({ pose: 's_au', side: 'b', n: 10, from: [1450, 700], to: [900, 560], go: [M + 8, F + 2], flip: true, cols: 5, gap: 46, fire: [F + 2.5], seed: 3 })],
      cam: [[A + 4.5, 768, 512, 1.3], [M, 800, 380, 1.6], [M + 9, 1100, 560, 1.5], [F + 2, 700, 600, 1.6], [e('kun3'), 500, 700, 1.4]],
      tags: [{ text: 'FREDERICK', unit: 30, a: A + 7, b: M + 2 }, { text: 'RUSSIAN REDOUBTS', unit: 3, a: A + 6, b: M + 2 }, { text: "LAUDON'S CAVALRY", unit: 31, a: M + 9, b: F + 4 }],
      date: 'AUGUST 12, 1759', title: 'KUNERSDORF', result: { text: 'PRUSSIAN ARMY SHATTERED', a: s('kun3', 5) }, source: src('U.S. Army University Press: ≈50,000 Prussians vs ≈59,000') });
  }
  return out;
}
const BOARDS = boards();
const SCENES: [number, number][] = [[s('hook4', 8.8), e('hook4', 0.3)], [s('neces2', 0.3), s('neces2', 9)], [s('brad4', -0.3), s('brad4', 5.5)], [s('acad1', 12), e('acad1', 0.3)], [s('plas4', 0.2), s('plas4', 6.5)], [s('queb2', 3), e('queb2', 0.3)], [s('kun3', 8.5), e('kun3', 0.3)], [s('paris1', -0.2), s('paris1', 4.2)], [s('debt2', 10), e('debt2', 0.3)]];

// theatre plates of the hook (spark from Jumonville to each)
const THEATRES: { k: string[]; at: LL; name: string; t: number }[] = [
  { k: ['thirteen', 'newFrance'], at: [-76, 50], name: 'NORTH AMERICA', t: 4.5 }, { k: ['prussia', 'austria', 'france'], at: [24, 46.5], name: 'EUROPE', t: 6.0 },
  { k: ['senegal'], at: [-15, 14.5], name: 'WEST AFRICA', t: 7.2 }, { k: ['bengal', 'carnatic'], at: [84, 18], name: 'INDIA', t: 8.3 },
  { k: ['cuba'], at: [-79, 22], name: 'CARIBBEAN', t: 9.4 }, { k: ['philippines'], at: [122, 13], name: 'PHILIPPINES', t: 10.5 },
];

function scenes(x: Ctx) {
  const c = COL;
  for (const b of BOARDS) { battleBoard(x, { ...b, colors: { a: RED, b: BLUE } }); boardSfx(x, b, 0.32); }
  // ambience + accents (rights-free synthesized SFX, deliverables/atlas-rihla-test/build/build_sfx.py)
  sfx(x, 'rainN', 'rain.wav', s('neces1', 0), 0.18, 14); sfx(x, 'rainP', 'rain.wav', s('plas2', 0), 0.2, 17); sfx(x, 'thP', 'thunder.wav', s('plas2', 6), 0.3, 5);
  sfx(x, 'windQ', 'wind.wav', s('quib1', 0), 0.2, 30); sfx(x, 'thQ', 'thunder.wav', s('quib1', 3), 0.25, 5); sfx(x, 'bellsP', 'bells.wav', s('paris1', 0), 0.18, 5);
  sfx(x, 'ttl', 'boom.wav', s('hook5', 2.6), 0.4, 4); sfx(x, 'h3w', 'whoosh.wav', s('hook3', 2.2), 0.3, 2); sfx(x, 'tick', 'tick.wav', s('hook2', 3), 0.2, 3);
  for (const th of THEATRES) sfx(x, 'h3p' + th.name, 'pop.wav', s('hook3', th.t), 0.25, 1);
  ([['nece', s('neces2', 0.3)], ['acad', s('acad1', 12)], ['plasI', s('plas4', 0.2)], ['cliff', s('queb2', 3)], ['bradI', s('brad4', -0.3)], ['cliffH', s('hook4', 8.8)], ['fredI', s('kun3', 8.5)], ['treat', s('paris1', -0.2)], ['procI', s('debt2', 10)]] as [string, number][])
    .forEach(([k, a]) => sfx(x, 'sc' + k, 'paper.wav', a, 0.28, 2));
  ([s('ohio3', 12), s('ohio5', 2), s('brad4', 1), s('dipl2', 10), s('sax2', 4), s('beng1', 12), s('plas4', 8), s('queb4', 9.5), s('sea1', 13), s('berl1', 4.5), s('spa1', 5), s('spa2', 6.5), s('debt3', 9.5), s('fra1', 7)] as number[])
    .forEach((a, i) => sfx(x, 'st' + i, 'boom.wav', a, 0.22, 3));

  // ── HOOK3: tear to the world map — the spark spreads to every theatre ──
  for (const th of THEATRES) {
    for (const k of th.k) plate(x, 'h3' + k, G(k), s('hook3', th.t), e('hook3', 0.2), '#d8342c', { lift: 8 });
    spark(x, 'h3' + th.name, P.jumon, th.at, s('hook3', th.t - 0.7), 0.7, 0.6);
    x.html.push(<HookLabel key={'hl' + th.name} t={x.t} a={s('hook3', th.t + 0.2)} b={e('hook3', 0)} at={x.scr(th.at)} text={th.name} />);
  }
  legend(x, 'h3', s('hook3', 5), e('hook3', 0.2), 'THE SEVEN YEARS’ WAR', [['#d8342c', 'Theatres of war'], ['battle', 'Major battles'], ['route', 'Fleets']]);
  battleIcon(x, 'h3q', P.quebec, s('hook3', 5), e('hook3'), 'QUEBEC 1759'); battleIcon(x, 'h3r', P.rossbach, s('hook3', 6.5), e('hook3'), 'ROSSBACH 1757', true);
  battleIcon(x, 'h3p', P.plassey, s('hook3', 8.8), e('hook3'), 'PLASSEY 1757'); battleIcon(x, 'h3m', P.manila, s('hook3', 11), e('hook3'), 'MANILA 1762', true);
  ([[P.brest, [-62, 44]], [P.brest, [-17, 14]], [P.brest, [75, 12]], [P.london, [-78, 21]]] as [LL, LL][]).forEach(([a, b], i) => link(x, 'h3f' + i, a, b, s('hook3', 11.5 + i * 0.4), e('hook3'), { d: 1.2, bend: 0.15 }));
  // HOOK4: Prussia surrounded (between the two flashes)
  plate(x, 'h4pr', G('prussia'), s('hook4', 4.5), s('hook4', 8.9), '#2b3f7a', { lift: 12 });
  inkLine(x, 'h4fr', [[2.3, 48.8], [8, 50.5], [11, 51.8]], s('hook4', 5.2), s('hook4', 6.5), { color: COL.fr, w: 10, to: s('hook4', 8.9), arrow: true });
  inkLine(x, 'h4au', [[16.4, 48.2], [15.8, 49.6], [15.2, 50.8]], s('hook4', 5.6), s('hook4', 6.9), { color: '#d8c07a', w: 10, to: s('hook4', 8.9), arrow: true });
  inkLine(x, 'h4ru', [[30, 55], [24, 54.5], [20, 54]], s('hook4', 6.0), s('hook4', 7.3), { color: COL.ru, w: 10, to: s('hook4', 8.9), arrow: true });
  face(x, { key: 'h4fPr', at: [13.3, 52.6], a: s('hook4', 5), b: s('hook4', 8.9), mood: 'shock', look: [16, 48], s: 0.9 });
  scene(x, 'h4cliff', 'ill/cliff.png', s('hook4', 8.8), e('hook4', 0.3));
  // HOOK5: the map turns red — the payoff + title
  for (const k of ['thirteen', 'canada', 'louisianaE', 'florida', 'bengal']) plate(x, 'h5' + k, G(k), s('hook5', 0.3), e('hook5', 0.3), '#d8342c', { lift: 10 });
  title3d(x, 'title', s('hook5', 2.6), e('hook5', 0.4), 'THE SEVEN YEARS’ WAR', '1754 – 1763 · A WAR ACROSS THE GLOBE');

  // ── CH1 Ohio ──
  face(x, { key: 'fFr1', at: [-84, 47.5], a: s('ohio1', 3), b: e('ohio1'), mood: 'smug', look: [-77, 38], s: 1.1 });
  face(x, { key: 'fBr1', at: [-78.3, 37.6], a: s('ohio1', 8), b: e('ohio1'), mood: 'worried', look: [-84, 47.5], s: 0.8 });
  inkLine(x, 'arc', [[-71.2, 46.8], [-73.6, 45.5], [-79.5, 43.4], [-83, 42.3], [-87.6, 41.8], [-89.6, 38.6], [-90.2, 35], [-91.1, 32.3], [-90.07, 29.95]], s('ohio1', 4), s('ohio1', 10), { color: COL.fr, w: 7, dash: true, to: e('ohio1') });
  figure(x, { key: 'shaw', pose: 's_native', at: [-82.8, 39.9], a: s('ohio2', 3), b: e('ohio2'), poses: POSES, name: 'SHAWNEE', h: 130, dx: -90 });
  figure(x, { key: 'lena', pose: 's_native', at: [-82.8, 39.9], a: s('ohio2', 4), b: e('ohio2'), poses: POSES, name: 'LENAPE', h: 130, dx: 60, flip: true });
  face(x, { key: 'fOhio', at: [-82.5, 41.3], a: s('ohio2', 6), b: e('ohio2'), mood: 'worried', look: P.montreal, s: 0.7 });
  link(x, 'ohTr1', [-82.6, 40.4], P.montreal, s('ohio2', 8), e('ohio2'), { caption: 'TRADE · FRENCH', d: 0.8, bend: -0.2, color: '#9cc0ff' });
  link(x, 'ohTr2', [-82.6, 40.0], P.williamsburg, s('ohio2', 9.5), e('ohio2'), { caption: 'TRADE · BRITISH', d: 0.8, bend: 0.2, color: '#ff9c9c' });
  stamp(x, 'forks', s('ohio3', 1), s('ohio3', 4.5), 'THE KEY: THE FORKS', GOLD, 380, 90);
  inkLine(x, 'gw53', [[-76.7, 37.27], [-78.2, 38.6], [-79.4, 39.7], [-80.0, 40.44], [-80.1, 41.9]], s('ohio3', 5), s('ohio3', 9), { color: COL.br, w: 6, dash: true, to: s('ohio3', 13), arrow: true });
  figure(x, { key: 'gw53', pose: 's_gw', at: P.williamsburg, walk: [[-80.0, 41.6], s('ohio3', 5), s('ohio3', 9)], a: s('ohio3', 5), b: s('ohio3', 12), poses: POSES, name: 'GEORGE WASHINGTON', sub: 'age 21 · a message for the French', h: 130 });
  figure(x, { key: 'frDuq', pose: 's_fr', at: P.forks, a: s('ohio3', 11), b: e('ohio3'), poses: POSES, name: 'FORT DUQUESNE', h: 120, dx: 40, flip: true });
  stamp(x, 'nope', s('ohio3', 12), e('ohio3', 0.3), 'THE FRENCH ANSWER: NO', COL.fr, 380, 80);
  portrait(x, 'pGW', 'portraits/washington.jpg', [300, 330], s('ohio4', 0.5), s('ohio4', 8), 'GEORGE WASHINGTON', { sub: 'portrait painted 42 years later', screen: true, size: 200 });
  figure(x, { key: 'tana', pose: 's_native', at: [-79.4, 39.6], a: s('ohio4', 3), b: s('ohio4', 10), poses: POSES, name: 'TANAGHRISSON', sub: 'Seneca leader', h: 130, dx: 70 });
  figure(x, { key: 'gw54', pose: 's_gw', at: [-79.4, 39.6], a: s('ohio4', 3), b: s('ohio4', 10), poses: POSES, h: 130, dx: -70 });
  panel(x, 'twoStories', s('ohio4', 10), e('ohio4', 0.3), [['FRANCE SAID', 'AN ENVOY', COL.fr], ['WASHINGTON SAID', 'A SPY', COL.br]], 2.5);
  figure(x, { key: 'villiers', pose: 's_fr', at: P.duquesne, walk: [[-79.62, 39.9], s('ohio5', 3), s('ohio5', 9)], a: s('ohio5', 1), b: e('ohio5'), poses: POSES, name: 'LOUIS COULON DE VILLIERS', sub: "Jumonville's brother", h: 130, flip: false });
  stamp(x, 'revenge', s('ohio5', 2), s('ohio5', 5), 'REVENGE', COL.fr, 380, 110);
  scene(x, 'nece', 'ill/necessity.png', s('neces2', 0.3), s('neces2', 9));
  bigT(x, 'assas', s('neces2', 1), s('neces2', 8.5), <>HE SIGNED: “<span style={{ color: COL.br }}>ASSASSINATION</span>”</>, '#ffffff', 52);
  chips(x, 'first', s('neces2', 10), e('neces2', 0.3), ['THE FIRST SURRENDER OF A WORLD WAR'], 0, GOLD);

  // ── CH2 forest ──
  inkLine(x, 'brad', [[-78.76, 39.65], [-79.2, 39.75], [-79.6, 40.0], [-79.91, 40.38]], s('brad1', 2), s('brad1', 12), { color: COL.br, w: 9, to: e('brad1'), arrow: true });
  figure(x, { key: 'brad', pose: 's_br', at: P.cumberland, walk: [P.monong, s('brad1', 2), s('brad1', 12)], a: s('brad1', 1), b: e('brad1'), poses: POSES, name: 'GEN. EDWARD BRADDOCK', sub: 'redcoats + colonial troops', h: 140 });
  counter(x, 'bradN', s('brad1', 12), e('brad1', 0.3), 1300, 'IN THE MARCHING COLUMN', { prefix: '~', color: COL.br, sub: 'most accounts · estimates vary' });
  scene(x, 'bradI', 'ill/braddock.png', s('brad4', -0.3), s('brad4', 5.5));
  chips(x, 'bradAfter', s('brad4', 5.5), e('brad4', 0.3), ['BRADDOCK † JULY 13', 'HUNDREDS KILLED OR WOUNDED', 'WASHINGTON LEADS THE RETREAT'], 2, GOLD);
  face(x, { key: 'fBr2', at: [-78.3, 39.2], a: s('brad4', 0.5), b: e('brad4'), mood: 'shock', look: P.monong, s: 0.9 });
  scene(x, 'acad', 'ill/acadians.png', s('acad1', 12), e('acad1', 0.3));
  inkLine(x, 'acadA', [[-64.3, 45.1], [-66.5, 43.2], [-70.5, 41.5], [-75, 38.5], [-76.2, 36.8]], s('acad1', 4), s('acad1', 9), { color: '#ffffff', w: 5, dash: true, to: s('acad1', 12), arrow: true });
  inkLine(x, 'acadB', [[-64.3, 45.1], [-65.5, 42.5], [-71, 39.5], [-79.5, 32.5]], s('acad1', 5), s('acad1', 10), { color: '#ffffff', w: 5, dash: true, to: s('acad1', 12), arrow: true });
  face(x, { key: 'fAcad', at: [-63.2, 45.6], a: s('acad1', 2), b: s('acad1', 12), mood: 'worried', look: [-70, 40], s: 0.8 });
  bigT(x, 'acadT', s('acad1', 19), e('acad1', 0.3), 'THE END OF A HOMELAND', '#ffffff', 56);

  // ── CH3 Europe: the alliances flip (raised plates by camp) ──
  const ALLY_A = ['britain', 'prussia', 'hanover'], ALLY_B = ['france', 'austria', 'russia', 'sweden'];
  ALLY_A.forEach((k, i) => plate(x, 'dA' + k, G(k), s('dipl1', 3 + i * 0.6), e('dipl1', 0.2), '#d8342c', { lift: 12 }));
  ALLY_B.forEach((k, i) => plate(x, 'dB' + k, G(k), s('dipl1', 6 + i * 0.8), e('dipl1', 0.2), '#2f6fe0', { lift: 12 }));
  legend(x, 'dipl', s('dipl1', 4), e('dipl1'), '1756 · NEW ALLIANCES', [['#d8342c', 'Britain · Prussia · Hanover'], ['#2f6fe0', 'France · Austria · Russia · Sweden']]);
  bigT(x, 'drev', s('dipl1', 12), e('dipl1', 0.3), 'THE DIPLOMATIC REVOLUTION', '#ffffff', 54);
  portrait(x, 'pMT', 'portraits/elizabeth.jpg', [1650, 330], s('dipl1', 9), e('dipl1'), 'EMPRESS ELIZABETH', { sub: 'Russia', screen: true, size: 170, color: COL.ru });
  link(x, 'money', P.london, P.berlin, s('dipl2', 2), s('dipl2', 8.5), { caption: '£ BRITISH MONEY', d: 0.9, bend: -0.25, color: GOLD });
  stamp(x, 'minorca', s('dipl2', 10), s('dipl2', 14.5), 'MINORCA LOST', COL.fr, 380, 100);
  chips(x, 'byng', s('dipl2', 15), e('dipl2', 0.3), ['ADMIRAL JOHN BYNG', 'COURT-MARTIALED · SHOT · 1757'], 1, COL.br);
  portrait(x, 'pFred', 'portraits/frederick.jpg', [1650, 360], s('sax1', 1), e('sax2', -10), 'FREDERICK THE SECOND', { sub: 'King of Prussia · "the Great"', screen: true, size: 200, color: '#2b3f7a' });
  plate(x, 'sPr', G('prussia'), s('sax1', 2), e('sax1', 0.2), '#2b3f7a', { lift: 14 });
  inkLine(x, 'sxFr', [[2.3, 48.8], [8, 50.5], [11, 51.8]], s('sax1', 4), s('sax1', 6), { color: COL.fr, w: 10, to: e('sax1'), arrow: true });
  inkLine(x, 'sxAu', [[16.4, 48.2], [15.8, 49.6], [15.2, 50.8]], s('sax1', 5), s('sax1', 7), { color: '#d8c07a', w: 10, to: e('sax1'), arrow: true });
  inkLine(x, 'sxRu', [[30, 55], [24, 54.5], [20, 54]], s('sax1', 6), s('sax1', 8), { color: COL.ru, w: 10, to: e('sax1'), arrow: true });
  inkLine(x, 'sxIn', [[13.4, 52.5], [13.6, 51.8], [13.8, 51.1]], s('sax2', 1), s('sax2', 4), { color: '#2b3f7a', w: 12, to: e('sax2'), arrow: true });
  figure(x, { key: 'fredS', pose: 's_fred', at: [13.4, 52.4], walk: [[13.6, 51.5], s('sax2', 1), s('sax2', 4)], a: s('sax2', 1), b: e('sax2'), poses: POSES, h: 140 });
  stamp(x, 'noDecl', s('sax2', 4), s('sax2', 8), 'NO DECLARATION OF WAR', '#2b3f7a', 380, 80);
  face(x, { key: 'fSax', at: [14.6, 50.9], a: s('sax2', 3), b: e('sax2'), mood: (tt) => (tt < s('sax2', 8) ? 'shock' : 'worried'), look: [13.4, 52.5], s: 0.7 });
  face(x, { key: 'fAu3', at: [16.5, 47.8], a: s('sax2', 12), b: e('sax2'), mood: 'angry', look: [13.4, 52.5], s: 0.9 });

  // ── CH4 battle intros on the map (boards tear in a few seconds later) ──
  battleIcon(x, 'ross', P.rossbach, s('ross1', 0.5), s('ross1', 4.8), 'ROSSBACH 1757'); battleIcon(x, 'leut', P.leuthen, s('leut1', 0.5), s('leut1', 4.8), 'LEUTHEN 1757');
  plate(x, 'leSil', G('silesia'), s('leut1', 1), s('leut1', 4.8), '#d8c07a', { lift: 12 });

  // ── CH5 Bengal ──
  portrait(x, 'pSiraj', 'portraits/siraj.jpg', [1650, 360], s('beng1', 2), e('beng1'), 'SIRAJ-UD-DAULAH', { sub: 'Nawab of Bengal', screen: true, size: 200, color: COL.bengal });
  stamp(x, 'calc', s('beng1', 12), e('beng1', 0.3), 'CALCUTTA CAPTURED · 1756', COL.bengal, 380, 80);
  inkLine(x, 'clive', [[80.27, 13.08], [83, 15], [86.5, 19], [88.36, 22.57]], s('beng2', 1), s('beng2', 5), { color: COL.br, w: 8, dash: true, to: s('beng2', 10), arrow: true });
  portrait(x, 'pClive', 'portraits/clive.jpg', [270, 360], s('beng2', 1), s('beng2', 10), 'ROBERT CLIVE', { sub: 'East India Company', screen: true, size: 200 });
  figure(x, { key: 'mirJ', pose: 's_bengal', at: P.murshidabad, a: s('beng2', 12), b: e('beng2'), poses: POSES, name: 'MIR JAFAR', sub: "one of the Nawab's commanders", h: 140, dx: 80, flip: true });
  link(x, 'deal', P.calcutta, P.murshidabad, s('beng2', 14), e('beng2'), { caption: 'SECRET DEAL: THE THRONE', d: 0.8, bend: 0.3, color: GOLD });
  scene(x, 'plasI', 'ill/plassey.png', s('plas4', 0.2), s('plas4', 6.5));
  stamp(x, 'puppet', s('plas4', 8), e('plas4', 0.3), 'A COMPANY WITH AN ARMY', COL.company, 380, 80);
  face(x, { key: 'fBen', at: [88.0, 25.2], a: s('plas4', 7), b: e('plas4'), mood: 'angry', look: P.calcutta, s: 0.8 });

  // ── CH6 1759 ──
  portrait(x, 'pPitt', 'portraits/pitt.jpg', [1650, 360], s('pitt1', 1), e('pitt1'), 'WILLIAM PITT', { sub: "Britain's war leader", screen: true, size: 200 });
  ([[P.quebec, 'QUEBEC'], [P.minden, 'MINDEN'], [P.lagos, 'LAGOS'], [P.quiberon, 'QUIBERON BAY']] as [LL, string][]).forEach(([p, n], i) => { spark(x, 'p59' + n, P.london, p, s('pitt1', 7 + i * 1.6), 0.7, 0.7); battleIcon(x, 'p59' + n, p, s('pitt1', 7.7 + i * 1.6), e('pitt1'), n + ' 1759', i % 2 === 1); });
  portrait(x, 'pWolfe', 'portraits/wolfe.jpg', [270, 360], s('queb1', 1), e('queb1'), 'GEN. JAMES WOLFE', { screen: true, size: 190 });
  portrait(x, 'pMont', 'portraits/montcalm.jpg', [1650, 360], s('queb1', 4), e('queb1'), 'MARQUIS DE MONTCALM', { screen: true, size: 190, color: '#2f6fe0' });
  scene(x, 'cliff', 'ill/cliff.png', s('queb2', 3), e('queb2', 0.3));
  stamp(x, 'q4', s('queb4', 9.5), e('queb4', 0.3), '1760: NEW FRANCE IS GONE', COL.br, 380, 80);
  inkLine(x, 'minden', [[8.0, 51.0], [8.92, 52.29]], s('sea1', 1), s('sea1', 3), { color: COL.br, w: 8, to: s('sea1', 7), arrow: true });
  battleIcon(x, 'mind', P.minden, s('sea1', 2.5), s('sea1', 7), 'MINDEN · ALLIED WIN'); battleIcon(x, 'lag', P.lagos, s('sea1', 5), s('sea1', 10), 'LAGOS · BRITISH NAVAL WIN', true);
  inkLine(x, 'invade', [[-4.49, 48.39], [-5.5, 50], [-6, 51.6]], s('sea1', 12), s('sea1', 15), { color: COL.fr, w: 8, dash: true, to: e('sea1'), arrow: true });
  stamp(x, 'invadeS', s('sea1', 13), e('sea1', 0.3), 'PLAN: INVADE BRITAIN', COL.fr, 380, 80);

  // ── CH7 ──
  scene(x, 'fredI', 'ill/frederick.png', s('kun3', 8.5), e('kun3', 0.3));
  bigT(x, 'allLost', s('kun3', 9), e('kun3', 0.2), '“ALL IS LOST”', '#ffffff', 64);
  inkLine(x, 'berRu', [[16.8, 52.8], [15.2, 52.6], [13.6, 52.52]], s('berl1', 1), s('berl1', 4), { color: COL.ru, w: 10, to: e('berl1'), arrow: true });
  inkLine(x, 'berAu', [[14.5, 50.5], [13.9, 51.5], [13.45, 52.4]], s('berl1', 1.5), s('berl1', 4.5), { color: '#d8c07a', w: 10, to: e('berl1'), arrow: true });
  stamp(x, 'berlin', s('berl1', 4.5), s('berl1', 9), 'BERLIN TAKEN · RANSOM PAID', COL.ru, 380, 80);
  face(x, { key: 'fPr7', at: [13.3, 53.4], a: s('berl1', 3), b: e('berl1'), mood: 'shock', look: [16.8, 52.8], s: 0.9 });
  portrait(x, 'pEliz', 'portraits/elizabeth.jpg', [1650, 360], s('mir1', 1), s('mir1', 5.5), 'EMPRESS ELIZABETH †', { sub: 'January 1762', screen: true, size: 190, color: '#333' });
  figure(x, { key: 'peter', pose: 's_ru', at: P.stpete, a: s('mir1', 5), b: e('mir1'), poses: POSES, name: 'PETER THE THIRD', sub: 'a fan of Frederick', h: 140 });
  link(x, 'peace', P.stpete, P.berlin, s('mir1', 7), e('mir1'), { caption: 'PEACE · TERRITORY RETURNED · TROOPS LENT', d: 1, bend: -0.2, color: GOLD });
  plate(x, 'mirPr', G('prussia'), s('mir2', 0.5), e('mir2', 0.2), '#2b3f7a', { lift: 14 });
  bigT(x, 'miracle', s('mir2', 0.5), e('mir2', 0.3), <>THE <span style={{ color: GOLD }}>MIRACLE</span> OF THE HOUSE OF BRANDENBURG</>, '#ffffff', 46);

  // ── CH8 Spain ──
  plate(x, 'spSp', G('spain'), s('spa1', 1), e('spa1', 0.2), '#e0b12a', { lift: 12 }); plate(x, 'spNs', G('newSpain'), s('spa1', 2), e('spa1', 0.2), '#e0b12a', { lift: 10 });
  plate(x, 'spCu', G('cuba'), s('spa1', 3), e('spa1', 0.2), '#e0b12a', { lift: 10 }); plate(x, 'spPh', G('philippines'), s('spa1', 4), e('spa1', 0.2), '#e0b12a', { lift: 10 });
  stamp(x, 'late', s('spa1', 5), e('spa1', 0.3), 'TOO LATE', COL.sp, 380, 110);
  inkLine(x, 'hav', [[-60, 18], [-70, 21.5], [-78, 23.5], [-82.2, 23.2]], s('spa2', 0.5), s('spa2', 3), { color: COL.br, w: 8, dash: true, to: s('spa2', 10), arrow: true });
  battleIcon(x, 'havI', P.havana, s('spa2', 3), s('spa2', 10), 'SIEGE OF HAVANA');
  stamp(x, 'havS', s('spa2', 6.5), s('spa2', 10), 'HAVANA SURRENDERS', COL.br, 380, 90);
  inkLine(x, 'man', [[80.3, 13.1], [95, 6], [110, 8], [120.9, 14.5]], s('spa2', 12), s('spa2', 15), { color: COL.br, w: 8, dash: true, to: e('spa2'), arrow: true });
  battleIcon(x, 'manI', P.manila, s('spa2', 14.5), e('spa2'), 'MANILA TAKEN', true);

  // ── CH9 the price ──
  scene(x, 'treat', 'ill/treaty.png', s('paris1', -0.2), s('paris1', 4.2));
  recap(x, 'who', s('paris1', 5), e('paris1', 0.3), 'TREATY OF PARIS · 1763', [['CANADA → BRITAIN', s('paris1', 5.5), COL.br], ['EAST OF THE MISSISSIPPI → BRITAIN', s('paris1', 7), COL.br], ['FLORIDA → BRITAIN', s('paris1', 10), COL.br], ['HAVANA → BACK TO SPAIN', s('paris1', 11.5), COL.sp], ['LOUISIANA → SPAIN', s('paris1', 14), COL.sp]]);
  battleIcon(x, 'hub', P.hubertusburg, s('paris2', 7), s('paris2', 14), 'HUBERTUSBURG · FEB 15, 1763');
  plate(x, 'hubSil', G('silesia'), s('paris2', 10), s('paris2', 15), '#2b3f7a', { lift: 12 });
  counter(x, 'dead', s('paris2', 14), e('paris2', 0.3), 1000000, 'DEATHS IN CENTRAL EUROPE ALONE', { prefix: '~', color: '#ffffff', sub: 'scholarly estimate (Oxford, Global History of the Seven Years’ War) · not a firm count' });
  for (const k of ['britain', 'thirteen', 'canada', 'louisianaE', 'florida', 'novaScotia']) plate(x, 'p3' + k, G(k), s('paris3', 0.5), e('paris3', 0.2), '#d8342c', { lift: 12 });
  face(x, { key: 'fBr9', at: [-2, 54.5], a: s('paris3', 2), b: e('paris3'), mood: 'smug', look: [-80, 45], s: 0.9 });
  counter(x, 'debt', s('debt1', 1), e('debt1', 0.3), 2, 'BRITAIN’S NATIONAL DEBT', { prefix: '×', suffix: '', color: COL.br, sub: 'almost doubled, 1756 → 1763' });
  inkLine(x, 'procl', [[-69.5, 47.3], [-73.5, 45.0], [-75.6, 42.5], [-78.2, 41.6], [-80.0, 39.6], [-81.7, 37.4], [-83.3, 35.2], [-84.6, 33.5], [-85.2, 31.2]], s('debt2', 2), s('debt2', 6), { color: GOLD, w: 9, dash: true, head: false, to: e('debt2') });
  face(x, { key: 'fCol', at: [-77.4, 39.4], a: s('debt2', 7), b: e('debt3'), mood: 'angry', look: P.london, s: 0.9 });
  scene(x, 'procI', 'ill/proclamation.png', s('debt2', 10), e('debt2', 0.3));
  chips(x, 'taxes', s('debt3', 1), s('debt3', 8), ['SUGAR ACT 1764', 'STAMP ACT 1765', 'TEA 1773'], -1, COL.br);
  stamp(x, 'rev', s('debt3', 9.5), e('debt3', 0.3), '1775: REVOLUTION', '#ffffff', 380, 100);
  face(x, { key: 'fFr9', at: [2.4, 47.2], a: s('fra1', 1), b: e('fra1'), mood: 'worried', look: [2.35, 48.86], s: 1.0 });
  stamp(x, 'r1789', s('fra1', 7), e('fra1', 0.3), '1789: FRENCH REVOLUTION', COL.fr, 380, 80);

  // ── Ending ──
  figure(x, { key: 'gwEnd', pose: 's_gw', at: P.jumon, a: s('end1', 1), b: s('end1', 6), poses: POSES, name: 'MAY 28, 1754', h: 150 });
  for (const th of THEATRES) for (const k of th.k) plate(x, 'eT' + k, G(k), s('end1', 7 + th.t * 0.5), e('end1', 0.2), '#d8342c', { lift: 8 });
  recap(x, 'from', s('end1', 7), e('end1', 0.3), 'FROM ONE SPARK…', [['A WAR ACROSS THE GLOBE', s('end1', 8), '#ffffff'], ['BRITISH POWER IN INDIA', s('end1', 10), COL.company], ['THE END OF NEW FRANCE', s('end1', 12), COL.fr], ['TWO REVOLUTIONS', s('end1', 14), GOLD]]);
}

/** Big white theatre name with black outline (hook world map). */
const HookLabel: React.FC<{ t: number; a: number; b: number; at: readonly [number, number]; text: string }> = ({ t, a, b, at, text }) => {
  const o = Math.min(Math.max(0, Math.min(1, (t - a) / 0.45)), Math.max(0, Math.min(1, (b - t) / 0.4))); if (o <= 0) return null;
  return <div style={{ position: 'absolute', left: at[0], top: at[1], transform: `translate(-50%,-50%) translateY(${(1 - o) * 14}px)`, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900, fontSize: 30, letterSpacing: 4, color: '#fff', whiteSpace: 'nowrap', WebkitTextStroke: '5px #0b0d10', paintOrder: 'stroke fill', textShadow: '0 3px 10px rgba(0,0,0,0.7)' }}>{text}</div>;
};

/** full-screen overlays (boards, scenes) → MapFilm skips the map under them (speed) */
const COVERS: [number, number][] = [...BOARDS.map((b) => [b.a, b.b] as [number, number]), ...SCENES];
export const plan: Plan = {
  theme: 'atlas', drift: true, reliefBaked: ['relief_mul.jpg', 'relief_scr.jpg'],
  hideMap: (t) => COVERS.some(([a, b]) => t > a + 0.6 && t < b - 0.6),
  punch: [[s('hook5', 0.3), 1.8, 0.2], [s('ohio3', 1), 2.0, 0.3], [s('dipl2', 10), 2.0, 0.3], [s('sax2', 4), 2.0, 0.25], [s('beng1', 12), 2.0, 0.3],
    [s('spa2', 6.5), 2.0, 0.3], [s('paris3', 0.5), 2.0, 0.2], [s('debt3', 9.5), 2.0, 0.3], [s('fra1', 7), 2.0, 0.3]],
  geo, timeline, colors: COL, hatchRoles: ['br', 'fr', 'native', 'company'], cam, layers, years, labels, cards: [], ills: [], arrows: [], scenes,
  endTitle: 'THE FIRST WORLD WAR?', endSub: 'TELL US IN THE COMMENTS ↓',
  sources: 'Sources: National Park Service, National Army Museum, Encyclopaedia Britannica, Plains of Abraham, Royal Museums Greenwich, U.S. Army University Press, U.S. State Dept Office of the Historian. Borders simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
