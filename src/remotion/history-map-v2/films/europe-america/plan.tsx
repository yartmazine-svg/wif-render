/** "How Europe carved up the Americas" (1492 → 1825) — atlas rihla film #2 (dark atlas map + rihla soldiers on ChatGPT
 * top-down battle boards, raised plates, sparks, PD portraits, key-scene tears). Copies the Seven Years' War recipe incl.
 * the 2026-12-20 upgrades (auto board camera, distance-driven walk, map zoom cap, no duplicate tags).
 * Facts: deliverables/europe-america/research (SCRIPT-final.md header). Borders simplified. */
import React from 'react';
import geoRaw from '../../../../../deliverables/europe-america/assets/geo.json';
import timeline from '../../../../../deliverables/europe-america/assets/timeline.json';
import posesRaw from '../../../../../deliverables/europe-america/assets/img/poses.json';
import { type Ctx, type LL } from '../../lib';
import { type Geo, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, inkLine, link, portrait, recap, stamp } from '../../fx';
import { type BoardDef, type PoseMeta, type Soldier, battleBoard, battleIcon, block, boardSfx, figure, legend, plate, scene, sfx, spark, title3d } from '../../fx2';
import { face } from '../../faces';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const POSES = posesRaw as PoseMeta;
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { sp: '#e0b12a', pt: '#1fa38a', fr: '#3b78d8', en: '#d42a35', du: '#f08a24', swe: '#7fb3d5', den: '#e05a9a', ru: '#2f8f6f',
  native: '#4f9e3a', mexica: '#c0582a', inca: '#9b3d8f', us: '#3955a3', free: '#d8d1bf', neutral: '#9aa0a6', accent: GOLD };
const RED = '#e8392e', BLUE = '#3d7bff';
const P = {
  tordes: [-5.0, 41.51], capeVerde: [-24, 16], lisbon: [-9.14, 38.72], seville: [-5.99, 37.39], palos: [-6.89, 37.23], canaries: [-15.4, 28.1], madrid: [-3.7, 40.42],
  paris: [2.35, 48.86], london: [-0.13, 51.5], amsterdam: [4.9, 52.37],
  guanahani: [-74.5, 24.05], navidad: [-72.1, 19.75], santoDomingo: [-69.9, 18.49], porto: [-39.06, -16.45],
  veracruz: [-96.14, 19.2], tenoch: [-99.13, 19.43], tlaxcala: [-98.24, 19.32], cuba: [-80, 22], panama: [-79.5, 9.0],
  cajamarca: [-78.51, -7.16], cusco: [-71.97, -13.53], quito: [-78.47, -0.18], tumbes: [-80.45, -3.57], potosi: [-65.75, -19.58], zacatecas: [-102.58, 22.77],
  lima: [-77.04, -12.05], portobelo: [-79.65, 9.55], havana: [-82.37, 23.11], bahia: [-38.5, -12.97], recife: [-34.9, -8.05], palmares: [-36.03, -9.16],
  luanda: [13.23, -8.84], elmina: [-1.35, 5.08], quebec: [-71.21, 46.81], gaspe: [-64.48, 48.83], roanoke: [-75.66, 35.89], jamestown: [-76.78, 37.21],
  plymouth: [-70.67, 41.96], manhattan: [-74.01, 40.71], christina: [-75.55, 39.74], jamaica: [-77.3, 18.11], stThomas: [-64.93, 18.34], curacao: [-68.99, 12.17],
  capFr: [-72.2, 19.76], santaFe: [-105.94, 35.69], elPaso: [-106.44, 31.76], biobio: [-73.17, -36.83], kodiak: [-152.41, 57.79], philadelphia: [-75.16, 39.95],
  caracas: [-66.9, 10.48], bogota: [-74.07, 4.71], mendoza: [-68.85, -32.89], chacabuco: [-70.7, -33.0], santiago: [-70.67, -33.45], ayacucho: [-74.22, -13.16],
  buenosAires: [-58.38, -34.6], rio: [-43.17, -22.91], saoPaulo: [-46.63, -23.55], cayenne: [-52.33, 4.93], mexicoCity: [-99.13, 19.43],
} satisfies Record<string, LL>;
const LINE94 = -46.6, LINE93 = -38; // Tordesillas meridian (370 leagues W of Cape Verde, approx.) and the 1493 papal line (approx.)

// ── camera: [t, lon, lat, zoom] (60 px/deg at zoom 1; capped at 1.3 below) ──
const WORLD = [-75, 8, 0.15] as const, ATL = [-45, 25, 0.36] as const, NA = [-88, 42, 0.34] as const, SA = [-62, -18, 0.3] as const;
const camRaw: Plan['cam'] = [
  [0, -5.0, 41.0, 1.25], [s('hook1', 11.5), -5.0, 41.0, 1.0], [s('hook1', 14), ...ATL], [s('hook2', 1), -72, 8, 0.22], [s('hook3', 1), ...WORLD], [s('hook4', 1), -28, 2, 0.24],
  [s('hook5', 1), ...WORLD],
  // CH1 landfall
  [s('land1', 1), ...ATL], [s('land1', 9), -74, 22.5, 1.0], [s('land2', 1), -71.5, 19.6, 1.3], [s('land3', 1), -74, 19.5, 0.8],
  // CH2 the line
  [s('line1', 1), -35, 18, 0.3], [s('line2', 1), -28, 0, 0.27], [s('line2', 10), -45, -12, 0.45],
  // CH3 Mexico
  [s('mex1', 1), -88, 20.5, 0.55], [s('mex1', 10), -97.6, 19.4, 1.2], [s('mex2', 8), -99.0, 19.6, 1.0], [s('mex3', 1), -98.7, 19.4, 1.3], [s('cta', 1), -98.7, 19.4, 1.15],
  [s('mex4', 1), -98.7, 19.4, 1.3], [s('mex6', 0.5), -100, 21, 0.45],
  // CH4 Peru
  [s('peru1', 1), -72, -12, 0.42], [s('peru2', 1), -79.5, -2, 0.6], [s('peru2', 8), -78.5, -7.2, 1.2], [s('peru4', 9), -70, -15, 0.36],
  // CH5 silver
  [s('silv1', 1), -66, -19.5, 1.2], [s('silv2', 5), -66, -19.5, 1.1], [s('silv2', 9), -101.5, 22, 0.9], [s('silv3', 1), -48, 24, 0.33],
  // CH6 sugar
  [s('sug1', 1), -38.5, -10.5, 0.9], [s('sug2', 1), -15, -3, 0.26], [s('sug3', 1), -36.2, -9.2, 1.3],
  // CH7 latecomers
  [s('late1', 1), -38, 38, 0.3], [s('late2', 1), -68, 47.5, 0.85], [s('late3', 1), -74, 39, 0.8], [s('late4', 1), -74.0, 40.7, 1.3], [s('late4', 11.6), -74.0, 40.7, 1.25], [s('late4', 15), -38, -8, 0.8],
  [s('late5', 1), -75.2, 40.0, 1.3], [s('late6', 1), -74.0, 40.7, 1.3],
  // CH8 Caribbean
  [s('car1', 1), -73, 18, 0.62], [s('car2', 8), -62, 12, 0.5], [s('car3', 1), -72.6, 19.0, 1.3],
  // CH9 pushback
  [s('res1', 1), -106, 34.5, 1.1], [s('res3', 1), -71.5, -37.5, 0.9],
  // CH10 peak
  [s('peak1', 1), ...NA], [s('peak2', 1), -150, 60, 0.55], [s('peak3', 1), ...WORLD],
  // CH11 break
  [s('us1', 1), -82, 38, 0.6], [s('hai1', 1), -72.6, 19.0, 1.3], [s('hai2', 1), -36, 32, 0.3], [s('hai2', 9), -72.6, 19.2, 1.2],
  [s('sa1', 1), -2, 43, 0.9], [s('sa1', 8), -62, 0, 0.22], [s('sa2', 1), ...SA], [s('sa3', 1), -70.5, -31, 0.75], [s('sa3', 11), -74, -20, 0.5],
  [s('sa5', 6), ...SA], [s('bra1', 1), -26, 8, 0.25], [s('bra2', 6), -48, -18, 0.6],
  // Ending
  [s('end1', 1), ...WORLD], [s('end2', 1), -58, -15, 0.3], [s('end3', 1), ...WORLD], [T, ...WORLD],
];
const cam: Plan['cam'] = camRaw.map(([t, lo, la, z]) => [t, lo, la, Math.min(z, 1.3)] as Plan['cam'][number]);

// ── territories (simplified; one owner per shape at a time) ──
const L = (k: string, role: string, from = 0, to = END, extra: Partial<Layer> = {}): Layer => ({ g: G(k), role, from, to, ...extra });
const PARIS63 = s('peak1', 4), USA = s('us1', 4), HAITI = s('hai4', 1), SOUTH = s('sa3', 6), NORTH = s('sa5', 6.5), BRAZIL = s('bra2', 7);
const layers: Layer[] = [
  // Europe
  L('spain', 'sp'), L('portugal', 'pt'), L('france', 'fr'), L('britain', 'en'), L('ireland', 'en', 0, END, { hatch: true }), L('dutch', 'du'), L('sweden', 'swe'), L('denmark', 'den'),
  // empires before contact
  L('mexicaCore', 'mexica', 0, s('mex6', 1)), L('inca', 'inca', 0, s('peru4', 10)),
  // Caribbean
  L('hispaniola', 'sp', s('land2', 9), s('car2', 3), { reveal: P.santoDomingo, rd: 2 }), L('domrep', 'sp', s('car2', 3), HAITI), L('haiti', 'fr', s('car2', 3), HAITI, { reveal: P.capFr, rd: 2 }),
  L('hispaniola', 'free', HAITI, END, { reveal: P.capFr, rd: 3 }),
  L('cuba', 'sp', s('land3', 4)), L('puertoRico', 'sp', s('land3', 5)), L('jamaica', 'sp', s('land3', 6), s('car1', 4)), L('jamaica', 'en', s('car1', 4)),
  L('bahamas', 'en', s('car1', 8)), L('curacao', 'du', s('car2', 9)), L('trinidad', 'sp', s('car2', 9)),
  // New Spain → Mexico
  L('mexico', 'sp', s('mex6', 1), NORTH, { reveal: P.mexicoCity, rd: 6 }), L('centralAm', 'sp', s('mex6', 4), NORTH), L('usSW', 'sp', s('silv2', 8), NORTH, { hatch: true }),
  L('newMexico', 'native', s('res2', 2), s('res2', 12), { hatch: false }),
  L('mexico1825', 'free', NORTH, END, { reveal: P.mexicoCity, rd: 8 }), L('centralAm', 'free', NORTH, END),
  L('florida', 'sp', s('late1', 2), PARIS63), L('florida', 'en', PARIS63, USA), L('florida', 'sp', USA, s('end1', 2)), L('florida', 'us', s('end1', 2)),
  // South America
  L('spanishSA', 'sp', s('peru4', 10), SOUTH, { reveal: P.cajamarca, rd: 10 }), L('mapuche', 'native', s('res3', 3), END, { hatch: true }),
  L('chile', 'free', SOUTH, END), L('riodelaplata', 'free', SOUTH, END), L('paraguay', 'free', SOUTH, END),
  L('colombia', 'sp', SOUTH, NORTH), L('venezuela', 'sp', SOUTH, NORTH), L('peru', 'sp', SOUTH, NORTH), L('bolivia', 'sp', SOUTH, NORTH),
  L('granColombia', 'free', NORTH, END), L('peru', 'free', NORTH, END), L('bolivia', 'free', NORTH, END),
  L('brazil', 'pt', s('line2', 9), BRAZIL, { reveal: P.porto, rd: 12 }), L('dutchBrazil', 'du', s('late4', 14), s('late5', 0), { hatch: true }), L('palmares', 'free', s('sug3', 3), s('sug3', 18)),
  L('brazil', 'free', BRAZIL, END, { reveal: P.saoPaulo, rd: 14 }),
  L('suriname', 'du', s('car2', 10)), L('frGuiana', 'fr', s('car2', 11)),
  // North America
  L('stLawrence', 'fr', s('late2', 9), s('res1', 0), { reveal: P.quebec, rd: 3 }), L('newFrance', 'fr', s('res1', 0), PARIS63), L('canada', 'en', PARIS63, END, { reveal: P.quebec, rd: 6 }),
  L('louisianaW', 'sp', PARIS63, END, { hatch: true }),
  L('virginia', 'en', s('late3', 7), s('car1', 0)), L('plymouth', 'en', s('late3', 13), s('car1', 0)), L('thirteen', 'en', s('car1', 0), USA),
  L('newNetherland', 'du', s('late4', 6), s('late6', 9)), L('newSweden', 'swe', s('late5', 3), s('late5', 11)), L('newSweden', 'du', s('late5', 11), s('late6', 9)),
  L('usa1783', 'us', USA, END, { reveal: P.philadelphia, rd: 8 }), L('britishNA', 'en', PARIS63, END),
  L('alaska', 'ru', s('peak2', 4), END, { reveal: P.kodiak, rd: 8 }), L('greenland', 'den', s('peak3', 1)),
];

const years: [number, string][] = [
  [0, 'JUNE 7, 1494'], [s('hook3', 1), '1494 – 1800'], [s('hook4', 1), '1492 – 1866'], [s('hook5', 1), '1776 – 1825'],
  [s('land1'), 'OCTOBER 12, 1492'], [s('land2'), 'DECEMBER 1492'], [s('land3'), '1493 – 1520'], [s('line1'), '1493'], [s('line1', 9), '1494'], [s('line2'), '1500'],
  [s('mex1'), '1519'], [s('mex4'), '1520'], [s('mex5'), '1521'], [s('mex6'), '1521 – 1540'], [s('peru1'), '1525 – 1532'], [s('peru2'), 'NOVEMBER 1532'], [s('peru4'), '1533'],
  [s('silv1'), '1545'], [s('silv2', 6), '1546'], [s('silv3'), '1550 – 1700'], [s('sug1'), '1550 – 1650'], [s('sug2'), '1500 – 1866'], [s('sug3'), '1605 – 1694'],
  [s('late1'), '1500s'], [s('late2'), '1534'], [s('late2', 9), '1608'], [s('late3'), '1585 – 1620'], [s('late4'), '1626'], [s('late4', 12), '1630 – 1654'],
  [s('late5'), '1638 – 1655'], [s('late6'), '1664'], [s('car1'), '1655'], [s('car2'), '1697'], [s('car3'), '1789'],
  [s('res1'), '1680'], [s('res2'), 'AUGUST 10, 1680'], [s('res3'), '1598 – 1641'], [s('peak1'), '1763'], [s('peak2'), '1784'], [s('peak3'), '≈ 1790'],
  [s('us1'), '1776 – 1783'], [s('hai1'), '1791'], [s('hai2'), '1802'], [s('hai3'), 'NOVEMBER 18, 1803'], [s('hai4'), 'JANUARY 1, 1804'],
  [s('sa1'), '1808'], [s('sa1', 9), '1810'], [s('sa2', 8), 'JANUARY 1817'], [s('sa3', 6), 'FEBRUARY 1817'], [s('sa4'), 'DECEMBER 9, 1824'], [s('bra1'), '1808'],
  [s('bra2'), 'SEPTEMBER 7, 1822'], [s('end1'), '1825'], [s('end2'), '1494 → TODAY'], [s('end3'), '1492 – 1825'],
];

const labels: Label[] = [
  { k: 'tag', ll: P.tordes, text: 'TORDESILLAS', a: s('hook1', 1), b: s('hook1', 3) },
  { k: 'big', ll: [-62, 30], text: 'SPAIN', a: s('hook1', 15.5), b: e('hook1'), size: 48, color: COL.sp }, { k: 'big', ll: [-31, 30], text: 'PORTUGAL', a: s('hook1', 16.5), b: e('hook1'), size: 48, color: COL.pt },
  { k: 'big', ll: [-101, 23.5], text: 'MEXICA', a: s('hook2', 2), b: e('hook2'), size: 30 }, { k: 'big', ll: [-73, -10], text: 'INCA', a: s('hook2', 2.5), b: e('hook2'), size: 34 },
  { k: 'note', ll: [-71, 21.5], text: 'TAÍNO', a: s('hook2', 3.5), b: e('hook2') }, { k: 'note', ll: [-46, -8], text: 'TUPI', a: s('hook2', 4), b: e('hook2') },
  { k: 'note', ll: [-77, 44], text: 'HAUDENOSAUNEE', a: s('hook2', 4.5), b: e('hook2') }, { k: 'note', ll: [-100, 44], text: 'LAKOTA', a: s('hook2', 5), b: e('hook2') }, { k: 'note', ll: [-71, -39], text: 'MAPUCHE', a: s('hook2', 5.5), b: e('hook2') },
  // CH1
  { k: 'tag', ll: P.guanahani, text: 'GUANAHANI · SAN SALVADOR', a: s('land1', 9), b: e('land1') }, { k: 'note', ll: [-77.5, 21.6], text: 'TAÍNO LANDS', a: s('land1', 11), b: e('land1') },
  { k: 'tag', ll: P.navidad, text: 'LA NAVIDAD', a: s('land2', 4), b: s('land2', 11) }, { k: 'big', ll: [-71.0, 18.6], text: 'HISPANIOLA', a: s('land2', 1), b: s('land2', 4), size: 30 },
  { k: 'big', ll: [-79.5, 21.8], text: 'CUBA', a: s('land3', 4), b: e('land3'), size: 26 },
  // CH2
  { k: 'tag', ll: P.capeVerde, text: 'CAPE VERDE ISLANDS', a: s('line1', 1), b: e('line1') },
  { k: 'big', ll: [-52, -6], text: 'BRAZIL', a: s('line2', 10), b: e('line2'), size: 46 }, { k: 'note', ll: [-66, -6], text: 'SPANISH SIDE', a: s('line2', 12), b: e('line2') },
  // CH3
  { k: 'tag', ll: P.veracruz, text: 'VERACRUZ', a: s('mex1', 3), b: s('mex1', 10) }, { k: 'tag', ll: P.tenoch, text: 'TENOCHTITLAN', a: s('mex1', 12), b: e('mex2') },
  { k: 'tag', ll: P.tlaxcala, text: 'TLAXCALA', a: s('cta', 0.5), b: e('mex4') }, { k: 'big', ll: [-100.5, 21.3], text: 'MEXICA EMPIRE', a: s('mex2', 9), b: e('mex2'), size: 32 },
  { k: 'big', ll: [-102, 24], text: 'NEW SPAIN', a: s('mex6', 3), b: e('mex6'), size: 46 }, { k: 'tag', ll: P.mexicoCity, text: 'MEXICO CITY', a: s('mex6', 1), b: s('mex6', 9) },
  // CH4
  { k: 'big', ll: [-74.5, -8.5], text: 'INCA EMPIRE', a: s('peru1', 1), b: e('peru1'), size: 40 }, { k: 'tag', ll: P.quito, text: 'QUITO', a: s('peru1', 9), b: e('peru1') },
  { k: 'tag', ll: P.cusco, text: 'CUSCO', a: s('peru1', 10), b: e('peru1') }, { k: 'tag', ll: P.cajamarca, text: 'CAJAMARCA', a: s('peru2', 4), b: s('peru2', 9) },
  // CH5
  { k: 'tag', ll: P.potosi, text: 'POTOSÍ', a: s('silv1', 2), b: s('silv1', 7) }, { k: 'tag', ll: P.zacatecas, text: 'ZACATECAS', a: s('silv2', 8), b: e('silv2') },
  { k: 'tag', ll: P.seville, text: 'SEVILLE', a: s('silv3', 5), b: e('silv3') },
  // CH6
  { k: 'tag', ll: P.bahia, text: 'BAHIA', a: s('sug1', 2), b: e('sug1') }, { k: 'tag', ll: P.recife, text: 'RECIFE', a: s('sug1', 3), b: e('sug1') },
  { k: 'big', ll: [8, -2], text: 'AFRICA', a: s('sug2', 1), b: e('sug2'), size: 40 }, { k: 'tag', ll: P.palmares, text: 'PALMARES', a: s('sug3', 2), b: s('sug3', 8) },
  // CH7
  { k: 'tag', ll: P.gaspe, text: 'GASPÉ · CARTIER 1534', a: s('late2', 3), b: s('late2', 9) }, { k: 'tag', ll: P.quebec, text: 'QUEBEC · 1608', a: s('late2', 9), b: e('late2') },
  { k: 'note', ll: [-77.5, 49.6], text: 'WENDAT · INNU · ALGONQUIN', a: s('late2', 12), b: e('late2') }, { k: 'big', ll: [-73, 51], text: 'NEW FRANCE', a: s('late2', 10), b: e('late2'), size: 34 },
  { k: 'tag', ll: P.roanoke, text: 'ROANOKE 1585 · LOST', a: s('late3', 2), b: s('late3', 9) }, { k: 'tag', ll: P.jamestown, text: 'JAMESTOWN 1607', a: s('late3', 6), b: e('late3') },
  { k: 'tag', ll: P.plymouth, text: 'PLYMOUTH 1620', a: s('late3', 11), b: e('late3') }, { k: 'note', ll: [-78.2, 38.4], text: 'POWHATAN', a: s('late3', 8), b: e('late3') },
  { k: 'note', ll: [-71.6, 43.0], text: 'WAMPANOAG', a: s('late3', 13), b: e('late3') },
  { k: 'tag', ll: P.manhattan, text: 'NEW AMSTERDAM', a: s('late4', 9), b: s('late4', 11.6) }, { k: 'note', ll: [-75.4, 41.6], text: 'LENAPE', a: s('late4', 1), b: s('late4', 8) },
  { k: 'tag', ll: P.recife, text: 'DUTCH BRAZIL · 24 YEARS', a: s('late4', 14), b: e('late4') },
  { k: 'tag', ll: P.christina, text: 'FORT CHRISTINA · TODAY WILMINGTON', a: s('late5', 2), b: s('late5', 8) },
  { k: 'tag', ll: P.manhattan, text: 'NEW YORK', a: s('late6', 11), b: e('late6') },
  // CH8
  { k: 'tag', ll: P.jamaica, text: 'JAMAICA · ENGLISH 1655', a: s('car1', 3), b: s('car1', 10) }, { k: 'tag', ll: [-72.4, 20.7], text: 'SAINT-DOMINGUE', a: s('car2', 2), b: e('car3') },
  { k: 'tag', ll: P.curacao, text: 'CURAÇAO · DUTCH', a: s('car2', 9), b: e('car2') }, { k: 'tag', ll: P.stThomas, text: 'ST THOMAS · DANISH', a: s('car2', 10), b: e('car2') },
  { k: 'tag', ll: P.cayenne, text: 'FRENCH GUIANA', a: s('car2', 12), b: e('car2') },
  // CH9
  { k: 'tag', ll: P.santaFe, text: 'SANTA FE', a: s('res1', 2), b: e('res2') }, { k: 'tag', ll: P.elPaso, text: 'EL PASO', a: s('res2', 4), b: e('res2') },
  { k: 'big', ll: [-106.5, 37.2], text: 'PUEBLO LANDS', a: s('res2', 6), b: e('res2'), size: 28 },
  { k: 'tag', ll: P.biobio, text: 'BIOBÍO RIVER', a: s('res3', 4), b: e('res3') }, { k: 'big', ll: [-71.5, -40.5], text: 'MAPUCHE', a: s('res3', 6), b: e('res3'), size: 34 },
  // CH10
  { k: 'big', ll: [-97, 57], text: 'BRITISH', a: s('peak1', 5), b: e('peak1'), size: 40 }, { k: 'big', ll: [-102, 38], text: 'SPANISH', a: s('peak1', 7), b: e('peak1'), size: 34 },
  { k: 'tag', ll: P.kodiak, text: 'KODIAK · 1784', a: s('peak2', 2), b: e('peak2') }, { k: 'big', ll: [-152, 65], text: 'RUSSIAN AMERICA', a: s('peak2', 6), b: e('peak2'), size: 32 },
  { k: 'note', ll: [-100, 47], text: 'MOSTLY NATIVE LAND', a: s('peak3', 15), b: e('peak3') }, { k: 'note', ll: [-62, -8], text: 'MOSTLY NATIVE LAND', a: s('peak3', 16), b: e('peak3') },
  // CH11
  { k: 'tag', ll: P.philadelphia, text: 'PHILADELPHIA · 1776', a: s('us1', 1), b: e('us1') }, { k: 'big', ll: [-84, 37.5], text: 'UNITED STATES', a: s('us1', 6), b: e('us1'), size: 34 },
  { k: 'tag', ll: P.capFr, text: 'CAP-FRANÇAIS', a: s('hai2', 10), b: e('hai2') },
  { k: 'big', ll: [-72.5, 20.2], text: 'HAITI', a: s('hai4', 2), b: e('hai4'), size: 44 },
  { k: 'tag', ll: P.madrid, text: 'MADRID', a: s('sa1', 2), b: s('sa1', 8) },
  { k: 'tag', ll: P.mendoza, text: 'MENDOZA', a: s('sa2', 9), b: e('sa2') }, { k: 'tag', ll: P.lima, text: 'LIMA', a: s('sa3', 12), b: e('sa3') },
  { k: 'tag', ll: P.rio, text: 'RIO DE JANEIRO', a: s('bra1', 5), b: e('bra1') }, { k: 'tag', ll: P.saoPaulo, text: 'IPIRANGA · SÃO PAULO', a: s('bra2', 7), b: e('bra2') },
  // Ending
  { k: 'big', ll: [-52, -9], text: 'PORTUGUESE', a: s('end2', 7), b: e('end2'), size: 40 }, { k: 'big', ll: [-63.5, -27], text: 'SPANISH', a: s('end2', 8), b: e('end2'), size: 40 },
];

// ── battle boards (board pixels 1536 × 1024; side a = red ring, side b = blue ring) ──
const BW = 1536, BH = 1024;
function boards(): BoardDef[] {
  const out: BoardDef[] = [];
  // Tenochtitlan 1521 — brigantines on the lake, columns on the two causeways (upper-left and lower-left), Mexica defend the city edge
  { const A = s('mex5', 0);
    const brig = ([[150, 520], [260, 660], [170, 800]] as [number, number][]).map(([x, y], i): Soldier => ({ pose: 'ship_sp', side: 'a', path: [[0, x, y], [A + 2, x, y], [A + 8, x + 260, y - 60 - i * 10], [A + 16, x + 330, y - 90]], h: 150 }));
    const sp = block({ pose: 's_conq', side: 'a', n: 8, from: [120, 300], to: [560, 320], go: [A + 9, A + 14], cols: 4, gap: 46, seed: 2 });
    const tl = block({ pose: 's_tlax', side: 'a', n: 10, from: [130, 870], to: [640, 640], go: [A + 9.5, A + 14.5], cols: 5, gap: 46, seed: 3 });
    const mx1 = block({ pose: 's_mexica', side: 'b', n: 8, from: [700, 330], flip: true, cols: 4, gap: 50, fallN: 3, fallAt: A + 14.5, flee: { at: A + 15.5, to: [1250, 420] } });
    const mx2 = block({ pose: 's_mexica', side: 'b', n: 8, from: [820, 600], flip: true, cols: 4, gap: 50, fallN: 3, fallAt: A + 15, flee: { at: A + 16, to: [1250, 480] }, seed: 4 });
    out.push({ key: 'ten', img: 'boards/board_tenoch.png', bw: BW, bh: BH, a: A - 0.3, b: e('mex5', 0.3), poses: POSES, units: [...brig, ...sp, ...tl, ...mx1, ...mx2],
      cam: [[A, 768, 512, 1.2]], fires: [[1000, 560], [880, 260]],
      tags: [{ text: '13 BRIGANTINES', unit: 1, a: A + 3, b: A + 9 }, { text: 'CORTÉS · SPANISH', unit: 3, a: A + 9.5, b: A + 14 }, { text: 'TLAXCALAN ALLIES', unit: 14, a: A + 10, b: A + 15 },
        { text: 'MEXICA DEFENDERS', unit: 21, a: A + 1, b: A + 8 }],
      date: 'MAY – AUGUST 1521', title: 'THE SIEGE OF TENOCHTITLAN', result: { text: 'AUGUST 13, 1521 · THE CITY FALLS', a: A + 17.5 }, source: 'Source: Britannica · army sizes disputed, not shown' });
  }
  // Cajamarca 1532 — the retinue enters the plaza from the road at the bottom; Spaniards burst out of the long halls on both sides
  { const A = s('peru2', 10), F = s('peru3', 2);
    const inca = block({ pose: 's_inca', side: 'b', n: 16, from: [744, 980], to: [744, 640], go: [A, A + 7], cols: 4, gap: 52, fallN: 4, fallAt: F + 3.5, flee: { at: F + 5.5, to: [744, 990] } });
    const ata: Soldier = { pose: 's_atahualpa', side: 'b', path: [[0, 744, 990], [A, 744, 990], [A + 7, 744, 540], [F + 6, 744, 540], [F + 9, 500, 420]], h: 110 };
    const spL = block({ pose: 's_conq', side: 'a', n: 6, from: [330, 420], to: [600, 520], go: [F, F + 4], cols: 2, gap: 54, seed: 5 });
    const spR = block({ pose: 's_conq', side: 'a', n: 6, from: [1200, 420], to: [890, 520], go: [F + 0.3, F + 4.3], flip: true, cols: 2, gap: 54, seed: 6 });
    const piz: Soldier = { pose: 's_pizarro', side: 'a', path: [[0, 560, 260], [F + 2, 560, 260], [F + 6, 680, 500], [F + 9, 470, 400]], h: 110 };
    out.push({ key: 'caj', img: 'boards/board_cajamarca.png', bw: BW, bh: BH, a: A - 0.3, b: e('peru3', 0.3), poses: POSES, units: [...inca, ata, ...spL, ...spR, piz],
      cam: [[A, 768, 600, 1.2]], fires: [[480, 200]],
      tags: [{ text: 'ATAHUALPA', unit: 16, a: A + 3, b: F + 9 }, { text: 'SPANIARDS HIDDEN IN THE HALLS', unit: 18, a: A + 4, b: F }, { text: 'PIZARRO', unit: 29, a: F + 2.5, b: F + 9 }],
      date: 'NOVEMBER 16, 1532', title: 'CAJAMARCA', result: { text: 'THE EMPEROR IS CAPTURED', a: F + 9 }, source: 'Source: Britannica · 168 Spaniards; the size of the Inca crowd is disputed' });
  }
  // Vertières 1803 — French hold the hill fort (top right); Haitian columns climb the road from the lower left
  { const H = s('hai3', 0);
    const fr = block({ pose: 's_frfr', side: 'b', n: 10, from: [1180, 300], flip: true, cols: 5, gap: 50, fire: [H + 5, H + 8, H + 11], fallN: 4, fallAt: H + 10 });
    const w1 = block({ pose: 's_haiti', side: 'a', n: 14, from: [200, 860], to: [860, 470], go: [H + 2, H + 10], cols: 7, gap: 46, fire: [H + 10.5, H + 13], fallN: 4, fallAt: H + 7.5 });
    const w2 = block({ pose: 's_haiti', side: 'a', n: 10, from: [90, 740], to: [980, 400], go: [H + 6.5, H + 13], cols: 5, gap: 46, fire: [H + 13.5], seed: 5 });
    const des: Soldier = { pose: 's_dessalines', side: 'a', path: [[0, 150, 930], [H + 2, 150, 930], [H + 10, 700, 560]], h: 110 };
    out.push({ key: 'ver', img: 'boards/board_vertieres.png', bw: BW, bh: BH, a: H - 0.3, b: e('hai3', 0.3), poses: POSES, units: [...fr, ...w1, ...w2, des],
      cam: [[H, 768, 512, 1.2]], fires: [[1290, 180]],
      tags: [{ text: "ROCHAMBEAU'S FRENCH", unit: 2, a: H + 1, b: H + 7 }, { text: 'DESSALINES', unit: 34, a: H + 3, b: H + 11 }, { text: 'WAVE AFTER WAVE', unit: 28, a: H + 8, b: H + 13 }],
      date: 'NOVEMBER 18, 1803', title: 'VERTIÈRES', result: { text: 'THE FRENCH ASK TO SURRENDER', a: H + 13.5 }, source: 'Source: Britannica, Smithsonian · force sizes disputed, not shown' });
  }
  // Ayacucho 1824 — royalists on the mountain slope (top) charge downhill; Sucre's lines hold on the plain and counter-attack
  { const S = s('sa4', 0);
    const r1 = block({ pose: 's_royal', side: 'b', n: 14, from: [820, 300], to: [800, 560], go: [S + 12, S + 15], cols: 7, gap: 48, fire: [S + 15], fallN: 6, fallAt: S + 16.5, flee: { at: S + 19.5, to: [820, 220] } });
    const r2 = block({ pose: 's_royal', side: 'b', n: 8, from: [380, 330], to: [470, 560], go: [S + 12.5, S + 15.5], cols: 4, gap: 48, fire: [S + 15.5], fallN: 2, fallAt: S + 17, flee: { at: S + 20, to: [380, 240] }, seed: 4 });
    const pa = block({ pose: 's_patriot', side: 'a', n: 16, from: [760, 780], to: [760, 520], go: [S + 17.5, S + 20.5], cols: 8, gap: 48, fire: [S + 15.5, S + 17, S + 21], fallN: 3, fallAt: S + 16 });
    const suc: Soldier = { pose: 's_sucre', side: 'a', path: [[0, 1180, 880], [S + 17.5, 1180, 880], [S + 20.5, 1040, 640]], h: 110 };
    out.push({ key: 'aya', img: 'boards/board_ayacucho.png', bw: BW, bh: BH, a: S - 0.3, b: s('sa5', 6), poses: POSES, units: [...r1, ...r2, ...pa, suc],
      cam: [[S, 768, 512, 1.2]], fires: [[360, 280], [1350, 360]],
      tags: [{ text: 'ROYALIST ARMY', unit: 3, a: S + 6, b: S + 12 }, { text: 'SUCRE', unit: 38, a: S + 8, b: S + 17 }, { text: 'PATRIOT LINES', unit: 25, a: S + 9, b: S + 14 }],
      date: 'DECEMBER 9, 1824', title: 'AYACUCHO', result: { text: 'THE VICEROY IS TAKEN · SPAIN LOSES SOUTH AMERICA', a: s('sa5', 0.5) }, source: 'Source: Britannica · force sizes vary by account, not shown' });
  }
  return out;
}
const BOARDS = boards().map((b) => ({ ...b, auto: true }));
const SCENES: [number, number][] = [[s('hook1', 3), s('hook1', 11)], [s('land1', 14), e('land1', 0.3)], [s('land2', 11), e('land2', 0.3)], [s('mex2', 0.3), s('mex2', 8)],
  [s('peru4', 0.3), s('peru4', 9)], [s('silv1', 8), s('silv1', 16)], [s('sug3', 9), s('sug3', 16.5)], [s('late4', 2.5), s('late4', 9)], [s('late6', 3), s('late6', 10.5)],
  [s('res1', 9), e('res1', 0.3)], [s('hai1', 4), s('hai1', 11.5)], [s('sa2', 11), e('sa2', 0.3)], [s('bra2', 0.3), s('bra2', 6.5)]];

// powers at the peak (hook3 + peak3): plates rise one after another
const POWERS: { k: string[]; at: LL; name: string; t: number; col: string }[] = [
  { k: ['newSpain', 'spanishSA'], at: [-72, -14], name: 'SPAIN', t: 1.5, col: COL.sp }, { k: ['brazil'], at: [-50, -9], name: 'PORTUGAL', t: 3.5, col: COL.pt },
  { k: ['newFrance'], at: [-84, 50], name: 'FRANCE', t: 5.5, col: COL.fr }, { k: ['thirteen'], at: [-73, 37], name: 'ENGLAND', t: 7.2, col: COL.en },
  { k: ['newNetherland', 'suriname'], at: [-60, 33], name: 'NETHERLANDS', t: 8.6, col: COL.du }, { k: ['newSweden'], at: [-78, 31], name: 'SWEDEN', t: 9.9, col: COL.swe },
  { k: ['greenland'], at: [-40, 72], name: 'DENMARK', t: 11.0, col: COL.den }, { k: ['alaska'], at: [-152, 64], name: 'RUSSIA', t: 12.4, col: COL.ru },
];

function scenes(x: Ctx) {
  const c = COL;
  for (const b of BOARDS) { battleBoard(x, { ...b, colors: { a: RED, b: BLUE } }); boardSfx(x, b, 0.32); }
  ([['tor', s('hook1', 3)], ['land', s('land1', 14)], ['nav', s('land2', 11)], ['lake', s('mex2', 0.3)], ['ransom', s('peru4', 0.3)], ['pot', s('silv1', 8)], ['pal', s('sug3', 9)],
    ['man', s('late4', 2.5)], ['ny', s('late6', 3)], ['pue', s('res1', 9)], ['upr', s('hai1', 4)], ['and', s('sa2', 11)], ['ipi', s('bra2', 0.3)]] as [string, number][])
    .forEach(([k, a]) => sfx(x, 'sc' + k, 'paper.wav', a, 0.28, 2));
  sfx(x, 'ttl', 'boom.wav', s('hook5', 8.6), 0.4, 4); sfx(x, 'h3w', 'whoosh.wav', s('hook1', 12.5), 0.3, 2); sfx(x, 'wavesL', 'waves.wav', s('land1', 2), 0.18, 10);
  sfx(x, 'waveC', 'waves.wav', s('line2', 1), 0.15, 8); sfx(x, 'windA', 'wind.wav', s('sa2', 10), 0.2, 10); sfx(x, 'rainV', 'rain.wav', s('hai3', 0), 0.16, 17);
  sfx(x, 'bellsN', 'bells.wav', s('late6', 11), 0.18, 4); sfx(x, 'bellsE', 'bells.wav', s('hai4', 1), 0.2, 5); sfx(x, 'cajB', 'boom.wav', s('peru3', 2), 0.35, 3);
  for (const pw of POWERS) sfx(x, 'h3p' + pw.name, 'pop.wav', s('hook3', pw.t), 0.25, 1);
  ([s('land2', 9), s('line1', 10), s('mex3', 15), s('mex4', 8), s('peru1', 12), s('peru4', 10), s('sug3', 17), s('late1', 7), s('late5', 10), s('late6', 11), s('car3', 12), s('res2', 6),
    s('peak1', 5), s('us1', 6), s('hai4', 1), s('sa1', 6), s('sa3', 6), s('bra2', 7)] as number[])
    .forEach((a, i) => sfx(x, 'st' + i, 'boom.wav', a, 0.22, 3));

  // ── HOOK ──
  plate(x, 'h1sp', G('spain'), s('hook1', 0.5), s('hook1', 3.2), c.sp, { lift: 12 }); plate(x, 'h1pt', G('portugal'), s('hook1', 1), s('hook1', 3.2), c.pt, { lift: 12 });
  scene(x, 'tordes', 'ill/tordes.png', s('hook1', 3), s('hook1', 11));
  inkLine(x, 'h1line', [[LINE94, 72], [LINE94, -58]], s('hook1', 13.5), s('hook1', 15.5), { color: '#ffffff', w: 8, to: e('hook2', 0.2) });
  link(x, 'h1cv', P.capeVerde, [LINE94, 16], s('hook1', 14.5), e('hook1'), { caption: '370 LEAGUES', d: 0.8, bend: 0 });
  stamp(x, 'h2ask', s('hook2', 6), e('hook2', 0.3), 'NOBODY ASKED THEM', '#3b3f46', 380, 100);
  for (const pw of POWERS) {
    for (const k of pw.k) plate(x, 'h3' + k, G(k), s('hook3', pw.t), e('hook3', 0.2), pw.col, { lift: 8 });
    spark(x, 'h3' + pw.name, P.tordes, pw.at, s('hook3', pw.t - 0.7), 0.7, 0.6);
    x.html.push(<HookLabel key={'hl' + pw.name} t={x.t} a={s('hook3', pw.t + 0.2)} b={e('hook3', 0)} at={x.scr(pw.at)} text={pw.name} />);
  }
  legend(x, 'h3', s('hook3', 3), e('hook3', 0.2), 'EUROPE IN THE AMERICAS', [[c.sp, 'Spain'], [c.pt, 'Portugal'], [c.fr, 'France'], [c.en, 'England / Britain'], [c.du, 'Netherlands'], [c.swe, 'Sweden'], [c.den, 'Denmark'], [c.ru, 'Russia']]);
  chips(x, 'h4pop', s('hook4', 2), s('hook4', 11), ['POPULATION IN 1492: ESTIMATES FROM 8 MILLION', 'TO MORE THAN 100 MILLION'], -1, GOLD);
  ([[P.luanda, P.bahia], [P.elmina, P.recife], [P.elmina, P.jamaica], [P.luanda, P.rio]] as [LL, LL][]).forEach(([a, b], i) => link(x, 'h4sl' + i, a, b, s('hook4', 11 + i * 0.5), e('hook4'), { d: 1.1, bend: 0.12, color: '#ffffff' }));
  counter(x, 'h4slaves', s('hook4', 12.5), e('hook4', 0.3), 12500000, 'AFRICANS FORCED ONTO SHIPS', { prefix: '≈', color: '#ffffff', sub: 'SlaveVoyages estimate, 1500s – 1866' });
  inkLine(x, 'h5line', [[LINE94, 72], [LINE94, -58]], s('hook5', 0.5), s('hook5', 2), { color: '#ffffff', w: 8, to: s('hook5', 8) });
  stamp(x, 'h5ign', s('hook5', 2), s('hook5', 6), 'IGNORED', '#3b3f46', 380, 120);
  for (const k of ['usa1783', 'mexico1825', 'granColombia', 'peru', 'bolivia', 'chile', 'riodelaplata', 'brazil', 'hispaniola']) plate(x, 'h5' + k, G(k), s('hook5', 4.5), s('hook5', 8.6), c.free, { lift: 10 });
  title3d(x, 'title', s('hook5', 8.6), e('hook5', 0.4), 'EUROPE CARVES UP THE AMERICAS', '1492 – 1825 · THE STORY ON ONE MAP', 82);

  // ── CH1 landfall ──
  portrait(x, 'pCol', 'portraits/columbus.jpg', [1650, 330], s('land1', 1), s('land1', 8), 'CHRISTOPHER COLUMBUS', { sub: 'portrait said to be him · c. 1519', screen: true, size: 190, color: c.sp });
  inkLine(x, 'col92', [P.palos, P.canaries, [-40, 26], [-60, 25.5], P.guanahani], s('land1', 1.5), s('land1', 9), { color: c.sp, w: 7, dash: true, to: e('land3'), arrow: true });
  figure(x, { key: 'colShip', pose: 'ship_sp', at: P.palos, walk: [P.guanahani, s('land1', 1.5), s('land1', 9)], a: s('land1', 1), b: s('land1', 14), poses: POSES, h: 100, flip: true });
  chips(x, 'l1asia', s('land1', 10), s('land1', 14), ['HE THINKS THIS IS ASIA'], 0, c.sp);
  scene(x, 'landfall', 'ill/landfall.png', s('land1', 14), e('land1', 0.3));
  figure(x, { key: 'colH', pose: 's_columbus', at: P.navidad, a: s('land2', 2), b: s('land2', 11), poses: POSES, name: 'COLUMBUS', sub: 'the Santa María is wrecked', h: 130, dx: -120 });
  stamp(x, 'l2men', s('land2', 6.5), s('land2', 10.5), '39 MEN LEFT BEHIND', c.sp, 380, 90);
  scene(x, 'navidad', 'ill/navidad.png', s('land2', 11), e('land2', 0.3));
  face(x, { key: 'fHisp', at: [-70.6, 19.0], a: s('land3', 1), b: e('land3'), mood: (tt) => (tt < s('land3', 9) ? 'worried' : 'shock'), look: [-6, 38], s: 0.8 });
  chips(x, 'l3why', s('land3', 3), s('land3', 13), ['FORCED LABOUR', 'GOLD', 'NEW DISEASES'], -1, c.sp);
  bigT(x, 'l3gone', s('land3', 13), e('land3', 0.3), 'A WORLD ALMOST VANISHED', '#ffffff', 52);

  // ── CH2 the line ──
  inkLine(x, 'line93', [[LINE93, 70], [LINE93, -55]], s('line1', 2), s('line1', 4), { color: '#ffffff', w: 6, dash: true, to: s('line1', 10) });
  stamp(x, 'pope', s('line1', 2.5), s('line1', 7), '1493 · THE POPE’S LINE', '#3b3f46', 380, 80);
  inkLine(x, 'line94', [[LINE94, 70], [LINE94, -55]], s('line1', 9), s('line1', 11.5), { color: '#ffffff', w: 9, to: e('line2', 0.2) });
  link(x, 'l1move', [LINE93, 28], [LINE94, 28], s('line1', 9), s('line1', 16), { caption: 'PUSHED WEST · 1494', d: 0.8, bend: -0.3, color: GOLD });
  link(x, 'l1cv', P.capeVerde, [LINE94, 16], s('line1', 12), e('line1'), { caption: '370 LEAGUES', d: 0.8, bend: 0 });
  inkLine(x, 'cabral', [P.lisbon, P.canaries, P.capeVerde, [-30, 0], [-36, -12], P.porto], s('line2', 1), s('line2', 8), { color: c.pt, w: 7, dash: true, to: e('line2'), arrow: true });
  figure(x, { key: 'cabShip', pose: 'ship_pt', at: P.lisbon, walk: [P.porto, s('line2', 1), s('line2', 8)], a: s('line2', 0.5), b: s('line2', 10), poses: POSES, h: 100, flip: true, name: 'CABRAL · 1500' });
  inkLine(x, 'india', [P.capeVerde, [-20, -20], [5, -38], [20, -36]], s('line2', 3), s('line2', 6), { color: c.pt, w: 5, dash: true, to: s('line2', 10), arrow: true });
  stamp(x, 'eastLine', s('line2', 8.5), s('line2', 12), 'EAST OF THE LINE', c.pt, 380, 100);
  bigT(x, 'whyPt', s('line2', 13), e('line2', 0.3), <>WHY BRAZIL SPEAKS <span style={{ color: c.pt }}>PORTUGUESE</span></>, '#ffffff', 52);

  // ── CH3 Mexico ──
  inkLine(x, 'cortes', [P.cuba, [-88, 21.5], [-93, 20], P.veracruz], s('mex1', 1.5), s('mex1', 5), { color: c.sp, w: 7, dash: true, to: e('mex1'), arrow: true });
  figure(x, { key: 'cortes1', pose: 's_cortes', at: P.veracruz, a: s('mex1', 5), b: s('mex1', 11), poses: POSES, name: 'HERNÁN CORTÉS', sub: 'defied his own governor', h: 130, dx: 120 });
  counter(x, 'mex500', s('mex1', 6), s('mex1', 11), 500, 'SOLDIERS · 16 HORSES', { prefix: '≈', color: c.sp, sub: 'Britannica-based accounts' });
  portrait(x, 'pCortes', 'portraits/cortes.jpg', [270, 330], s('mex1', 1), s('mex1', 7), 'HERNÁN CORTÉS', { sub: '18th-century portrait', screen: true, size: 180, color: c.sp });
  scene(x, 'lake', 'ill/lakecity.png', s('mex2', 0.3), s('mex2', 8));
  face(x, { key: 'fTrib1', at: [-97.0, 17.8], a: s('mex2', 11), b: e('mex2'), mood: 'angry', look: P.tenoch, s: 0.7 });
  face(x, { key: 'fTrib2', at: [-96.4, 20.4], a: s('mex2', 12), b: e('mex2'), mood: 'angry', look: P.tenoch, s: 0.7 });
  figure(x, { key: 'tlax', pose: 's_tlax', at: P.tlaxcala, a: s('mex3', 2), b: e('mex3'), poses: POSES, name: 'TLAXCALANS', sub: 'enemies of the Mexica', h: 130, dx: 110 });
  figure(x, { key: 'cortes2', pose: 's_cortes', at: P.tlaxcala, a: s('mex3', 3), b: e('mex3'), poses: POSES, h: 130, dx: -40 });
  chips(x, 'allyc', s('mex3', 5), s('mex3', 10), ['ALLIANCE', 'THOUSANDS OF TLAXCALAN WARRIORS'], 0, GOLD);
  link(x, 'ally', P.tlaxcala, P.tenoch, s('mex3', 5), s('mex3', 10), { d: 0.8, bend: -0.35, color: GOLD });
  figure(x, { key: 'moct', pose: 's_moctezuma', at: P.tenoch, a: s('mex3', 9), b: e('cta'), poses: POSES, name: 'MOCTEZUMA II', sub: 'emperor of the Mexica', h: 130, dx: -150, flip: true });
  stamp(x, 'prisoner', s('mex3', 14.5), e('mex3', 0.3), 'PRISONER', c.mexica, 380, 120);
  inkLine(x, 'triste', [P.tenoch, [-98.8, 19.6], P.tlaxcala], s('mex4', 1), s('mex4', 4), { color: c.sp, w: 7, dash: true, to: s('mex4', 12), arrow: true });
  chips(x, 'm4night', s('mex4', 1.5), s('mex4', 7), ['1520 · A BLOODY NIGHT RETREAT'], 0, c.sp);
  stamp(x, 'pox', s('mex4', 8), s('mex4', 13), 'SMALLPOX', '#3b3f46', 380, 130);
  face(x, { key: 'fMex4', at: [-99.4, 18.6], a: s('mex4', 8), b: e('mex4'), mood: 'worried', look: P.tlaxcala, s: 0.8 });
  inkLine(x, 'back', [P.tlaxcala, [-98.8, 19.3], P.tenoch], s('mex4', 13), s('mex4', 16), { color: c.sp, w: 9, to: e('mex4', 0.3), arrow: true });
  face(x, { key: 'fNS', at: [-103, 22.5], a: s('mex6', 6), b: e('mex6'), mood: 'smug', look: [-78, -8], s: 1.0 });
  chips(x, 'm6next', s('mex6', 10), e('mex6', 0.3), ['NEXT: ANOTHER EMPIRE TO TOPPLE'], 0, GOLD);

  // ── CH4 Peru ──
  figure(x, { key: 'ataM', pose: 's_atahualpa', at: P.quito, a: s('peru1', 9), b: e('peru1'), poses: POSES, name: 'ATAHUALPA', h: 120, dx: 120 });
  figure(x, { key: 'huas', pose: 's_inca', at: P.cusco, a: s('peru1', 10), b: e('peru1'), poses: POSES, name: 'HUÁSCAR', h: 120, dx: 120, flip: true });
  link(x, 'civil', P.quito, P.cusco, s('peru1', 12), e('peru1'), { caption: 'CIVIL WAR', d: 0.8, bend: 0.25, color: c.inca });
  chips(x, 'p1pox', s('peru1', 3), s('peru1', 9), ['SMALLPOX ARRIVES FIRST'], 0, '#b3262e');
  inkLine(x, 'pizR', [P.panama, [-80.5, 2], P.tumbes, [-79.5, -5.5], P.cajamarca], s('peru2', 1), s('peru2', 6), { color: c.sp, w: 7, dash: true, to: s('peru2', 10), arrow: true });
  portrait(x, 'pPiz', 'portraits/pizarro.jpg', [1650, 330], s('peru2', 1), s('peru2', 9), 'FRANCISCO PIZARRO', { sub: 'portrait from 1791', screen: true, size: 180, color: c.sp });
  counter(x, 'p168', s('peru2', 5), s('peru2', 10), 168, 'SPANIARDS', { color: c.sp, sub: 'most accounts' });
  scene(x, 'ransom', 'ill/ransom.png', s('peru4', 0.3), s('peru4', 9));
  chips(x, 'p4room', s('peru4', 1), s('peru4', 8.5), ['ONE ROOM OF GOLD', 'TWO OF SILVER'], -1, GOLD);
  stamp(x, 'exec', s('peru4', 10), s('peru4', 14.5), 'EXECUTED · JULY 1533', c.sp, 380, 90);
  face(x, { key: 'fInca', at: [-74, -11], a: s('peru4', 10), b: e('peru4'), mood: 'shock', look: P.cajamarca, s: 0.9 });

  // ── CH5 silver ──
  counter(x, 'pot', s('silv1', 3), s('silv1', 8), 150000, 'PEOPLE IN POTOSÍ', { prefix: '>', color: GOLD, sub: 'c. 1600 – 1650 · estimates vary' });
  scene(x, 'potosi', 'ill/potosi.png', s('silv1', 8), s('silv1', 16));
  chips(x, 's1top', s('silv1', 16), e('silv1', 0.3), ['ONE OF THE BIGGEST CITIES ON EARTH'], 0, GOLD);
  chips(x, 'mita', s('silv2', 0.5), s('silv2', 6), ['THE MITA · FORCED LABOUR'], 0, '#b3262e');
  stamp(x, 'twoMines', s('silv2', 11), e('silv2', 0.3), 'TWO OF THE RICHEST MINES ON EARTH', GOLD, 380, 70);
  ([[P.veracruz, P.havana], [P.portobelo, P.havana], [P.havana, P.seville]] as [LL, LL][]).forEach(([a, b], i) => link(x, 'fleet' + i, a, b, s('silv3', 1 + i * 1.5), e('silv3'), { caption: i === 2 ? 'TREASURE FLEET' : undefined, d: 1, bend: i === 2 ? -0.2 : 0.2, color: GOLD }));
  figure(x, { key: 'tShip', pose: 'ship_sp', at: P.havana, walk: [P.seville, s('silv3', 4), s('silv3', 11)], a: s('silv3', 3.5), b: s('silv3', 12), poses: POSES, h: 100 });
  chips(x, 's3world', s('silv3', 9), e('silv3', 0.3), ['EUROPE', 'INDIA', 'CHINA'], -1, GOLD);

  // ── CH6 sugar ──
  chips(x, 'sugar', s('sug1', 2), e('sug1', 0.3), ['SUGAR'], 0, '#b3262e');
  face(x, { key: 'fBr6', at: [-45, -9], a: s('sug1', 4), b: e('sug1'), mood: 'smug', look: [9, -5], s: 0.8 });
  counter(x, 'emb', s('sug2', 3), s('sug2', 11), 12500000, 'EMBARKED IN AFRICA', { prefix: '≈', color: '#ffffff', sub: 'SlaveVoyages estimate' });
  counter(x, 'arr', s('sug2', 11), s('sug2', 16), 10700000, 'SURVIVED THE CROSSING', { prefix: '≈', color: '#ffffff', sub: 'SlaveVoyages estimate' });
  ([[P.luanda, P.bahia], [P.luanda, P.rio], [P.elmina, P.recife], [P.elmina, P.jamaica], [P.elmina, P.havana]] as [LL, LL][]).forEach(([a, b], i) => link(x, 'sl' + i, a, b, s('sug2', 1 + i * 0.6), e('sug2'), { d: 1.2, bend: 0.12, color: '#ffffff' }));
  bigT(x, 'people', s('sug2', 16), e('sug2', 0.3), 'PEOPLE, NOT CARGO', '#ffffff', 56);
  scene(x, 'palmares', 'ill/palmares.png', s('sug3', 9), s('sug3', 16.5));
  stamp(x, 'pal94', s('sug3', 16.5), e('sug3', 0.3), 'DESTROYED 1694 · ZUMBI, NATIONAL HERO', '#3b3f46', 380, 66);

  // ── CH7 latecomers ──
  inkLine(x, 'l7line', [[LINE94, 72], [LINE94, -58]], s('late1', 1), s('late1', 3), { color: '#ffffff', w: 8, to: e('late1') });
  stamp(x, 'ign2', s('late1', 6), e('late1', 0.3), 'IGNORED', '#3b3f46', 380, 120);
  face(x, { key: 'fFrL', at: [2.4, 46.6], a: s('late1', 3), b: e('late1'), mood: 'smug', look: [-60, 40], s: 0.8 });
  face(x, { key: 'fEnL', at: [-1.8, 52.6], a: s('late1', 4), b: e('late1'), mood: 'smug', look: [-60, 40], s: 0.7 });
  face(x, { key: 'fDuL', at: [5.5, 52.2], a: s('late1', 5), b: e('late1'), mood: 'smug', look: [-60, 40], s: 0.5 });
  inkLine(x, 'cartier', [[-58, 50], [-61.5, 49.2], P.gaspe, [-68, 48.4], P.quebec], s('late2', 1), s('late2', 6), { color: c.fr, w: 7, dash: true, to: e('late2'), arrow: true });
  chips(x, 'l2fur', s('late2', 14), e('late2', 0.3), ['BEAVER FURS', 'NATIVE ALLIES'], -1, c.fr);
  figure(x, { key: 'minuit', pose: 's_minuit', at: P.manhattan, a: s('late4', 0.5), b: s('late4', 11.6), poses: POSES, name: 'PETER MINUIT', h: 120, dx: -260 });
  counter(x, 'g60', s('late4', 8.8), s('late4', 11.8), 60, 'GUILDERS OF TRADE GOODS', { color: c.du, sub: 'Dutch letter of 1626 · not a price both sides shared' });
  stamp(x, 'dBra', s('late4', 15), e('late4', 0.3), '1630 – 1654', c.du, 380, 100);
  figure(x, { key: 'stuy', pose: 's_stuyvesant', at: P.manhattan, walk: [P.christina, s('late5', 8), s('late5', 11)], a: s('late5', 7), b: e('late5'), poses: POSES, name: 'PETER STUYVESANT', h: 120 });
  stamp(x, 'swe55', s('late5', 11), e('late5', 0.3), 'TAKEN · 1655', c.du, 380, 100);
  ([[[-71.5, 40.1], [-73.6, 40.5]], [[-71.3, 40.4], [-73.4, 40.6]], [[-71.6, 39.8], [-73.7, 40.35]], [[-71.8, 40.6], [-73.8, 40.62]]] as [LL, LL][]).forEach(([a, b], i) =>
    figure(x, { key: 'enShip' + i, pose: 'ship_en', at: a, walk: [b, s('late6', 0.3 + i * 0.3), s('late6', 3)], a: s('late6', 0), b: s('late6', 3.2), poses: POSES, h: 80, flip: true }));
  scene(x, 'manh', 'ill/manhattan.png', s('late4', 2.5), s('late4', 9));
  scene(x, 'nyc', 'ill/nyc1664.png', s('late6', 3), s('late6', 10.5));
  stamp(x, 'ny', s('late6', 11), e('late6', 0.3), 'NEW AMSTERDAM → NEW YORK', c.en, 380, 76);

  // ── CH8 Caribbean ──
  chips(x, 'pirates', s('car1', 9), e('car1', 0.3), ['PIRATES', 'PRIVATEERS'], -1, '#ffffff');
  figure(x, { key: 'pir1', pose: 'ship_en', at: [-80, 15], walk: [[-74, 16.5], s('car1', 9), s('car1', 15)], a: s('car1', 8.5), b: e('car1'), poses: POSES, h: 85 });
  figure(x, { key: 'pir2', pose: 'ship_sp', at: [-66, 15.5], walk: [[-71, 15.8], s('car1', 9), s('car1', 15)], a: s('car1', 8.5), b: e('car1'), poses: POSES, h: 85, flip: true });
  stamp(x, 'sugarWar', s('car2', 13), e('car2', 0.3), 'SUGAR = WORTH A WAR', GOLD, 380, 80);
  plate(x, 'c3hai', G('haiti'), s('car3', 1), e('car3', 0.2), c.fr, { lift: 14 });
  counter(x, 'ens', s('car3', 5), s('car3', 12), 500000, 'ENSLAVED PEOPLE', { prefix: '≈', color: '#ffffff', sub: 'Saint-Domingue, c. 1789 (Britannica)' });
  stamp(x, 'remember', s('car3', 12), e('car3', 0.3), 'REMEMBER THIS NUMBER', GOLD, 380, 90);

  // ── CH9 pushback ──
  figure(x, { key: 'pope', pose: 's_pope', at: P.santaFe, a: s('res1', 1), b: s('res1', 9), poses: POSES, name: 'POPÉ (PO’PAY)', sub: 'Tewa leader of the revolt', h: 130, dx: 150 });
  scene(x, 'pueblo', 'ill/pueblo.png', s('res1', 9), e('res1', 0.3));
  inkLine(x, 'flee80', [P.santaFe, [-106.7, 33.5], P.elPaso], s('res2', 3), s('res2', 6), { color: c.sp, w: 8, dash: true, to: e('res2'), arrow: true });
  stamp(x, 'free12', s('res2', 7), e('res2', 0.3), '12 YEARS FREE', c.native, 380, 110);
  inkLine(x, 'biobio', [[-73.2, -36.8], [-72.5, -37.2], [-71.6, -37.6], [-71.0, -37.9]], s('res3', 3), s('res3', 5), { color: '#9cd4ff', w: 8, to: e('res3') });
  stamp(x, 'mapFree', s('res3', 9), e('res3', 0.3), 'FREE FOR 200+ YEARS', c.native, 380, 90);
  face(x, { key: 'fMap', at: [-71.5, -42], a: s('res3', 6), b: e('res3'), mood: 'smug', look: [-71, -33], s: 0.8 });

  // ── CH10 peak ──
  recap(x, 'p63', s('peak1', 4), e('peak1', 0.3), 'TREATY OF PARIS · 1763', [['CANADA → BRITAIN', s('peak1', 4.5), c.en], ['LOUISIANA → SPAIN', s('peak1', 6), c.sp], ['NEW FRANCE: GONE', s('peak1', 8), c.fr]]);
  face(x, { key: 'fRu', at: [-152, 62.5], a: s('peak2', 6), b: e('peak2'), mood: 'smug', look: [-120, 45], s: 0.8 });
  for (const pw of POWERS) for (const k of pw.k) if (!['newFrance', 'thirteen', 'newNetherland', 'newSweden'].includes(k)) plate(x, 'pk' + k, G(k), s('peak3', 1 + pw.t * 0.6), e('peak3', 0.2), pw.col, { lift: 8 });
  for (const k of ['britishNA', 'thirteen']) plate(x, 'pk' + k, G(k), s('peak3', 6), e('peak3', 0.2), c.en, { lift: 8 });
  plate(x, 'pkFG', G('frGuiana'), s('peak3', 7), e('peak3', 0.2), c.fr, { lift: 8 });
  legend(x, 'pk', s('peak3', 2), e('peak3', 0.2), 'THE MAP AT ITS PEAK · ≈1790', [[c.sp, 'Spain'], [c.pt, 'Portugal'], [c.en, 'Britain'], [c.fr, 'France'], [c.du, 'Netherlands'], [c.den, 'Denmark'], [c.ru, 'Russia']]);

  // ── CH11 the break ──
  stamp(x, 'us83', s('us1', 7), e('us1', 0.3), '1783 · A COLONY BEATS AN EMPIRE', c.us, 380, 72);
  scene(x, 'uprising', 'ill/uprising.png', s('hai1', 4), s('hai1', 11.5));
  portrait(x, 'pTL', 'portraits/toussaint.jpg', [1650, 330], s('hai1', 12), e('hai1'), 'TOUSSAINT LOUVERTURE', { sub: 'engraving, c. 1800', screen: true, size: 190, color: c.free });
  chips(x, 'h1half', s('hai1', 1), s('hai1', 4), ['≈ HALF A MILLION'], 0, GOLD);
  link(x, 'leclerc', [-3, 47.2], [-71.8, 20.0], s('hai2', 1), s('hai2', 8.5), { caption: "NAPOLEON'S ARMY · 1802", d: 1.2, bend: -0.2, color: c.fr });
  figure(x, { key: 'frShip', pose: 'ship_sp', at: [-10, 46], walk: [[-68, 21], s('hai2', 1.5), s('hai2', 8)], a: s('hai2', 1), b: s('hai2', 8.5), poses: POSES, h: 90, flip: true });
  portrait(x, 'pTL2', 'portraits/toussaint.jpg', [270, 330], s('hai2', 8.5), s('hai2', 13), 'TOUSSAINT †', { sub: 'died in a French prison, 1803', screen: true, size: 170, color: '#333' });
  chips(x, 'fever', s('hai2', 12), e('hai2', 0.3), ['YELLOW FEVER'], 0, '#b3262e');
  figure(x, { key: 'dess', pose: 's_dessalines', at: P.capFr, a: s('hai2', 13), b: e('hai2'), poses: POSES, name: 'JEAN-JACQUES DESSALINES', h: 130, dx: -130 });
  bigT(x, 'haiti', s('hai4', 2), e('hai4', 0.3), <>HAITI · <span style={{ color: GOLD }}>JANUARY 1, 1804</span></>, '#ffffff', 56);
  chips(x, 'h4first', s('hai4', 6), e('hai4', 0.3), ['FIRST NATION FOUNDED BY A SUCCESSFUL SLAVE REVOLT', 'SECOND INDEPENDENT NATION IN THE AMERICAS'], -1, GOLD, 260);
  inkLine(x, 'napSp', [P.paris, [0, 45], P.madrid], s('sa1', 1), s('sa1', 4), { color: c.fr, w: 10, to: s('sa1', 8), arrow: true });
  stamp(x, 'napS', s('sa1', 4), s('sa1', 8), 'NAPOLEON TAKES SPAIN', c.fr, 380, 90);
  ([P.mexicoCity, P.caracas, P.bogota, P.buenosAires, P.santiago, P.lima] as LL[]).forEach((p, i) => spark(x, 'rev' + i, P.madrid, p, s('sa1', 9 + i * 0.7), 0.7, 0.8));
  chips(x, 'whoRules', s('sa1', 11), e('sa1', 0.3), ['IF THE KING IS GONE, WHO RULES US?'], 0, GOLD);
  portrait(x, 'pBol', 'portraits/bolivar.jpg', [1650, 330], s('sa2', 1), s('sa2', 7), 'SIMÓN BOLÍVAR', { sub: 'the north', screen: true, size: 180, color: c.free });
  portrait(x, 'pSM', 'portraits/sanmartin.jpg', [270, 330], s('sa2', 4), s('sa2', 11), 'JOSÉ DE SAN MARTÍN', { sub: 'the south', screen: true, size: 180, color: c.free });
  inkLine(x, 'bolR', [P.caracas, [-70, 7], P.bogota, [-78, -1], P.quito], s('sa2', 1.5), s('sa2', 6), { color: '#ffffff', w: 7, dash: true, to: e('sa3'), arrow: true });
  inkLine(x, 'smR', [P.mendoza, [-69.8, -32.8], P.chacabuco], s('sa2', 7), s('sa2', 10.5), { color: '#ffffff', w: 9, to: e('sa3'), arrow: true });
  scene(x, 'andes', 'ill/andes.png', s('sa2', 11), e('sa2', 0.3));
  chips(x, 'loss', s('sa3', 0.5), s('sa3', 6), ['≈ ⅓ OF HIS MEN LOST', '½ OF HIS HORSES'], -1, '#ffffff');
  battleIcon(x, 'chac', P.chacabuco, s('sa3', 5), s('sa3', 11), 'CHACABUCO · 1817');
  inkLine(x, 'smSea', [[-71.8, -33.0], [-75, -25], [-77.5, -16], P.lima], s('sa3', 10), s('sa3', 14), { color: '#ffffff', w: 7, dash: true, to: e('sa3'), arrow: true });
  stamp(x, 'sa5end', s('sa5', 6.5), e('sa5', 0.3), 'SOUTH AMERICA: FREE', '#2e8b57', 380, 90);
  link(x, 'court', P.lisbon, P.rio, s('bra1', 1), s('bra1', 9), { caption: 'ROYAL COURT · 1808', d: 1.2, bend: 0.15, color: c.pt });
  stamp(x, 'capRio', s('bra1', 9), s('bra1', 13), 'AN EMPIRE RULED FROM ITS COLONY', c.pt, 380, 70);
  portrait(x, 'pPedro', 'portraits/pedro.jpg', [1650, 330], s('bra1', 13), e('bra2'), 'DOM PEDRO', { sub: 'portrait c. 1822', screen: true, size: 180, color: c.pt });
  scene(x, 'ipiranga', 'ill/ipiranga.png', s('bra2', 0.3), s('bra2', 6.5));
  bigT(x, 'indOrDeath', s('bra2', 7), s('bra2', 12), '“INDEPENDENCE OR DEATH”', '#ffffff', 54);
  stamp(x, 'oneP', s('bra2', 12.5), e('bra2', 0.3), 'BRAZIL STAYS IN ONE PIECE', c.pt, 380, 80);

  // ── Ending ──
  recap(x, 'left', s('end1', 9), e('end1', 0.3), 'STILL COLONIES IN 1825', [['CUBA · PUERTO RICO → SPAIN', s('end1', 10), c.sp], ['CANADA · JAMAICA → BRITAIN', s('end1', 12.5), c.en], ['GUIANA → FRANCE (STILL TODAY)', s('end1', 15), c.fr], ['ALASKA → RUSSIA', s('end1', 17.5), c.ru]]);
  inkLine(x, 'endLine', [[LINE94, 12], [LINE94, -40]], s('end2', 1), s('end2', 4), { color: '#ffffff', w: 9, to: e('end2') });
  plate(x, 'eBra', G('brazil'), s('end2', 6), e('end2', 0.2), c.pt, { lift: 12 });
  for (const k of ['granColombia', 'peru', 'bolivia', 'chile', 'riodelaplata', 'paraguay']) plate(x, 'eSp' + k, G(k), s('end2', 7), e('end2', 0.2), c.sp, { lift: 8 });
  bigT(x, 'stillRuns', s('end2', 11), e('end2', 0.3), 'THE LINE STILL RUNS THROUGH THE CONTINENT', '#ffffff', 46);
}

/** Big white power name with black outline (hook map). */
const HookLabel: React.FC<{ t: number; a: number; b: number; at: readonly [number, number]; text: string }> = ({ t, a, b, at, text }) => {
  const o = Math.min(Math.max(0, Math.min(1, (t - a) / 0.45)), Math.max(0, Math.min(1, (b - t) / 0.4))); if (o <= 0) return null;
  return <div style={{ position: 'absolute', left: at[0], top: at[1], transform: `translate(-50%,-50%) translateY(${(1 - o) * 14}px)`, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900, fontSize: 30, letterSpacing: 4, color: '#fff', whiteSpace: 'nowrap', WebkitTextStroke: '5px #0b0d10', paintOrder: 'stroke fill', textShadow: '0 3px 10px rgba(0,0,0,0.7)' }}>{text}</div>;
};

const COVERS: [number, number][] = [...BOARDS.map((b) => [b.a, b.b] as [number, number]), ...SCENES];
export const plan: Plan = {
  theme: 'atlas', drift: true, reliefBaked: ['relief_mul.jpg', 'relief_scr.jpg'],
  hideMap: (t) => COVERS.some(([a, b]) => t > a + 0.6 && t < b - 0.6),
  punch: [[s('hook5', 2), 1.8, 0.2], [s('land2', 6.5), 2.0, 0.3], [s('line1', 10), 2.0, 0.3], [s('mex3', 15), 2.0, 0.25], [s('peru4', 10), 2.0, 0.3],
    [s('late1', 6), 2.0, 0.25], [s('res2', 7), 2.0, 0.3], [s('hai4', 2), 2.0, 0.25], [s('sa1', 4), 2.0, 0.3], [s('bra2', 7), 2.0, 0.25]],
  geo, timeline, colors: COL, hatchRoles: ['sp', 'en', 'native', 'du'], cam, layers, years, labels, cards: [], ills: [], arrows: [], scenes,
  endTitle: 'WHICH EMPIRE SHAPED THE AMERICAS?', endSub: 'TELL US IN THE COMMENTS ↓',
  sources: 'Sources: Encyclopaedia Britannica, National Park Service, Library of Congress, Smithsonian, Canadian Encyclopedia, SlaveVoyages, Denevan (1992). Borders simplified. Illustrations: AI. Portraits: public domain.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
