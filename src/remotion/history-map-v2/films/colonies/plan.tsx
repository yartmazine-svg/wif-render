/** "How England Colonized America: the Thirteen Colonies" (1585 → 1763). Plan for MapFilm v2.2 (same upgrades as spain:
 * action-trailer cold open, punch-ins + drift, living-map faces, chibi kits incl. new pilgrim hat + tricorn).
 * Facts: deliverables/colonies/research (NPS, National Archives, LoC, Britannica, state archives/encyclopedias). Borders simplified. */
import React from 'react';
import geoRaw from '../../../../../deliverables/colonies/assets/geo.json';
import timeline from '../../../../../deliverables/colonies/assets/timeline.json';
import { type Ctx, type LL, type Side, battle, camp, castle, char, fleet, march, ramp, setChibi, setGS, win } from '../../lib';
import { INK, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, hookIntro, inkLine, panel, pinMark, recap, stamp } from '../../fx';
import { face } from '../../faces';

setGS(1.4); setChibi(true);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { eng: '#b0222f', native: '#6f8f3a', dutch: '#e07b22', fr: '#3d6db0', sp: '#c9a227', neutral: '#b5a37f', royal: '#8e1b2a', accent: '#d9a033', quaker: '#7b4f9e' };
const P = {
  london: [-0.13, 51.5], plymUK: [-4.14, 50.37], roanoke: [-75.67, 35.9], jamestown: [-76.78, 37.21], pointComfort: [-76.31, 37.0], wero: [-76.9, 37.45],
  plymouth: [-70.67, 41.96], capeCod: [-70.05, 41.9], boston: [-71.06, 42.36], providence: [-71.41, 41.82], hartford: [-72.68, 41.76], mystic: [-71.97, 41.35],
  stMarys: [-76.43, 38.19], nyc: [-74.01, 40.71], philly: [-75.16, 39.95], charleston: [-79.93, 32.78], savannah: [-81.09, 32.08], staug: [-81.31, 29.9],
  quebec: [-71.21, 46.81], montreal: [-73.57, 45.5], neworleans: [-90.07, 29.95], necessity: [-79.59, 39.81], duquesne: [-80.0, 40.44],
  va: [-78.2, 37.4], ne: [-71.8, 42.6], coast: [-77, 38.5],
} satisfies Record<string, LL>;
const R: Record<string, LL[]> = {
  crossing: [[-4.14, 50.37], [-12, 47], [-30, 38], [-50, 33], [-66, 34], [-75.6, 35.9]],
  crossingJ: [[-0.13, 51.4], [-6, 49.5], [-20, 38], [-45, 30], [-65, 33], [-76.0, 37.0], [-76.78, 37.21]],
  mayflower: [[-4.14, 50.37], [-15, 49], [-35, 45], [-55, 43], [-68, 42], [-70.05, 41.9]],
  winthrop: [[-1.4, 50.9], [-15, 49], [-35, 46], [-55, 44], [-70.9, 42.36]],
  hutch: [[-71.06, 42.36], [-71.3, 41.9], [-71.3, 41.55]], williams: [[-71.06, 42.36], [-71.41, 41.82]],
  ct: [[-71.06, 42.36], [-72.2, 42.0], [-72.68, 41.76]], nh: [[-71.06, 42.36], [-71.0, 43.0]],
  yorkFleet: [[-72.0, 40.3], [-73.6, 40.45], [-74.03, 40.65]], barbados: [[-60, 22.5], [-70, 28], [-79.9, 32.78]],
  ohio: [[-78.5, 38.2], [-79.3, 39.4], [-79.59, 39.81]], braddock: [[-78.8, 39.65], [-79.6, 40.1], [-79.9, 40.4]], wolfe: [[-70.5, 47.3], [-71.0, 46.95], [-71.21, 46.81]],
  procl: [[-69.5, 47.3], [-73.5, 45.0], [-75.6, 42.5], [-78.2, 41.6], [-80.0, 39.6], [-81.7, 37.4], [-83.3, 35.2], [-84.6, 33.5], [-85.2, 31.2]],
};
const EN = (n = 6, kit: Side['kit'] = 'helm'): Side => ({ kit, color: COL.eng, n, weapons: ['musket'], banner: true });
const NA = (n = 6, color: string = COL.native): Side => ({ kit: 'native', color, n, weapons: ['bow', 'spear'], banner: false });
const RC = (n = 6): Side => ({ kit: 'tricorn', color: '#b0222f', n, weapons: ['musket'], banner: true });
const FRs = (n = 6): Side => ({ kit: 'tricorn', color: '#e9e4d6', n, weapons: ['musket'], banner: true });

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
/** Snow overlay for the Starving Time. */
function snow(x: Ctx, key: string, a: number, b: number) {
  const o = win(x.t, a, b); if (o <= 0) return; const t = x.t;
  x.svg.push(<g key={key} opacity={o * 0.85}>{Array.from({ length: 70 }, (_, i) => { const px = (i * 137) % 1920 + Math.sin(t + i) * 12, py = ((i * 89) + t * (40 + (i % 5) * 12)) % 1080; return <circle key={i} cx={px} cy={py} r={2 + (i % 3)} fill="#fbf6ea" />; })}</g>);
}
/** Tobacco plants sprouting along a river (field). */
function tobacco(x: Ctx, key: string, pts: LL[], a: number, b: number) {
  const o = win(x.t, a, b); if (o <= 0) return;
  x.svg.push(<g key={key} opacity={o}>{pts.map((p, i) => { const [px, py] = x.scr(p); const k = ramp(x.t, a + i * 0.25, 0.6); return <g key={i} transform={`translate(${px},${py}) scale(${k})`}>
    <path d="M0,0 L0,-34" stroke="#3d5a1e" strokeWidth={4} /><ellipse cx={-12} cy={-14} rx={13} ry={6} fill="#6f9a2e" stroke={INK} strokeWidth={2} transform="rotate(-30 -12 -14)" /><ellipse cx={12} cy={-22} rx={13} ry={6} fill="#7faa36" stroke={INK} strokeWidth={2} transform="rotate(30 12 -22)" /><ellipse cx={0} cy={-36} rx={8} ry={5} fill="#8fbb40" stroke={INK} strokeWidth={2} />
  </g>; })}</g>);
}
/** Carved word on a post (Roanoke). */
function carved(x: Ctx, a: number, b: number) {
  const o = win(x.t, a, b); if (o <= 0) return; const k = ramp(x.t, a, 1.2); const txt = 'CROATOAN'; const n = Math.round(txt.length * k);
  x.html.push(<div key="carved" style={{ position: 'absolute', left: 960, top: 200, transform: 'translateX(-50%) rotate(-3deg)', opacity: o, zIndex: 7, background: 'linear-gradient(#8a6038,#6b4524)', border: `5px solid ${INK}`, padding: '18px 40px', boxShadow: '0 14px 30px rgba(0,0,0,0.45)', fontFamily: 'Mont', fontWeight: 900, fontSize: 84, letterSpacing: 10, color: '#2b1a0c', textShadow: '1px 1px 0 #b98b5c' }}>{txt.slice(0, n)}<span style={{ opacity: 0 }}>{txt.slice(n)}</span></div>);
}

const cam: Plan['cam'] = [
  [0, -76.78, 37.21, 7], [s('hook2', 0), -76.78, 37.3, 6.5], [s('hook2', 7), -76.9, 37.35, 8], [s('hook3', 0.5), -71.6, 41.9, 4.5], [s('hook3', 6), -76.78, 37.21, 8], [s('hook3', 11), -74.02, 40.62, 7], [s('hook4', 1), -76, 39, 1.25], [s('hook4', 8), -40, 42, 0.3],
  // CH1 Roanoke
  [s('roa1', 1), -30, 42, 0.32], [s('roa1b', 1), -75.67, 35.9, 7], [s('roa2', 1), -75.9, 36.1, 4.5], [s('roa3', 1), -40, 42, 0.32], [s('roa3', 6), -75.67, 35.9, 8], [s('roa4', 1), -40, 44, 0.32],
  // CH2 Jamestown
  [s('jam1', 1), -40, 42, 0.32], [s('jam1', 6), -76.5, 37.3, 5.5], [s('jam2', 1), -76.9, 37.5, 4.2], [s('jam3', 1), -76.78, 37.25, 6.5], [s('jam4', 1), -76.78, 37.21, 9], [s('jam5', 1), -76.4, 37.1, 5],
  // CH3 Tobacco
  [s('tob1', 1), -76.9, 37.35, 5], [s('tob2', 1), -77.0, 37.4, 4.5], [s('tob3', 1), -76.78, 37.21, 7.5], [s('cta', 1.5), -74, 39, 1.6], [s('tob4', 1), -76.31, 37.0, 8],
  [s('tob5', 1), -77.0, 37.35, 4.0], [s('tob6', 1), -77.5, 37.6, 2.8],
  // CH4 Pilgrims
  [s('pil1', 1), -35, 46, 0.32], [s('pil2', 1), -70.2, 41.9, 5.5], [s('pil3', 1), -70.67, 41.96, 6.5], [s('pil4', 1), -70.9, 41.8, 4.5],
  // CH5 Puritans
  [s('pur1', 1), -71.06, 42.36, 6], [s('pur2', 1), -35, 46, 0.32], [s('pur3', 1), -71.8, 42.4, 3.6], [s('pur3b', 1), -71.3, 42.0, 5.5], [s('pur4', 1), -71.97, 41.4, 7],
  // CH6 middle colonies
  [s('mid1', 1), -76.4, 38.6, 4.5], [s('mid2', 1), -74.2, 41.2, 3.6], [s('mid3', 1), -74.02, 40.65, 8], [s('mid4', 1), -74.4, 40.8, 3.4], [s('mid5', 1), -79.5, 33.8, 2.2], [s('mid6', 1), -76.5, 40.3, 3.2],
  // CH7 1676
  [s('war1', 1), -71.4, 42.0, 4.2], [s('war2', 1), -71.6, 42.2, 3.8], [s('war3', 1), -77.6, 37.4, 4], [s('war4', 1), -76.78, 37.21, 8], [s('war4b', 1), -77.0, 37.6, 5], [s('war5', 1), -77, 37.3, 3.2],
  // CH8 Thirteen
  [s('geo1', 1), -76, 38, 1.4], [s('geo1', 7), -81.09, 32.08, 6], [s('geo2', 1), -81.5, 31, 3.0], [s('geo2b', 1), -81.2, 32.2, 4.5], [s('geo3', 1), -76, 38.5, 1.35],
  // CH9 New France
  [s('fr1', 1), -80, 40, 0.75], [s('fr2', 1), -81, 40.5, 2.0], [s('fr3', 1), -79.6, 39.9, 6], [s('fr3b', 1), -79.8, 40.2, 6], [s('fr4', 1), -76, 43, 1.3], [s('fr4b', 1), -71.21, 46.81, 7.5],
  [s('fr5', 1), -80, 40, 0.72], [s('fr6', 0.5), -78, 40, 0.8],
  // ending
  [s('end1', 1), -78, 39.5, 1.3], [s('end2', 1), -76, 39, 1.25], [s('end3', 1), -60, 42, 0.45], [T, -60, 42, 0.44],
];

const layers: Layer[] = [
  { g: G('england'), role: 'eng', from: 0, to: END, reveal: P.london, rd: 4 }, { g: G('ireland'), role: 'eng', from: 0, to: END, hatch: true },
  { g: G('france'), role: 'fr', from: 0, to: END }, { g: G('spain'), role: 'sp', from: 0, to: END }, { g: G('portugal'), role: 'neutral', from: 0, to: END }, { g: G('dutch'), role: 'dutch', from: 0, to: END },
  { g: G('florida'), role: 'sp', from: 0, to: s('fr5', 4), hatch: true }, { g: G('florida'), role: 'eng', from: s('fr5', 4), to: END, hatch: true },
  { g: G('newFrance'), role: 'fr', from: 0, to: s('fr5', 3), hatch: true }, { g: G('newFrance'), role: 'eng', from: s('fr5', 3), to: END, hatch: true, reveal: P.quebec, rd: 6 },
  { g: G('roanoke'), role: 'eng', from: s('roa1b', 3), to: s('roa3', 6) },
  // Virginia
  { g: G('tsenacommacah'), role: 'native', from: s('jam2', 0.5), to: s('tob6', 1) },
  { g: G('va1607'), role: 'eng', from: s('jam1', 8), to: s('tob1', 4), reveal: P.jamestown, rd: 0.6 }, { g: G('va1630'), role: 'eng', from: s('tob1', 4), to: s('tob6', 2), reveal: P.jamestown, rd: 1.5 },
  { g: G('virginia'), role: 'eng', from: s('tob6', 2), to: END, reveal: P.jamestown, rd: 3 },
  // New England
  { g: G('wampanoag'), role: 'native', from: s('pil2', 0), to: s('war2', 12) }, { g: G('plymouth'), role: 'eng', from: s('pil3', 2), to: END, reveal: P.plymouth, rd: 0.6 },
  { g: G('massachusetts'), role: 'eng', from: s('pur1', 3), to: END, reveal: P.boston, rd: 2.5 },
  { g: G('rhodeIsland'), role: 'eng', from: s('pur3', 5), to: END, hatch: true, reveal: P.providence, rd: 0.6 }, { g: G('connecticut'), role: 'eng', from: s('pur3', 8), to: END, reveal: P.hartford, rd: 1 },
  { g: G('newHampshire'), role: 'eng', from: s('pur3', 11), to: END, reveal: [-71.5, 43.2], rd: 1 },
  { g: G('pequot'), role: 'native', from: s('pur4', 0), to: e('pur4', 0) },
  // middle + south
  { g: G('maryland'), role: 'eng', from: s('mid1', 3), to: END, hatch: true, reveal: P.stMarys, rd: 1.2 },
  { g: G('newNetherland'), role: 'dutch', from: s('mid2', 0.5), to: s('mid4', 2) },
  { g: G('newYork'), role: 'eng', from: s('mid4', 2), to: END, reveal: P.nyc, rd: 3 }, { g: G('newJersey'), role: 'eng', from: s('mid4', 6), to: END, hatch: true, reveal: [-74.5, 40.2], rd: 1 },
  { g: G('carolina'), role: 'eng', from: s('mid5', 3), to: END, hatch: true, reveal: P.charleston, rd: 3 },
  { g: G('pennsylvania'), role: 'quaker', from: s('mid6', 3), to: END, reveal: P.philly, rd: 3 }, { g: G('delaware'), role: 'quaker', from: s('mid6', 12), to: END, hatch: true },
  { g: G('georgia'), role: 'eng', from: s('geo1', 7), to: END, reveal: P.savannah, rd: 3 },
  { g: G('ohioValley'), role: 'fr', from: s('fr2', 3), to: s('fr5', 3), hatch: true },
];

const years: [number, string][] = [
  [0, '1609 – 1610'], [s('hook2'), 'MARCH 22, 1622'], [s('hook3'), '1675 · 1676 · 1664'], [s('hook4'), '1585 – 1763'], [s('roa1'), '1584'], [s('roa1b'), '1585 – 1586'], [s('roa2'), '1587'], [s('roa3'), '1590'],
  [s('jam1'), 'MAY 1607'], [s('jam3'), '1607 – 1609'], [s('jam4'), 'WINTER 1609 – 1610'], [s('jam5'), 'JUNE 1610'], [s('tob1'), '1612'], [s('tob2'), '1614'], [s('tob3'), '1619'], [s('tob5'), 'MARCH 22, 1622'], [s('tob6'), '1624'],
  [s('pil1'), '1620'], [s('pil3'), '1621'], [s('pur1'), '1630'], [s('pur2'), '1630 – 1640'], [s('pur3'), '1636'], [s('pur3b'), '1638'], [s('pur4'), '1637'],
  [s('mid1'), '1634'], [s('mid2'), '1650s'], [s('mid3'), 'AUGUST 1664'], [s('mid5'), '1663 – 1670'], [s('mid6'), '1681'], [s('war1'), '1675'], [s('war2'), '1675 – 1676'], [s('war3'), '1676'],
  [s('war4'), 'SEPTEMBER 19, 1676'], [s('war4b'), '1677'], [s('war5'), 'AFTER 1676'], [s('geo1'), '1732 – 1733'], [s('geo2b'), '1735 – 1751'], [s('geo3'), '1750'], [s('fr1'), '1750'], [s('fr3'), '1754'],
  [s('fr3b'), 'JULY 1755'], [s('fr4'), '1756 – 1759'], [s('fr4b'), 'SEPTEMBER 13, 1759'], [s('fr5'), 'FEBRUARY 10, 1763'], [s('end1'), 'OCTOBER 7, 1763'], [s('end2'), '1607 – 1763'], [s('end3'), '1763'],
];

const labels: Label[] = [
  { k: 'tag', ll: P.jamestown, text: 'JAMESTOWN', a: s('hook1', 1), b: e('hook2') }, { k: 'tag', ll: P.plymouth, text: 'NEW ENGLAND', a: s('hook3', 1), b: s('hook3', 5.5) }, { k: 'tag', ll: P.nyc, text: 'NEW AMSTERDAM', a: s('hook3', 11), b: e('hook3') },
  { k: 'big', ll: [-2.5, 53.2], text: 'ENGLAND', a: s('roa1', 1), b: e('roa1'), size: 30, color: COL.eng }, { k: 'tag', ll: P.roanoke, text: 'ROANOKE ISLAND', a: s('roa1b', 1), b: e('roa3') },
  { k: 'tag', ll: P.jamestown, text: 'JAMESTOWN', a: s('jam1', 7), b: e('tob3') }, { k: 'big', ll: [-77.4, 37.75], text: 'TSENACOMMACAH · POWHATAN LANDS', a: s('jam2', 1), b: e('jam2'), size: 24, color: COL.native },
  { k: 'tag', ll: P.pointComfort, text: 'POINT COMFORT', a: s('tob4', 1), b: e('tob4') }, { k: 'big', ll: [-78.4, 37.3], text: 'VIRGINIA', a: s('tob6', 2), b: e('tob6'), size: 34, color: COL.eng },
  { k: 'tag', ll: P.capeCod, text: 'CAPE COD', a: s('pil2', 1), b: e('pil2') }, { k: 'tag', ll: P.plymouth, text: 'PLYMOUTH', a: s('pil3', 1), b: e('pil4') }, { k: 'big', ll: [-70.6, 41.55], text: 'WAMPANOAG', a: s('pil3', 2), b: e('pil4'), size: 22, color: COL.native },
  { k: 'tag', ll: P.boston, text: 'BOSTON', a: s('pur1', 1), b: e('pur1') }, { k: 'tag', ll: P.providence, text: 'PROVIDENCE', a: s('pur3', 4), b: e('pur3b') }, { k: 'tag', ll: P.hartford, text: 'HARTFORD', a: s('pur3', 7), b: e('pur3') },
  { k: 'tag', ll: P.mystic, text: 'MYSTIC', a: s('pur4', 2), b: e('pur4') }, { k: 'big', ll: [-77.0, 39.4], text: 'MARYLAND', a: s('mid1', 3), b: e('mid1'), size: 26, color: COL.eng },
  { k: 'big', ll: [-74.8, 42.2], text: 'NEW NETHERLAND', a: s('mid2', 1), b: e('mid2'), size: 26, color: COL.dutch }, { k: 'tag', ll: P.nyc, text: 'NEW AMSTERDAM → NEW YORK', a: s('mid3', 1), b: e('mid4') },
  { k: 'tag', ll: P.charleston, text: 'CHARLES TOWN', a: s('mid5', 3), b: e('mid5') }, { k: 'big', ll: [-79.8, 35.3], text: 'CAROLINA', a: s('mid5', 3), b: e('mid5'), size: 30, color: COL.eng },
  { k: 'tag', ll: P.philly, text: 'PHILADELPHIA', a: s('mid6', 5), b: e('mid6') }, { k: 'big', ll: [-77.6, 41.0], text: 'PENNSYLVANIA', a: s('mid6', 3), b: e('mid6'), size: 28, color: COL.quaker },
  { k: 'tag', ll: P.jamestown, text: 'JAMESTOWN', a: s('war4', 1), b: e('war4') }, { k: 'tag', ll: P.savannah, text: 'SAVANNAH', a: s('geo1', 8), b: e('geo2b') }, { k: 'big', ll: [-82.5, 28.8], text: 'SPANISH FLORIDA', a: s('geo2', 1), b: e('geo2'), size: 26, color: COL.sp },
  { k: 'big', ll: [-86, 44], text: 'NEW FRANCE', a: s('fr1', 1), b: e('fr2'), size: 40, color: COL.fr }, { k: 'tag', ll: P.quebec, text: 'QUEBEC', a: s('fr1', 2), b: e('fr1') }, { k: 'tag', ll: P.neworleans, text: 'NEW ORLEANS', a: s('fr1', 4), b: e('fr1') },
  { k: 'big', ll: [-82.8, 40.3], text: 'OHIO COUNTRY', a: s('fr2', 3), b: e('fr2'), size: 24, color: INK }, { k: 'tag', ll: P.necessity, text: 'FORT NECESSITY', a: s('fr3', 4), b: e('fr3') },
  { k: 'tag', ll: P.duquesne, text: 'FORT DUQUESNE', a: s('fr3b', 1), b: e('fr3b') }, { k: 'tag', ll: P.quebec, text: 'QUEBEC', a: s('fr4b', 1), b: e('fr4b') },
  { k: 'note', ll: [-81.5, 41.5], text: 'NO SETTLERS BEYOND THIS LINE', a: s('end1', 4), b: e('end1') },
];

const cards: CardDef[] = [];
const ills: IllDef[] = [
  { img: 'ill/roanoke.png', a: s('roa3', 9), d: 5.5 }, { img: 'ill/starving.png', a: s('jam4', 6), d: 5.5 }, { img: 'ill/mayflower.png', a: s('pil2', 6), d: 5.5 },
  { img: 'ill/newamsterdam.png', a: s('mid3', 10), d: 5.5 }, { img: 'ill/bacon.png', a: s('war4', 4), d: 5.5 }, { img: 'ill/quebec.png', a: s('fr4b', 6), d: 5.5 },
];
const arrows: ArrowDef[] = [];

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  // ── cold open: action trailer ──
  hookIntro(x, { img: 'ill/starving.png', a: s('hook1', -0.2), land: s('hook1', 2.0), end: e('hook1', 0.25), value: 60, step: 1, prefix: '~', line: <>SURVIVORS OUT OF <span style={{ color: GOLD }}>ABOUT 500</span></>, foot: 'Jamestown, the "Starving Time", winter 1609–1610 · National Park Service · AI illustration' });
  battle(x, { at: P.wero, from: s('hook2', 4), to: e('hook2', 0.3), clash: s('hook2', 6), decide: e('hook2', -2), a: NA(7), b: EN(5, 'tophat'), winner: 'a', K: 1.0, dy: 100 });
  face(x, { key: 'hVa', at: [-77.6, 37.9], a: s('hook2', 1), b: e('hook2', 0.2), mood: (tt) => (tt < s('hook2', 6) ? 'angry' : 'smug'), look: P.jamestown, s: 1.0 });
  flames(x, 'hNE', [-71.8, 42.1], s('hook3', 1), s('hook3', 5.8), 6, 260, 0);
  battle(x, { at: [-71.6, 42.0], from: s('hook3', 1), to: s('hook3', 5.8), clash: s('hook3', 2), decide: s('hook3', 5.5), a: NA(6, '#5f7f2a'), b: EN(5, 'tophat'), winner: 'a', K: 1.0, dy: 90 });
  flames(x, 'hJam', P.jamestown, s('hook3', 6.2), s('hook3', 10.8), 7, 260, 20);
  march(x, { from: [-76.84, 37.24], to: [-76.8, 37.22], a: s('hook3', 6.2), b: s('hook3', 10.8), side: EN(5, 'tophat'), K: 1.0, dy: 90 });
  fleet(x, { kind: 'ship', from: [-73.85, 40.5], to: [-74.0, 40.66], a: s('hook3', 11), b: e('hook3'), n: 4, flag: c.eng, K: 1.0, show: [s('hook3', 10.8), e('hook3', 0.3)] });
  face(x, { key: 'hNl', at: [-74.0, 41.1], a: s('hook3', 12), b: e('hook3', 0.2), mood: 'shock', look: [-73.85, 40.5], s: 0.9 });
  bigT(x, 'hQ', s('hook4', 6), e('hook4', 0.3), <>13 COLONIES — <span style={{ color: c.eng }}>BY ACCIDENT</span></>, INK, 58);
  face(x, { key: 'hEn', at: [-1.6, 52.6], a: s('hook4', 8.5), b: e('hook4', 0.2), mood: 'smug', look: [-76, 38], s: 0.45 });

  // ── CH1 Roanoke ──
  char(x, { at: P.london, from: s('roa1', 2), to: e('roa1', 0.3), kit: 'king', color: '#e9e2d0', name: 'QUEEN ELIZABETH I', s: 0.9, dx: -60, dy: -60, weapon: 'none' });
  char(x, { at: P.london, from: s('roa1', 4), to: e('roa1', 0.3), kit: 'tophat', color: '#3a2a5a', name: 'SIR WALTER RALEIGH', s: 0.9, dx: 140, dy: -60, beard: 'short', weapon: 'none', face: -1 });
  inkLine(x, 'cross1', R.crossing!, s('roa1', 6), e('roa1', -0.5), { color: c.eng, w: 5, dash: true, to: e('roa2', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-20, 41], to: [-60, 33], a: s('roa1', 6), b: e('roa1'), n: 2, flag: c.eng, K: 0.7, show: [s('roa1', 5.5), e('roa1', 0.3)] });
  camp(x, { at: P.roanoke, from: s('roa1b', 2), to: s('roa1b', 9), color: c.eng, n: 3, cannons: 1, face: 1, dx: -80, dy: 40 });
  face(x, { key: 'fAlg', at: [-76.6, 36.4], a: s('roa1b', 4), b: e('roa1b', 0.2), mood: 'angry', look: P.roanoke, s: 0.7 });
  stamp(x, 'giveup', s('roa1b', 10), e('roa1b', 0.3), 'ABANDONED · 1586', c.eng, 380, 90);
  for (let i = 0; i < 4; i++) char(x, { at: P.roanoke, from: s('roa2', 2 + i * 0.3), to: e('roa2', 0.3), kit: 'tophat', color: ['#5a3a1c', '#7a4e2a', '#3a4a5a', '#6a2a2a'][i]!, s: 0.95, dx: -150 + i * 80, dy: 90, weapon: 'none', name: i === 1 ? 'MEN, WOMEN & CHILDREN' : undefined });
  char(x, { at: P.roanoke, from: s('roa2', 6), to: e('roa2', 0.3), kit: 'tophat', color: '#2a3a5a', name: 'GOVERNOR JOHN WHITE', s: 1.0, dx: 200, dy: -40, beard: 'short', weapon: 'none', pose: 'point', face: -1 });
  fleet(x, { kind: 'ship', from: [-74.5, 36.2], to: [-60, 40], a: s('roa2', 9), b: e('roa2'), n: 1, flag: c.eng, K: 0.9, show: [s('roa2', 8.5), e('roa2', 0.3)] });
  chips(x, 'war', s('roa3', 1), s('roa3', 5.5), ['1588: THE SPANISH ARMADA', 'NO SHIPS TO SPARE'], -1, c.sp);
  carved(x, s('roa3', 7), e('roa3', 0.3));
  stamp(x, 'lost', s('roa4', 0.5), e('roa4', 0.3), 'THE LOST COLONY', c.eng, 380, 110);

  // ── CH2 Jamestown ──
  inkLine(x, 'crossJ', R.crossingJ!, s('jam1', 1), s('jam1', 5.5), { color: c.eng, w: 6, dash: true, to: e('jam1', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-75.6, 36.95], to: [-76.7, 37.2], a: s('jam1', 6), b: e('jam1'), n: 3, flag: c.eng, K: 0.9, show: [s('jam1', 5.5), e('jam1', 0.3)] });
  castle(x, { kind: 'stockade', at: P.jamestown, from: s('jam1', 8), to: e('jam5', 0.3), s: 0.5, dx: 40, dy: 10, flag: c.eng });
  char(x, { at: P.wero, from: s('jam2', 2), to: e('jam2', 0.3), kit: 'native', color: '#8a5a2a', name: 'WAHUNSENACAWH · "POWHATAN"', sub: 'paramount chief', s: 1.1, dx: -170, dy: 10, weapon: 'none' });
  face(x, { key: 'fPow', at: [-77.5, 37.95], a: s('jam2', 4), b: e('jam3', 0.2), mood: (tt) => (tt < s('jam3', 0) ? 'calm' : 'worried'), look: P.jamestown, s: 0.75 });
  chips(x, 'noGold', s('jam3', 1), s('jam3', 6), ['NO GOLD', 'NO PASSAGE TO ASIA'], -1, c.eng);
  char(x, { at: P.jamestown, from: s('jam3', 6), to: e('jam3', 0.3), kit: 'helm', color: c.eng, name: 'CAPTAIN JOHN SMITH', s: 1.1, dx: -200, dy: 80, beard: 'long', weapon: 'sword', pose: 'point' });
  snow(x, 'snowJ', s('jam4', 0), e('jam4', 0.3));
  counter(x, 'starve', s('jam4', 3), e('jam4', 0.3), 60, 'SURVIVORS OUT OF ABOUT 500', { prefix: '~', color: c.eng, sub: 'National Park Service' });
  face(x, { key: 'fJam', at: [-76.9, 37.1], a: s('jam4', 1), b: e('jam4', 0.2), mood: 'shock', look: [-77.5, 37.95], s: 0.6 });
  fleet(x, { kind: 'ship', from: [-76.7, 37.15], to: [-76.35, 37.02], a: s('jam5', 1), b: s('jam5', 6), n: 2, flag: c.eng, K: 1.0, show: [s('jam5', 0.5), s('jam5', 7)] });
  fleet(x, { kind: 'ship', from: [-76.0, 36.95], to: [-76.3, 37.0], a: s('jam5', 2), b: s('jam5', 6), n: 3, flag: c.eng, K: 1.0, show: [s('jam5', 1.5), e('jam5', 0.3)] });
  stamp(x, 'saved', s('jam5', 7), e('jam5', 0.3), 'SAVED. BARELY.', c.eng, 380, 100);

  // ── CH3 Tobacco ──
  tobacco(x, 'tob1', [[-76.95, 37.3], [-77.05, 37.33], [-77.15, 37.36], [-76.85, 37.27], [-77.25, 37.4]], s('tob1', 3), e('tob2', 0.3));
  char(x, { at: P.jamestown, from: s('tob1', 2), to: e('tob1', 0.3), kit: 'tophat', color: '#5a3a1c', name: 'JOHN ROLFE', s: 1.05, dx: -180, dy: 90, weapon: 'none' });
  panel(x, 'smoke', s('tob1', 8), e('tob1', 0.3), [['IN LONDON', 'TOBACCO = FORTUNE', c.eng]], 2);
  char(x, { at: P.jamestown, from: s('tob2', 1), to: e('tob2', 0.3), kit: 'tophat', color: '#5a3a1c', name: 'JOHN ROLFE', s: 1.0, dx: -200, dy: 90, weapon: 'none' });
  char(x, { at: P.jamestown, from: s('tob2', 1.3), to: e('tob2', 0.3), kit: 'native', color: '#a0522d', name: 'POCAHONTAS', sub: 'daughter of Powhatan', s: 1.0, dx: -90, dy: 90, weapon: 'none', face: -1 });
  tobacco(x, 'tob2', [[-76.6, 37.5], [-76.8, 37.6], [-77.3, 37.5], [-77.4, 37.25], [-76.7, 37.0], [-77.0, 37.05], [-77.5, 37.6]], s('tob2', 4), e('tob2', 0.3));
  castle(x, { kind: 'townhall', at: P.jamestown, from: s('tob3', 2), to: e('tob3', 0.3), s: 0.45, dx: -60, dy: -20, flag: c.eng });
  stamp(x, 'burg', s('tob3', 4), e('tob3', 0.3), 'HOUSE OF BURGESSES', c.eng, 380, 90);
  face(x, { key: 'fEnCta', at: [-1.6, 52.6], a: s('cta', 2), b: e('cta', 0.2), mood: 'smug', look: [-76, 38], s: 0.6 });
  face(x, { key: 'fVaCta', at: [-78.2, 37.6], a: s('cta', 2.4), b: e('cta', 0.2), mood: 'happy', look: [-71, 42.4], s: 0.8 });
  fleet(x, { kind: 'ship', from: [-75.6, 36.7], to: [-76.25, 36.98], a: s('tob4', 1), b: s('tob4', 6), n: 1, flag: '#4a4a4a', K: 1.0, show: [s('tob4', 0.5), e('tob4', 0.3)] });
  pinMark(x, 'pc', P.pointComfort, s('tob4', 5), e('tob4', 0.3), 'dot', INK);
  bigT(x, 'f1619', s('tob4', 8), e('tob4', 0.3), 'THE FIRST RECORDED AFRICANS IN ENGLISH VIRGINIA', INK, 40);
  face(x, { key: 'fPow2', at: [-77.5, 37.95], a: s('tob5', 1), b: e('tob5', 0.2), mood: 'angry', look: P.jamestown, s: 0.8 });
  char(x, { at: P.wero, from: s('tob5', 2), to: e('tob5', 0.3), kit: 'native', color: '#6a3a1a', name: 'OPECHANCANOUGH', sub: "Powhatan's brother", s: 1.1, dx: -160, dy: -60, weapon: 'spear' });
  battle(x, { at: [-77.0, 37.32], from: s('tob5', 5), to: e('tob5', 0.3), clash: s('tob5', 7), decide: e('tob5', -3), a: NA(7), b: EN(5, 'tophat'), winner: 'a', K: 1.0, dy: 110 });
  counter(x, 'k1622', s('tob5', 10), e('tob5', 0.3), 350, 'COLONISTS KILLED', { suffix: '–400', color: c.eng, sub: 'National Park Service · ~a quarter of the colony' });
  stamp(x, 'royal', s('tob6', 6), e('tob6', 0.3), 'ROYAL COLONY · 1624', c.royal, 380, 90);

  // ── CH4 Pilgrims ──
  inkLine(x, 'mayfl', R.mayflower!, s('pil1', 2), s('pil1', 9), { color: c.eng, w: 6, dash: true, to: e('pil2', 0), arrow: true });
  fleet(x, { kind: 'ship', from: [-12, 48.5], to: [-60, 43], a: s('pil1', 2), b: e('pil1'), n: 1, flag: c.eng, K: 1.0, show: [s('pil1', 1.5), e('pil1', 0.3)] });
  counter(x, 'pax', s('pil1', 9), e('pil1', 0.3), 102, 'PASSENGERS ON THE MAYFLOWER', { prefix: '~', color: c.eng });
  inkLine(x, 'missVa', [[-69.5, 41.5], [-73, 39.5], [-75.8, 37.3]], s('pil2', 1), s('pil2', 3), { color: c.eng, w: 5, dash: true, to: s('pil2', 6), arrow: true });
  stamp(x, 'wrong', s('pil2', 2), s('pil2', 5.5), 'WRONG PLACE', c.eng, 380, 100);
  fleet(x, { kind: 'ship', from: [-69.9, 42.2], to: [-70.1, 42.0], a: s('pil2', 4), b: e('pil2'), n: 1, flag: c.eng, K: 1.0, show: [s('pil2', 3.8), e('pil2', 0.3)] });
  bigT(x, 'compact', s('pil2', 9), e('pil2', 0.3), 'THE MAYFLOWER COMPACT: WE WILL GOVERN OURSELVES', INK, 42);
  castle(x, { kind: 'stockade', at: P.plymouth, from: s('pil3', 1), to: e('pil4', 0.3), s: 0.45, dx: -40, dy: 0, flag: c.eng });
  for (let i = 0; i < 3; i++) char(x, { at: P.plymouth, from: s('pil3', 2 + i * 0.3), to: e('pil4', 0.3), kit: 'tophat', color: '#2a2a2a', s: 0.9, dx: -220 + i * 60, dy: 110, weapon: i === 0 ? 'musket' : 'none' });
  char(x, { at: P.plymouth, from: s('pil3', 8), to: e('pil4', 0.3), kit: 'native', color: '#8a5a2a', name: 'MASSASOIT', sub: 'Wampanoag leader', s: 1.1, dx: 160, dy: 110, weapon: 'none', face: -1 });
  face(x, { key: 'fWam', at: [-70.4, 41.7], a: s('pil3', 4), b: e('pil4', 0.2), mood: (tt) => (tt < s('pil3', 9) ? 'worried' : 'calm'), look: P.plymouth, s: 0.65 });
  stamp(x, 'alliance', s('pil4', 1), e('pil4', 0.3), 'ALLIANCE: ~50 YEARS', c.native, 380, 90);

  // ── CH5 Puritans ──
  inkLine(x, 'winth', R.winthrop!, s('pur1', 0.5), s('pur1', 3), { color: c.eng, w: 6, dash: true, to: e('pur1', 0), arrow: true });
  char(x, { at: P.boston, from: s('pur1', 3), to: e('pur1', 0.3), kit: 'tophat', color: '#1f1f1f', name: 'JOHN WINTHROP', s: 1.1, dx: -200, dy: 80, beard: 'short', weapon: 'none' });
  bigT(x, 'hill', s('pur1', 8), e('pur1', 0.3), '"A CITY UPON A HILL"', c.eng, 60);
  ([[-12, 48], [-20, 47], [-30, 46], [-40, 45], [-50, 44]] as LL[]).forEach((p, i) => fleet(x, { kind: 'ship', from: [p[0], p[1] + (i % 2)], to: [-68, 42.6], a: s('pur2', 0.3 + i * 0.4), b: e('pur2', 0), n: 1, flag: c.eng, K: 0.8, show: [s('pur2', 0.2), e('pur2', 0.3)] }));
  counter(x, 'gm', s('pur2', 1), e('pur2', 0.3), 20000, 'ENGLISH MIGRANTS TO NEW ENGLAND', { prefix: '~', color: c.eng, sub: 'the Great Migration, 1630–1640' });
  char(x, { at: P.providence, from: s('pur3', 2), to: e('pur3', 0.3), kit: 'tophat', color: '#4a3a2a', name: 'ROGER WILLIAMS', sub: 'banished · founds Providence', s: 1.0, dx: 120, dy: 60, weapon: 'none', face: -1 });
  inkLine(x, 'wil', R.williams!, s('pur3', 3), s('pur3', 5), { color: c.eng, w: 6, dash: true, to: e('pur3b', 0), arrow: true });
  inkLine(x, 'ctL', R.ct!, s('pur3', 6), s('pur3', 8), { color: c.eng, w: 6, dash: true, to: e('pur3', 0), arrow: true });
  inkLine(x, 'nhL', R.nh!, s('pur3', 9), s('pur3', 11), { color: c.eng, w: 6, dash: true, to: e('pur3', 0), arrow: true });
  chips(x, 'four', s('pur3', 13), e('pur3', 0.3), ['MASSACHUSETTS', 'RHODE ISLAND', 'CONNECTICUT', 'NEW HAMPSHIRE'], -1, c.eng);
  char(x, { at: P.boston, from: s('pur3b', 1), to: e('pur3b', 0.3), kit: 'tophat', color: '#5a2a3a', name: 'ANNE HUTCHINSON', s: 1.0, dx: -120, dy: 70, weapon: 'none', pose: 'point' });
  inkLine(x, 'hut', R.hutch!, s('pur3b', 6), s('pur3b', 9), { color: c.eng, w: 6, dash: true, to: e('pur3b', 0), arrow: true });
  stamp(x, 'banished', s('pur3b', 4), s('pur3b', 7.5), 'BANISHED', c.eng, 380, 110);
  face(x, { key: 'fPeq', at: [-72.15, 41.5], a: s('pur4', 1), b: e('pur4', 0.2), mood: (tt) => (tt < s('pur4', 7) ? 'angry' : 'shock'), look: P.hartford, s: 0.55 });
  battle(x, { at: P.mystic, from: s('pur4', 4), to: e('pur4', 0.3), clash: s('pur4', 6), decide: s('pur4', 10), a: EN(6, 'helm'), b: NA(5, '#5a6a2a'), winner: 'a', K: 1.0, dy: 110 });
  flames(x, 'mysF', P.mystic, s('pur4', 7), e('pur4', 0.3), 6, 200, -30);
  stamp(x, 'mystic', s('pur4', 12), e('pur4', 0.3), 'HUNDREDS KILLED AT MYSTIC', c.eng, 380, 80);

  // ── CH6 middle colonies ──
  fleet(x, { kind: 'ship', from: [-75.9, 37.6], to: [-76.4, 38.15], a: s('mid1', 1), b: s('mid1', 6), n: 2, flag: c.eng, K: 0.9, show: [s('mid1', 0.5), e('mid1', 0.3)] });
  char(x, { at: P.stMarys, from: s('mid1', 4), to: e('mid1', 0.3), kit: 'tophat', color: '#3a2a5a', name: 'LORD BALTIMORE', sub: 'a refuge for Catholics', s: 1.0, dx: -200, dy: 60, weapon: 'none' });
  face(x, { key: 'fNl', at: [-74.6, 42.4], a: s('mid2', 1), b: e('mid3', 0.2), mood: (tt) => (tt < s('mid3', 6) ? 'smug' : 'shock'), look: [-71.5, 42.4], s: 0.75 });
  char(x, { at: P.nyc, from: s('mid2', 2), to: e('mid3', 0.3), kit: 'militia', color: c.dutch, name: 'PETER STUYVESANT', sub: 'director of New Netherland', s: 1.05, dx: -150, dy: -90, weapon: 'sword', beard: 'short' });
  char(x, { at: P.london, from: s('mid3', 1), to: s('mid3', 5), kit: 'king', color: '#2a2a2a', name: 'CHARLES II', s: 0.9, dx: 0, dy: 60, weapon: 'none' });
  fleet(x, { kind: 'ship', from: [-72.0, 40.3], to: [-73.95, 40.55], a: s('mid3', 5), b: s('mid3', 11), n: 4, flag: c.eng, K: 1.0, show: [s('mid3', 4.5), e('mid4', 0.3)] });
  castle(x, { kind: 'fort', at: P.nyc, from: s('mid3', 5), to: e('mid4', 0.3), s: 0.45, dx: 30, dy: 10, flag: (tt) => (tt < s('mid4', 2) ? c.dutch : c.eng) });
  stamp(x, 'nofight', s('mid4', 1.5), s('mid4', 6), 'SURRENDER · NO BATTLE', c.eng, 380, 90);
  inkLine(x, 'barb', R.barbados!, s('mid5', 6), s('mid5', 10), { color: c.eng, w: 6, dash: true, to: e('mid5', 0), arrow: true });
  chips(x, 'riceC', s('mid5', 11), e('mid5', 0.3), ['PLANTATIONS', 'ENSLAVED AFRICANS', 'RICE'], -1, c.eng);
  char(x, { at: P.philly, from: s('mid6', 4), to: e('mid6', 0.3), kit: 'tophat', color: '#7b5a3a', name: 'WILLIAM PENN', sub: 'Quaker', s: 1.05, dx: -180, dy: 70, weapon: 'none' });
  char(x, { at: P.philly, from: s('mid6', 9), to: e('mid6', 0.3), kit: 'native', color: '#5f7f2a', name: 'LENAPE', s: 1.0, dx: 120, dy: 70, weapon: 'none', face: -1 });
  bigT(x, 'debt', s('mid6', 1), s('mid6', 6), 'A KING PAYS HIS DEBT… IN LAND', c.quaker, 50);

  // ── CH7 1676 ──
  face(x, { key: 'fWam2', at: [-70.6, 41.7], a: s('war1', 3), b: e('war2', 0.2), mood: 'angry', look: P.boston, s: 0.6 });
  char(x, { at: [-71.25, 41.7], from: s('war1', 5), to: e('war1', 0.3), kit: 'native', color: '#6a3a1a', name: 'METACOM · "KING PHILIP"', s: 1.1, dx: 0, dy: 100, weapon: 'spear' });
  ([[-72.2, 42.3], [-71.8, 42.5], [-71.4, 42.15], [-72.5, 42.1], [-71.0, 41.9]] as LL[]).forEach((p, i) => flames(x, 'wf' + i, p, s('war2', 1 + i * 0.6), s('war2', 13), 3, 70, 0));
  battle(x, { at: [-71.6, 42.0], from: s('war2', 3), to: s('war2', 13), clash: s('war2', 5), decide: s('war2', 11), a: EN(6, 'tophat'), b: NA(6, '#6a3a1a'), winner: 'a', K: 1.0, dy: 130 });
  stamp(x, 'shatter', s('war2', 15), e('war2', 0.3), 'NATIVE NEW ENGLAND SHATTERED', c.native, 380, 72);
  char(x, { at: [-77.6, 37.5], from: s('war3', 4), to: e('war3', 0.3), kit: 'tophat', color: '#6a2a2a', name: 'NATHANIEL BACON', s: 1.1, dx: 0, dy: 90, weapon: 'sword', pose: 'point' });
  march(x, { from: [-78.6, 37.55], to: [-77.9, 37.45], a: s('war3', 5), b: e('war3'), side: EN(6, 'tophat'), K: 0.9, dy: 160 });
  flames(x, 'jamF', P.jamestown, s('war4', 1), e('war4', 0.3), 8, 280, 10);
  stamp(x, 'burned', s('war4', 2.5), e('war4', 0.3), 'JAMESTOWN BURNED', c.eng, 380, 100);
  char(x, { at: [-77.0, 37.6], from: s('war4b', 1), to: e('war4b', 0.3), kit: 'native', color: '#7a3a4a', name: 'COCKACOESKE', sub: 'Pamunkey leader · treaty of 1677', s: 1.1, dx: 0, dy: 90, weapon: 'none' });
  panel(x, 'lesson', s('war5', 5), e('war5', 0.3), [['BEFORE', 'INDENTURED SERVANTS', INK], ['AFTER 1676', 'MORE AND MORE ENSLAVED AFRICANS', c.eng]], 3);

  // ── CH8 Thirteen ──
  chips(x, 'twelve', s('geo1', 1), s('geo1', 6.5), ['12 COLONIES'], 0, c.eng);
  char(x, { at: P.savannah, from: s('geo1', 8), to: e('geo2b', 0.3), kit: 'tricorn', color: '#8e1b2a', name: 'JAMES OGLETHORPE', s: 1.05, dx: -150, dy: 80, weapon: 'sword' });
  face(x, { key: 'fSp', at: [-81.8, 28.6], a: s('geo2', 1), b: e('geo2', 0.2), mood: 'angry', look: P.savannah, s: 0.8 });
  face(x, { key: 'fGa', at: [-83.4, 32.6], a: s('geo2', 2), b: e('geo2', 0.2), mood: 'worried', look: [-81.8, 28.6], s: 0.7 });
  stamp(x, 'ban', s('geo2b', 3), s('geo2b', 8), 'SLAVERY BANNED', c.native, 380, 90);
  stamp(x, 'lifted', s('geo2b', 11), e('geo2b', 0.3), '1751: BAN LIFTED', c.eng, 380, 90);
  stamp(x, 'thirteen', s('geo3', 0.3), s('geo3', 4), 'THIRTEEN', c.eng, 380, 130);
  chips(x, 'kinds', s('geo3', 4.5), e('geo3', 0.3), ['NEW ENGLAND: TOWNS', 'MIDDLE: MERCHANTS', 'SOUTH: PLANTATIONS'], -1, c.eng);

  // ── CH9 New France ──
  face(x, { key: 'fFr', at: [-85, 47.5], a: s('fr1', 2), b: e('fr2', 0.2), mood: 'smug', look: [-77, 39], s: 1.0 });
  face(x, { key: 'fCol', at: [-77.4, 39.2], a: s('fr1', 3), b: e('fr2', 0.2), mood: 'worried', look: [-85, 47.5], s: 0.75 });
  ([[-79.95, 42.1], [-80.0, 40.44], [-83.0, 42.3], [-87.6, 41.9], [-89.2, 38.0], [-91.2, 32.4]] as LL[]).forEach((p, i) => castle(x, { kind: 'fort', at: p, from: s('fr2', 1 + i * 0.3), to: e('fr2', 0.3), s: 0.22, flag: c.fr }));
  char(x, { at: P.necessity, from: s('fr3', 2), to: e('fr3', 0.3), kit: 'tricorn', color: '#24508f', name: 'GEORGE WASHINGTON', sub: 'age 22', s: 1.1, dx: -170, dy: 80, weapon: 'sword' });
  inkLine(x, 'ohioL', R.ohio!, s('fr3', 2), s('fr3', 5), { color: c.eng, w: 6, to: e('fr3', 0), arrow: true });
  battle(x, { at: P.necessity, from: s('fr3', 7), to: e('fr3', 0.3), clash: s('fr3', 9), decide: s('fr3', 13), a: FRs(6), b: { ...RC(5), color: '#24508f' }, winner: 'a', K: 1.0, dy: 120 });
  castle(x, { kind: 'stockade', at: P.necessity, from: s('fr3', 7), to: e('fr3', 0.3), s: 0.35, dx: 170, dy: 20, flag: (tt) => (tt < s('fr3', 14) ? c.eng : c.fr) });
  stamp(x, 'surr', s('fr3', 14), e('fr3', 0.3), 'WASHINGTON SURRENDERS', c.fr, 380, 80);
  inkLine(x, 'brad', R.braddock!, s('fr3b', 1), s('fr3b', 4), { color: '#b0222f', w: 8, to: e('fr3b', 0), arrow: true });
  battle(x, { at: [-79.85, 40.38], from: s('fr3b', 4), to: e('fr3b', 0.3), clash: s('fr3b', 6), decide: s('fr3b', 11), a: { ...FRs(4), n: 4 }, b: RC(7), winner: 'a', K: 1.0, dy: 120 });
  march(x, { from: [-80.25, 40.4], to: [-80.05, 40.38], a: s('fr3b', 5), b: s('fr3b', 11), side: NA(4), K: 1.0, dy: 40 });
  stamp(x, 'ambush', s('fr3b', 9), s('fr3b', 13), 'AMBUSH', c.fr, 380, 110);
  char(x, { at: [-79.85, 40.38], from: s('fr3b', 13), to: e('fr3b', 0.3), kit: 'tricorn', color: '#24508f', name: 'WASHINGTON', sub: 'bullet holes in his coat', s: 1.05, dx: -250, dy: -40, weapon: 'none' });
  panel(x, 'turn', s('fr4', 3), e('fr4', 0.3), [['1755 – 1757', 'FRANCE WINS', c.fr], ['1758 – 1759', 'BRITAIN POURS IN MEN & MONEY', c.eng]], 4);
  inkLine(x, 'wolfeL', R.wolfe!, s('fr4b', 1), s('fr4b', 4), { color: '#b0222f', w: 8, to: e('fr4b', 0), arrow: true });
  battle(x, { at: [-71.24, 46.8], from: s('fr4b', 3), to: e('fr4b', 0.3), clash: s('fr4b', 5), decide: s('fr4b', 9), a: RC(7), b: FRs(6), winner: 'a', K: 1.0, dy: 100 });
  chips(x, 'dead', s('fr4b', 10), e('fr4b', 0.3), ['WOLFE †', 'MONTCALM †'], -1, INK);
  stamp(x, 'paris', s('fr5', 1), s('fr5', 6), 'TREATY OF PARIS · 1763', c.eng, 380, 80);
  face(x, { key: 'fBr', at: [-77.4, 39.2], a: s('fr5', 5), b: e('fr6', 0.2), mood: 'happy', look: [-85, 47.5], s: 1.0 });
  bigT(x, 'bill', s('fr6', 1), e('fr6', 0.3), <>…AND A <span style={{ color: c.eng }}>HUGE BILL</span></>, INK, 64);

  // ── Ending ──
  inkLine(x, 'procl', R.procl!, s('end1', 1), s('end1', 5), { color: c.royal, w: 9, dash: true, head: false, to: END });
  face(x, { key: 'fCol2', at: [-77.4, 39.2], a: s('end1', 5), b: e('end2', 0.2), mood: 'angry', look: [-81.5, 41.5], s: 0.9 });
  stamp(x, 'tax', s('end1', 8), e('end1', 0.3), 'NEW TAXES', c.royal, 380, 110);
  recap(x, 'built', s('end2', 0.5), e('end2', 0.3), 'BUILT BY…', [['COMPANIES', s('end2', 2), c.eng], ['REFUGEES', s('end2', 3), c.quaker], ['REBELS', s('end2', 4), c.native], ['A KING PAYING HIS DEBTS', s('end2', 5), c.royal]]);
  face(x, { key: 'fEnEnd', at: [-1.6, 52.6], a: s('end3', 1), b: e('end3', 0.2), mood: 'worried', look: [-76, 38], s: 0.5 });
}

export const plan: Plan = {
  drift: true,
  punch: [[s('hook2', 6.1), 2.2, 0.35], [s('hook3', 2.1), 2.0, 0.3], [s('hook3', 6.5), 2.0, 0.3], [s('hook4', 6), 2.0, 0.22],
    [s('roa3', 7), 2.2, 0.3], [s('jam4', 3), 2.0, 0.25], [s('tob5', 7.1), 2.2, 0.35], [s('pil2', 2), 1.8, 0.25], [s('pur4', 6.1), 2.2, 0.3], [s('mid4', 1.5), 2.0, 0.3],
    [s('war2', 5.1), 2.2, 0.3], [s('war4', 2.5), 2.0, 0.3], [s('fr3', 9.1), 2.0, 0.3], [s('fr3b', 9), 2.0, 0.35], [s('fr4b', 5.1), 2.2, 0.35], [s('end1', 8), 1.8, 0.22]],
  geo, timeline, colors: COL, hatchRoles: ['eng', 'fr', 'sp', 'quaker'], cam, layers, years, rewind: { a: e('hook4', -2.5), b: e('hook4', 1), from: 1763, to: 1585 },
  labels, cards, ills, arrows, scenes,
  endTitle: 'BY PLAN, OR BY ACCIDENT?',
  sources: 'Sources: National Park Service, US National Archives, Library of Congress, Encyclopaedia Britannica, Mass.gov, Maryland State Archives, State of New Jersey, NCpedia, South Carolina Encyclopedia, New Georgia Encyclopedia. Borders simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
