/** Shared history-map film toolkit (copied from ottoman/film/lib.tsx, extended): timing helpers + scene builders (battles, marches, fleets, castles, characters) in screen space. */
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { Figure, type Beard, type Kit, type Pose, type Weapon } from './kit/Figure';
import { Chibi, type ChibiKit, type ChibiMood } from './kit/Chibi';
import { Cannon, Elephant, Galley, Horse, Longship, Ship, Smoke, Tent } from './kit/Props';
import { Castle, type CastleKind } from './kit/Castles';

export type LL = readonly [number, number];
export const ease = Easing.bezier(0.45, 0, 0.2, 1);
export const ramp = (t: number, a: number, d: number) => interpolate(t, [a, a + Math.max(0.001, d)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
export const lin = (t: number, a: number, d: number) => interpolate(t, [a, a + Math.max(0.001, d)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
export const win = (t: number, a: number, b: number, f = 0.45) => Math.min(ramp(t, a, f), 1 - ramp(t, b - f, f));

export interface Ctx { t: number; scr: (ll: LL) => readonly [number, number]; svg: React.ReactNode[]; html: React.ReactNode[]; z?: number; zAt?: (t: number) => number }
/** v2.1: map-attached scale. Groups keep their designed size at the zoom the camera has mid-scene, and shrink/grow with
 *  the map during camera flights (so they stay on their place instead of sliding over other countries). */
export const zf = (x: Ctx, a: number, b: number) => { if (!x.z || !x.zAt) return 1; const ref = x.zAt((a + Math.min(b, a + 30)) / 2); return Math.min(1.6, Math.max(0.3, x.z / ref)); };

const FONT = "'Mont', 'Montserrat', sans-serif";
export const NameTag: React.FC<{ x: number; y: number; text: string; sub?: string; o: number; color?: string }> = ({ x, y, text, sub, o, color = '#2a1d10' }) => (
  o <= 0.01 ? null : (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,0) scale(${0.85 + 0.15 * o})`, opacity: o, textAlign: 'center', fontFamily: FONT, pointerEvents: 'none', zIndex: 5 }}>
      <div style={{ background: '#f3e6c6', border: `2.5px solid ${color}`, color: '#2a1d10', fontWeight: 900, fontStyle: 'italic', fontSize: 23, padding: '2px 12px', whiteSpace: 'nowrap', boxShadow: '0 3px 10px rgba(42,29,16,0.35)' }}>{text}</div>
      {sub ? <div style={{ color: '#3a2817', fontWeight: 800, fontSize: 16, marginTop: 3, whiteSpace: 'nowrap', textShadow: '0 0 5px #f3e6c6, 0 0 3px #f3e6c6' }}>{sub}</div> : null}
    </div>
  )
);

export interface Side { kit: Kit; color: string; n?: number; weapons?: Weapon[]; shield?: 'round' | 'kite' | 'scutum' | 'none'; horse?: boolean; elephant?: boolean; coat?: string; beard?: Beard; banner?: boolean; wings?: boolean }
/** Global figure scale (films set it once; default 1 keeps old behaviour). */
export let GS = 1;
export const setGS = (v: number) => { GS = v; };
const Z = (ax: number, ay: number, k: number) => `translate(${ax},${ay}) scale(${k}) translate(${-ax},${-ay})`;
/** v2.2 (opt-in): draw foot soldiers and characters as chibi figures (big head + face). Films call setChibi(true). */
export let CHIBI = false;
export const setChibi = (v: boolean) => { CHIBI = v; };
const CHIBI_KIT: Partial<Record<Kit, ChibiKit>> = {
  gi: 'gi', stahlhelm: 'stahlhelm', helm: 'morion', knight: 'knight', janissary: 'janissary', sipahi: 'turban', sultan: 'turban', saadian: 'turban',
  mamluk: 'turban', corsair: 'turban', arab: 'turban', king: 'crown', mitre: 'crown', militia: 'beret', sailor: 'sailor', native: 'native', tophat: 'pilgrim', tricorn: 'tricorn',
};
const chibiKit = (k: Kit): ChibiKit => CHIBI_KIT[k] ?? 'officer';
/** Figure, or its chibi version when CHIBI is on (same feet anchor, ~same height). */
export const Soldier: React.FC<React.ComponentProps<typeof Figure>> = (p) => {
  if (!CHIBI) return <Figure {...p} />;
  const pose = p.pose ?? 'stand'; const s = (p.s ?? 1) * 0.82;
  const cp = pose === 'attack' || pose === 'shoot' ? 'shoot' : pose === 'walk' || pose === 'run' ? 'walk' : 'stand';
  const mood: ChibiMood = pose === 'attack' || pose === 'shoot' ? 'angry' : pose === 'run' || pose === 'fall' || pose === 'dead' ? 'scared' : pose === 'cheer' ? 'happy' : 'calm';
  const down = pose === 'dead' ? 1 : pose === 'fall' ? (p.fallK ?? 0) : 0;
  const ch = <Chibi x={p.x} y={p.y} s={s} face={p.face ?? 1} kit={chibiKit(p.kit)} color={p.color} mood={mood} pose={cp} t={p.t} seed={p.seed ?? 0} armed={!!p.weapon && p.weapon !== 'none'} beard={!!p.beard} />;
  return <g opacity={(p.opacity ?? 1) * (1 - down * 0.35)} transform={down > 0 ? `rotate(${-(p.face ?? 1) * 80 * down} ${p.x} ${p.y})` : undefined}>{ch}</g>;
};

/** A block of soldiers (foot or horse) at screen (x, y), facing `face`. */
export const Block: React.FC<{ x: number; y: number; side: Side; pose: Pose; t: number; face: 1 | -1; s?: number; fallK?: number; fallShare?: number; seed?: number }> = ({ x, y, side, pose, t, face, s = 0.6, fallK = 0, fallShare = 0, seed = 0 }) => {
  const n = side.n ?? 6;
  const weapons = side.weapons ?? ['spear'];
  const els: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const rank = i % 2, col = Math.floor(i / 2);
    const fx = x - face * col * (side.horse ? 62 : CHIBI ? 48 : 34) * s + rank * 18 * s * face, fy = y - rank * (side.horse ? 26 : 16) * s;
    const fallen = i % 4 < fallShare * 4 && fallK > 0;
    const w = side.banner && i === 2 ? 'banner' : weapons[i % weapons.length]!;
    if (side.elephant && !fallen && i % 2 === 0) {
      els.push(<Elephant key={i} x={fx - face * col * 30 * s} y={fy} s={s * 0.8} face={face} t={t} seed={seed + i} walk={pose === 'run' || pose === 'walk' || pose === 'attack'} cloth={side.color} rider={{ kit: side.kit, color: side.color, weapon: w, s: 1 }} />);
    } else if (side.horse && !fallen) {
      els.push(<Horse key={i} x={fx} y={fy} s={s * 0.95} face={face} t={t} seed={seed + i} gallop={pose === 'run' || pose === 'walk' || pose === 'attack'} cloth={side.color} coat={side.coat ?? (i % 3 === 1 ? '#efe6d6' : '#8a5a35')}
        rider={{ kit: side.kit, color: side.color, weapon: w, shield: w === 'banner' ? 'none' : side.shield ?? 'none', beard: side.beard, bannerColor: side.color, s: 1 }} />);
      if (side.wings) els.push(<path key={'w' + i} d={`M${fx - face * 18 * s},${fy - 100 * s} q${-face * 30 * s},${-50 * s} ${-face * 8 * s},${-96 * s}`} stroke="#f3e6c6" strokeWidth={9 * s} fill="none" strokeLinecap="round" />);
    } else {
      els.push(<Soldier key={i} x={fx} y={fy} s={s} face={face} kit={side.kit} color={side.color} weapon={w} shield={w === 'banner' ? 'none' : side.shield ?? 'none'} beard={side.beard} pose={fallen ? 'fall' : pose} fallK={fallen ? fallK : 0} t={t} seed={seed + i * 1.37} bannerColor={side.color} />);
    }
  }
  return <g>{els}</g>;
};

/** Two sides meet at `at`, fight, the loser falls and flees. Times absolute (s). */
export function battle(x: Ctx, o: { at: LL; from: number; to: number; clash: number; decide: number; a: Side; b: Side; winner: 'a' | 'b'; K?: number; dx?: number; dy?: number; gap?: number; s?: number }) {
  const { t } = x; const op = win(t, o.from, o.to); if (op <= 0) return;
  const Q = zf(x, o.from, o.to); const [ax0, ay0] = x.scr(o.at); const ax = ax0 + (o.dx ?? 0) * GS * Q, ay = ay0 + (o.dy ?? 0) * GS * Q;
  const gap = o.gap ?? 70, far = 260;
  const appr = ramp(t, o.from, o.clash - o.from);
  const after = ramp(t, o.decide, 1.4);
  const fighting = t >= o.clash && t < o.decide;
  const pos = (sign: number, loser: boolean) => ax + sign * (gap + (1 - appr) * far) + (loser ? sign * after * 220 : 0);
  const pa: Pose = t < o.clash ? (o.a.horse ? 'run' : 'walk') : fighting ? 'attack' : o.winner === 'a' ? 'cheer' : 'run';
  const pb: Pose = t < o.clash ? (o.b.horse ? 'run' : 'walk') : fighting ? 'attack' : o.winner === 'b' ? 'cheer' : 'run';
  const fallK = lin(t, o.decide - 0.6, 0.8);
  const smoke = lin(t, o.clash, 1.4);
  x.svg.push(
    <g key={`bt${o.from}`} opacity={op} transform={Z(ax, ay, (o.K ?? 1.35) * GS * Q)}>
      <Block x={pos(-1, o.winner === 'b')} y={ay} side={o.a} pose={pa} t={t} face={o.winner === 'b' && t >= o.decide ? -1 : 1} s={o.s ?? 0.6} fallShare={o.winner === 'b' ? 0.5 : 0.25} fallK={fallK} />
      <Block x={pos(1, o.winner === 'a')} y={ay + 6} side={o.b} pose={pb} t={t} face={o.winner === 'a' && t >= o.decide ? 1 : -1} s={o.s ?? 0.6} fallShare={o.winner === 'a' ? 0.5 : 0.25} fallK={fallK} seed={7} />
      <Smoke x={ax} y={ay - 30} k={smoke} r={34} />
      {fighting ? <Clash x={ax} y={ay - 40} t={t} /> : null}
      {t >= o.clash && t < o.clash + 0.5 ? <circle cx={ax} cy={ay - 40} r={30 + lin(t, o.clash, 0.5) * 120} fill="none" stroke="#f3e6c6" strokeWidth={10 * (1 - lin(t, o.clash, 0.5))} /> : null}
    </g>,
  );
}

/** v2: flickering clash sparks + dust puffs where two lines meet. */
export const Clash: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  const els: React.ReactNode[] = [];
  for (let i = 0; i < 6; i++) {
    const c = ((t * 2.3 + i * 0.37) % 1 + 1) % 1; if (c > 0.35) continue; const k = c / 0.35;
    const sx = x + Math.sin(i * 12.9898 + Math.floor(t * 2.3 + i * 0.37) * 3.1) * 70, sy = y + Math.cos(i * 78.233 + Math.floor(t * 2.3 + i * 0.37) * 1.7) * 26;
    const r = 6 + k * 14; const pts = Array.from({ length: 16 }, (_, j) => { const a = (j * Math.PI) / 8, rr = j % 2 ? r * 0.38 : r; return `${(sx + Math.cos(a) * rr).toFixed(1)},${(sy + Math.sin(a) * rr).toFixed(1)}`; }).join(' ');
    els.push(<polygon key={i} points={pts} fill="#fff3c4" stroke="#e0a13a" strokeWidth={2} opacity={1 - k} />);
  }
  for (let i = 0; i < 4; i++) { const c = ((t * 0.9 + i * 0.25) % 1 + 1) % 1; els.push(<circle key={'d' + i} cx={x - 90 + i * 60 + c * 20} cy={y + 70 - c * 24} r={6 + c * 14} fill="#a8926a" opacity={0.3 * (1 - c)} />); }
  return <g>{els}</g>;
};

/** A unit moving from `a` to `b` (lon/lat) between times. */
export function march(x: Ctx, o: { from: LL; to: LL; a: number; b: number; side: Side; show?: [number, number]; K?: number; s?: number; flee?: boolean; dy?: number; endPose?: Pose }) {
  const { t } = x; const [s0, s1] = o.show ?? [o.a - 0.3, o.b + 1.2]; const op = win(t, s0, s1, 0.35); if (op <= 0) return;
  const [x1, y1] = x.scr(o.from), [x2, y2] = x.scr(o.to);
  const k = ramp(t, o.a, o.b - o.a);
  const Q = zf(x, s0, s1); const px = x1 + (x2 - x1) * k, py = y1 + (y2 - y1) * k + (o.dy ?? 0) * GS * Q;
  const face = (x2 >= x1 ? 1 : -1) as 1 | -1;
  const moving = k > 0 && k < 1;
  x.svg.push(<g key={`m${o.a}${o.from[0]}`} opacity={op} transform={Z(px, py, (o.K ?? 1.3) * GS * Q)}><Block x={px} y={py} side={o.side} pose={moving ? (o.flee ? 'run' : 'walk') : o.endPose ?? 'stand'} t={t} face={face} s={o.s ?? 0.55} /></g>);
}

export function fleet(x: Ctx, o: { from: LL; to: LL; a: number; b: number; n?: number; flag: string; show?: [number, number]; K?: number; s?: number; kind?: 'galley' | 'ship' | 'longship'; fire?: boolean }) {
  const { t } = x; const [s0, s1] = o.show ?? [o.a - 0.3, o.b + 1]; const op = win(t, s0, s1, 0.35); if (op <= 0) return;
  const [x1, y1] = x.scr(o.from), [x2, y2] = x.scr(o.to);
  const k = ramp(t, o.a, o.b - o.a);
  const face = (x2 >= x1 ? 1 : -1) as 1 | -1; const Q = zf(x, s0, s1);
  x.svg.push(<g key={`f${o.a}${o.from[0]}`} opacity={op}>{Array.from({ length: o.n ?? 3 }, (_, i) => {
    const px = x1 + (x2 - x1) * k - face * i * 70 * GS * Q, py = y1 + (y2 - y1) * k + ((i % 2) * 34 - i * 8) * GS * Q;
    return <g key={i} transform={Z(px, py, (o.K ?? 1.2) * GS * Q)}>{o.kind === 'ship' ? <Ship x={px} y={py} s={o.s ?? 0.5} face={face} t={t} seed={i} flag={o.flag} fire={o.fire} /> : o.kind === 'longship' ? <Longship x={px} y={py} s={o.s ?? 0.5} face={face} t={t} seed={i} sail={o.flag} /> : <Galley x={px} y={py} s={o.s ?? 0.5} face={face} t={t} seed={i} flag={o.flag} />}</g>;
  })}</g>);
}

export function castle(x: Ctx, o: { kind: CastleKind; at: LL; from: number; to: number; s?: number; dx?: number; dy?: number; flag?: string | ((t: number) => string); damage?: (t: number) => number }) {
  const { t } = x; const op = win(t, o.from, o.to); if (op <= 0) return;
  const Q = zf(x, o.from, o.to); const [cx, cy] = x.scr(o.at);
  const flag = typeof o.flag === 'function' ? o.flag(t) : o.flag;
  x.svg.push(<Castle key={`c${o.kind}${o.from}`} kind={o.kind} x={cx + (o.dx ?? 0) * GS * Q} y={cy + (o.dy ?? 0) * GS * Q} s={(o.s ?? 0.5) * GS * Q} t={t} flag={flag} damage={o.damage?.(t) ?? 0} opacity={op} />);
}

export function char(x: Ctx, o: { at: LL; from: number; to: number; kit: Kit; color: string; name?: string; sub?: string; dx?: number; dy?: number; s?: number; beard?: Beard; weapon?: Weapon; pose?: Pose | ((t: number) => Pose); face?: 1 | -1; horse?: boolean; coat?: string; fallK?: (t: number) => number; tagColor?: string }) {
  const { t } = x; const op = win(t, o.from, o.to); if (op <= 0) return;
  const Q = zf(x, o.from, o.to); const [cx0, cy0] = x.scr(o.at); const cx = cx0 + (o.dx ?? 0) * GS * Q, cy = cy0 + (o.dy ?? 0) * GS * Q;
  const s = (o.s ?? 0.9) * GS * Q;
  const pose = typeof o.pose === 'function' ? o.pose(t) : o.pose ?? 'stand';
  x.svg.push(o.horse
    ? <Horse key={`h${o.name}${o.from}`} x={cx} y={cy} s={s * 0.9} face={o.face ?? 1} t={t} gallop={pose === 'run'} cloth={o.color} coat={o.coat ?? '#efe6d6'} opacity={op} rider={{ kit: o.kit, color: o.color, beard: o.beard, weapon: o.weapon, s: 1 }} />
    : <Soldier key={`p${o.name}${o.from}`} x={cx} y={cy} s={s} face={o.face ?? 1} kit={o.kit} color={o.color} beard={o.beard} weapon={o.weapon} pose={pose} fallK={o.fallK?.(t) ?? 0} t={t} opacity={op} bannerColor={o.color} />);
  if (o.name) x.html.push(<NameTag key={`n${o.name}${o.from}`} x={cx} y={cy + 12} text={o.name} sub={o.sub} o={op * ramp(t, o.from + 0.3, 0.4)} color={o.tagColor} />);
}

export function camp(x: Ctx, o: { at: LL; from: number; to: number; dx?: number; dy?: number; color: string; n?: number; cannons?: number; face?: 1 | -1; K?: number }) {
  const { t } = x; const op = win(t, o.from, o.to); if (op <= 0) return;
  const Q = zf(x, o.from, o.to); const [cx0, cy0] = x.scr(o.at); const cx = cx0 + (o.dx ?? 0) * GS * Q, cy = cy0 + (o.dy ?? 0) * GS * Q; const f = o.face ?? -1;
  x.svg.push(<g key={`camp${o.from}`} opacity={op} transform={Z(cx, cy, (o.K ?? 1) * GS * Q)}>
    {Array.from({ length: o.n ?? 4 }, (_, i) => <Tent key={i} x={cx + i * 46 - (i % 2) * 10} y={cy - (i % 2) * 16} s={0.6} color={o.color} />)}
    {Array.from({ length: o.cannons ?? 2 }, (_, i) => <Cannon key={'k' + i} x={cx - 70 - i * 56} y={cy + 36 + i * 8} s={0.6} face={f} t={t} seed={i * 0.8} period={2} />)}
  </g>);
}

export const Rain: React.FC<{ t: number; o: number }> = ({ t, o }) => (o <= 0 ? null : (
  <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: o * 0.55, pointerEvents: 'none' }}>
    {Array.from({ length: 140 }, (_, i) => { const x = (i * 137.5 + t * 260) % 2100 - 90; const y = ((i * 83.3) + t * 1400) % 1180 - 100; return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke="#4a5a66" strokeWidth={2} />; })}
  </svg>
));
