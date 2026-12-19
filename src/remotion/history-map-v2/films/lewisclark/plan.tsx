/** US batch film 3 — "8,000 Miles Into the Unknown: Lewis and Clark" (1803 → 1806). Plan for the MapFilm v2.1 engine.
 * Facts: deliverables/lewisclark/research (NPS, National Archives, Library of Congress, UNL journals). Borders and homelands simplified.
 * New in this film: the expedition trail inks itself along hand-traced rivers (outbound gold, return red), milestone pins stay
 * behind, rivers are drawn, and snow falls on the Lolo Trail. */
import React from 'react';
import geoRaw from '../../../../../deliverables/lewisclark/assets/geo.json';
import timeline from '../../../../../deliverables/lewisclark/assets/timeline.json';
import { type Ctx, type LL, type Side, castle, char, fleet, march, ramp, setGS, win } from '../../lib';
import { INK, PAPER, type ArrowDef, type CardDef, type Geo, type IllDef, type Label, type Layer, type MP, type Plan, timing } from '../../MapFilm';
import { GOLD, bigT, chips, counter, hookIntro, stamp } from '../../fx';

setGS(1.5);
const geo = geoRaw as unknown as Geo & Record<string, MP>;
const G = (k: string) => { const g = geo[k]; if (!g) throw new Error('geo ' + k); return g as MP; };
const { s, e, T } = timing(timeline);
const END = 1e9;

const COL = { us: '#24508f', purch: '#c99a48', fr: '#7a4fa0', sp: '#c4622a', brit: '#b0222f', native: '#8a6a3a', contest: '#6f7f4f', corps: '#2f5d4a', trail: '#d9a033', back: '#b03a22', river: '#4f8593', accent: '#d9a033', neutral: '#9b8a6a' };
const P = {
  washington: [-77.04, 38.91], louisville: [-85.76, 38.25], dubois: [-90.12, 38.83], stlouis: [-90.2, 38.63], floyd: [-96.4, 42.45], calumet: [-97.4, 42.87],
  bad: [-100.35, 44.37], mandan: [-101.3, 47.3], gfalls: [-111.3, 47.5], forks: [-111.55, 45.92], fortunate: [-112.97, 44.99], lemhi: [-113.44, 44.97],
  salmon: [-114.3, 45.3], trest: [-114.09, 46.75], lolo: [-114.6, 46.62], weippe: [-115.94, 46.38], canoe: [-116.25, 46.48], celilo: [-120.9, 45.63],
  clatsop: [-123.9, 46.13], pacific: [-126, 45.5], twomed: [-112.65, 48.45], pompey: [-108.0, 46.0], confl: [-104.0, 48.0], center: [-107, 44.2], usa: [-97, 40],
} satisfies Record<string, LL>;

// ---- the route (hand-traced, approximate) --------------------------------------------------------------------------
const R: Record<string, LL[]> = {
  s1: [[-90.12, 38.83], [-90.5, 38.85], [-91.5, 38.7], [-92.2, 38.6], [-93.2, 39.2], [-94.6, 39.1], [-95.0, 39.6], [-95.8, 40.6], [-95.9, 41.3], [-96.4, 42.45]],
  s2: [[-96.4, 42.45], [-97.4, 42.87], [-98.5, 43.0], [-99.3, 43.7], [-100.35, 44.37]],
  s3: [[-100.35, 44.37], [-100.6, 45.5], [-100.8, 46.8], [-101.3, 47.3]],
  s4: [[-101.3, 47.3], [-102.5, 47.6], [-104.0, 48.0], [-106.4, 48.0], [-108.5, 47.7], [-109.7, 47.8], [-110.7, 47.8], [-111.3, 47.5]],
  s5: [[-111.3, 47.5], [-111.9, 46.9], [-111.7, 46.4], [-111.55, 45.92]],
  s6: [[-111.55, 45.92], [-112.3, 45.5], [-112.7, 45.1], [-112.97, 44.99], [-113.44, 44.97]],
  s7: [[-113.44, 44.97], [-113.7, 44.95], [-113.9, 45.18], [-113.95, 45.69], [-114.1, 46.2], [-114.09, 46.75]],
  s8: [[-114.09, 46.75], [-114.58, 46.63], [-115.0, 46.55], [-115.4, 46.48], [-115.94, 46.38]],
  s9: [[-115.94, 46.38], [-116.25, 46.48], [-117.03, 46.42], [-118.0, 46.6], [-119.05, 46.23], [-119.9, 45.9], [-121.2, 45.6], [-122.0, 45.6], [-122.7, 45.62], [-123.0, 46.1], [-123.4, 46.25], [-123.88, 46.2], [-123.9, 46.13]],
};
const nudge = (pts: LL[], dl: number): LL[] => pts.map(([a, b]) => [a, b + dl]);
const rev = (pts: LL[]) => [...pts].reverse();
R.r1 = nudge([...rev(R.s9!), ...rev(R.s8!)], 0.14);
R.rL = [[-114.09, 46.75], [-113.5, 47.0], [-112.7, 47.4], [-111.3, 47.5], [-111.8, 48.1], [-112.65, 48.45]];
R.rL2 = [[-112.65, 48.45], [-111.2, 48.0], [-110.3, 47.8], [-108.5, 47.62], [-106.4, 47.92], [-104.0, 47.92]];
R.rC = [[-114.09, 46.75], [-114.1, 46.2], [-113.95, 45.69], [-113.2, 45.4], [-112.97, 44.99], [-112.7, 45.1], [-112.3, 45.5], [-111.55, 45.92], [-110.8, 45.7], [-110.56, 45.66],
  [-109.5, 45.7], [-108.5, 45.78], [-108.0, 46.0], [-107.0, 46.2], [-106.0, 46.4], [-105.0, 46.9], [-104.0, 47.6], [-104.0, 48.0]];
R.r4 = nudge([[-104.0, 48.0], [-102.5, 47.6], [-101.3, 47.3]], -0.14);
R.r5 = nudge([...rev(R.s3!), ...rev(R.s2!), ...rev(R.s1!), [-90.2, 38.63]], -0.14);
const OUT = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'];
const RIVERS: LL[][] = [
  [...R.s1!, ...R.s2!.slice(1), ...R.s3!.slice(1), ...R.s4!.slice(1), ...R.s5!.slice(1)], // Missouri
  R.s6!.slice(0, 4), // Jefferson
  [[-89.15, 30.0], [-90.1, 30.0], [-91.2, 31.0], [-91.1, 33.0], [-90.1, 35.0], [-89.2, 37.0], [-90.2, 38.63], [-90.9, 39.9], [-91.2, 41.5], [-91.1, 43.5], [-92.0, 44.5], [-93.2, 45.0], [-94.4, 46.3], [-95.2, 47.2]], // Mississippi
  [[-89.15, 37.0], [-88.2, 37.4], [-87.0, 37.9], [-85.76, 38.25], [-84.5, 39.1], [-82.6, 38.7], [-81.6, 39.3], [-80.0, 40.44]], // Ohio
  R.rC!.slice(9), // Yellowstone
  R.s9!.slice(1), // Clearwater/Snake/Columbia
  [[-119.05, 46.23], [-119.3, 47.0], [-119.6, 47.9], [-118.3, 48.9], [-117.6, 50.5]], // upper Columbia
  [[-117.03, 46.42], [-116.9, 45.6], [-116.5, 44.5], [-115.0, 42.8], [-113.0, 42.6], [-111.9, 43.5]], // Snake
  [[-95.9, 41.05], [-97.5, 41.0], [-99.0, 40.7], [-100.7, 41.1], [-102.5, 41.1], [-104.6, 41.3]], // Platte
  [[-111.8, 48.1], [-110.3, 47.8]], // Marias
];

type Seg = { k: string; a: number; b: number; color: string; to?: number; dash?: boolean; w?: number };
const zz = (x: Ctx) => Math.min(1.7, Math.max(0.55, (x.z ?? 1) * 1.1));
const ptsD = (pts: (readonly [number, number])[]) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`).join('');
function cutAt(sp: (readonly [number, number])[], f: number) {
  const L: number[] = [0]; for (let i = 1; i < sp.length; i++) L.push(L[i - 1]! + Math.hypot(sp[i]![0] - sp[i - 1]![0], sp[i]![1] - sp[i - 1]![1]));
  const tot = L[L.length - 1]!, want = tot * f; const out: (readonly [number, number])[] = [sp[0]!];
  for (let i = 1; i < sp.length; i++) { if (L[i]! <= want) { out.push(sp[i]!); continue; } const r = (want - L[i - 1]!) / Math.max(1e-6, L[i]! - L[i - 1]!); out.push([sp[i - 1]![0] + (sp[i]![0] - sp[i - 1]![0]) * r, sp[i - 1]![1] + (sp[i]![1] - sp[i - 1]![1]) * r]); break; }
  return out;
}
function rivers(x: Ctx, a: number, b: number) {
  const o = win(x.t, a, b, 0.8); if (o <= 0) return; const k = zz(x);
  x.svg.push(<g key="rivers" opacity={o * 0.9} fill="none" strokeLinecap="round" strokeLinejoin="round">{RIVERS.map((r, i) => { const d = ptsD(r.map((p) => x.scr(p))); return <g key={i}><path d={d} stroke={PAPER} strokeOpacity={0.55} strokeWidth={6.5 * k} /><path d={d} stroke={COL.river} strokeWidth={3 * k} /></g>; })}</g>);
}
function trail(x: Ctx, segs: Seg[], key: string) {
  const t = x.t; const k = zz(x); const els: React.ReactNode[] = []; const H: { p: readonly [number, number] | null; c: string } = { p: null, c: '' };
  segs.forEach((sg, i) => {
    const f = Math.min(1, Math.max(0, (t - sg.a) / Math.max(0.01, sg.b - sg.a))); if (f <= 0) return;
    const o = sg.to === undefined ? 1 : win(t, sg.a - 0.5, sg.to, 0.6); if (o <= 0) return;
    const sp = cutAt(R[sg.k]!.map((p) => x.scr(p)), f); const d = ptsD(sp); const w = (sg.w ?? 6) * k;
    els.push(<g key={i} opacity={o}><path d={d} stroke={INK} strokeWidth={w + 4 * k} strokeOpacity={0.75} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={sg.color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={sg.dash ? `${14 * k} ${9 * k}` : undefined} /></g>);
    if (f < 1 && o > 0.5) { H.p = sp[sp.length - 1]!; H.c = sg.color; }
  });
  if (H.p) { const [hx, hy] = H.p; const headC = H.c; const p = 0.5 + 0.5 * Math.sin(t * 6); els.push(<g key="head"><circle cx={hx} cy={hy} r={(16 + p * 10) * k} fill={headC} opacity={0.25} /><circle cx={hx} cy={hy} r={8 * k} fill={headC} stroke={INK} strokeWidth={3 * k} /></g>); }
  x.svg.push(<g key={key}>{els}</g>);
}
function pin(x: Ctx, key: string, at: LL, a: number, b: number, mark: 'cross' | 'star' | 'dot' = 'dot', color = COL.trail) {
  const o = win(x.t, a, b, 0.5); if (o <= 0) return; const [px, py] = x.scr(at); const k = zz(x); const pop = 1 + 0.4 * (1 - ramp(x.t, a, 0.5));
  x.svg.push(<g key={key} opacity={o} transform={`translate(${px},${py}) scale(${k * pop})`}>
    {mark === 'cross' ? <g><rect x={-3} y={-30} width={6} height={30} fill={INK} /><rect x={-11} y={-23} width={22} height={6} fill={INK} /></g>
      : mark === 'star' ? <path d="M0,-15 L4.4,-5 L15,-4.6 L6.8,2.6 L9.3,13 L0,7.2 L-9.3,13 L-6.8,2.6 L-15,-4.6 L-4.4,-5 Z" fill={color} stroke={INK} strokeWidth={2.5} />
        : <circle r={8} fill={color} stroke={INK} strokeWidth={3} />}
  </g>);
}
function snow(x: Ctx, a: number, b: number) {
  const o = win(x.t, a, b, 1); if (o <= 0) return; const t = x.t;
  x.html.push(<div key="snow" style={{ position: 'absolute', inset: 0, zIndex: 6, opacity: o, pointerEvents: 'none' }}>
    {Array.from({ length: 90 }, (_, i) => { const h = Math.sin(i * 12.9898) * 43758.5453; const r = h - Math.floor(h); const sp = 40 + r * 60; const sx = ((i * 211.7) % 1920 + Math.sin(t * 0.8 + i) * 30 + 1920) % 1920;
      const sy = ((r * 1080 + t * sp) % 1180) - 50; const sz = 4 + (i % 4) * 2.5; return <div key={i} style={{ position: 'absolute', left: sx, top: sy, width: sz, height: sz, borderRadius: '50%', background: '#fffdf6', opacity: 0.85, boxShadow: '0 0 4px rgba(0,0,0,0.25)' }} />; })}
  </div>);
}
function chain(x: Ctx, key: string, a: number, b: number, items: [string, string][], step: number) {
  const o = win(x.t, a, b); if (o <= 0) return;
  x.html.push(<div key={key} style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {items.map(([w, c], i) => { const on = ramp(x.t, a + i * step, 0.4); return <React.Fragment key={w}>{i > 0 && <div style={{ fontSize: 44, color: INK, opacity: on }}>→</div>}<div style={{ opacity: on, transform: `translateY(${(1 - on) * 20}px)`, background: PAPER, border: `4px solid ${INK}`, padding: '10px 22px', fontSize: 34, color: c }}>{w}</div></React.Fragment>; })}
  </div>);
}

const corps = (n = 5): Side => ({ kit: 'slouch', color: COL.corps, n, weapons: ['musket'] });
const natives = (n = 5): Side => ({ kit: 'native', color: COL.native, n, weapons: ['bow', 'spear'] });

const cam: Plan['cam'] = [
  [0, -104, 44, 0.8], [s('hook2', 0), -105, 44, 0.86], [s('hook2', 9), -106, 44, 0.8], [s('hook3', 1), -90.2, 38.8, 2.2], [s('hook4', 1), -112, 46, 1.3], [s('hook4', 9), -107, 44, 0.85],
  // CH1
  [s('plan1', 1), -77.04, 38.91, 2.4], [s('plan2', 1), -100, 42, 0.5], [s('plan3', 1), -98, 41, 0.55], [s('plan4', 1), -102, 42, 0.62], [s('plan5', 1), -81.5, 38.8, 1.5], [s('plan6', 1), -85.76, 38.4, 2.2],
  // CH2
  [s('river1', 1), -90.15, 38.8, 3.0], [s('river2', 1), -92.6, 39.0, 1.9], [s('river3', 1), -95.6, 40.6, 1.8], [s('river4', 1), -96.4, 42.4, 2.8], [s('river5', 1), -96.4, 42.45, 3.2],
  // CH3
  [s('sioux1', 1), -97.4, 42.9, 2.6], [s('sioux2', 1), -97.6, 43.0, 2.2], [s('sioux3', 1), -99.5, 44.0, 1.5], [s('sioux4', 1), -100.35, 44.4, 3.0], [s('sioux5', 1), -100.35, 44.4, 2.6],
  // CH4
  [s('mandan1', 1), -101.0, 46.4, 1.6], [s('mandan2', 1), -101.3, 47.3, 3.0], [s('mandan2b', 1), -101.3, 47.35, 2.6], [s('mandan3', 1), -106, 46.8, 0.95], [s('mandan4', 1), -101.3, 47.3, 2.8], [s('mandan5', 1), -107, 46, 0.85],
  [s('mandan6', 1), -101.3, 47.3, 2.8], [s('mandan7', 1), -96, 43, 0.75],
  // CH5
  [s('falls1', 1), -106, 47.6, 1.1], [s('falls1b', 1), -111.0, 47.55, 2.4], [s('falls2', 1), -111.3, 47.5, 3.0], [s('falls3', 1), -111.2, 47.45, 3.4], [s('falls4', 1), -111.55, 45.95, 3.0], [s('falls5', 1), -112.6, 45.4, 2.0],
  // CH6
  [s('shosh1', 1), -113.3, 45.0, 2.8], [s('shosh2', 1), -114.8, 45.4, 1.6], [s('shosh3', 1), -113.6, 44.95, 3.0], [s('shosh4', 1), -113.6, 44.95, 2.6], [s('shosh5', 1), -113.9, 45.8, 1.8],
  // CH7
  [s('lolo1', 1), -114.4, 46.7, 2.6], [s('lolo2', 1), -114.9, 46.55, 3.0], [s('lolo3', 1), -115.6, 46.45, 2.6], [s('lolo4', 1), -115.94, 46.4, 3.0], [s('lolo5', 1), -116.2, 46.47, 2.8],
  [s('pac1', 1), -119.8, 46.0, 1.25], [s('pac1b', 1), -120.9, 45.65, 2.8], [s('pac2', 1), -123.7, 46.2, 2.6],
  // CH8
  [s('clatsop1', 1), -123.9, 46.25, 3.2], [s('clatsop2', 1), -123.9, 46.2, 2.8], [s('clatsop3', 1), -123.85, 46.1, 3.2], [s('back1', 1), -119, 46.4, 1.0], [s('back1', 9), -114.1, 46.8, 2.0],
  [s('back2', 1), -110, 47, 0.95], [s('back3', 1), -112.6, 48.4, 2.8], [s('back4', 1), -108, 47.6, 1.2],
  // CH9
  [s('home1', 1), -101.3, 47.3, 2.4], [s('home2', 1), -96, 43, 0.85], [s('home3', 1), -90.2, 38.65, 3.0], [s('home4', 1), -105, 44, 0.85],
  // answer
  [s('ans1', 1), -105, 45, 0.9], [s('ans2', 1), -113, 46.3, 1.4], [s('ans3', 1), -100, 42, 0.55], [s('ans4', 1), -106, 44, 0.82],
  [s('end1', 1), -105, 44, 0.8], [s('end2', 1), -104, 44, 0.75], [T, -104, 44, 0.76],
];

const layers: Layer[] = [
  // hook: the young US and the West
  { g: G('us1803'), role: 'us', from: s('hook1', 1), to: END, reveal: P.washington, rd: 3 },
  // CH1 — empires and claims
  { g: G('canada'), role: 'brit', from: s('plan2', 2), to: END, reveal: [-75, 46], rd: 4 },
  { g: G('newSpain'), role: 'sp', from: s('plan2', 3), to: END, reveal: [-99, 19.4], rd: 4 },
  { g: G('florida'), role: 'sp', from: s('plan2', 3), to: END },
  { g: G('purchase'), role: 'fr', from: s('plan3', 1), to: s('plan3', 7), hatch: true },
  { g: G('purchase'), role: 'purch', from: s('plan3', 7), to: END, reveal: [-90.1, 30], rd: 4 },
  { g: G('oregon'), role: 'contest', from: s('plan3', 9), to: END, hatch: true },
  { g: G('purchase'), role: 'native', from: s('plan4', 1), to: e('plan4', 0), hatch: true },
  // homelands along the route (hatched while the story is there)
  { g: G('otoe'), role: 'native', from: s('river3', 2), to: e('river3', 0), hatch: true },
  { g: G('yankton'), role: 'native', from: s('sioux1', 1), to: e('sioux2', 0), hatch: true },
  { g: G('lakota'), role: 'native', from: s('sioux3', 1), to: e('sioux5', 0), hatch: true },
  { g: G('mandan'), role: 'native', from: s('mandan1', 2), to: e('mandan7', 0), hatch: true },
  { g: G('shoshone'), role: 'native', from: s('mandan5', 3), to: e('mandan5', 0), hatch: true },
  { g: G('shoshone'), role: 'native', from: s('shosh1', 2), to: e('shosh5', 0), hatch: true },
  { g: G('nezperce'), role: 'native', from: s('lolo3', 3), to: e('pac1', -2), hatch: true },
  { g: G('clatsop'), role: 'native', from: s('clatsop3', 1), to: e('clatsop3', 0), hatch: true },
  { g: G('blackfeet'), role: 'native', from: s('back2', 3), to: e('back4', 0), hatch: true },
  // answer: every nation that helped, at once
  ...(['mandan', 'shoshone', 'nezperce'] as const).map((k): Layer => ({ g: G(k), role: 'native', from: s('ans1', 1), to: e('ans2', 0), hatch: true })),
  { g: G('trail'), role: 'contest', from: s('ans4', 1), to: e('ans4', 0), hatch: true },
];

const years: [number, string][] = [
  [0, '1804 – 1806'], [s('plan1'), 'JAN 18, 1803'], [s('plan3'), '1803'], [s('plan5'), '1803'], [s('river1'), 'MAY 14, 1804'], [s('river2'), 'SUMMER 1804'], [s('river4'), 'AUG 20, 1804'],
  [s('sioux1'), 'AUG 30, 1804'], [s('sioux3'), 'SEPT 25, 1804'], [s('mandan1'), 'OCT 1804'], [s('mandan2'), 'WINTER 1804 – 05'], [s('mandan6'), 'FEB 1805'], [s('mandan7'), 'APR 7, 1805'],
  [s('falls1'), 'JUNE 1805'], [s('falls3'), 'JUNE – JULY 1805'], [s('falls4'), 'JULY 1805'], [s('shosh1'), 'AUG 12, 1805'], [s('shosh3'), 'AUG 17, 1805'], [s('lolo1'), 'SEPT 1805'],
  [s('lolo3'), 'SEPT 22, 1805'], [s('pac1'), 'OCT 1805'], [s('pac2'), 'NOV 7, 1805'], [s('clatsop1'), 'NOV 24, 1805'], [s('clatsop3'), 'WINTER 1805 – 06'], [s('back1'), 'MAR 23, 1806'],
  [s('back2'), 'JULY 1806'], [s('back3'), 'JULY 27, 1806'], [s('back4'), 'AUG 1806'], [s('home1'), 'AUG 1806'], [s('home3'), 'SEPT 23, 1806'], [s('home4'), '1806'], [s('ans1'), '1804 – 1806'],
  [s('ans3'), '1806 – 1850s'], [s('ans4'), 'TODAY'], [s('end1'), '1804 – 1806'],
];

const labels: Label[] = [
  { k: 'tag', ll: P.stlouis, text: 'ST. LOUIS', a: s('hook2', 1), b: e('hook3') }, { k: 'big', ll: [-127.5, 43], text: 'PACIFIC', a: s('hook2', 6), b: e('hook2'), size: 34, color: COL.river },
  { k: 'big', ll: [-113, 43.3], text: 'ROCKY MOUNTAINS', a: s('hook4', 1), b: s('hook4', 9), size: 32, color: '#6b4a2a' },
  // CH1
  { k: 'tag', ll: P.washington, text: 'WASHINGTON', a: s('plan1', 0.5), b: e('plan1') }, { k: 'big', ll: [-100, 54], text: 'BRITISH NORTH AMERICA', a: s('plan2', 3), b: e('plan2'), size: 30, color: COL.brit },
  { k: 'big', ll: [-106, 31], text: 'NEW SPAIN', a: s('plan2', 4), b: e('plan2'), size: 34, color: COL.sp }, { k: 'big', ll: [-82, 37], text: 'UNITED STATES', a: s('plan2', 1), b: e('plan3'), size: 28, color: COL.us },
  { k: 'big', ll: [-100, 42], text: 'LOUISIANA PURCHASE', a: s('plan3', 7), b: e('plan3'), size: 34, color: '#8a5a12' }, { k: 'note', ll: [-118.5, 47.5], text: 'OREGON COUNTRY · CLAIMED BY SEVERAL POWERS', a: s('plan3', 10), b: e('plan3') },
  { k: 'note', ll: [-101, 44.6], text: 'MANDAN · HIDATSA · LAKOTA · OSAGE · PAWNEE · OTOE · SHOSHONE · NEZ PERCE · BLACKFEET…', a: s('plan4', 2), b: e('plan4') },
  { k: 'tag', ll: P.louisville, text: 'CLARKSVILLE · CLARK', a: s('plan5', 5), b: e('plan6') },
  // CH2
  { k: 'tag', ll: P.dubois, text: 'CAMP DUBOIS', a: s('river1', 1), b: e('river2') }, { k: 'note', ll: [-93.3, 39.6], text: 'MISSOURI RIVER', a: s('river2', 1), b: e('river2') },
  { k: 'big', ll: [-96.2, 40.1], text: 'OTOE · MISSOURIA', a: s('river3', 2), b: e('river3'), size: 30, color: COL.native }, { k: 'tag', ll: P.floyd, text: "FLOYD'S BLUFF · SIOUX CITY", a: s('river4', 1), b: e('river5') },
  // CH3
  { k: 'big', ll: [-97.7, 43.6], text: 'YANKTON DAKOTA', a: s('sioux1', 1), b: e('sioux2'), size: 30, color: COL.native }, { k: 'big', ll: [-101.3, 45.4], text: 'TETON LAKOTA', a: s('sioux3', 1), b: e('sioux3'), size: 34, color: COL.native },
  { k: 'tag', ll: P.bad, text: 'BAD RIVER · TODAY PIERRE, SD', a: s('sioux3', 3), b: e('sioux5') },
  // CH4
  { k: 'tag', ll: P.mandan, text: 'FORT MANDAN', a: s('mandan1', 3), b: e('mandan7') }, { k: 'big', ll: [-101.3, 48.4], text: 'MANDAN · HIDATSA', a: s('mandan1', 2), b: e('mandan2'), size: 30, color: COL.native },
  { k: 'note', ll: [-107, 49.2], text: 'THE WEST, AS DESCRIBED BY HIDATSA TRAVELLERS', a: s('mandan3', 2), b: e('mandan3') }, { k: 'big', ll: [-113.4, 44.0], text: 'SHOSHONE', a: s('mandan5', 3), b: e('mandan5'), size: 34, color: COL.native },
  // CH5
  { k: 'tag', ll: P.gfalls, text: 'GREAT FALLS', a: s('falls1', 4), b: e('falls3') }, { k: 'note', ll: [-111.1, 47.15], text: 'PORTAGE ≈ 18 MILES', a: s('falls2', 6), b: e('falls3') },
  { k: 'tag', ll: [-112.3, 45.75], text: 'JEFFERSON', a: s('falls4', 3), b: e('falls4') }, { k: 'tag', ll: [-111.4, 45.55], text: 'MADISON', a: s('falls4', 4), b: e('falls4') }, { k: 'tag', ll: [-110.9, 46.0], text: 'GALLATIN', a: s('falls4', 5), b: e('falls4') },
  { k: 'big', ll: [-114.6, 44.3], text: 'ROCKY MOUNTAINS', a: s('falls5', 4), b: e('falls5'), size: 30, color: '#6b4a2a' },
  // CH6
  { k: 'tag', ll: P.lemhi, text: 'LEMHI PASS · CONTINENTAL DIVIDE', a: s('shosh1', 3), b: e('shosh2') }, { k: 'big', ll: [-114.6, 44.3], text: 'SHOSHONE', a: s('shosh3', 1), b: e('shosh4'), size: 32, color: COL.native },
  { k: 'tag', ll: P.salmon, text: 'SALMON RIVER ✗', a: s('shosh5', 4), b: e('shosh5') },
  // CH7
  { k: 'tag', ll: P.trest, text: "TRAVELER'S REST", a: s('lolo1', 1), b: e('lolo1') }, { k: 'note', ll: [-114.6, 47.45], text: 'LOLO TRAIL · BITTERROOT MOUNTAINS', a: s('lolo1', 2), b: e('lolo2') },
  { k: 'tag', ll: P.weippe, text: 'WEIPPE PRAIRIE', a: s('lolo3', 3), b: e('lolo4') }, { k: 'big', ll: [-116.3, 45.6], text: 'NEZ PERCE', a: s('lolo4', 1), b: e('lolo5'), size: 32, color: COL.native },
  { k: 'note', ll: [-116.6, 46.8], text: 'CLEARWATER', a: s('pac1', 1), b: e('pac1') }, { k: 'note', ll: [-118.4, 46.95], text: 'SNAKE', a: s('pac1', 2), b: e('pac1') }, { k: 'note', ll: [-120.8, 45.25], text: 'COLUMBIA', a: s('pac1', 3), b: e('pac1') },
  { k: 'tag', ll: P.celilo, text: 'CELILO FALLS', a: s('pac1b', 1), b: e('pac1b') }, { k: 'big', ll: [-126.2, 45.2], text: 'PACIFIC OCEAN', a: s('pac2', 1), b: e('pac2'), size: 32, color: COL.river },
  // CH8
  { k: 'tag', ll: P.clatsop, text: 'FORT CLATSOP · ASTORIA, OR', a: s('clatsop3', 1), b: e('clatsop3') }, { k: 'tag', ll: P.trest, text: "TRAVELER'S REST", a: s('back1', 8), b: e('back2') },
  { k: 'note', ll: [-106.8, 45.6], text: 'CLARK · YELLOWSTONE', a: s('back2', 2), b: e('back2') }, { k: 'note', ll: [-111.2, 48.9], text: 'LEWIS · MARIAS', a: s('back2', 4), b: e('back2') },
  { k: 'big', ll: [-112.2, 49.3], text: 'BLACKFEET', a: s('back2', 4), b: e('back3'), size: 30, color: COL.native }, { k: 'tag', ll: P.twomed, text: 'TWO MEDICINE', a: s('back3', 1), b: e('back3') },
  // CH9
  { k: 'tag', ll: P.mandan, text: 'MANDAN VILLAGES', a: s('home1', 1), b: e('home1') }, { k: 'tag', ll: P.stlouis, text: 'ST. LOUIS', a: s('home3', 0.5), b: e('home3') },
  // answer
  { k: 'note', ll: [-104, 38.8], text: 'TODAY: THE LEWIS AND CLARK NATIONAL HISTORIC TRAIL · NPS', a: s('ans4', 2), b: e('ans4') },
];

const cards: CardDef[] = [];
const ills: IllDef[] = [
  { img: 'ill/keelboat.png', a: s('river2', 3), d: 5.5 }, { img: 'ill/mandan.png', a: s('mandan2', 3), d: 5.5 }, { img: 'ill/falls.png', a: s('falls3', 1), d: 5.5 },
  { img: 'ill/reunion.png', a: s('shosh4', 1), d: 6 }, { img: 'ill/lolo.png', a: s('lolo2', 2), d: 5.5 }, { img: 'ill/ocean.png', a: s('pac2', 4), d: 5.5 },
];
const arrows: ArrowDef[] = [
  { from: P.washington, to: P.louisville, a: s('plan5', 4), d: 2.5, bend: 0.15, hold: 5, color: COL.us },
  { from: P.mandan, to: [-111, 47.4], a: s('mandan3', 2), d: 3.5, bend: -0.1, hold: 6, color: COL.native },
  { from: [-111, 47.4], to: [-114, 45.5], a: s('mandan3', 5), d: 2, bend: 0.2, hold: 4, color: COL.native },
  { from: P.stlouis, to: [-100, 41.5], a: s('ans3', 2), d: 3, bend: -0.08, hold: 6, color: COL.us }, { from: P.stlouis, to: [-112, 44], a: s('ans3', 3), d: 3.5, bend: -0.1, hold: 6, color: COL.us },
  { from: [-94.6, 39.1], to: [-122.7, 45.4], a: s('ans3', 4), d: 4, bend: -0.12, hold: 6, color: COL.us },
];

const OUT_T = (): Seg[] => {
  const tm: [number, number][] = [[s('river1', 4), s('river4', 3)], [s('sioux1', 1), s('sioux3', 4)], [s('mandan1', 1), s('mandan1', 7)], [s('falls1', 1), s('falls1', 9)], [s('falls4', 1), s('falls4', 4)],
    [s('falls5', 1), s('shosh1', 5)], [s('shosh5', 4), e('shosh5', -1)], [s('lolo1', 3), s('lolo3', 3)], [s('pac1', 1), s('pac2', 2)]];
  return OUT.map((k, i) => ({ k, a: tm[i]![0], b: tm[i]![1], color: COL.trail }));
};

function scenes(x: Ctx) {
  const t = x.t; const c = COL;
  rivers(x, s('hook2', 0), END);
  // hook preview: the whole route inks itself fast, then fades before the story starts
  trail(x, OUT.map((k, i) => ({ k, a: s('hook2', 1 + i * 0.9), b: s('hook2', 1.9 + i * 0.9), color: c.trail, to: e('hook4', -1) })), 'trailHook');
  trail(x, [{ k: 'r1', a: s('hook2', 9.2), b: s('hook2', 10.5), color: c.back, dash: true, to: e('hook4', -1), w: 4 }, { k: 'rC', a: s('hook2', 10.5), b: s('hook2', 11.5), color: c.back, dash: true, to: e('hook4', -1), w: 4 },
    { k: 'r4', a: s('hook2', 11.5), b: s('hook2', 11.8), color: c.back, dash: true, to: e('hook4', -1), w: 4 }, { k: 'r5', a: s('hook2', 11.8), b: s('hook2', 13), color: c.back, dash: true, to: e('hook4', -1), w: 4 }], 'trailHookBack');
  // the story trail: outbound (gold), then return (red, dashed)
  trail(x, OUT_T(), 'trailOut');
  trail(x, [{ k: 'r1', a: s('back1', 2), b: s('back1', 9), color: c.back, dash: true, w: 4.5 }, { k: 'rC', a: s('back2', 1), b: s('back2', 7), color: c.back, dash: true, w: 4.5 },
    { k: 'rL', a: s('back2', 3), b: s('back3', 3), color: c.back, dash: true, w: 4.5 }, { k: 'rL2', a: s('back3', 8), b: s('back4', 4), color: c.back, dash: true, w: 4.5 },
    { k: 'r4', a: s('home1', 0.5), b: s('home1', 3), color: c.back, dash: true, w: 4.5 }, { k: 'r5', a: s('home2', 0.5), b: s('home3', 2), color: c.back, dash: true, w: 4.5 }], 'trailBack');
  // milestone pins stay on the map
  pin(x, 'pDubois', P.dubois, s('river1', 3), END, 'dot'); pin(x, 'pFloyd', P.floyd, s('river5', 1), END, 'cross'); pin(x, 'pBad', P.bad, s('sioux5', 3), END, 'dot');
  pin(x, 'pMandan', P.mandan, s('mandan1', 7), END, 'star'); pin(x, 'pFalls', P.gfalls, s('falls2', 1), END, 'dot'); pin(x, 'pForks', P.forks, s('falls4', 4), END, 'dot');
  pin(x, 'pLemhi', P.lemhi, s('shosh1', 5), END, 'dot'); pin(x, 'pWeippe', P.weippe, s('lolo3', 3), END, 'star'); pin(x, 'pClatsop', P.clatsop, s('clatsop3', 1), END, 'star');
  pin(x, 'pTwo', P.twomed, s('back3', 6), END, 'dot', c.back); pin(x, 'pStl', P.stlouis, s('home3', 2), END, 'star', c.back);

  // HOOK — number slam over the Pacific art
  hookIntro(x, { img: 'ill/ocean.png', a: s('hook1', -0.2), land: s('hook1', 1.0), end: e('hook1', 0.35), value: 8000, suffix: ' MILES', step: 100, line: <>TO THE <span style={{ color: GOLD }}>PACIFIC</span> AND BACK</>, foot: 'Lewis and Clark expedition, 1804 – 1806 · about 8,000 miles · National Archives / NPS · AI illustration' });
  chips(x, 'route', s('hook2', 1), s('hook2', 9), ['UP THE MISSOURI', 'OVER THE ROCKIES', 'TO THE PACIFIC'], -1);
  stamp(x, 'andback', s('hook2', 9.2), e('hook2', 0.3), '…AND ALL THE WAY BACK', c.back, 380, 80);
  chips(x, 'who', s('hook3', 1), e('hook3', 0.3), ['~3 DOZEN PEOPLE', 'SOLDIERS', 'FRENCH BOATMEN', 'YORK · ENSLAVED', 'A MOTHER + BABY'], 4, c.native);
  march(x, { from: [-90.3, 38.75], to: [-91.2, 38.75], a: s('hook3', 2), b: e('hook3'), side: corps(5), K: 1.0, dy: 100 });
  chips(x, 'walls', s('hook4', 4), s('hook4', 10), ['WATERFALLS', 'MOUNTAINS', 'SNOW', 'HUNGER'], -1);
  stamp(x, 'onedie', s('hook4', 10), s('hook4', 13), 'ONLY ONE WOULD DIE', INK, 380, 90);
  bigT(x, 'whoalive', s('hook4', 13), e('hook4', 0.3), 'SO WHO KEPT THE OTHERS ALIVE?', INK, 54);

  // CH1 — secret message
  char(x, { at: P.washington, from: s('plan1', 0.5), to: e('plan1', 0.4), kit: 'civilian', color: '#5a3a1c', name: 'THOMAS JEFFERSON', sub: '3rd president', s: 1.2, dx: 190, dy: 110, face: -1 });
  stamp(x, 'confid', s('plan1', 2), s('plan1', 6), 'CONFIDENTIAL', c.brit, 380, 100);
  counter(x, 'ask', s('plan1', 7), e('plan1', 0.3), 2500, 'ASKED FROM CONGRESS', { prefix: '$', color: '#8a5a12', sub: 'confidential message, Jan 18, 1803 · National Archives' });
  chips(x, 'goals', s('plan2', 1), e('plan2', 0.3), ['TRADE', 'RIVERS', 'PEOPLES', 'BEFORE BRITAIN OR SPAIN'], 3, c.brit);
  stamp(x, 'nowus', s('plan3', 8), e('plan3', 0.3), 'NOW CLAIMED BY THE US', c.us, 160, 64);
  char(x, { at: [-100, 42.5], from: s('plan4', 1), to: e('plan4', 0.4), kit: 'native', color: c.native, name: 'NATIVE NATIONS', sub: 'the land was not empty', s: 1.15, dy: 110 });
  bigT(x, 'better', s('plan4', 7), e('plan4', 0.3), 'THEY KNEW IT BETTER THAN ANY MAP', c.native, 48);
  char(x, { at: P.washington, from: s('plan5', 1), to: e('plan6', 0.4), kit: 'tricorn', color: c.us, name: 'MERIWETHER LEWIS', sub: 'army captain · age 28', s: 1.15, dx: 180, dy: 110, face: -1 });
  char(x, { at: P.louisville, from: s('plan5', 6), to: e('plan6', 0.4), kit: 'coonskin', color: '#6b4a2a', name: 'WILLIAM CLARK', sub: 'co-commander · age 33', s: 1.15, dx: -170, dy: 110, pose: 'point' });
  { const o = win(t, s('plan6', 1), e('plan6', 0.3)); if (o > 0) x.html.push(<div key="pair" style={{ position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center', gap: 24, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {[['LEWIS', 'PLANTS · ANIMALS · STARS', c.us], ['CLARK', 'LEADER · MAPMAKER', '#6b4a2a']].map(([a, b, col], i) => <div key={a} style={{ opacity: ramp(t, s('plan6', 1 + i * 3), 0.4), background: PAPER, border: `4px solid ${INK}`, padding: '10px 24px', textAlign: 'center' }}><div style={{ fontSize: 24, color: INK }}>{a}</div><div style={{ fontSize: 36, color: col }}>{b}</div></div>)}</div>); }
  bigT(x, 'corps', s('plan6', 9), e('plan6', 0.3), 'THE CORPS OF DISCOVERY', '#8a5a12', 54);

  // CH2 — up the Missouri
  castle(x, { kind: 'stockade', at: P.dubois, from: s('river1', 0.5), to: e('river1', 0.4), s: 0.55, dx: 40, dy: 10, flag: c.us });
  fleet(x, { kind: 'galley', from: [-90.15, 38.82], to: [-90.9, 38.8], a: s('river1', 5), b: e('river1'), n: 2, flag: c.us, K: 0.85, show: [s('river1', 4.5), e('river1', 0.4)] });
  chips(x, 'river', s('river2', 1), s('river2', 7), ['FAST', 'MUDDY', 'SUNKEN TREES'], -1);
  march(x, { from: [-92.0, 38.75], to: [-93.0, 39.1], a: s('river2', 1), b: e('river2'), side: corps(6), K: 1.0, dy: 60 });
  char(x, { at: [-95.8, 40.6], from: s('river3', 1), to: e('river3', 0.4), kit: 'coonskin', color: '#6b4a2a', name: 'CLARK', sub: 'measures · sketches · writes', s: 1.1, dx: 170, dy: 90, pose: 'point', face: -1 });
  char(x, { at: [-95.8, 40.6], from: s('river3', 5), to: e('river3', 0.4), kit: 'native', color: c.native, name: 'OTOE & MISSOURIA', sub: 'council with the captains', s: 1.1, dx: -170, dy: 90 });
  char(x, { at: P.floyd, from: s('river4', 1), to: e('river4', 0.4), kit: 'slouch', color: c.corps, name: 'SGT. CHARLES FLOYD', sub: 'age 22', s: 1.15, dx: -170, dy: 100, pose: (tt) => (tt < s('river4', 5) ? 'stand' : tt < s('river4', 7) ? 'fall' : 'dead') });
  stamp(x, 'appendix', s('river4', 8), e('river4', 0.3), 'PROBABLY A BURST APPENDIX', '#8a7a1a', 160, 60);
  bigT(x, 'onlyone', s('river5', 3), e('river5', 0.3), 'THE ONLY MEMBER TO DIE ON THE JOURNEY', INK, 46);

  // CH3 — councils and a standoff
  char(x, { at: P.calumet, from: s('sioux1', 1), to: e('sioux2', 0.4), kit: 'native', color: c.native, name: 'YANKTON DAKOTA LEADERS', s: 1.1, dx: -180, dy: 100 });
  char(x, { at: P.calumet, from: s('sioux1', 1.5), to: e('sioux2', 0.4), kit: 'tricorn', color: c.us, name: 'LEWIS', sub: 'medals · flags · speeches', s: 1.1, dx: 180, dy: 100, face: -1, pose: 'point' });
  chips(x, 'yank', s('sioux2', 1), e('sioux2', 0.3), ['TRADE', 'GUNS', 'SAFETY'], -1, c.native);
  stamp(x, 'notfriendly', s('sioux2', 6), e('sioux2', 0.3), 'THE NEXT ONE WOULD NOT BE', c.brit, 380, 70);
  counter(x, 'power', s('sioux3', 5), e('sioux3', 0.3), 1, 'POWER ON THIS STRETCH OF THE MISSOURI', { prefix: 'Nº', color: c.native, sub: 'Teton Lakota · NPS' });
  { const o = win(t, s('sioux4', 0.5), e('sioux5', 0.4)); if (o > 0) {
    const calm = ramp(t, s('sioux5', 4), 1);
    for (let i = 0; i < 4; i++) char(x, { at: P.bad, from: s('sioux4', 0.5 + i * 0.4), to: e('sioux5', 0.4), kit: 'native', color: c.native, s: 1.0, dx: -110 - i * 70, dy: 120 + (i % 2) * 30, weapon: 'bow', pose: calm > 0.5 ? 'stand' : 'shoot' });
    for (let i = 0; i < 4; i++) char(x, { at: P.bad, from: s('sioux4', 0.7 + i * 0.4), to: e('sioux5', 0.4), kit: 'slouch', color: c.corps, s: 1.0, dx: 110 + i * 70, dy: 120 + (i % 2) * 30, weapon: 'musket', face: -1, pose: calm > 0.5 ? 'stand' : 'shoot' });
  } }
  chips(x, 'standoff', s('sioux4', 2), e('sioux4', 0.3), ['ROPE HELD', 'SWORD DRAWN', 'CANNON AIMED', 'BOWS STRUNG'], -1, c.brit);
  char(x, { at: P.bad, from: s('sioux5', 2), to: e('sioux5', 0.4), kit: 'native', color: '#6b3a1a', name: 'BLACK BUFFALO', sub: 'Lakota leader', s: 1.2, dx: 0, dy: 40, pose: 'point' });
  stamp(x, 'nofire', s('sioux5', 6), e('sioux5', 0.3), 'NOBODY FIRED', c.us, 380, 110);

  // CH4 — winter with the Mandan
  castle(x, { kind: 'stockade', at: P.mandan, from: s('mandan1', 6), to: e('mandan7', 0.4), s: 0.55, dx: 60, dy: 20, flag: c.us });
  char(x, { at: P.mandan, from: s('mandan2', 1), to: e('mandan2', 0.4), kit: 'native', color: c.native, name: 'MANDAN FAMILIES', sub: 'corn · news of the West', s: 1.1, dx: -190, dy: 100 });
  chips(x, 'winter', s('mandan2', 1), s('mandan2', 6), ['BELOW ZERO', 'CORN FOR TRADE', 'NEWS OF THE WEST'], 2, c.native);
  char(x, { at: P.mandan, from: s('mandan2b', 0.5), to: e('mandan2b', 0.4), kit: 'slouch', color: '#4a3a2a', name: 'YORK', sub: 'enslaved by Clark', s: 1.2, dx: 170, dy: 100, face: -1, weapon: 'musket' });
  char(x, { at: P.mandan, from: s('mandan2b', 3), to: e('mandan2b', 0.4), kit: 'native', color: c.native, name: 'HIDATSA CHIEF', s: 1.1, dx: -170, dy: 100, pose: 'point' });
  stamp(x, 'paidnothing', s('mandan2b', 9), e('mandan2b', 0.3), 'PAID NOTHING', c.brit, 380, 110);
  bigT(x, 'words', s('mandan3', 6), e('mandan3', 0.3), 'A MAP MADE OF WORDS', c.native, 54);
  char(x, { at: P.mandan, from: s('mandan4', 1), to: e('mandan4', 0.4), kit: 'civilian', color: c.fr, name: 'TOUSSAINT CHARBONNEAU', sub: 'French Canadian trader', s: 1.1, dx: -200, dy: 100 });
  char(x, { at: P.mandan, from: s('mandan4', 4), to: e('mandan6', 0.4), kit: 'native', color: '#a0522d', name: 'SACAGAWEA', sub: 'Shoshone · taken by a Hidatsa raid as a girl', s: 1.15, dx: 170, dy: 100, face: -1 });
  chain(x, 'langs', s('mandan5', 4), e('mandan5', 0.3), [['ENGLISH', c.us], ['FRENCH', c.fr], ['HIDATSA', c.native], ['SHOSHONE', '#a0522d']], 1.6);
  stamp(x, 'pomp', s('mandan6', 1), s('mandan6', 6), 'JEAN BAPTISTE · "POMP"', '#a0522d', 160, 56);
  bigT(x, 'nowar', s('mandan6', 8), e('mandan6', 0.3), 'A MOTHER AND BABY = NOT A WAR PARTY', INK, 46);
  fleet(x, { kind: 'galley', from: [-100.9, 46.6], to: [-96.2, 42.6], a: s('mandan7', 1), b: s('mandan7', 8), n: 1, flag: c.us, K: 0.9, show: [s('mandan7', 0.5), e('mandan7', 0.4)] });
  chips(x, 'cargo', s('mandan7', 3), s('mandan7', 9), ['MAPS', 'LETTERS', 'SPECIMENS', 'A LIVE PRAIRIE DOG'], 3, '#8a5a12');
  stamp(x, 'nosupply', s('mandan7', 9.5), e('mandan7', 0.3), 'NO SUPPLY LINE', c.brit, 380, 100);

  // CH5 — falls and forks
  stamp(x, 'grizzly', s('falls1b', 0.5), s('falls1b', 5), 'GRIZZLY COUNTRY', '#5a3a1c', 380, 110);
  char(x, { at: [-111.0, 47.55], from: s('falls1b', 4), to: e('falls1b', 0.4), kit: 'tricorn', color: c.us, name: 'LEWIS', sub: 'chased into the river', s: 1.1, dx: 0, dy: 90, pose: 'run' });
  counter(x, 'five', s('falls2', 0.5), s('falls2', 6), 5, 'WATERFALLS', { color: c.river, sub: 'they had been told of one · NPS' });
  march(x, { from: [-111.0, 47.35], to: [-111.4, 47.6], a: s('falls2', 6), b: e('falls3'), side: corps(6), K: 1.0, dy: 60 });
  chips(x, 'portage', s('falls3', 7), e('falls3', 0.3), ['HAIL', 'HEAT', 'RATTLESNAKES', 'PRICKLY PEAR'], -1, c.brit);
  stamp(x, 'still', s('falls4', 8), e('falls4', 0.3), 'STILL ON THE MAP TODAY', '#8a5a12', 160, 60);
  stamp(x, 'findshosh', s('falls5', 7), e('falls5', 0.3), 'FIND THE SHOSHONE', '#a0522d', 380, 96);

  // CH6 — reunion
  march(x, { from: [-112.9, 45.0], to: [-113.4, 44.97], a: s('shosh1', 1), b: e('shosh1'), side: { kit: 'slouch', color: c.corps, n: 4, weapons: ['musket'] }, K: 1.0, dy: 60 });
  bigT(x, 'nowater', s('shosh2', 2), e('shosh2', 0.3), 'NO WATER ROAD ACROSS AMERICA', c.brit, 52);
  char(x, { at: P.lemhi, from: s('shosh3', 1), to: e('shosh4', 0.4), kit: 'native', color: c.native, name: 'CAMEAHWAIT', sub: 'Shoshone leader', s: 1.2, dx: -180, dy: 90 });
  char(x, { at: P.lemhi, from: s('shosh3', 4), to: e('shosh4', 0.4), kit: 'native', color: '#a0522d', name: 'SACAGAWEA', sub: '"her brother" — the journals', s: 1.15, dx: 160, dy: 90, face: -1, pose: (tt) => (tt > s('shosh3', 8) ? 'cheer' : 'stand') });
  stamp(x, 'home', s('shosh4', 7.5), e('shosh4', 0.3), 'SACAGAWEA WAS HOME', '#a0522d', 380, 90);
  chips(x, 'horses', s('shosh5', 1), e('shosh5', 0.3), ['HORSES', 'A GUIDE: "OLD TOBY"', 'AN OLD NATIVE TRAIL'], -1, '#a0522d');
  char(x, { at: [-113.9, 45.6], from: s('shosh5', 6), to: e('shosh5', 0.4), kit: 'native', color: c.native, name: 'OLD TOBY', sub: 'Shoshone guide', s: 1.05, dx: -150, dy: 60, horse: true, pose: 'ride' });

  // CH7 — snow, hunger, Nez Perce
  snow(x, s('lolo1', 2), e('lolo3', -2));
  march(x, { from: [-114.2, 46.72], to: [-115.3, 46.5], a: s('lolo1', 3), b: e('lolo2'), side: corps(6), K: 1.0, dy: 40 });
  chips(x, 'ate', s('lolo2', 7), e('lolo2', 0.3), ['PORTABLE SOUP', 'CANDLES', 'THEIR OWN HORSES'], 2, c.brit);
  counter(x, 'days', s('lolo3', 0.5), s('lolo3', 4), 11, 'DAYS OVER THE BITTERROOTS', { color: INK, sub: "Traveler's Rest → Nez Perce villages · Sept 11–22, 1805" });
  for (let i = 0; i < 3; i++) char(x, { at: P.weippe, from: s('lolo4', 0.5 + i * 0.4), to: e('lolo5', 0.4), kit: 'native', color: c.native, s: 1.05, dx: -120 - i * 75, dy: 100, name: i === 1 ? 'NEZ PERCE' : undefined });
  char(x, { at: P.weippe, from: s('lolo4', 1), to: e('lolo4', 0.4), kit: 'coonskin', color: '#6b4a2a', name: 'CLARK', sub: 'half starved', s: 1.05, dx: 140, dy: 100, face: -1 });
  bigT(x, 'chose', s('lolo4', 3), s('lolo4', 7), 'THEY COULD HAVE TAKEN EVERYTHING', c.brit, 48);
  chips(x, 'fed', s('lolo4', 8), e('lolo4', 0.3), ['DRIED SALMON', 'CAMAS ROOTS', 'CARE'], -1, c.native);
  chips(x, 'canoes', s('lolo5', 1), s('lolo5', 6), ['KEPT THEIR HORSES', 'TAUGHT: BURN-OUT CANOES'], -1, c.native);
  bigT(x, 'without', s('lolo5', 7), e('lolo5', 0.3), 'WITHOUT THE NEZ PERCE…', c.native, 54);
  fleet(x, { kind: 'longship', from: [-119.4, 46.05], to: [-121.8, 45.6], a: s('pac1', 3), b: e('pac1'), n: 3, flag: c.us, K: 0.7, show: [s('pac1', 2.5), e('pac1', 0.4)] });
  chips(x, 'celilo', s('pac1b', 3), e('pac1b', 0.3), ['SALMON', 'TRADE', 'THOUSANDS OF YEARS'], -1, c.native);
  bigT(x, 'ocian', s('pac2', 1), e('pac2', 0.3), <>"<span style={{ color: c.river }}>OCIAN</span> IN VIEW! O! THE JOY." — CLARK</>, INK, 50);

  // CH8 — winter at the edge, the return
  { const o = win(t, s('clatsop1', 2), e('clatsop2', 0.3)); if (o > 0) { const names = ['CAPTAINS', 'SERGEANTS', 'PRIVATES', 'YORK', 'SACAGAWEA']; x.html.push(<div key="poll" style={{ position: 'absolute', left: 60, top: 150, opacity: o, zIndex: 7, fontFamily: 'Mont', display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div style={{ fontWeight: 900, fontStyle: 'italic', fontSize: 38, color: INK, textShadow: `0 0 10px ${PAPER}` }}>WHERE TO WINTER? · NOV 24, 1805</div>
    {names.map((n, i) => { const on = ramp(t, s('clatsop1', 3 + i * 1.2), 0.4); const hi = i >= 3; return <div key={n} style={{ opacity: on, transform: `translateX(${(1 - on) * -30}px)`, background: 'rgba(243,230,198,0.94)', border: `2.5px solid ${INK}`, padding: '5px 16px', fontWeight: 900, fontSize: 28, width: 'fit-content', color: hi ? '#8a5a12' : INK }}>✎ {n}</div>; })}
  </div>); } }
  chips(x, 'notvote', s('clatsop2', 1), e('clatsop2', 0.3), ['NOT A FORMAL VOTE', 'YORK: ENSLAVED', 'BUT RECORDED'], 2, '#8a5a12', 900);
  char(x, { at: P.clatsop, from: s('clatsop2', 1), to: e('clatsop2', 0.4), kit: 'slouch', color: '#4a3a2a', name: 'YORK', sub: 'enslaved by Clark', s: 1.15, dx: 160, dy: 100, face: -1 });
  char(x, { at: P.clatsop, from: s('clatsop2', 1.5), to: e('clatsop2', 0.4), kit: 'native', color: '#a0522d', name: 'SACAGAWEA', s: 1.1, dx: 290, dy: 100, face: -1 });
  castle(x, { kind: 'stockade', at: P.clatsop, from: s('clatsop3', 0.5), to: e('clatsop3', 0.4), s: 0.55, dx: 50, dy: 10, flag: c.us });
  chips(x, 'rain', s('clatsop3', 4), e('clatsop3', 0.3), ['RAIN', 'SALT FROM SEAWATER', 'MOCCASINS', 'JOURNALS'], -1);
  stamp(x, 'split', s('back1', 10), e('back1', 0.3), 'THEY SPLIT UP', c.back, 380, 100);
  for (let i = 0; i < 3; i++) char(x, { at: P.twomed, from: s('back3', 1 + i * 0.3), to: e('back3', 0.4), kit: 'native', color: c.native, s: 1.0, dx: -110 - i * 70, dy: 110, pose: (tt) => (i < 2 && tt > s('back3', 7) ? 'dead' : 'run'), face: -1 });
  for (let i = 0; i < 3; i++) char(x, { at: P.twomed, from: s('back3', 1.4 + i * 0.3), to: e('back3', 0.4), kit: 'slouch', color: c.corps, s: 1.0, dx: 110 + i * 70, dy: 110, weapon: 'musket', face: -1, pose: (tt) => (tt > s('back3', 5) ? 'shoot' : 'stand') });
  stamp(x, 'twokilled', s('back3', 8), e('back3', 0.3), 'TWO BLACKFEET KILLED', INK, 160, 60);
  bigT(x, 'onlyclash', s('back4', 0.5), s('back4', 6), 'THE ONLY DEADLY CLASH OF THE JOURNEY', c.back, 46);
  char(x, { at: [-108, 47.65], from: s('back4', 7), to: e('back4', 0.4), kit: 'tricorn', color: c.us, name: 'LEWIS', sub: 'shot by accident · survived', s: 1.1, dx: 0, dy: 100, pose: (tt) => (tt < s('back4', 9) ? 'walk' : 'fall') });

  // CH9 — home
  char(x, { at: P.mandan, from: s('home1', 3), to: e('home1', 0.4), kit: 'native', color: '#a0522d', name: 'SACAGAWEA & JEAN BAPTISTE', sub: 'stay at the Mandan villages', s: 1.15, dx: -200, dy: 100, pose: 'cheer' });
  char(x, { at: P.mandan, from: s('home1', 3.4), to: e('home1', 0.4), kit: 'civilian', color: c.fr, name: 'CHARBONNEAU', s: 1.05, dx: -450, dy: 100 });
  fleet(x, { kind: 'longship', from: [-100.7, 46.2], to: [-96.0, 41.8], a: s('home2', 0.5), b: e('home2'), n: 3, flag: c.us, K: 0.75, show: [s('home2', 0.3), e('home2', 0.4)] });
  counter(x, 'gone', s('home2', 2), e('home2', 0.3), 28, 'MONTHS AWAY', { prefix: '', color: INK, sub: 'May 1804 → September 1806' });
  castle(x, { kind: 'townhall', at: P.stlouis, from: s('home3', 0.5), to: e('home3', 0.4), s: 0.6, dx: -60, dy: 20, flag: c.us });
  for (let i = 0; i < 5; i++) char(x, { at: P.stlouis, from: s('home3', 2 + i * 0.25), to: e('home3', 0.4), kit: i % 2 ? 'tophat' : 'civilian', color: ['#5a3a1c', '#24508f', '#6b4a2a', '#3a3a3a', '#8a5a12'][i]!, s: 0.95, dx: 90 + i * 60, dy: 110, pose: 'cheer', face: -1 });
  stamp(x, 'homeall', s('home3', 5), e('home3', 0.3), 'HOME', c.us, 380, 140);
  { const o = win(t, s('home4', 1), e('home4', 0.3)); if (o > 0) x.html.push(<div key="sci" style={{ position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center', gap: 22, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {[['PLANTS NEW TO SCIENCE', '170+', c.corps], ['ANIMALS NEW TO SCIENCE', '120+', '#8a5a12'], ["CLARK'S MAP", '1 MASTER MAP', c.us]].map(([a, b, col], i) => <div key={a} style={{ opacity: ramp(t, s('home4', 1 + i * 2.5), 0.4), background: PAPER, border: `4px solid ${INK}`, padding: '10px 22px', textAlign: 'center' }}><div style={{ fontSize: 20, color: INK }}>{a}</div><div style={{ fontSize: 46, color: col }}>{b}</div></div>)}</div>); }

  // ANSWER
  { const o = win(t, s('ans1', 0.5), e('ans2', 0.3)); if (o > 0) { const steps: [string, number][] = [['MANDAN & HIDATSA · WINTER + MAP', s('ans1', 3)], ['SACAGAWEA · THE DOOR TO THE SHOSHONE', s('ans1', 7)], ['SHOSHONE · HORSES + A GUIDE', s('ans1', 10)], ['NEZ PERCE · FOOD + CANOES', s('ans2', 0.5)], ['YORK · WORKED LIKE EVERY MAN, STAYED ENSLAVED', s('ans2', 5)]];
    x.html.push(<div key="answer" style={{ position: 'absolute', left: 50, top: 150, opacity: o, fontFamily: "'Mont'", display: 'flex', flexDirection: 'column', gap: 10, zIndex: 7 }}>
      <div style={{ fontWeight: 900, fontStyle: 'italic', fontSize: 40, color: INK, textShadow: `0 0 10px ${PAPER}` }}>WHO KEPT THEM ALIVE</div>
      {steps.map(([r, at], i) => { const on = ramp(t, at, 0.5); return <div key={r} style={{ opacity: 0.2 + on * 0.8, transform: `translateX(${(1 - on) * -30}px)`, background: 'rgba(243,230,198,0.94)', color: i === 4 ? c.brit : INK, border: `2.5px solid ${INK}`, padding: '6px 16px', fontWeight: 900, fontSize: 27, width: 'fit-content' }}>{i + 1}. {r}</div>; })}
    </div>); } }
  march(x, { from: [-95.5, 39.3], to: [-104, 41.2], a: s('ans3', 4), b: e('ans3'), side: { kit: 'slouch', color: '#6b4a2a', n: 5, weapons: ['musket', 'none'] }, K: 1.0, dy: 90 });
  bigT(x, 'cost', s('ans3', 8), e('ans3', 0.3), 'ONTO THE LANDS OF THE NATIONS WHO HELPED', c.native, 44);
  bigT(x, 'realstory', s('ans4', 5), e('ans4', 0.3), 'NOT TWO HEROES ALONE', '#8a5a12', 56);
}

export const plan: Plan = {
  geo, timeline, colors: COL, hatchRoles: ['native', 'fr', 'contest'], cam, layers, years, rewind: { a: e('hook4', -3), b: e('hook4', 1), from: 1806, to: 1803 },
  labels, cards, ills, arrows, scenes,
  endTitle: 'WHO DESERVES THE MOST CREDIT?',
  sources: 'Sources: National Park Service, National Archives, Library of Congress, Journals of the Lewis and Clark Expedition (ed. G. Moulton, University of Nebraska–Lincoln). Route, borders and homelands simplified. Illustrations: AI.',
  cover: 'cover/cover.jpg', logo: 'img/wif-history-logo.png',
};
