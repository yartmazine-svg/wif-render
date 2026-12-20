/** "atlas rihla" add-ons for MapFilm films (2026-12-19, opt-in, new file — older films never import it).
 *  - battleBoard(): full-screen top-down battle on a ChatGPT terrain (board image in image pixels), our rihla soldiers
 *    (legless cut-out poses + stick legs drawn here) on side-colour base rings, volleys with smoke, falls, fire smoke,
 *    name tags, a result banner, paper-tear in/out.
 *  - spark(): glowing comet arc between two map points.  - battleIcon(): crossed swords + "PLACE YEAR" tag on the map.
 *  - legend(): map legend panel bottom-left.
 * Spec: codex-styles/atlas-rihla/STYLE.md. Reference test: src/remotion/atlas-rihla-test/Film.tsx. */
import React from 'react';
import { Audio, Easing, Img, Sequence, staticFile } from 'remotion';
import { type Ctx, type LL } from './lib';

const W = 1920, H = 1080, FONT = 'Mont', GOLD = '#F2B134', INK = '#0d1117';
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ramp = (t: number, a: number, d: number) => clamp01((t - a) / d);
const sm = (v: number) => v * v * (3 - 2 * v);
const win = (t: number, a: number, b: number, f = 0.4) => Math.min(ramp(t, a, f), 1 - ramp(t, b - f, f));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export type PoseMeta = Record<string, { w: number; h: number; hipX: number; hipY: number; hemW: number }>;
/** One soldier. path = [[tAbs, x, y], ...] in board pixels; fire = absolute volley times; fall = absolute time. */
export type Soldier = { pose: string; side: 'a' | 'b'; flip?: boolean; path: [number, number, number][]; fire?: number[]; fall?: number; h?: number };
export type BoardCam = [number, number, number, number]; // [tAbs, x, y, zoom]
export interface BoardDef {
  key: string; img: string; bw: number; bh: number; a: number; b: number; poses: PoseMeta;
  cam: BoardCam[]; units: Soldier[]; colors?: { a: string; b: string };
  fires?: [number, number][]; tags?: { text: string; unit: number; a: number; b: number }[];
  date?: string; title?: string; result?: { text: string; a: number; color?: string }; source?: string;
  /** opt-in: camera frames all soldiers by itself (ignores cam zoom/centre), tags never overlap, result banner at the top */
  auto?: boolean;
}

/** Build a block of soldiers (ranks x files) that moves from one point to another. */
export function block(o: { pose: string; side: 'a' | 'b'; n: number; from: [number, number]; to?: [number, number]; go?: [number, number]; flip?: boolean; cols?: number; gap?: number;
  fire?: number[]; fallN?: number; fallAt?: number; flee?: { at: number; to: [number, number]; d?: number }; h?: number; seed?: number }): Soldier[] {
  const cols = o.cols ?? Math.min(o.n, 4), g = o.gap ?? 46, sd = o.seed ?? 1;
  return Array.from({ length: o.n }, (_, i) => {
    const cx = (i % cols) - (cols - 1) / 2, cy = Math.floor(i / cols);
    const ox = cx * g + (rnd(i + sd) - 0.5) * 10, oy = cy * g * 0.7 + (rnd(i * 3 + sd) - 0.5) * 8;
    const [x0, y0] = o.from, [x1, y1] = o.to ?? o.from;
    const path: [number, number, number][] = [[0, x0 + ox, y0 + oy]];
    if (o.go && o.to) { path.push([o.go[0], x0 + ox, y0 + oy], [o.go[1], x1 + ox, y1 + oy]); }
    const falls = o.fallN !== undefined && i % Math.max(1, Math.round(o.n / Math.max(1, o.fallN))) === 0 && Math.floor(i / Math.max(1, Math.round(o.n / Math.max(1, o.fallN)))) < o.fallN;
    if (o.flee && !falls) { const l = path[path.length - 1]!; path.push([o.flee.at + rnd(i + 7) * 0.3, l[1], l[2]], [o.flee.at + (o.flee.d ?? 2.4), o.flee.to[0] + ox * 1.6, o.flee.to[1] + oy * 1.6]); }
    return { pose: o.pose, side: o.side, flip: o.flip, path, h: o.h, fire: o.fire?.map((f) => f + rnd(i + sd * 5) * 0.3), fall: falls ? (o.fallAt ?? 0) + rnd(i + 11) * 0.8 : undefined };
  });
}

function figPos(f: Soldier, t: number) {
  // eased segments (soldiers accelerate and brake instead of starting/stopping dead); dist = board px walked so far,
  // speed = board px/s now (both drive the walk cycle so feet do not slide)
  const P = f.path; let dist = 0, j = 0;
  while (j < P.length - 1 && t > P[j + 1]![0]) { dist += Math.hypot(P[j + 1]![1] - P[j]![1], P[j + 1]![2] - P[j]![2]); j++; }
  if (j >= P.length - 1) { const l = P[P.length - 1]!; return { x: l[1], y: l[2], moving: false, dist, speed: 0 }; }
  const a = P[j]!, b = P[j + 1]!; const dur = Math.max(0.01, b[0] - a[0]); const u = clamp01((t - a[0]) / dur); const k = sm(u);
  const len = Math.hypot(b[1] - a[1], b[2] - a[2]); const speed = (len / dur) * 6 * u * (1 - u);
  return { x: a[1] + (b[1] - a[1]) * k, y: a[2] + (b[2] - a[2]) * k, moving: speed > 4, dist: dist + len * k, speed };
}

/** Top-down ship piece (pose name 'ship_*'): no legs, rocks on the swell, wake, sinks (fades + tilts) at `fall`. */
const ShipPiece: React.FC<{ f: Soldier; idx: number; t: number; sx: number; sy: number; s: number; meta: PoseMeta; col: string }> = ({ f, idx, t, sx, sy, s, meta, col }) => {
  const m = meta[f.pose]; if (!m) return null; const p = figPos(f, t);
  const L = (f.h ?? 220) * s; const k = L / m.w; const flip = f.flip ? -1 : 1;
  const sink = f.fall !== undefined ? ramp(t, f.fall, 2.2) : 0; if (sink >= 1) return null;
  let flash = 0; for (const ft of f.fire ?? []) if (t >= ft) flash = Math.max(flash, 1 - ramp(t, ft, 0.15));
  return <div style={{ position: 'absolute', left: sx, top: sy, opacity: 1 - sink * 0.9, transform: `rotate(${Math.sin(t * 1.3 + idx) * 2 + sink * 25 * flip}deg) scale(${1 - sink * 0.25})` }}>
    <svg width={4} height={4} style={{ position: 'absolute', overflow: 'visible' }}>
      {p.moving ? <path d={`M${-flip * L * 0.45},0 L${-flip * L * 1.1},${-L * 0.12} M${-flip * L * 0.45},0 L${-flip * L * 1.1},${L * 0.12}`} stroke="#eaf2f2" strokeWidth={L * 0.03} opacity={0.6} /> : null}
      <ellipse cx={0} cy={0} rx={L * 0.56} ry={L * 0.2} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={Math.max(2, L * 0.012)} style={{ filter: `drop-shadow(0 0 ${L * 0.03}px ${col})` }} />
    </svg>
    <Img src={staticFile(`img/cut_${f.pose}.png`)} style={{ position: 'absolute', left: -m.w * k / 2, top: -m.h * k / 2, width: m.w * k, height: m.h * k, transform: `scaleX(${flip})`, filter: `drop-shadow(0 6px 6px rgba(0,0,0,0.55))${sink > 0 ? ` brightness(${1 - sink * 0.6})` : ''}` }} />
    {flash > 0 ? [-0.25, 0, 0.25].map((q) => <div key={q} style={{ position: 'absolute', left: L * q - L * 0.06, top: -L * 0.26, width: L * 0.12, height: L * 0.12, borderRadius: '50%', background: 'radial-gradient(circle, #fff7c2 0%, #ffb53a 45%, rgba(255,120,30,0) 72%)', opacity: flash }} />) : null}
  </div>;
};

const Figure: React.FC<{ f: Soldier; idx: number; t: number; sx: number; sy: number; s: number; meta: PoseMeta; col: string }> = ({ f, idx, t, sx, sy, s, meta, col }) => {
  if (f.pose.startsWith('ship_')) return <ShipPiece f={f} idx={idx} t={t} sx={sx} sy={sy} s={s} meta={meta} col={col} />;
  const m = meta[f.pose]; if (!m) return null; const p = figPos(f, t);
  const Hpx = (f.h ?? 88) * s; const legLen = Hpx * 0.26; const k = (Hpx - legLen) / m.hipY;
  const go = clamp01(p.speed / 40); // 0 standing .. 1 full walk, blended so legs never snap
  const ph = (p.dist * s) / Math.max(1, legLen * 0.55) + idx * 1.7; // one leg swing per ~stride length walked: no foot sliding
  const stride = Math.sin(ph) * 0.5 * go; const bob = -Math.abs(Math.cos(ph)) * Hpx * 0.03 * go + Math.sin(t * 2 + idx) * Hpx * 0.008 * (1 - go);
  const fk = f.fall !== undefined ? Easing.in(Easing.quad)(ramp(t, f.fall, 0.35)) : 0; const fo = f.fall !== undefined ? 1 - ramp(t, f.fall + 1.4, 0.6) : 1;
  if (fo <= 0) return null;
  const flip = f.flip ? -1 : 1; const legW = Math.max(2, Hpx * 0.05); const hipY = -legLen + bob;
  const legs = [0, 1].map((i) => { const a = (i === 0 ? stride : -stride) + (1 - go) * (i === 0 ? 0.08 : -0.08); const hx = (i === 0 ? -1 : 1) * m.hemW * k * 0.18;
    return { hx, fx: hx + Math.sin(a) * legLen, fy: hipY + Math.cos(a) * legLen - Math.max(0, Math.sin(i ? ph : ph + Math.PI)) * legLen * 0.12 * go }; });
  let flash = 0; for (const ft of f.fire ?? []) if (t >= ft) flash = Math.max(flash, 1 - ramp(t, ft, 0.12));
  return <div style={{ position: 'absolute', left: sx, top: sy, opacity: fo, transform: `rotate(${fk * 84 * (f.flip ? -1 : 1)}deg)`, transformOrigin: '0 0' }}>
    <svg width={4} height={4} style={{ position: 'absolute', overflow: 'visible' }}>
      <ellipse cx={Hpx * 0.08} cy={2} rx={Hpx * 0.3} ry={Hpx * 0.15} fill="#0e1a08" opacity={0.5} />
      <ellipse cx={0} cy={0} rx={Hpx * 0.27} ry={Hpx * 0.135} fill={col} fillOpacity={0.35} stroke={col} strokeWidth={Math.max(2, Hpx * 0.03)} style={{ filter: `drop-shadow(0 0 ${Hpx * 0.06}px ${col})` }} />
      {legs.map((l, i) => <g key={i}><line x1={l.hx} y1={hipY - legLen * 0.2} x2={l.fx} y2={l.fy} stroke="#1D1813" strokeWidth={legW} strokeLinecap="round" />
        <ellipse cx={l.fx + flip * legW * 0.7} cy={l.fy} rx={legW * 1.3} ry={legW * 0.75} fill="#1D1813" /></g>)}
    </svg>
    <Img src={staticFile(`img/cut_${f.pose}.png`)} style={{ position: 'absolute', left: -m.hipX * k, top: hipY - m.hipY * k, width: m.w * k, height: m.h * k, transformOrigin: `${m.hipX * k}px ${m.hipY * k}px`, transform: `scaleX(${flip}) rotate(${Math.sin(ph) * 2 * go + Math.sin(t * 1.3 + idx) * 1.2 * (1 - go)}deg)`, filter: 'drop-shadow(0 0 1.5px rgba(255,255,255,0.9)) drop-shadow(0 3px 3px rgba(0,0,0,0.5))' }} />
    {flash > 0 ? <div style={{ position: 'absolute', left: flip * Hpx * 0.45 - Hpx * 0.15, top: -Hpx * 0.62, width: Hpx * 0.3, height: Hpx * 0.3, borderRadius: '50%', background: 'radial-gradient(circle, #fff7c2 0%, #ffb53a 45%, rgba(255,120,30,0) 72%)', opacity: flash }} /> : null}
  </div>;
};

/** Torn-paper wipe in (from the left) and out (to the right). */
function tear(t: number, a: number, b: number) {
  const pin = Easing.out(Easing.cubic)(clamp01((t - a) / 0.55)), pout = Easing.in(Easing.cubic)(clamp01((t - (b - 0.55)) / 0.55));
  const N = 28; const edge = (p: number, seed: number) => Array.from({ length: N + 1 }, (_, i) => [p * (W + 240) - 120 + (rnd(seed + i) - 0.5) * 70, (i / N) * H] as const);
  const ein = edge(pin, 31), eout = edge(pout, 77);
  const poly = pout > 0 ? [...eout.map(([x, y]) => `${x}px ${y}px`), `${W + 10}px ${H + 10}px`, `${W + 10}px -10px`] : ['-10px -10px', ...ein.map(([x, y]) => `${x}px ${y}px`), `-10px ${H + 10}px`];
  const line = (pout > 0 ? eout : ein).map(([x, y]) => `${x},${y}`).join(' ');
  const full = pin >= 1 && pout <= 0;
  return { clip: full ? undefined : `polygon(${(pout > 0 ? [...eout.map(([x, y]) => `${x}px ${y}px`), `${W + 10}px ${H + 10}px`, `${W + 10}px -10px`] : poly).join(',')})`, line: full ? null : line };
}

export function battleBoard(x: Ctx, d0: BoardDef) {
  const t = x.t; if (t < d0.a || t > d0.b) return;
  // auto mode: keep every piece fully inside the painted board (pieces placed at the edge were cut by the frame)
  const d: BoardDef = !d0.auto ? d0 : { ...d0, units: d0.units.map((u) => { const hh = u.h ?? 88; const sh = u.pose.startsWith('ship_');
    return { ...u, path: u.path.map(([pt, px, py]) => [pt, Math.min(d0.bw - (sh ? hh * 0.6 : 50), Math.max(sh ? hh * 0.6 : 50, px)), Math.min(d0.bh - 30, Math.max(hh + 70, py))] as [number, number, number]) }; }) };
  const col = d.colors ?? { a: '#e8392e', b: '#3d7bff' };
  // camera (board px), clamped so the board always covers the frame
  const K = d.cam; let j = 0; while (j < K.length - 2 && t > K[j + 1]![0]) j++;
  const ca = K[j]!, cb = K[Math.min(j + 1, K.length - 1)]!; const kk = sm(clamp01((t - ca[0]) / Math.max(0.01, cb[0] - ca[0])));
  let z = ca[3] * Math.pow(cb[3] / ca[3], kk); let tx = ca[1] + (cb[1] - ca[1]) * kk, ty = ca[2] + (cb[2] - ca[2]) * kk;
  if (d.auto) { // fit every soldier (union over a 4 s window, so the frame glides instead of jumping)
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const u of d.units) for (let q = -4; q <= 4; q++) { const p = figPos(u, Math.max(d.a, Math.min(d.b, t + q * 0.5))); const hh = u.h ?? 88;
      x0 = Math.min(x0, p.x - 50); x1 = Math.max(x1, p.x + 50); y0 = Math.min(y0, p.y - hh - 90); y1 = Math.max(y1, p.y + 30); }
    const zMin = H / d.bh; // whole board height fits; any side gap is filled by a blurred copy of the board
    z = Math.max(zMin, Math.min(1.55, (W - 260) / Math.max(1, x1 - x0), (H - 330) / Math.max(1, y1 - y0))) * (1 + 0.03 * sm(clamp01((t - d.a) / Math.max(1, d.b - d.a))));
    tx = (x0 + x1) / 2; ty = (y0 + y1) / 2 - 20 / z;
  }
  const hx = W / 2 / z, hy = H / 2 / z;
  const cl = (v: number, lo: number, hi: number) => (lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));
  const cx = cl(tx + Math.sin(t * 0.5) * 6, hx, d.bw - hx), cy = cl(ty + Math.cos(t * 0.4) * 4, hy, d.bh - hy);
  const P = (bx: number, by: number) => [W / 2 + (bx - cx) * z, H / 2 + (by - cy) * z] as const;
  const vol = d.units.flatMap((u) => u.fire ?? []);
  const shake = Math.max(0, ...vol.map((v) => (t > v && t < v + 0.3 ? (1 - (t - v) / 0.3) * 5 : 0)));
  const shx = Math.sin(t * 93) * shake, shy = Math.cos(t * 71) * shake;
  const [ox, oy] = P(0, 0);
  const figs = d.units.map((u, i) => ({ u, i, y: figPos(u, t).y })).sort((p, q) => p.y - q.y);
  const puffs: React.ReactNode[] = [];
  d.units.forEach((u, ui) => (u.fire ?? []).forEach((ft, k) => {
    const age = t - ft; if (age < 0 || age > 2.6) return; const p = figPos(u, ft);
    for (let q = 0; q < 3; q++) { const a = age - q * 0.08; if (a < 0) continue;
      const [sx, sy] = P(p.x + (u.flip ? -1 : 1) * (24 + a * 16 + q * 10), p.y - 26 - a * 10 - q * 6); const pk = d.auto ? 0.6 : 1; const r = (8 + a * 15 + q * 3) * z * pk; // auto: smaller, thinner smoke so it never hides the soldiers
      puffs.push(<circle key={`${ui}-${k}-${q}`} cx={sx} cy={sy - 24 * z} r={r} fill="#eef0ea" stroke="#9aa39a" strokeWidth={Math.max(1, r * 0.06)} opacity={(1 - a / 2.6) * (d.auto ? 0.5 : 0.8)} />); }
  }));
  (d.fires ?? []).forEach(([fx, fy], q) => { for (let i = 0; i < 8; i++) { const a = (t * 0.4 + i / 8 + q * 0.13) % 1; const [sx, sy] = P(fx + Math.sin(a * 5 + i) * 8 + a * 50, fy - 6 - a * 150);
    puffs.push(<circle key={`f${q}-${i}`} cx={sx} cy={sy} r={(6 + a * 22) * z} fill="#c9ccc6" opacity={(1 - a) * 0.4} style={{ filter: 'blur(2px)' }} />); } });
  const tr = tear(t, d.a, d.b);
  // tag boxes: in auto mode they stay on screen and are pushed apart so no two overlap
  const tagPos = (d.tags ?? []).map((tg) => { const u = d.units[tg.unit]; if (!u) return null; const p = figPos(u, t); const [sx, sy] = P(p.x, p.y); return { x: sx, y: sy - (u.h ?? 88) * z - 66, w: tg.text.length * 17 + 40 }; });
  if (d.auto) {
    const on = tagPos.map((q, i) => (q && win(t, d.tags![i]!.a, d.tags![i]!.b, 0.35) > 0 ? i : -1)).filter((i) => i >= 0);
    on.forEach((i, k) => { const q = tagPos[i]!; q.x = Math.min(W - 40 - q.w / 2, Math.max(40 + q.w / 2, q.x)); q.y = Math.max(170, Math.min(H - 220, q.y));
      for (let r = 0; r < 6; r++) for (const j of on.slice(0, k)) { const o2 = tagPos[j]!; if (Math.abs(q.x - o2.x) < (q.w + o2.w) / 2 + 12 && Math.abs(q.y - o2.y) < 52) q.y = o2.y - 56 >= 170 ? o2.y - 56 : o2.y + 56; } });
  }
  const tagEls = (d.tags ?? []).map((tg, i) => { const o = win(t, tg.a, tg.b, 0.35); if (o <= 0) return null; const u = d.units[tg.unit]; const q = tagPos[i]; if (!u || !q) return null;
    return <div key={'tg' + i} style={{ position: 'absolute', left: q.x, top: q.y, transform: `translate(-50%,0) scale(${0.85 + 0.15 * o})`, opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ background: '#fbfaf6', color: INK, fontFamily: FONT, fontWeight: 900, fontSize: 24, padding: '5px 14px', borderRadius: 4, boxShadow: '0 6px 16px rgba(0,0,0,0.45)', whiteSpace: 'nowrap' }}>{tg.text}</div>
      <div style={{ width: 3, height: 22, background: '#fbfaf6' }} /></div>; });
  const ttl = d.title ? win(t, d.a + 0.5, d.a + 3.6, 0.4) : 0;
  const res = d.result ? win(t, d.result.a, d.b - 0.3, 0.3) : 0;
  x.html.push(<div key={'bb-' + d.key} style={{ position: 'absolute', inset: 0, zIndex: 15 }}>
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', clipPath: tr.clip, background: '#1a2414' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${shx}px,${shy}px)` }}>
        {d.auto && d.bw * z < W + 2 ? <Img src={staticFile(d.img)} style={{ position: 'absolute', inset: -40, width: W + 80, height: H + 80, objectFit: 'cover', filter: 'blur(18px) brightness(0.55)' }} /> : null}
        <Img src={staticFile(d.img)} style={{ position: 'absolute', left: ox, top: oy, width: d.bw * z, height: d.bh * z, ...(d.auto && d.bw * z < W + 2 ? { boxShadow: '0 0 60px 20px rgba(0,0,0,0.6)' } : {}) }} />
        {figs.map(({ u, i }) => { const p = figPos(u, t); const [sx, sy] = P(p.x, p.y); return <Figure key={i} f={u} idx={i} t={t} sx={sx} sy={sy} s={z} meta={d.poses} col={u.side === 'a' ? col.a : col.b} />; })}
        <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>{puffs}</svg>
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)' }} />
      {tagEls}
      {ttl > 0 ? <div style={{ position: 'absolute', top: 64, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: ttl, transform: `translateY(${(1 - ttl) * -16}px)` }}>
        <div style={{ background: 'rgba(5,8,12,0.9)', border: `2px solid ${GOLD}`, borderRadius: 10, padding: '6px 30px 8px', textAlign: 'center' }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 18, letterSpacing: 6, color: GOLD }}>BATTLE</div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontStyle: 'italic', fontSize: 44, color: '#fff' }}>{d.title}</div></div></div> : null}
      {res > 0 ? <div style={{ position: 'absolute', ...(d.auto ? { top: 70 } : { bottom: 120 }), left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: res }}>
        <div style={{ transform: `scale(${1.6 - 0.6 * Easing.out(Easing.back(2))(ramp(t, d.result!.a, 0.3))}) rotate(-2deg)`, background: 'rgba(5,8,12,0.92)', border: `4px solid ${d.result!.color ?? GOLD}`, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 52, padding: '6px 34px', borderRadius: 8, boxShadow: '0 12px 30px rgba(0,0,0,0.6)' }}>{d.result!.text}</div></div> : null}
      {d.date ? <div style={{ position: 'absolute', right: 40, bottom: 46, background: '#05080c', color: GOLD, fontFamily: FONT, fontWeight: 800, fontSize: 40, padding: '6px 28px', borderRadius: 40, border: '2px solid rgba(242,177,52,0.55)' }}>{d.date}</div> : null}
      {d.source ? <div style={{ position: 'absolute', left: 36, bottom: 20, fontFamily: FONT, fontWeight: 600, fontSize: 15, color: 'rgba(255,255,255,0.8)', textShadow: '0 1px 3px #000' }}>{d.source}</div> : null}
    </div>
    {tr.line ? <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}><polyline points={tr.line} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={22} transform="translate(8,6)" /><polyline points={tr.line} fill="none" stroke="#efe6cf" strokeWidth={14} strokeLinejoin="round" /></svg> : null}
  </div>);
}

const bez = (x1: number, y1: number, mx: number, my: number, x2: number, y2: number, k: number) => ({ x: (1 - k) ** 2 * x1 + 2 * (1 - k) * k * mx + k ** 2 * x2, y: (1 - k) ** 2 * y1 + 2 * (1 - k) * k * my + k ** 2 * y2 });
/** Glowing gold comet arc from one map point to another (draws over d s, fades after hold s). */
export function spark(x: Ctx, key: string, from: LL, to: LL, a: number, d = 0.7, hold = 0.8) {
  const t = x.t, k = ramp(t, a, d); if (k <= 0) return; const fade = 1 - ramp(t, a + d + hold, 0.6); if (fade <= 0) return;
  const [x1, y1] = x.scr(from), [x2, y2] = x.scr(to); const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - Math.abs(x2 - x1) * 0.22 - 30;
  const ke = Easing.inOut(Easing.cubic)(k); const pts: string[] = []; for (let i = 0; i <= 40; i++) { const q = bez(x1, y1, mx, my, x2, y2, (i / 40) * ke); pts.push(`${q.x.toFixed(1)},${q.y.toFixed(1)}`); }
  const head = bez(x1, y1, mx, my, x2, y2, ke); const land = ramp(t, a + d, 0.5);
  x.html.push(<svg key={'sp' + key} width={W} height={H} style={{ position: 'absolute', inset: 0, opacity: fade, zIndex: 6 }}>
    <polyline points={pts.join(' ')} fill="none" stroke={GOLD} strokeWidth={8} opacity={0.25} style={{ filter: 'blur(3px)' }} />
    <polyline points={pts.join(' ')} fill="none" stroke="#ffe2a0" strokeWidth={2.6} strokeLinecap="round" />
    <circle cx={head.x} cy={head.y} r={7 + land * 30} fill="#fff4cf" opacity={k < 1 ? 1 : 1 - land} style={{ filter: 'blur(1.5px)' }} /></svg>);
}

const Swords: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size} viewBox="-16 -16 32 32">
  <circle r={15} fill="#0b0d10" stroke={GOLD} strokeWidth={2.5} />
  <g stroke="#fff" strokeWidth={2.6} strokeLinecap="round"><line x1={-8} y1={8} x2={8} y2={-8} /><line x1={8} y1={8} x2={-8} y2={-8} /></g>
  <g stroke={GOLD} strokeWidth={2.6} strokeLinecap="round"><line x1={-9} y1={4} x2={-4} y2={9} /><line x1={9} y1={4} x2={4} y2={9} /></g></svg>;
/** Crossed-swords battle marker with a "PLACE YEAR" tag (left = tag on the left side). */
export function battleIcon(x: Ctx, key: string, at: LL, a: number, b: number, name: string, left = false) {
  const t = x.t, o = win(t, a, b, 0.35); if (o <= 0) return; const pop = Easing.out(Easing.back(3))(ramp(t, a, 0.35)); const [bx, by] = x.scr(at);
  x.html.push(<div key={'bi' + key} style={{ position: 'absolute', left: bx, top: by, transform: `translate(${left ? 'calc(-100% + 22px)' : '-22px'},-50%) scale(${0.4 + 0.6 * pop})`, transformOrigin: left ? '100% 50%' : '22px 50%', opacity: o, display: 'flex', flexDirection: left ? 'row-reverse' : 'row', alignItems: 'center', gap: 8, zIndex: 7 }}>
    <Swords size={44} /><div style={{ background: '#fbfaf6', color: INK, fontFamily: FONT, fontWeight: 900, fontSize: 22, padding: '3px 10px', borderRadius: 3, whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(0,0,0,0.55)' }}>{name}</div></div>);
}

/** Legend panel bottom-left (above the sources line). items: [swatch colour or 'battle' | 'route', text]. */
export function legend(x: Ctx, key: string, a: number, b: number, title: string, items: [string, string][]) {
  const o = win(x.t, a, b, 0.5); if (o <= 0) return;
  x.html.push(<div key={'lg' + key} style={{ position: 'absolute', left: 36, bottom: 58, opacity: o, transform: `translateX(${(1 - o) * -30}px)`, background: 'rgba(5,8,12,0.85)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 10, padding: '12px 18px', fontFamily: FONT, color: '#fff', display: 'flex', flexDirection: 'column', gap: 8, zIndex: 8 }}>
    <div style={{ fontWeight: 900, fontSize: 15, letterSpacing: 3, color: GOLD }}>{title}</div>
    {items.map(([sw, txt]) => <div key={txt} style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 17 }}>
      {sw === 'battle' ? <Swords size={22} /> : sw === 'route' ? <div style={{ width: 22, borderTop: '3px dotted #fff' }} /> : <div style={{ width: 22, height: 14, background: sw, border: '2px solid #fff', borderRadius: 2 }} />}{txt}</div>)}
  </div>);
}

/** One rihla character standing on the MAP (screen pos from a lon/lat + offset), stick legs, base ring, white name tag.
 *  walk = [toLL, a, b] moves it across the map. */
export function figure(x: Ctx, o: { key: string; pose: string; at: LL; a: number; b: number; poses: PoseMeta; h?: number; dx?: number; dy?: number; flip?: boolean; name?: string; sub?: string; col?: string; walk?: [LL, number, number]; fire?: number[]; fall?: number }) {
  const t = x.t, op = win(t, o.a, o.b, 0.3); if (op <= 0) return;
  let ll: LL = o.at; let moving = false;
  if (o.walk) { const k = ramp(t, o.walk[1], o.walk[2] - o.walk[1]); moving = k > 0 && k < 1; ll = [o.at[0] + (o.walk[0][0] - o.at[0]) * sm(k), o.at[1] + (o.walk[0][1] - o.at[1]) * sm(k)]; }
  const [px, py] = x.scr(ll); const sx = px + (o.dx ?? 0), sy = py + (o.dy ?? 0);
  const pop = Easing.out(Easing.back(2.4))(ramp(t, o.a, 0.4)); const H0 = (o.h ?? 120) * (0.3 + 0.7 * pop);
  const f: Soldier = { pose: o.pose, side: 'a', flip: o.flip, path: moving ? [[t - 1, sx - 1, sy], [t + 1, sx + 1, sy]] : [[0, sx, sy]], fire: o.fire, fall: o.fall, h: H0 };
  const meta = o.poses;
  x.html.push(<div key={'fg' + o.key} style={{ position: 'absolute', inset: 0, opacity: op, zIndex: 8, pointerEvents: 'none' }}>
    <Figure f={f} idx={o.key.length} t={t} sx={sx} sy={sy} s={1} meta={meta} col={o.col ?? GOLD} />
    {o.name ? <div style={{ position: 'absolute', left: sx, top: sy + 22, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ramp(t, o.a + 0.3, 0.3) }}>
      <div style={{ background: '#fbfaf6', color: INK, fontFamily: FONT, fontWeight: 900, fontSize: 21, padding: '3px 11px', borderRadius: 3, whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(0,0,0,0.55)' }}>{o.name}</div>
      {o.sub ? <div style={{ marginTop: 3, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 16, whiteSpace: 'nowrap', textShadow: '0 1px 3px #000, 0 0 8px rgba(0,0,0,0.9)' }}>{o.sub}</div> : null}
    </div> : null}
  </div>);
}

type MPx = number[][][][];
/** A territory that rises off the map as a raised plate (dark side, coloured top, white edge, pulse glow) — the
 *  "3D relief plates" technique. Drawn in screen space from lon/lat each frame. */
export function plate(x: Ctx, key: string, g: MPx, a: number, b: number, color: string, o2: { lift?: number; glow?: boolean } = {}) {
  const t = x.t, k = ramp(t, a, 0.5); if (k <= 0) return; const out = 1 - ramp(t, b - 0.5, 0.5); if (out <= 0) return;
  const rise = Easing.out(Easing.back(2.2))(k); const lift = (o2.lift ?? 10) * rise;
  const d = g.map((p) => p.map((r) => r.map(([lo, la], i) => { const [sx, sy] = x.scr([lo!, la!]); return `${i ? 'L' : 'M'}${sx.toFixed(1)},${sy.toFixed(1)}`; }).join('') + 'Z').join('')).join('');
  const pulse = 0.5 + 0.5 * Math.sin((t - a) * 5);
  const dark = shade(color, 0.45);
  x.html.push(<svg key={'pl' + key} width={W} height={H} style={{ position: 'absolute', inset: 0, opacity: out, zIndex: 4, overflow: 'visible' }}>
    <path d={d} fill="#000" opacity={0.5 * k} transform={`translate(${lift * 0.5},${lift * 0.9})`} style={{ filter: 'blur(4px)' }} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={d} fill={dark} transform={`translate(0,${-lift * (i / 5)})`} opacity={k} />)}
    <path d={d} fill={color} stroke="#ffffff" strokeWidth={2} transform={`translate(0,${-lift})`} opacity={k} />
    {o2.glow !== false ? <path d={d} fill="none" stroke="#ffd27a" strokeWidth={5 + pulse * 3} opacity={0.55 * k * (1 - ramp(t, a + 2.5, 1))} transform={`translate(0,${-lift})`} style={{ filter: 'blur(2.5px)' }} /> : null}
  </svg>);
}
const shade = (hex: string, f: number) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return `rgb(${Math.round(r * f)},${Math.round(g * f)},${Math.round(b * f)})`; };

/** Big extruded 3D title that slams in (with an optional gold pill under it). */
export function title3d(x: Ctx, key: string, a: number, b: number, text: string, sub?: string, size = 132) {
  const t = x.t, o = win(t, a, b, 0.35); if (o <= 0) return; const k = ramp(t, a, 0.35); const slam = Easing.out(Easing.back(1.6))(k); const sb = ramp(t, a + 0.7, 0.4);
  const depth = 16; const layers = Array.from({ length: depth }, (_, i) => `0 ${(i + 1) * (size / 40)}px 0 ${i < depth - 2 ? '#2b2f36' : '#0b0d10'}`).join(', ');
  x.html.push(<div key={'t3' + key} style={{ position: 'absolute', inset: 0, zIndex: 18, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 26, paddingBottom: 60, background: `radial-gradient(ellipse at center, rgba(5,8,12,${0.55 * k}) 0%, rgba(5,8,12,${0.25 * k}) 60%, rgba(0,0,0,0) 100%)` }}>
    <div style={{ transform: `perspective(1200px) rotateX(18deg) scale(${2.2 - 1.2 * slam})`, fontFamily: FONT, fontStyle: 'italic', fontWeight: 900, fontSize: size, color: '#fff', whiteSpace: 'nowrap', letterSpacing: 1, WebkitTextStroke: `${size / 26}px #0b0d10`, paintOrder: 'stroke fill', textShadow: `${layers}, 0 ${depth * (size / 40) + 10}px ${size / 3}px rgba(0,0,0,0.55)` }}>{text}</div>
    {sub ? <div style={{ opacity: sb, transform: `translateY(${(1 - sb) * 20}px)`, background: '#05080c', color: GOLD, fontFamily: FONT, fontWeight: 900, fontSize: 44, padding: '8px 34px', borderRadius: 50, border: '2px solid rgba(242,177,52,0.6)', letterSpacing: 3, boxShadow: '0 10px 26px rgba(0,0,0,0.6)' }}>{sub}</div> : null}
  </div>);
}

/** Full-screen key-scene illustration torn in like the boards (rihla paper tear), slow push-in, small caption. */
export function scene(x: Ctx, key: string, img: string, a: number, b: number, caption = 'AI illustration') {
  const t = x.t; if (t < a || t > b) return; const tr = tear(t, a, b); const k = clamp01((t - a) / (b - a));
  x.html.push(<div key={'sc' + key} style={{ position: 'absolute', inset: 0, zIndex: 16 }}>
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', clipPath: tr.clip, background: '#111' }}>
      <Img src={staticFile(img)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + k * 0.1}) translateX(${(k - 0.5) * -24}px)` }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)' }} />
      <div style={{ position: 'absolute', left: 36, bottom: 20, fontFamily: FONT, fontWeight: 600, fontSize: 15, color: 'rgba(255,255,255,0.75)', textShadow: '0 1px 3px #000' }}>{caption}</div>
    </div>
    {tr.line ? <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}><polyline points={tr.line} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={22} transform="translate(8,6)" /><polyline points={tr.line} fill="none" stroke="#efe6cf" strokeWidth={14} strokeLinejoin="round" /></svg> : null}
  </div>);
}

/** A sound effect at absolute time `at` (s), from publicDir sfx/<file>. Always mounted so Remotion collects it. */
export function sfx(x: Ctx, key: string, file: string, at: number, vol = 0.3, dur = 3) {
  if (at < 0) return;
  x.html.push(<Sequence key={'sfx' + key} from={Math.round(at * 30)} durationInFrames={Math.round(dur * 30)} layout="none"><Audio src={staticFile('sfx/' + file)} volume={vol} /></Sequence>);
}
/** Board sound: paper tear in/out, drum roll at the start, one volley per distinct fire moment (0.3 s buckets). */
export function boardSfx(x: Ctx, d: BoardDef, vol = 0.3) {
  sfx(x, d.key + 'pi', 'paper.wav', d.a, vol * 0.9, 2); sfx(x, d.key + 'po', 'paper.wav', d.b - 0.55, vol * 0.7, 2);
  if (d.title) sfx(x, d.key + 'roll', 'roll.wav', d.a + 0.4, vol * 0.8, 4);
  const ships = d.units.some((u) => u.pose.startsWith('ship_'));
  if (ships) sfx(x, d.key + 'wv', 'waves.wav', d.a, vol * 0.8, Math.min(20, d.b - d.a));
  const seen = new Set<number>();
  d.units.forEach((u) => (u.fire ?? []).forEach((f) => { const k = Math.round(f / 0.3); if (seen.has(k)) return; seen.add(k); sfx(x, `${d.key}v${k}`, ships ? 'boom.wav' : 'volley.wav', f, vol, 3); }));
}
