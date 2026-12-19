/** Horses, cannons, galleys, tents, smoke — ink-on-parchment props for the history-map style. Feet/keel at (0,0), facing right. */
import React from 'react';
import { Figure, type FigureProps } from './Figure';

const INK = '#2a1d10', PAPER = '#f3e6c6';

export const Horse: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1; t: number; seed?: number; cloth: string; coat?: string; gallop?: boolean; rider?: Omit<FigureProps, 'x' | 'y' | 't' | 'pose'>; opacity?: number; ink?: string }> = ({ x, y, s = 1, face = 1, t, seed = 0, cloth, coat = '#8a5a35', gallop = true, rider, opacity = 1, ink = INK }) => {
  const ph = t * (gallop ? 2.6 : 1.4) * Math.PI * 2 + seed * 2.3;
  const bob = gallop ? Math.abs(Math.sin(ph)) * 4 : 0;
  const leg = (hx: number, a: number, k: number) => {
    const kx = hx + Math.sin(a) * 18, ky = -34 + Math.cos(a) * 18;
    const fx = kx + Math.sin(a - k) * 17, fy = ky + Math.cos(a - k) * 17;
    return <polyline points={`${hx},-38 ${kx},${ky} ${fx},${fy}`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />;
  };
  const a = gallop ? 0.6 : 0.2;
  return (
    <g transform={`translate(${x},${y}) scale(${s * face},${s})`} opacity={opacity}>
      <g transform={`translate(0,${-bob})`}>
        {leg(-22, Math.sin(ph + 0.6) * a, Math.max(0, Math.cos(ph)) * 0.9)}
        {leg(20, Math.sin(ph + 2.4) * a, Math.max(0, Math.cos(ph + 1.8)) * 0.9)}
        <path d="M-34,-50 q-14,6 -16,22" fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" />
        <path d="M-32,-56 Q-30,-66 -10,-64 L18,-64 Q30,-64 32,-56 L30,-40 Q0,-34 -30,-40 Z" fill={coat} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
        <path d="M22,-60 L34,-84 Q38,-92 46,-90 L56,-80 Q58,-76 52,-74 L42,-76 L34,-58 Z" fill={coat} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
        <path d="M30,-80 Q24,-70 22,-60" fill="none" stroke={ink} strokeWidth={4} />
        <circle cx={47} cy={-84} r={1.6} fill={ink} />
        <path d="M-18,-64 L16,-64 L18,-42 L-20,-42 Z" fill={cloth} stroke={ink} strokeWidth={2.5} />
        <path d="M-18,-46 L18,-46" stroke={PAPER} strokeWidth={2} strokeDasharray="3 3" />
        {leg(-26, Math.sin(ph) * a, Math.max(0, Math.cos(ph - 0.6)) * 0.9)}
        {leg(24, Math.sin(ph + 3) * a, Math.max(0, Math.cos(ph + 2.4)) * 0.9)}
        {rider ? <Figure {...rider} x={-2} y={-28} t={t} pose="ride" seed={seed} /> : null}
      </g>
    </g>
  );
};

export const Cannon: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1; t: number; period?: number; seed?: number; ink?: string }> = ({ x, y, s = 1, face = 1, t, period = 2.4, seed = 0, ink = INK }) => {
  const c = ((t + seed) % period) / period;
  const fire = c < 0.08;
  const recoil = c < 0.25 ? Math.sin((c / 0.25) * Math.PI) * 6 : 0;
  const smokeK = c < 0.6 ? c / 0.6 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s * face},${s})`}>
      {smokeK > 0 ? [0, 1, 2].map((i) => <circle key={i} cx={58 + smokeK * (30 + i * 16)} cy={-30 - smokeK * (10 + i * 8)} r={8 + smokeK * (14 + i * 6)} fill="rgba(225,215,195,0.75)" stroke="rgba(42,29,16,0.25)" opacity={1 - smokeK} />) : null}
      <g transform={`translate(${-recoil},0)`}>
        <path d="M-30,-14 L22,-22 L26,-12 L-28,-4 Z" fill="#7a5230" stroke={ink} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M-30,-34 L50,-30 L52,-22 L-30,-18 Q-38,-26 -30,-34 Z" fill="#b07c3a" stroke={ink} strokeWidth={3} strokeLinejoin="round" />
        <path d="M-8,-33 L-8,-19 M20,-31 L20,-21 M44,-30 L44,-22" stroke={ink} strokeWidth={2} />
        <circle cx={-6} cy={-8} r={10} fill="#7a5230" stroke={ink} strokeWidth={2.5} /><circle cx={-6} cy={-8} r={2.5} fill={ink} />
        {fire ? <path d="M52,-26 l18,-10 l-4,8 l14,2 l-14,6 l4,8 z" fill="#f6c453" stroke="#c96a1c" strokeWidth={1.5} /> : null}
      </g>
    </g>
  );
};

export const Galley: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1; t: number; flag: string; seed?: number; ink?: string }> = ({ x, y, s = 1, face = 1, t, flag, seed = 0, ink = INK }) => {
  const rock = Math.sin(t * 1.6 + seed) * 2;
  const oar = Math.sin(t * 3.2 + seed) * 0.35;
  return (
    <g transform={`translate(${x},${y}) scale(${s * face},${s}) rotate(${rock})`}>
      {[-40, -24, -8, 8, 24].map((ox, i) => <line key={i} x1={ox} y1={-10} x2={ox + Math.sin(oar) * 14 - 6} y2={12} stroke={ink} strokeWidth={2.5} strokeLinecap="round" />)}
      <path d="M-62,-18 L66,-18 Q60,0 40,2 L-44,2 Q-58,-4 -62,-18 Z" fill="#8a5a35" stroke={ink} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-58,-14 L62,-14" stroke={PAPER} strokeWidth={2} />
      <line x1={4} y1={-18} x2={4} y2={-96} stroke={ink} strokeWidth={3.5} />
      <path d="M-44,-28 L40,-96 Q30,-50 -44,-28 Z" fill={PAPER} stroke={ink} strokeWidth={2.8} strokeLinejoin="round" />
      <path d={`M4,-96 L28,${-92 + Math.sin(t * 5) * 2} L4,-84 Z`} fill={flag} stroke={ink} strokeWidth={2} />
      <path d="M66,-18 L80,-22" stroke={ink} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

export const Tent: React.FC<{ x: number; y: number; s?: number; color: string; ink?: string }> = ({ x, y, s = 1, color, ink = INK }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-34,0 Q-26,-30 0,-52 Q26,-30 34,0 Z" fill={PAPER} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-20,-8 Q-14,-30 0,-52 M20,-8 Q14,-30 0,-52" stroke={color} strokeWidth={5} fill="none" />
    <path d="M-8,0 L0,-20 L8,0 Z" fill={ink} />
    <line x1={0} y1={-52} x2={0} y2={-64} stroke={ink} strokeWidth={2.5} /><circle cx={0} cy={-66} r={3} fill={color} stroke={ink} strokeWidth={1.5} />
  </g>
);

export const Smoke: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 30 }) => (
  k <= 0 || k >= 1 ? null : <g opacity={1 - k}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x + Math.cos(i * 1.3) * r * k * 1.4} cy={y - r * k * (0.6 + i * 0.15)} r={r * (0.4 + k * 0.7)} fill="rgba(225,215,195,0.8)" stroke="rgba(42,29,16,0.3)" />)}</g>
);

/** War elephant (Hannibal). Feet at (0,0), facing right. Optional rider figure props. */
export const Elephant: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1; t: number; seed?: number; cloth: string; walk?: boolean; rider?: Omit<FigureProps, 'x' | 'y' | 't' | 'pose'>; opacity?: number; ink?: string }> = ({ x, y, s = 1, face = 1, t, seed = 0, cloth, walk = true, rider, opacity = 1, ink = INK }) => {
  const ph = t * (walk ? 1.3 : 0) * Math.PI * 2 + seed * 1.7; const sw = Math.sin(ph) * 5; const trunk = Math.sin(ph * 0.7) * 6;
  const G = '#a7a29a';
  const leg = (lx: number, o: number) => <rect x={lx - 8 + o} y={-44} width={16} height={44} rx={5} fill={G} stroke={ink} strokeWidth={3} />;
  return (
    <g transform={`translate(${x},${y}) scale(${s * face},${s})`} opacity={opacity}>
      {leg(-30, -sw)}{leg(26, sw)}
      <path d="M-50,-60 Q-52,-110 0,-112 Q46,-112 50,-70 L52,-44 Q0,-34 -48,-42 Z" fill={G} stroke={ink} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M40,-96 Q74,-104 76,-74 Q78,-52 70,-30 Q68,-18 76,-12" fill="none" stroke={G} strokeWidth={16} strokeLinecap="round" transform={`rotate(${trunk}, 70, -70)`} />
      <path d="M40,-96 Q74,-104 76,-74 Q78,-52 70,-30 Q68,-18 76,-12" fill="none" stroke={ink} strokeWidth={3} strokeLinecap="round" opacity={0.6} transform={`rotate(${trunk}, 70, -70)`} />
      <path d="M44,-90 Q20,-96 26,-66 Q36,-60 46,-70" fill="#8f8a82" stroke={ink} strokeWidth={2.5} />
      <path d="M66,-62 q14,4 18,-6" stroke={PAPER} strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={60} cy={-86} r={2.4} fill={ink} />
      <path d="M-30,-110 L24,-110 L28,-76 L-34,-76 Z" fill={cloth} stroke={ink} strokeWidth={2.5} />
      {leg(-18, sw)}{leg(36, -sw)}
      <path d="M-50,-70 q-12,10 -10,26" stroke={ink} strokeWidth={3} fill="none" />
      {rider ? <Figure {...rider} x={0} y={-80} t={t} pose="ride" seed={seed} /> : null}
    </g>
  );
};

/** Three-masted sailing warship (18th–19th c.). */
export const Ship: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1; t: number; flag: string; seed?: number; ink?: string; fire?: boolean }> = ({ x, y, s = 1, face = 1, t, flag, seed = 0, ink = INK, fire = false }) => {
  const rock = Math.sin(t * 1.4 + seed) * 2; const c = ((t + seed) % 2.2) / 2.2; const shot = fire && c < 0.1;
  return (
    <g transform={`translate(${x},${y}) scale(${s * face},${s}) rotate(${rock})`}>
      <path d="M-70,-26 L74,-26 Q66,2 40,4 L-50,4 Q-68,-6 -70,-26 Z" fill="#6b4226" stroke={ink} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-66,-16 L70,-16" stroke={PAPER} strokeWidth={5} />{[-50, -30, -10, 10, 30, 50].map((px) => <rect key={px} x={px} y={-19} width={6} height={6} fill={ink} />)}
      {[-36, 4, 42].map((mx, i) => <g key={mx}><line x1={mx} y1={-26} x2={mx} y2={-130 + i * 8} stroke={ink} strokeWidth={3.2} />
        <path d={`M${mx - 22},${-118 + i * 8} Q${mx},${-112 + i * 8} ${mx + 22},${-118 + i * 8} L${mx + 24},${-84 + i * 8} Q${mx},${-78 + i * 8} ${mx - 24},${-84 + i * 8} Z`} fill={PAPER} stroke={ink} strokeWidth={2.4} />
        <path d={`M${mx - 26},${-76 + i * 8} Q${mx},${-70 + i * 8} ${mx + 26},${-76 + i * 8} L${mx + 28},${-40} Q${mx},${-34} ${mx - 28},${-40} Z`} fill={PAPER} stroke={ink} strokeWidth={2.4} /></g>)}
      <path d={`M42,-122 L66,${-118 + Math.sin(t * 5) * 2} L42,-110 Z`} fill={flag} stroke={ink} strokeWidth={2} />
      <path d={`M-70,-30 L-74,-60 L-56,-56 Z`} fill={flag} stroke={ink} strokeWidth={2} />
      {shot ? <g><circle cx={90} cy={-14} r={10} fill="#f6c453" /><circle cx={106} cy={-18} r={14} fill="rgba(225,215,195,0.85)" /></g> : null}
    </g>
  );
};

/** Viking longship. */
export const Longship: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1; t: number; sail: string; seed?: number; ink?: string }> = ({ x, y, s = 1, face = 1, t, sail, seed = 0, ink = INK }) => {
  const rock = Math.sin(t * 1.5 + seed) * 2.5; const oar = Math.sin(t * 3 + seed) * 0.35;
  return (
    <g transform={`translate(${x},${y}) scale(${s * face},${s}) rotate(${rock})`}>
      {[-36, -18, 0, 18, 36].map((ox, i) => <line key={i} x1={ox} y1={-8} x2={ox + Math.sin(oar) * 14 - 6} y2={14} stroke={ink} strokeWidth={2.5} strokeLinecap="round" />)}
      <path d="M-64,-30 Q-60,-14 -46,-12 L50,-12 Q62,-14 66,-30 Q70,-8 46,2 L-44,2 Q-68,-8 -64,-30 Z" fill="#8a5a35" stroke={ink} strokeWidth={3} strokeLinejoin="round" />
      <path d="M66,-30 q8,-10 2,-18 q-6,4 -2,10" fill="none" stroke={ink} strokeWidth={3} />
      {[-40, -24, -8, 8, 24, 40].map((cx) => <circle key={cx} cx={cx} cy={-12} r={6} fill={cx % 16 === 0 ? '#e0b13a' : '#b0222f'} stroke={ink} strokeWidth={1.8} />)}
      <line x1={0} y1={-12} x2={0} y2={-96} stroke={ink} strokeWidth={3.5} />
      <rect x={-30} y={-90} width={60} height={56} fill={PAPER} stroke={ink} strokeWidth={2.6} />
      {[-18, -6, 6, 18].map((sx, i) => <rect key={sx} x={sx - 6} y={-90} width={12} height={56} fill={i % 2 ? sail : PAPER} opacity={0.9} />)}
      <rect x={-30} y={-90} width={60} height={56} fill="none" stroke={ink} strokeWidth={2.6} />
    </g>
  );
};
