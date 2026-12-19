/** v2.2 "living map": a cartoon face drawn on a territory (eyes, brows, mouth) that pops in, blinks, looks at a target
 *  and changes mood over time. Our own drawing (ink outline, paper whites) — technique only, from history-map explainers. */
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { type Ctx, type LL, win } from './lib';

export type Mood = 'calm' | 'happy' | 'angry' | 'worried' | 'shock' | 'smug';
const INK = '#2a1d10', WHITE = '#fbf6ea';

export function face(x: Ctx, o: { key: string; at: LL; a: number; b: number; mood: Mood | ((t: number) => Mood); look?: LL; s?: number }) {
  const t = x.t; const op = win(x.t, o.a, o.b, 0.3); if (op <= 0) return;
  const [fx, fy] = x.scr(o.at);
  const pop = interpolate(t - o.a, [0, 0.18, 0.32], [0.2, 1.15, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const S = (o.s ?? 1) * pop;
  const mood = typeof o.mood === 'function' ? o.mood(t) : o.mood;
  // blink: 0.12 s every ~3.3 s (seeded by key)
  const seed = [...o.key].reduce((h, c) => h + c.charCodeAt(0), 0) % 17;
  const bp = (t + seed * 0.37) % 3.3; const lid = bp < 0.12 ? Math.sin((bp / 0.12) * Math.PI) : 0;
  // pupils look toward a target (or wander slightly)
  let lx = Math.sin(t * 0.9 + seed) * 0.25, ly = Math.cos(t * 0.7 + seed) * 0.15;
  if (o.look) { const [tx, ty] = x.scr(o.look); const d = Math.hypot(tx - fx, ty - fy) || 1; lx = (tx - fx) / d; ly = (ty - fy) / d; }
  const big = mood === 'shock' ? 1.25 : 1; const er = 17 * big, pr = mood === 'shock' ? 5 : 8;
  const half = mood === 'smug' ? 0.45 : 0; const lidK = Math.max(lid, half);
  const eye = (ex: number, side: -1 | 1) => (
    <g key={side}>
      <ellipse cx={ex} cy={0} rx={er} ry={er * 1.18} fill={WHITE} stroke={INK} strokeWidth={4} />
      <circle cx={ex + lx * (er - pr - 3)} cy={ly * (er - pr - 3)} r={pr} fill={INK} />
      <circle cx={ex + lx * (er - pr - 3) - 2.5} cy={ly * (er - pr - 3) - 3} r={2.2} fill={WHITE} />
      {lidK > 0 ? <rect x={ex - er - 3} y={-er * 1.18 - 3} width={er * 2 + 6} height={(er * 2.36 + 6) * lidK} fill={INK} opacity={0.92} rx={4} /> : null}
      {brow(ex, side)}
    </g>
  );
  const brow = (ex: number, side: -1 | 1) => {
    const y = -er * 1.18 - 9; const w = er * 1.1;
    const tilt = mood === 'angry' ? 9 : mood === 'worried' ? -9 : mood === 'shock' ? -4 : mood === 'smug' ? (side === 1 ? -6 : 3) : 0;
    const lift = mood === 'shock' ? -8 : mood === 'worried' ? -3 : 0;
    // inner end = toward the face centre (x = 0)
    const inner = ex - side * w * 0.5, outer = ex + side * w * 0.5;
    if (mood === 'calm' || mood === 'happy') return null;
    return <path d={`M${outer},${y + lift} L${inner},${y + lift + tilt}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
  };
  const mouth = (() => {
    const y = er * 1.18 + 16;
    switch (mood) {
      case 'happy': return <path d={`M-20,${y - 4} Q0,${y + 18} 20,${y - 4} Z`} fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case 'angry': return <path d={`M-18,${y + 8} Q0,${y - 6} 18,${y + 8}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      case 'worried': return <path d={`M-18,${y + 4} q6,-6 12,0 q6,6 12,0 q6,-6 12,0`} transform="translate(-0,0)" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />;
      case 'shock': return <ellipse cx={0} cy={y + 4} rx={9} ry={12} fill={INK} />;
      case 'smug': return <path d={`M-14,${y + 2} Q4,${y + 10} 18,${y - 6}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      default: return <path d={`M-14,${y} Q0,${y + 9} 14,${y}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    }
  })();
  // tiny squash when the mood changes is implied by pop; a small bob keeps it alive
  const bob = Math.sin(t * 2.2 + seed) * 2;
  x.svg.push(
    <g key={'face-' + o.key} opacity={op} transform={`translate(${fx},${fy + bob}) scale(${S})`} style={{ filter: 'drop-shadow(0 2px 2px rgba(42,29,16,0.35))' }}>
      {eye(-er - 5, -1)}{eye(er + 5, 1)}{mouth}
    </g>,
  );
}
