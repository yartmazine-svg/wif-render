/**
 * v2 map craft (2026-12-15): hand-drawn borders, watercolor sea life, clouds.
 * - wobbleGeo: densifies territory rings and pushes INLAND border points along a smooth noise field (box cuts become
 *   hand-drawn lines). Points shared with the coastline stay fixed, with a taper, so territories still hug the coast.
 *   The field depends only on position, so neighbours sharing a border wobble identically.
 * - seaSpots: open-sea grid points (far from any coast) for wave marks and ships.
 * - Ships / WaveMarks (map space) and Clouds (screen space, parallax + shadows on the map).
 */
import React from 'react';
import type { MP } from './MapFilm';

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vnoise = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
export const fbm = (x: number, y: number) => vnoise(x, y) * 0.62 + vnoise(x * 2.3 + 5.1, y * 2.3 + 9.7) * 0.28 + vnoise(x * 5.1 + 2, y * 5.1 + 3) * 0.1;

const key = (x: number, y: number) => `${Math.round(x * 100)},${Math.round(y * 100)}`;
const landKeys = new WeakMap<MP, Set<string>>();
function coastSet(land: MP) {
  let s = landKeys.get(land); if (s) return s; s = new Set();
  for (const p of land) for (const r of p) for (const pt of r) s.add(key(pt[0]!, pt[1]!));
  landKeys.set(land, s); return s;
}

const AMP = 0.17, FREQ = 1.5, STEP = 0.1, TAPER = 0.45;
const wobCache = new WeakMap<MP, MP>();
export function wobbleGeo(mp: MP, land: MP): MP {
  const c = wobCache.get(mp); if (c) return c;
  const coast = coastSet(land);
  const out = mp.map((poly) => poly.map((ring) => {
    // densify, remembering which points lie on the coastline
    const pts: { x: number; y: number; cst: boolean }[] = [];
    for (let i = 0; i < ring.length - 1; i++) {
      const [x1, y1] = ring[i] as [number, number], [x2, y2] = ring[i + 1] as [number, number];
      const c1 = coast.has(key(x1, y1)), c2 = coast.has(key(x2, y2));
      const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / STEP));
      for (let j = 0; j < n; j++) pts.push({ x: x1 + ((x2 - x1) * j) / n, y: y1 + ((y2 - y1) * j) / n, cst: j === 0 ? c1 : c1 && c2 });
    }
    const m = pts.length; if (m < 3) return ring;
    // distance (along the ring) to the nearest coastal point, both directions (ring is cyclic)
    const dist = new Array<number>(m).fill(Infinity);
    for (let pass = 0; pass < 2; pass++) {
      let d = Infinity;
      for (let k = 0; k < 2 * m; k++) {
        const i = pass ? (2 * m - 1 - k) % m : k % m; const prev = pass ? (i + 1) % m : (i - 1 + m) % m;
        d = pts[i]!.cst ? 0 : d + Math.hypot(pts[i]!.x - pts[prev]!.x, pts[i]!.y - pts[prev]!.y);
        if (d < dist[i]!) dist[i] = d;
      }
    }
    const res = pts.map((p, i) => {
      const w = Math.min(1, dist[i]! / TAPER); if (w <= 0) return [p.x, p.y];
      const dx = (fbm(p.x * FREQ, p.y * FREQ) - 0.5) * 2 * AMP * w, dy = (fbm(p.x * FREQ + 31.7, p.y * FREQ + 17.3) - 0.5) * 2 * AMP * w;
      return [p.x + dx, p.y + dy];
    });
    res.push(res[0]!); return res;
  }));
  wobCache.set(mp, out); return out;
}

function inLand(land: MP, x: number, y: number) {
  let inside = false;
  for (const p of land) for (const r of p) {
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const xi = r[i]![0]!, yi = r[i]![1]!, xj = r[j]![0]!, yj = r[j]![1]!;
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
  }
  return inside;
}
const seaCache = new WeakMap<MP, [number, number][]>();
/** Open-sea points on a 1.5° grid: the point and its 8 neighbours at 1.1° are all water. */
export function seaSpots(land: MP, region: { W: number; S: number; E: number; N: number }) {
  const c = seaCache.get(land); if (c) return c;
  const out: [number, number][] = [];
  for (let lo = region.W + 1; lo < region.E - 1; lo += 1.5) for (let la = region.S + 1; la < region.N - 1; la += 1.5) {
    const x = lo + (hash(lo, la) - 0.5) * 0.8, y = la + (hash(la, lo) - 0.5) * 0.8;
    let ok = !inLand(land, x, y);
    for (let a = 0; ok && a < 8; a++) ok = !inLand(land, x + Math.cos((a * Math.PI) / 4) * 1.1, y + Math.sin((a * Math.PI) / 4) * 1.1);
    if (ok) out.push([x, y]);
  }
  seaCache.set(land, out); return out;
}

/** Hand-inked wave marks in open sea (map space), gently bobbing. */
export const WaveMarks: React.FC<{ spots: [number, number][]; toP: (lo: number, la: number) => [number, number]; t: number; z: number; ink: string }> = ({ spots, toP, t, z, ink }) => (
  <g fill="none" stroke={ink} strokeWidth={2.2 / z} strokeLinecap="round" opacity={0.5}>
    {spots.map(([lo, la], i) => {
      if (hash(i, 3) > 0.55) return null; const [x, y] = toP(lo, la); const b = Math.sin(t * 1.3 + i) * 3; const s = 14;
      return <path key={i} d={`M${x - s * 2},${y + b} q${s / 2},${-s * 0.7} ${s},0 t${s},0 M${x - s * 0.5},${y + b + s * 0.8} q${s / 2},${-s * 0.7} ${s},0 t${s},0`} />;
    })}
  </g>
);

/** Little sailing ships: each lives ~45 s on a short sea lane, fades in/out, bobs, then respawns elsewhere. */
export const Ships: React.FC<{ spots: [number, number][]; toP: (lo: number, la: number) => [number, number]; t: number; z: number; ink: string; paper: string; land: MP }> = ({ spots, toP, t, ink, paper }) => {
  if (spots.length < 4) return null;
  const LIFE = 45, out: React.ReactNode[] = [];
  for (let s = 0; s < 5; s++) {
    const cyc = Math.floor((t + s * 9) / LIFE), k = ((t + s * 9) % LIFE) / LIFE;
    const a = spots[Math.floor(hash(cyc, s) * spots.length)]!;
    const ang = hash(s, cyc) * Math.PI * 2; const L = 1.0; // degrees travelled per life: stays inside the open-sea buffer
    const lo = a[0] + Math.cos(ang) * L * (k - 0.5), la = a[1] + Math.sin(ang) * L * (k - 0.5);
    const [x, y] = toP(lo, la); const o = Math.min(1, k * 8, (1 - k) * 8); const dir = Math.cos(ang) >= 0 ? 1 : -1;
    const bob = Math.sin(t * 2.1 + s) * 2.5, roll = Math.sin(t * 1.7 + s * 2) * 4;
    out.push(<g key={s} opacity={0.8 * o} transform={`translate(${x},${y + bob}) rotate(${roll}) scale(${dir},1)`}>
      <path d="M-26,0 L26,0 L18,10 L-20,10 Z" fill={ink} />
      <line x1={0} y1={0} x2={0} y2={-38} stroke={ink} strokeWidth={2.4} />
      <path d="M2,-36 Q22,-22 2,-6 Z" fill={paper} stroke={ink} strokeWidth={2} />
      <path d="M-2,-30 Q-16,-18 -2,-8 Z" fill={paper} stroke={ink} strokeWidth={1.8} />
      <path d="M0,-38 l10,3 l-10,3" fill={ink} />
      <path d={`M-34,13 q8,-5 16,0 t16,0 t16,0 t16,0`} fill="none" stroke={ink} strokeWidth={1.6} opacity={0.6} />
    </g>);
  }
  return <g>{out}</g>;
};

/** Soft clouds above the map (screen space): parallax x1.35 vs the map, drift with the wind, cast a shadow on the map.
 *  Visible in wide shots and during big camera moves (fly-through feel). */
export const Clouds: React.FC<{ toP: (lo: number, la: number) => [number, number]; region: { W: number; S: number; E: number; N: number }; t: number; z: number; cx: number; cy: number; move: number; cam: [number, number] }> = ({ toP, t, z, cx, cy, move, cam }) => {
  const vis = Math.min(1, move * 1.7); if (vis < 0.02) return null;
  const P = 1.35, out: React.ReactNode[] = [], sh: React.ReactNode[] = [];
  // clouds tile a field larger than the view (wrap jumps happen off-screen) that wraps around the camera, so every flight crosses a few of them
  const TW = 1.5 * 1920 / (60 * z * P), TH = 1.5 * 1080 / (60 * z * P); const wrap = (v: number, c: number, w: number) => c + ((((v - c) % w) + w * 1.5) % w) - w / 2;
  for (let i = 0; i < 7; i++) {
    const lo = wrap(hash(i, 1) * 100 + t * 0.035, cam[0], TW), la = wrap(hash(i, 2) * 100, cam[1], TH);
    const [px, py] = toP(lo, la);
    const sx = (px - cx) * z * P + 960, sy = (py - cy) * z * P + 540; const R = (60 + hash(i, 4) * 70) * Math.min(1.2, z * 0.7);
    if (sx < -R * 3 || sx > 1920 + R * 3 || sy < -R * 2 || sy > 1080 + R * 2) continue;
    const blobs = Array.from({ length: 7 }, (_, j) => ({ dx: (j / 6 - 0.5) * R * 3, dy: -Math.sin((j / 6) * Math.PI) * R * 0.55 + (hash(i, j + 20) - 0.5) * R * 0.25, r: R * (0.42 + Math.sin((j / 6) * Math.PI) * 0.35 + hash(i, j + 30) * 0.15) }));
    const shx = (px - cx) * z + 960 + 60, shy = (py - cy) * z + 540 + 80; // shadow sits on the map plane
    sh.push(<ellipse key={'s' + i} cx={shx} cy={shy} rx={R * 1.9} ry={R * 0.6} fill="url(#cloudShadow)" />);
    // paper-cut cloud: ink outline (all circles stroked), paper fill on top, flat base, a soft inner shade
    const clip = `cb${i}`;
    out.push(<g key={'c' + i}><clipPath id={clip}><rect x={sx - R * 4} y={sy - R * 3} width={R * 8} height={R * 3 + R * 0.35} /></clipPath><g clipPath={`url(#${clip})`}>
      {blobs.map((b, j) => <circle key={'o' + j} cx={sx + b.dx} cy={sy + b.dy} r={b.r} fill="#2a1d10" stroke="#2a1d10" strokeWidth={6} />)}
      {blobs.map((b, j) => <circle key={'f' + j} cx={sx + b.dx} cy={sy + b.dy} r={b.r} fill="#f6ecd4" />)}
      {blobs.map((b, j) => <circle key={'h' + j} cx={sx + b.dx + b.r * 0.15} cy={sy + b.dy + b.r * 0.35} r={b.r * 0.8} fill="#e2d3b0" opacity={0.55} />)}</g>
      <line x1={sx - R * 1.9} x2={sx + R * 1.9} y1={sy + R * 0.35} y2={sy + R * 0.35} stroke="#2a1d10" strokeWidth={6} strokeLinecap="round" /></g>);
  }
  return <g opacity={vis}>
    <defs>
      <radialGradient id="cloud"><stop offset="0" stopColor="#fffaf0" stopOpacity={0.85} /><stop offset="0.55" stopColor="#fbf3e2" stopOpacity={0.5} /><stop offset="1" stopColor="#fbf3e2" stopOpacity={0} /></radialGradient>
      <radialGradient id="cloudShadow"><stop offset="0" stopColor="#3a2a14" stopOpacity={0.28} /><stop offset="0.6" stopColor="#3a2a14" stopOpacity={0.18} /><stop offset="1" stopColor="#3a2a14" stopOpacity={0} /></radialGradient>
    </defs>
    {sh}{out}
  </g>;
};

/** Watercolor-bleed reveal: a noisy circle (path) instead of a perfect one. */
export function bleedCircle(cx: number, cy: number, r: number, seed: number) {
  const n = 90; let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2; const rr = r * (0.86 + 0.28 * fbm(Math.cos(a) * 1.6 + seed, Math.sin(a) * 1.6 + seed * 0.7));
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }
  return d + 'Z';
}
