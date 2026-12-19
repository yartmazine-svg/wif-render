/** v2.2 mock-up: "chibi" soldier — big round head with an expressive face, small bean body, period helmet and rifle.
 *  Local units: feet at (0,0), height ~120, facing right (face=-1 mirrors). Our own drawing; technique only. */
import React from 'react';

export type ChibiKit = 'gi' | 'stahlhelm' | 'tommy' | 'officer' | 'morion' | 'knight' | 'janissary' | 'turban' | 'crown' | 'beret' | 'sailor' | 'native' | 'pilgrim' | 'tricorn';
export type ChibiMood = 'calm' | 'angry' | 'scared' | 'happy';
export interface ChibiProps { x: number; y: number; s?: number; face?: 1 | -1; kit: ChibiKit; color: string; mood?: ChibiMood; pose?: 'stand' | 'walk' | 'shoot'; t: number; seed?: number; armed?: boolean; beard?: boolean }

const INK = '#2a1d10', SKIN = '#f2d2ad', WHITE = '#fbf6ea';

export const Chibi: React.FC<ChibiProps> = ({ x, y, s = 1, face = 1, kit, color, mood = 'calm', pose = 'stand', t, seed = 0, armed = true, beard }) => {
  const ph = t * (pose === 'walk' ? 2.2 : 1) * Math.PI * 2 + seed * 1.7;
  const step = pose === 'walk' ? Math.sin(ph) : 0; const bob = pose === 'walk' ? Math.abs(Math.cos(ph)) * 3 : Math.sin(t * 2 + seed) * 1.2;
  const blink = ((t + seed * 0.53) % 3.1) < 0.11;
  const fire = pose === 'shoot' && ((t + seed * 0.41) % 1.4) < 0.1;
  const helm = kit === 'stahlhelm' ? '#5b5f5a' : kit === 'gi' ? '#5d6a3a' : kit === 'tommy' ? '#6a6a3c' : color;
  const rifleA = pose === 'shoot' ? -4 : -38;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * face},${s})`}>
      <ellipse cx={0} cy={bob + 1} rx={30} ry={6} fill="#000" opacity={0.2} />
      {/* legs + boots */}
      <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
        <rect x={-15 + step * 5} y={-22} width={12} height={20} rx={4} fill={color} />
        <rect x={3 - step * 5} y={-22} width={12} height={20} rx={4} fill={color} />
        <rect x={-18 + step * 5} y={-6} width={17} height={8} rx={4} fill="#3a2a1c" />
        <rect x={1 - step * 5} y={-6} width={17} height={8} rx={4} fill="#3a2a1c" />
      </g>
      {/* body */}
      <path d="M-22,-20 Q-26,-58 0,-60 Q26,-58 22,-20 Q0,-12 -22,-20 Z" fill={color} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M-21,-30 Q0,-24 21,-30" fill="none" stroke="#3a2a1c" strokeWidth={5} />
      <circle cx={0} cy={-44} r={2.4} fill={INK} /><circle cx={0} cy={-37} r={2.4} fill={INK} />
      {/* rifle + arm */}{armed ? <>
      <g transform={`translate(8,-40) rotate(${rifleA})`}>
        <rect x={-10} y={-4} width={56} height={6} rx={2} fill="#2f2f2f" stroke={INK} strokeWidth={2} />
        <path d="M-22,-5 L-6,-6 L-4,5 L-24,8 Z" fill="#7a4e2a" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        {fire ? <g><circle cx={54} cy={-1} r={11} fill="#ffd35a" /><circle cx={54} cy={-1} r={6} fill="#fff6d0" /></g> : null}
      </g>
      <path d="M-14,-50 Q2,-38 14,-40" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M-14,-50 Q2,-38 14,-40" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={15} cy={-40} r={5} fill={SKIN} stroke={INK} strokeWidth={2.5} /></> : <><path d="M-14,-50 Q-20,-36 -18,-28" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M-14,-50 Q-20,-36 -18,-28" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" /><path d="M14,-50 Q20,-36 18,-28" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M14,-50 Q20,-36 18,-28" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" /></>}
      {/* head */}
      <circle cx={0} cy={-90} r={31} fill={SKIN} stroke={INK} strokeWidth={3.5} />
      {/* face (looks to the right) */}
      <g transform="translate(6,-86)">
        {blink ? <g stroke={INK} strokeWidth={3} strokeLinecap="round"><path d="M-14,0 h9" /><path d="M5,0 h9" /></g> : (
          <g>
            <ellipse cx={-9} cy={0} rx={mood === 'scared' ? 6 : 5} ry={mood === 'scared' ? 8 : 7} fill={INK} /><ellipse cx={10} cy={0} rx={mood === 'scared' ? 6 : 5} ry={mood === 'scared' ? 8 : 7} fill={INK} />
            <circle cx={-10.5} cy={-2.5} r={1.8} fill={WHITE} /><circle cx={8.5} cy={-2.5} r={1.8} fill={WHITE} />
          </g>
        )}
        {mood === 'angry' ? <g stroke={INK} strokeWidth={3.5} strokeLinecap="round"><path d="M-17,-13 L-4,-8" /><path d="M17,-13 L4,-8" /></g> : null}
        {mood === 'scared' ? <g stroke={INK} strokeWidth={3} strokeLinecap="round"><path d="M-16,-10 L-4,-14" /><path d="M16,-10 L4,-14" /></g> : null}
        <ellipse cx={-17} cy={9} rx={5} ry={3} fill="#e88f7a" opacity={0.5} /><ellipse cx={19} cy={9} rx={5} ry={3} fill="#e88f7a" opacity={0.5} />
        {mood === 'happy' ? <path d="M-6,10 Q1,19 8,10 Z" fill={INK} /> : mood === 'scared' ? <ellipse cx={1} cy={13} rx={4} ry={5} fill={INK} /> : mood === 'angry' ? <path d="M-6,15 Q1,9 8,15" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" /> : <path d="M-5,12 Q1,16 7,12" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
      </g>
      {beard ? <path d="M-24,-78 Q-20,-52 0,-50 Q22,-52 26,-78 Q14,-66 0,-70 Q-12,-66 -24,-78 Z" fill="#4a3220" stroke={INK} strokeWidth={2.5} /> : null}
      {/* helmet / headgear */}
      <Head kit={kit} helm={helm} color={color} t={t} />
    </g>
  );
};

/** Headgear per kit (head circle centre (0,-90), r 31). 16th-century kits added 2026-12-18 for the Spanish Empire film. */
const Head: React.FC<{ kit: ChibiKit; helm: string; color: string; t: number }> = ({ kit, helm, color, t }) => {
  const steel = '#b8bcc0'; const sw = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: 'round' as const };
  switch (kit) {
    case 'stahlhelm': return <path d="M-34,-92 Q-34,-128 0,-128 Q34,-128 34,-92 L40,-84 L28,-86 L26,-94 L-26,-94 L-28,-86 L-40,-84 Z" fill={helm} {...sw} />;
    case 'officer': return <g><path d="M-30,-104 Q0,-128 30,-104 L30,-98 L-30,-98 Z" fill={color} {...sw} /><rect x={-34} y={-100} width={68} height={7} rx={3} fill="#2a2a2a" stroke={INK} strokeWidth={2.5} /><circle cx={0} cy={-110} r={4} fill="#e0a13a" stroke={INK} strokeWidth={1.5} /></g>;
    case 'morion': // Spanish morion: steel bowl, tall comb, brim curving up front and back
      return <g><path d="M-46,-98 Q-40,-92 -28,-98 Q0,-104 28,-98 Q40,-92 46,-98 Q40,-104 30,-104 Q30,-128 0,-130 Q-30,-128 -30,-104 Q-40,-104 -46,-98 Z" fill={steel} {...sw} />
        <path d="M-18,-126 Q0,-150 18,-126 Z" fill={steel} {...sw} /><path d="M-22,-110 Q0,-116 22,-110" fill="none" stroke="#e6e8ea" strokeWidth={3} />
        <path d="M14,-128 q8,-10 2,-20" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" /></g>;
    case 'knight': // French gendarme: rounded armet, visor up, big plume
      return <g><path d={`M10,-122 q${10 + Math.sin(t * 3) * 3},-26 -6,-38 q-4,14 -16,22 Z`} fill={color} stroke={INK} strokeWidth={2.5} />
        <path d="M-34,-86 Q-36,-128 0,-128 Q34,-128 34,-100 L34,-96 L-34,-96 Z" fill={steel} {...sw} /><path d="M-34,-100 H34" stroke={INK} strokeWidth={3} /></g>;
    case 'janissary': // white börk folding back + gold band
      return <g><path d="M-26,-104 Q-24,-140 -2,-142 Q20,-140 30,-122 Q44,-96 56,-80 Q40,-84 26,-100 Z" fill="#f5efe0" {...sw} transform="scale(-1,1)" /><rect x={-30} y={-110} width={60} height={12} rx={5} fill="#d9a033" {...sw} /><path d="M4,-140 q6,-18 -6,-28" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" /></g>;
    case 'turban': // Moroccan / Ottoman turban with a colour band
      return <g><path d="M-34,-98 Q-38,-134 0,-136 Q38,-134 34,-98 Q0,-108 -34,-98 Z" fill="#f5efe0" {...sw} /><path d="M-32,-110 Q0,-124 32,-110 M-26,-124 Q0,-134 28,-122" fill="none" stroke="#c9bfa6" strokeWidth={3} /><path d="M-34,-102 Q0,-112 34,-102" fill="none" stroke={color} strokeWidth={6} /><circle cx={0} cy={-120} r={5} fill={color} stroke={INK} strokeWidth={2} /></g>;
    case 'crown':
      return <g><path d="M-28,-104 L-30,-132 L-15,-116 L0,-138 L15,-116 L30,-132 L28,-104 Z" fill="#e0a13a" {...sw} /><rect x={-30} y={-108} width={60} height={9} rx={3} fill="#c58a25" stroke={INK} strokeWidth={2.5} /><circle cx={0} cy={-104} r={3.5} fill="#b0222f" /><circle cx={-16} cy={-104} r={3} fill="#24508f" /><circle cx={16} cy={-104} r={3} fill="#24508f" /></g>;
    case 'beret': // Renaissance flat cap with a feather (Landsknecht / Dutch rebels)
      return <g><ellipse cx={2} cy={-112} rx={40} ry={14} fill={color} {...sw} transform="rotate(-8 2 -112)" /><path d="M-20,-118 q30,-44 54,-34" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M-20,-118 q30,-44 54,-34" fill="none" stroke="#f5efe0" strokeWidth={4.5} strokeLinecap="round" /></g>;
    case 'pilgrim': // 17th-c. capotain: tall black hat with a buckle band
      return <g><path d="M-46,-100 Q0,-112 46,-100 Q0,-92 -46,-100 Z" fill="#1f1f1f" {...sw} /><path d="M-24,-104 L-20,-146 Q0,-150 20,-146 L24,-104 Z" fill="#1f1f1f" {...sw} /><rect x={-23} y={-118} width={46} height={9} fill="#3a2a1c" /><rect x={-7} y={-120} width={14} height={13} fill="none" stroke="#d9a033" strokeWidth={3} /></g>;
    case 'tricorn': // 18th-c. tricorn with braid
      return <g><path d="M-44,-100 Q-30,-132 0,-126 Q30,-132 44,-100 Q22,-110 0,-104 Q-22,-110 -44,-100 Z" fill="#1f1f1f" {...sw} /><path d="M-40,-102 Q-22,-112 0,-106 Q22,-112 40,-102" fill="none" stroke={color === '#1f1f1f' ? '#d9a033' : '#f5efe0'} strokeWidth={3} /></g>;
    case 'sailor': // Elizabethan seaman: soft cap
      return <g><path d="M-32,-100 Q-30,-130 4,-130 Q34,-128 34,-102 Q0,-110 -32,-100 Z" fill={color} {...sw} /><path d="M-34,-100 Q0,-110 36,-100" fill="none" stroke="#f5efe0" strokeWidth={4} /></g>;
    case 'native': // feather headband
      return <g>{[-18, -6, 6, 18].map((dx, i) => <path key={i} d={`M${dx},-112 q${dx / 3},-28 ${dx / 2 + 2},-38 q4,18 ${-dx / 3 + 3},38 Z`} fill={['#2f7a4a', '#d9a033', '#b0222f', '#24508f'][i]} stroke={INK} strokeWidth={2} />)}<path d="M-31,-104 Q0,-114 31,-104" fill="none" stroke={INK} strokeWidth={8} /><path d="M-31,-104 Q0,-114 31,-104" fill="none" stroke="#d9a033" strokeWidth={4.5} /></g>;
    default: return <g><path d="M-33,-96 Q-33,-130 0,-130 Q33,-130 33,-96 Z" fill={helm} {...sw} /><path d="M-38,-96 H38" stroke={INK} strokeWidth={6} strokeLinecap="round" /><path d="M-38,-96 H38" stroke={helm} strokeWidth={2.5} strokeLinecap="round" />
      {kit === 'gi' ? <path d="M-24,-108 L-8,-124 M-12,-104 L8,-126 M2,-102 L22,-120 M-26,-118 L20,-104" stroke="#3d4626" strokeWidth={1.6} opacity={0.8} /> : null}</g>;
  }
};
