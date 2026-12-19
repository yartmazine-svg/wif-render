/** v2.1 shared screen effects for history-map films: number-slam cold open, rubber stamp, big caption, fact panel, counter. */
import React from 'react';
import { Img, staticFile } from 'remotion';
import { type Ctx, lin, ramp, win } from './lib';
import { INK, PAPER } from './MapFilm';

export const GOLD = '#F2B134';
const dim = (c1: string, c2: string, n: number) => Array.from({ length: n }, (_, i) => `0 ${(i + 1) * 2}px 0 ${i < n / 2 ? c1 : c2}`).join(', ') + ', 0 30px 50px rgba(0,0,0,0.65)';

/** Cold open: full-screen art, a huge dimensional number counts up and slams (shake + flash), a line under it, a white flash cut to the map.
 *  `a` = when the count starts (s), `land` = slam time, `end` = flash-cut time. */
export function hookIntro(x: Ctx, o: { img: string; a: number; land: number; end: number; value: number; prefix?: string; suffix?: string; step?: number; line: React.ReactNode; foot: string }) {
  const t = x.t; if (t > o.end + 0.5) return;
  const out = ramp(t, o.end, 0.4);
  const cnt = ramp(t, o.a, o.land - o.a); const st = o.step ?? 1000;
  const n = Math.round((o.value * cnt) / st) * st;
  const slam = t > o.land ? Math.max(0, 1 - (t - o.land) / 0.35) : 0; const shake = slam * 14;
  const sx = Math.sin(t * 91) * shake, sy = Math.cos(t * 73) * shake;
  const l2 = ramp(t, o.land + 0.8, 0.4);
  x.html.push(<div key="hookIntro" style={{ position: 'absolute', inset: 0, zIndex: 25, overflow: 'hidden', opacity: 1 - out, background: '#140d06' }}>
    <div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px) scale(${1.16 - lin(t, 0, o.end + 1) * 0.1 + out * 0.15})` }}>
      <Img src={staticFile(o.img)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.35) brightness(0.5) contrast(1.15)' }} />
    </div>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(20,13,6,0.15) 30%, rgba(20,13,6,0.85) 100%)' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', transform: `translate(${sx * 0.6}px,${sy * 0.6}px) scale(${0.82 + 0.18 * cnt + slam * 0.1})`, fontFamily: 'Mont', fontWeight: 900, fontStyle: 'italic', fontSize: 250, lineHeight: 1, color: GOLD, letterSpacing: -6, textShadow: dim('#c98a1e', '#8a5a12', 9) }}>{o.prefix ?? ''}{n.toLocaleString('en-US')}{o.suffix ?? ''}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 580, textAlign: 'center', opacity: l2, transform: `translateY(${(1 - l2) * 30}px)`, fontFamily: 'Mont', fontWeight: 900, fontStyle: 'italic', fontSize: 72, color: '#fff', letterSpacing: 2, textShadow: '0 6px 0 rgba(0,0,0,0.5), 0 0 30px rgba(0,0,0,0.6)' }}>{o.line}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', opacity: l2 * 0.9, fontFamily: 'Mont', fontWeight: 700, fontSize: 24, color: '#e9dcc0' }}>{o.foot}</div>
    <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: Math.max(slam * 0.55, win(t, o.end - 0.12, o.end + 0.3, 0.15)) }} />
  </div>);
}

/** Rubber-stamp word that slams onto the screen. */
export function stamp(x: Ctx, key: string, a: number, b: number, text: string, color: string, top = 380, size = 120) {
  const o = win(x.t, a, b, 0.2); if (o <= 0) return; const k = ramp(x.t, a, 0.22);
  x.html.push(<div key={key} style={{ position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: o, zIndex: 12 }}>
    <div style={{ transform: `rotate(-7deg) scale(${2.2 - 1.2 * k})`, border: `10px solid ${color}`, color, padding: '6px 40px', fontFamily: 'Mont', fontWeight: 900, fontSize: size, letterSpacing: 4, background: 'rgba(243,230,198,0.88)', boxShadow: '0 12px 40px rgba(42,29,16,0.5)' }}>{text}</div></div>);
}

const Big: React.FC<{ o: number; children: React.ReactNode; top?: number; size?: number; color?: string }> = ({ o, children, top = 150, size = 64, color = INK }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 12}px)`, fontFamily: "'Mont'", fontWeight: 900, fontStyle: 'italic', fontSize: size, color, textShadow: `0 0 16px ${PAPER}, 0 0 6px ${PAPER}, 0 0 2px ${PAPER}`, zIndex: 6 }}>{children}</div>
);
/** Big centred caption. */
export const bigT = (x: Ctx, key: string, a: number, b: number, text: React.ReactNode, color: string = INK, size = 54, top = 140) => { const o = win(x.t, a, b); if (o > 0) x.html.push(<Big key={key} o={o} top={top} size={size} color={color}>{text}</Big>); };

/** Fact chips that pop in one by one (e.g. goods, names). */
export function chips(x: Ctx, key: string, a: number, b: number, items: string[], hi = -1, hiColor = INK, top = 150) {
  const o = win(x.t, a, b); if (o <= 0) return;
  x.html.push(<div key={key} style={{ position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', gap: 16, opacity: o, zIndex: 6, flexWrap: 'wrap', padding: '0 200px' }}>{items.map((w, i) => {
    const k = ramp(x.t, a + i * 0.6, 0.4);
    return <div key={w} style={{ opacity: k, transform: `scale(${0.7 + 0.3 * k})`, background: i === hi ? hiColor : PAPER, color: i === hi ? PAPER : INK, border: `3px solid ${INK}`, padding: '8px 18px', fontFamily: 'Mont', fontWeight: 900, fontSize: 28, boxShadow: '0 6px 16px rgba(42,29,16,0.3)' }}>{w}</div>; })}</div>);
}

/** Parchment fact card with a counting number (top centre). */
export function counter(x: Ctx, key: string, a: number, b: number, value: number, label: string, o2: { prefix?: string; suffix?: string; color?: string; sub?: string; top?: number } = {}) {
  const o = win(x.t, a, b); if (o <= 0) return; const k = ramp(x.t, a, 1.6);
  x.html.push(<div key={key} style={{ position: 'absolute', left: 0, right: 0, top: o2.top ?? 140, display: 'flex', justifyContent: 'center', opacity: o, zIndex: 7 }}>
    <div style={{ background: PAPER, border: `4px solid ${INK}`, padding: '10px 34px', textAlign: 'center', fontFamily: 'Mont', fontWeight: 900, boxShadow: '0 12px 30px rgba(42,29,16,0.4)', transform: `rotate(-1deg) scale(${0.9 + 0.1 * o})` }}>
      <div style={{ fontSize: 22, letterSpacing: 3, color: INK }}>{label}</div>
      <div style={{ fontSize: 76, lineHeight: 1.05, color: o2.color ?? INK }}>{o2.prefix ?? ''}{Math.round(value * k).toLocaleString('en-US')}{o2.suffix ?? ''}</div>
      {o2.sub ? <div style={{ fontSize: 17, color: '#5a4026', fontWeight: 700 }}>{o2.sub}</div> : null}
    </div></div>);
}

// ---- v2.2 additions (US batch, from Lewis & Clark on): inked routes, pins, fact panels -----------------------------
type LLp = readonly [number, number];
const zk = (x: Ctx) => Math.min(1.7, Math.max(0.55, (x.z ?? 1) * 1.1));
const dOf = (pts: LLp[]) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`).join('');
function cutPts(sp: LLp[], f: number): LLp[] {
  const L: number[] = [0]; for (let i = 1; i < sp.length; i++) L.push(L[i - 1]! + Math.hypot(sp[i]![0] - sp[i - 1]![0], sp[i]![1] - sp[i - 1]![1]));
  const want = L[L.length - 1]! * f; const out: LLp[] = [sp[0]!];
  for (let i = 1; i < sp.length; i++) { if (L[i]! <= want) { out.push(sp[i]!); continue; } const r = (want - L[i - 1]!) / Math.max(1e-6, L[i]! - L[i - 1]!); out.push([sp[i - 1]![0] + (sp[i]![0] - sp[i - 1]![0]) * r, sp[i - 1]![1] + (sp[i]![1] - sp[i - 1]![1]) * r]); break; }
  return out;
}
/** A route that inks itself along lon/lat points from `a` to `b` (ink casing + colour, optional dash), with a pulsing head; fades out at `to`. */
export function inkLine(x: Ctx, key: string, pts: LLp[], a: number, b: number, o2: { color: string; w?: number; dash?: boolean; to?: number; head?: boolean; arrow?: boolean }) {
  const t = x.t; const f = Math.min(1, Math.max(0, (t - a) / Math.max(0.01, b - a))); if (f <= 0) return;
  const op = o2.to === undefined ? 1 : win(t, a - 0.5, o2.to, 0.6); if (op <= 0) return; const k = zk(x);
  const sp = cutPts(pts.map((p) => x.scr(p as [number, number])), f); const d = dOf(sp); const w = (o2.w ?? 6) * k; const end = sp[sp.length - 1]!; const prev = sp[Math.max(0, sp.length - 2)]!;
  const ang = Math.atan2(end[1] - prev[1], end[0] - prev[0]) * 180 / Math.PI;
  x.svg.push(<g key={key} opacity={op}><path d={d} stroke={INK} strokeOpacity={0.75} strokeWidth={w + 4 * k} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={o2.color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={o2.dash ? `${14 * k} ${9 * k}` : undefined} />
    {o2.head !== false && f < 1 ? <g><circle cx={end[0]} cy={end[1]} r={(16 + 10 * (0.5 + 0.5 * Math.sin(t * 6))) * k} fill={o2.color} opacity={0.25} /><circle cx={end[0]} cy={end[1]} r={8 * k} fill={o2.color} stroke={INK} strokeWidth={3 * k} /></g> : null}
    {o2.arrow && f >= 1 ? <path d="M-14,-11 L6,0 L-14,11 Z" transform={`translate(${end[0]},${end[1]}) rotate(${ang}) scale(${k * 1.3})`} fill={o2.color} stroke={INK} strokeWidth={2.5} /> : null}
  </g>);
}
/** A small map pin (dot, star or cross) that pops in and stays. */
export function pinMark(x: Ctx, key: string, at: LLp, a: number, b: number, mark: 'cross' | 'star' | 'dot' | 'swords' = 'dot', color = GOLD) {
  const o = win(x.t, a, b, 0.5); if (o <= 0) return; const [px, py] = x.scr(at as [number, number]); const k = zk(x); const pop = 1 + 0.4 * (1 - ramp(x.t, a, 0.5));
  x.svg.push(<g key={key} opacity={o} transform={`translate(${px},${py}) scale(${k * pop})`}>
    {mark === 'cross' ? <g><rect x={-3} y={-30} width={6} height={30} fill={INK} /><rect x={-11} y={-23} width={22} height={6} fill={INK} /></g>
      : mark === 'star' ? <path d="M0,-15 L4.4,-5 L15,-4.6 L6.8,2.6 L9.3,13 L0,7.2 L-9.3,13 L-6.8,2.6 L-15,-4.6 L-4.4,-5 Z" fill={color} stroke={INK} strokeWidth={2.5} />
        : mark === 'swords' ? <g stroke={INK} strokeWidth={4} strokeLinecap="round"><circle r={15} fill={color} stroke={INK} strokeWidth={2.5} /><line x1={-8} y1={-8} x2={8} y2={8} /><line x1={8} y1={-8} x2={-8} y2={8} /></g>
          : <circle r={8} fill={color} stroke={INK} strokeWidth={3} />}
  </g>);
}
/** A row of parchment fact boxes (label + big value) that appear one by one. */
export function panel(x: Ctx, key: string, a: number, b: number, items: [string, string, string][], step = 2.5, top = 140) {
  const o = win(x.t, a, b); if (o <= 0) return;
  x.html.push(<div key={key} style={{ position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', gap: 22, opacity: o, zIndex: 7, fontFamily: 'Mont', fontWeight: 900 }}>
    {items.map(([lab, val, col], i) => <div key={lab} style={{ opacity: ramp(x.t, a + i * step, 0.4), background: PAPER, border: `4px solid ${INK}`, padding: '10px 22px', textAlign: 'center' }}><div style={{ fontSize: 20, color: INK }}>{lab}</div><div style={{ fontSize: 44, color: col }}>{val}</div></div>)}</div>);
}
/** A numbered list on the left (answer recap). */
export function recap(x: Ctx, key: string, a: number, b: number, title: string, rows: [string, number, string?][]) {
  const o = win(x.t, a, b); if (o <= 0) return;
  x.html.push(<div key={key} style={{ position: 'absolute', left: 50, top: 150, opacity: o, fontFamily: "'Mont'", display: 'flex', flexDirection: 'column', gap: 10, zIndex: 7 }}>
    <div style={{ fontWeight: 900, fontStyle: 'italic', fontSize: 40, color: INK, textShadow: `0 0 10px ${PAPER}` }}>{title}</div>
    {rows.map(([r, at, col], i) => { const on = ramp(x.t, at, 0.5); return <div key={r} style={{ opacity: 0.2 + on * 0.8, transform: `translateX(${(1 - on) * -30}px)`, background: 'rgba(243,230,198,0.94)', color: col ?? INK, border: `2.5px solid ${INK}`, padding: '6px 16px', fontWeight: 900, fontSize: 27, width: 'fit-content' }}>{i + 1}. {r}</div>; })}
  </div>);
}

// ---- v3 (2026-12-19, atlas look; ideas from a reference map channel — technique only) -------------------------------
/** A 3D-miniature prop (transparent PNG) standing on the map: pops in, bobs gently, soft ground shadow, optional white caption box. */
export function prop(x: Ctx, key: string, img: string, at: LLp, a: number, b: number, o2: { w?: number; caption?: string; flip?: boolean; dx?: number; dy?: number; drift?: LLp } = {}) {
  const o = win(x.t, a, b, 0.35); if (o <= 0) return; const k = zk(x); const pop = Easing3(ramp(x.t, a, 0.45));
  const f = lin(x.t, a, b - a); const ll: LLp = o2.drift ? [at[0] + (o2.drift[0] - at[0]) * f, at[1] + (o2.drift[1] - at[1]) * f] : at;
  const [px, py] = x.scr(ll as [number, number]); const w = (o2.w ?? 170) * k; const bob = Math.sin(x.t * 2.1 + px * 0.01) * 3 * k;
  x.html.push(<div key={key} style={{ position: 'absolute', left: px + (o2.dx ?? 0), top: py + (o2.dy ?? 0), width: w, transform: `translate(-50%,-85%) translateY(${bob}px) scale(${0.4 + 0.6 * pop})`, transformOrigin: '50% 85%', opacity: o, zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <Img src={staticFile(img)} style={{ width: '100%', transform: o2.flip ? 'scaleX(-1)' : undefined, filter: 'drop-shadow(0 10px 8px rgba(0,0,0,0.6)) drop-shadow(0 0 1px rgba(0,0,0,0.6))' }} />
    {o2.caption ? <div style={{ marginTop: 4, background: '#fbfaf6', color: '#0d1117', fontFamily: 'Mont', fontWeight: 800, fontSize: 19 * Math.min(1.15, k), padding: '3px 10px', borderRadius: 3, whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>{o2.caption}</div> : null}
  </div>);
}
const Easing3 = (v: number) => 1 - (1 - v) ** 3 + Math.sin(v * Math.PI) * 0.12;
/** A real (public-domain) portrait in a red diamond with a white name box; sits at a map point (or a fixed screen point via `screen`). */
export function portrait(x: Ctx, key: string, img: string, at: LLp, a: number, b: number, name: string, o2: { sub?: string; color?: string; size?: number; screen?: boolean; dx?: number; dy?: number } = {}) {
  const o = win(x.t, a, b, 0.35); if (o <= 0) return; const pop = Easing3(ramp(x.t, a, 0.45));
  const [px, py] = o2.screen ? at : x.scr(at as [number, number]); const s = o2.size ?? 150; const col = o2.color ?? '#c8202f';
  x.html.push(<div key={key} style={{ position: 'absolute', left: px + (o2.dx ?? 0), top: py + (o2.dy ?? 0), transform: `translate(-50%,-50%) scale(${0.5 + 0.5 * pop})`, opacity: o, zIndex: 9, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ width: s, height: s, position: 'relative' }}>
      <div style={{ position: 'absolute', inset: s * 0.12, transform: 'rotate(45deg)', background: col, boxShadow: '0 10px 24px rgba(0,0,0,0.6)' }} />
      <Img src={staticFile(img)} style={{ position: 'absolute', left: s * 0.08, top: -s * 0.06, width: s * 0.84, height: s * 0.96, objectFit: 'cover', objectPosition: '50% 18%', clipPath: 'polygon(50% 6%, 100% 56%, 50% 106%, 0% 56%)', filter: 'contrast(1.08) saturate(1.05)' }} />
    </div>
    <div style={{ marginTop: 6, background: '#fbfaf6', color: '#0d1117', fontFamily: 'Mont', fontWeight: 900, fontSize: 21, padding: '3px 12px', borderRadius: 3, whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>{name}</div>
    {o2.sub ? <div style={{ marginTop: 3, color: '#fff', fontFamily: 'Mont', fontWeight: 700, fontSize: 16, textShadow: '0 1px 3px #000, 0 0 8px rgba(0,0,0,0.8)', whiteSpace: 'nowrap' }}>{o2.sub}</div> : null}
  </div>);
}
/** A white dotted connector between two map points that draws itself, with an optional caption box at its middle. */
export function link(x: Ctx, key: string, from: LLp, to: LLp, a: number, b: number, o2: { caption?: string; d?: number; bend?: number; color?: string } = {}) {
  const o = win(x.t, a, b, 0.35); if (o <= 0) return; const f = ramp(x.t, a, o2.d ?? 1.0); const k = zk(x);
  const [x1, y1] = x.scr(from as [number, number]), [x2, y2] = x.scr(to as [number, number]); const bend = o2.bend ?? 0.12;
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const pts: LLp[] = []; for (let i = 0; i <= 40; i++) { const u = (i / 40) * f; pts.push([(1 - u) ** 2 * x1 + 2 * (1 - u) * u * mx + u * u * x2, (1 - u) ** 2 * y1 + 2 * (1 - u) * u * my + u * u * y2]); }
  const col = o2.color ?? '#ffffff'; const end = pts[pts.length - 1]!;
  x.svg.push(<g key={key} opacity={o}><path d={dOf(pts)} fill="none" stroke={col} strokeWidth={4.5 * k} strokeDasharray={`0.1 ${11 * k}`} strokeLinecap="round" />
    <circle cx={x1} cy={y1} r={6 * k} fill="#fff" stroke="#0d1117" strokeWidth={3} /><circle cx={end[0]} cy={end[1]} r={6 * k * f} fill="#fff" stroke="#0d1117" strokeWidth={3} /></g>);
  if (o2.caption) { const q = ramp(x.t, a + (o2.d ?? 1) * 0.5, 0.4); const cx2 = (x1 + 2 * mx + x2) / 4, cy2 = (y1 + 2 * my + y2) / 4;
    x.html.push(<div key={key + 'c'} style={{ position: 'absolute', left: cx2, top: cy2, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * q})`, opacity: o * q, zIndex: 6, background: '#0d1117', color: '#fff', fontFamily: 'Mont', fontWeight: 800, fontSize: 18, padding: '3px 10px', borderRadius: 3, border: '1.5px solid rgba(255,255,255,0.5)', whiteSpace: 'nowrap' }}>{o2.caption}</div>); }
}
