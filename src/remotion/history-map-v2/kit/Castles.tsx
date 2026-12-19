/** Ink-drawn castles and palaces for the history-map style. Base centre at (0,0); `damage` 0..1 collapses parts; `flag` colours the banner. */
import React from 'react';

const INK = '#2a1d10', STONE = '#e2d2a8', SHADE = '#c9b58a', ROOF_GREEN = '#2f7a55', ROOF_RED = '#9c3a2a', LEAD = '#8d949a';
export type CastleKind = 'theodosian' | 'ottomanPalace' | 'fezPalace' | 'europeCastle' | 'citadel' | 'kasbah' | 'roundCity' | 'fort' | 'roman' | 'longhouse' | 'stockade' | 'townhall' | 'palace';

const Merlons: React.FC<{ x: number; y: number; w: number; n: number; moorish?: boolean }> = ({ x, y, w, n, moorish }) => (
  <g>{Array.from({ length: n }, (_, i) => { const mx = x + (i + 0.5) * (w / n) - 4; return moorish
    ? <path key={i} d={`M${mx},${y} l4,-9 l4,9 z`} fill={STONE} stroke={INK} strokeWidth={2} />
    : <rect key={i} x={mx} y={y - 8} width={8} height={8} fill={STONE} stroke={INK} strokeWidth={2} />; })}</g>
);
const Tower: React.FC<{ x: number; w: number; h: number; roof?: 'cone' | 'flat' | 'dome'; roofColor?: string; moorish?: boolean; drop?: number; tilt?: number }> = ({ x, w, h, roof = 'flat', roofColor = ROOF_RED, moorish, drop = 0, tilt = 0 }) => (
  <g transform={`translate(${x},${drop}) rotate(${tilt}, 0, 0)`} opacity={1 - Math.min(0.6, drop / 80)}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={STONE} stroke={INK} strokeWidth={2.8} />
    <rect x={-w / 2} y={-h} width={w * 0.28} height={h} fill={SHADE} opacity={0.7} />
    <rect x={-3} y={-h * 0.62} width={6} height={10} rx={3} fill={INK} />
    {roof === 'cone' ? <path d={`M${-w / 2 - 3},${-h} L0,${-h - w * 1.1} L${w / 2 + 3},${-h} Z`} fill={roofColor} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      : roof === 'dome' ? <path d={`M${-w / 2},${-h} Q${-w / 2},${-h - w * 0.8} 0,${-h - w * 0.8} Q${w / 2},${-h - w * 0.8} ${w / 2},${-h} Z`} fill={roofColor} stroke={INK} strokeWidth={2.5} />
        : <Merlons x={-w / 2} y={-h} w={w} n={Math.max(2, Math.round(w / 12))} moorish={moorish} />}
  </g>
);
const Flag: React.FC<{ x: number; y: number; color: string; t: number }> = ({ x, y, color, t }) => (
  <g><line x1={x} y1={y} x2={x} y2={y - 34} stroke={INK} strokeWidth={2.5} /><path d={`M${x},${y - 34} q10,${-3 + Math.sin(t * 5) * 3} 22,0 v12 q-11,3 -22,0 z`} fill={color} stroke={INK} strokeWidth={1.8} /></g>
);
const Dome: React.FC<{ x: number; y: number; r: number; color?: string }> = ({ x, y, r, color = LEAD }) => (
  <g><path d={`M${x - r},${y} Q${x - r},${y - r * 1.2} ${x},${y - r * 1.2} Q${x + r},${y - r * 1.2} ${x + r},${y} Z`} fill={color} stroke={INK} strokeWidth={2.5} /><line x1={x} y1={y - r * 1.2} x2={x} y2={y - r * 1.2 - 10} stroke={INK} strokeWidth={2.5} /><circle cx={x} cy={y - r * 1.2 - 12} r={2.5} fill="#c9a227" stroke={INK} /></g>
);
const Minaret: React.FC<{ x: number; h: number }> = ({ x, h }) => (
  <g><rect x={x - 4} y={-h} width={8} height={h} fill={STONE} stroke={INK} strokeWidth={2.2} /><rect x={x - 7} y={-h * 0.72} width={14} height={4} fill={STONE} stroke={INK} strokeWidth={1.8} /><path d={`M${x - 5},${-h} L${x},${-h - 18} L${x + 5},${-h} Z`} fill={LEAD} stroke={INK} strokeWidth={2} /></g>
);
const Wall: React.FC<{ x1: number; x2: number; h: number; moorish?: boolean }> = ({ x1, x2, h, moorish }) => (
  <g><rect x={x1} y={-h} width={x2 - x1} height={h} fill={STONE} stroke={INK} strokeWidth={2.8} />
    {Array.from({ length: Math.floor((x2 - x1) / 18) }, (_, i) => <line key={i} x1={x1 + 9 + i * 18} y1={-h + 10} x2={x1 + 9 + i * 18} y2={-h + 18} stroke={INK} strokeWidth={1} opacity={0.5} />)}
    <Merlons x={x1} y={-h} w={x2 - x1} n={Math.round((x2 - x1) / 14)} moorish={moorish} /></g>
);
const Gate: React.FC<{ x: number; h: number; horseshoe?: boolean }> = ({ x, h, horseshoe }) => horseshoe
  ? <path d={`M${x - 12},0 L${x - 12},${-h * 0.55} A13,14 0 1,1 ${x + 12},${-h * 0.55} L${x + 12},0 Z`} fill={INK} />
  : <path d={`M${x - 11},0 L${x - 11},${-h * 0.5} Q${x},${-h * 0.75} ${x + 11},${-h * 0.5} L${x + 11},0 Z`} fill={INK} />;

export const Castle: React.FC<{ kind: CastleKind; x: number; y: number; s?: number; t: number; damage?: number; flag?: string; opacity?: number }> = ({ kind, x, y, s = 1, t, damage = 0, flag, opacity = 1 }) => {
  const d = damage;
  const body = (() => {
    switch (kind) {
      case 'theodosian':
        return <g>
          <Wall x1={-150} x2={150} h={46} />
          <Gate x={0} h={46} />
          {[-140, -70, 70, 140].map((tx, i) => <Tower key={tx} x={tx} w={30} h={74} drop={i === 1 || i === 2 ? d * 46 : 0} tilt={i === 1 ? -d * 22 : i === 2 ? d * 18 : 0} />)}
          {d > 0.2 ? <path d="M-60,-46 l12,10 l10,-14 l14,16 l10,-8 l14,12 l12,-10 l14,10 l12,-12 l10,6 L60,0 L-60,0 Z" fill={SHADE} stroke={INK} strokeWidth={2} opacity={Math.min(1, (d - 0.2) * 2)} /> : null}
          {flag ? <Flag x={140} y={-74 - (0)} color={flag} t={t} /> : null}
        </g>;
      case 'ottomanPalace':
        return <g><Wall x1={-110} x2={110} h={34} /><Gate x={0} h={34} /><rect x={-60} y={-70} width={120} height={36} fill={STONE} stroke={INK} strokeWidth={2.8} />
          <Dome x={0} y={-70} r={42} /><Dome x={-46} y={-70} r={16} /><Dome x={46} y={-70} r={16} /><Minaret x={-88} h={130} /><Minaret x={88} h={130} />{flag ? <Flag x={0} y={-130} color={flag} t={t} /> : null}</g>;
      case 'fezPalace':
        return <g><Wall x1={-120} x2={120} h={44} moorish /><Tower x={-110} w={34} h={78} moorish /><Tower x={110} w={34} h={78} moorish />
          <rect x={-34} y={-70} width={68} height={70} fill={STONE} stroke={INK} strokeWidth={2.8} /><path d="M-40,-70 L0,-92 L40,-70 Z" fill={ROOF_GREEN} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
          <Gate x={0} h={70} horseshoe /><path d="M-28,-54 h56" stroke={ROOF_GREEN} strokeWidth={4} /><Minaret x={64} h={112} />{flag ? <Flag x={-110} y={-78} color={flag} t={t} /> : null}</g>;
      case 'europeCastle':
        return <g><Wall x1={-110} x2={110} h={40} /><Gate x={0} h={40} /><Tower x={-100} w={30} h={84} roof="cone" /><Tower x={100} w={30} h={84} roof="cone" />
          <rect x={-22} y={-110} width={44} height={70} fill={STONE} stroke={INK} strokeWidth={2.8} /><path d="M-24,-110 L0,-176 L24,-110 Z" fill={ROOF_RED} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
          {flag ? <Flag x={100} y={-114} color={flag} t={t} /> : null}</g>;
      case 'citadel':
        return <g><Wall x1={-120} x2={120} h={40} /><Tower x={-112} w={32} h={64} /><Tower x={112} w={32} h={64} /><rect x={-50} y={-76} width={100} height={36} fill={STONE} stroke={INK} strokeWidth={2.8} />
          <Dome x={0} y={-76} r={34} /><Minaret x={-62} h={140} /><Minaret x={62} h={140} /><Gate x={0} h={40} />{flag ? <Flag x={-112} y={-64} color={flag} t={t} /> : null}</g>;
      case 'kasbah':
        return <g>{[[-90, 40], [-60, 64], [-30, 50], [0, 82], [30, 58], [60, 70], [90, 44]].map(([hx, hh]) => <g key={hx}><rect x={hx! - 16} y={-hh!} width={32} height={hh!} fill="#f6f0e0" stroke={INK} strokeWidth={2.4} /><rect x={hx! - 4} y={-hh! + 12} width={8} height={9} fill={INK} /></g>)}
          <Tower x={0} w={40} h={104} moorish /><Wall x1={-120} x2={120} h={22} moorish />{flag ? <Flag x={0} y={-104} color={flag} t={t} /> : null}</g>;
      case 'roundCity':
        return <g><ellipse cx={0} cy={-6} rx={130} ry={26} fill={SHADE} stroke={INK} strokeWidth={2.5} /><Wall x1={-120} x2={120} h={36} /><Gate x={0} h={36} />{[-120, -60, 60, 120].map((tx) => <Tower key={tx} x={tx} w={24} h={52} roof="dome" roofColor={LEAD} />)}
          <Dome x={0} y={-36} r={30} color="#3f7f8f" />{flag ? <Flag x={120} y={-52} color={flag} t={t} /> : null}</g>;
      case 'roman':
        return <g><path d="M-110,-96 L0,-140 L110,-96 Z" fill={STONE} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" /><rect x={-110} y={-100} width={220} height={10} fill={STONE} stroke={INK} strokeWidth={2.4} />
          {[-90, -54, -18, 18, 54, 90].map((cx) => <g key={cx}><rect x={cx - 7} y={-90} width={14} height={80} fill={STONE} stroke={INK} strokeWidth={2.4} /><path d={`M${cx - 3},-86 v72`} stroke={INK} strokeWidth={1} opacity={0.5} /></g>)}
          <rect x={-120} y={-10} width={240} height={10} fill={SHADE} stroke={INK} strokeWidth={2.4} />{flag ? <Flag x={0} y={-140} color={flag} t={t} /> : null}</g>;
      case 'longhouse':
        return <g><path d="M-90,0 L-96,-40 Q0,-70 96,-40 L90,0 Z" fill="#8a5a35" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" /><path d="M-96,-40 Q0,-86 96,-40" fill="none" stroke="#6d8f4a" strokeWidth={10} /><rect x={-10} y={-26} width={20} height={26} fill={INK} />{[-60, -30, 30, 60].map((px) => <path key={px} d={`M${px},-6 v-26`} stroke={INK} strokeWidth={1.4} opacity={0.6} />)}{flag ? <Flag x={80} y={-44} color={flag} t={t} /> : null}</g>;
      case 'stockade':
        return <g>{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-84 + i * 12},0 L${-84 + i * 12},${-44 - (i % 3) * 4} L${-78 + i * 12},${-52 - (i % 3) * 4} L${-72 + i * 12},${-44 - (i % 3) * 4} L${-72 + i * 12},0 Z`} fill="#9a6a3a" stroke={INK} strokeWidth={2} />)}
          <rect x={-100} y={-74} width={30} height={74} fill="#9a6a3a" stroke={INK} strokeWidth={2.6} /><path d="M-104,-74 L-85,-96 L-66,-74 Z" fill="#6b4226" stroke={INK} strokeWidth={2.4} /><Gate x={0} h={44} />{flag ? <Flag x={-85} y={-96} color={flag} t={t} /> : null}</g>;
      case 'townhall':
        return <g><rect x={-90} y={-60} width={180} height={60} fill="#b5563a" stroke={INK} strokeWidth={2.8} />{[-66, -38, 38, 66].map((wx) => <rect key={wx} x={wx - 7} y={-48} width={14} height={20} fill={STONE} stroke={INK} strokeWidth={1.8} />)}
          <path d="M-96,-60 L0,-92 L96,-60 Z" fill="#4a4a4a" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" /><rect x={-14} y={-130} width={28} height={40} fill={STONE} stroke={INK} strokeWidth={2.4} /><path d="M-16,-130 L0,-170 L16,-130 Z" fill="#4a4a4a" stroke={INK} strokeWidth={2.4} /><Gate x={0} h={40} />{flag ? <Flag x={0} y={-170} color={flag} t={t} /> : null}</g>;
      case 'palace':
        return <g><rect x={-130} y={-70} width={260} height={70} fill={STONE} stroke={INK} strokeWidth={2.8} />{[-110, -80, -50, 50, 80, 110].map((wx) => <rect key={wx} x={wx - 8} y={-58} width={16} height={34} fill="#9ab0c0" stroke={INK} strokeWidth={1.8} />)}
          <rect x={-40} y={-100} width={80} height={100} fill={STONE} stroke={INK} strokeWidth={2.8} /><path d="M-46,-100 L0,-126 L46,-100 Z" fill={LEAD} stroke={INK} strokeWidth={2.4} /><path d="M-136,-70 h272" stroke={LEAD} strokeWidth={6} /><Gate x={0} h={60} />{flag ? <Flag x={0} y={-126} color={flag} t={t} /> : null}</g>;
      case 'fort':
      default:
        return <g><Wall x1={-70} x2={70} h={40} /><Tower x={-62} w={28} h={66} /><Tower x={62} w={28} h={66} /><Gate x={0} h={40} />{flag ? <Flag x={62} y={-66} color={flag} t={t} /> : null}</g>;
    }
  })();
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={opacity}><ellipse cx={0} cy={2} rx={kind === 'theodosian' ? 170 : 130} ry={10} fill="rgba(42,29,16,0.18)" />{body}</g>;
};
