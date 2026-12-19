/**
 * Costumed stick figures for the history-map style ("pro stick men").
 * Local units: feet at (0,0), full height ~100, facing right (face=-1 mirrors). Ink + paper look.
 * v2: faces with moods (angry/scared/happy/calm/dead), hands + boots, ground shadow, idle breathing, per-figure tempo, swaying crests.
 */
import React from 'react';

export type Kit = 'janissary' | 'sipahi' | 'sultan' | 'byzantine' | 'knight' | 'mamluk' | 'saadian' | 'corsair' | 'safavid' | 'chief' | 'civilian'
  | 'tricorn' | 'militia' | 'mitre' | 'native' | 'king' | 'shako' | 'bicorne' | 'bearskin' | 'arab' | 'persian' | 'helm' | 'monk' | 'legion' | 'punic' | 'numidian'
  // v2.1 (US batch): Civil War kepi, slouch/frontier hat, coonskin cap, sailor's round hat, WWII US M1 and German helmets, top hat, fur papakha
  | 'kepi' | 'slouch' | 'coonskin' | 'sailor' | 'gi' | 'stahlhelm' | 'tophat' | 'papakha';
export type Weapon = 'spear' | 'sword' | 'kilij' | 'musket' | 'bow' | 'banner' | 'axe' | 'none';
export type Pose = 'stand' | 'walk' | 'run' | 'attack' | 'shoot' | 'fall' | 'dead' | 'cheer' | 'ride' | 'point';
export type Shield = 'round' | 'kite' | 'scutum' | 'none';
export type Beard = 'none' | 'short' | 'long' | 'red' | 'moustache';

export interface FigureProps {
  x: number; y: number; s?: number; face?: 1 | -1; kit: Kit; color: string; weapon?: Weapon; shield?: Shield; beard?: Beard;
  pose?: Pose; t: number; seed?: number; ink?: string; paper?: string; opacity?: number; fallK?: number; accent?: string; bannerColor?: string;
}

const P = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;
const seg = (ox: number, oy: number, a: number, l: number): [number, number] => [ox + Math.sin(a) * l, oy + Math.cos(a) * l];

export const Figure: React.FC<FigureProps> = (p) => {
  const { x, y, s = 1, face = 1, kit, color, weapon = 'none', shield = 'none', beard = 'none', pose = 'stand', t, seed = 0, ink = '#2a1d10', paper = '#f3e6c6', opacity = 1, fallK = 0, accent = '#c9a227' } = p;
  const jit = (((seed * 0.6180339) % 1) + 1) % 1; // 0..1, stable per figure
  const sp = (pose === 'run' ? 2.2 : pose === 'walk' ? 1.5 : pose === 'attack' ? 1.2 : 1) * (0.9 + jit * 0.2);
  const ph = t * sp * Math.PI * 2 + seed * 1.91;
  const sw = Math.sin(ph);
  // --- joint angles (radians, 0 = straight down) ---
  let legF = 0.12, legB = -0.12, kneeF = 0, kneeB = 0, armF = 0.35, armB = -0.25, foreF = 0.5, foreB = 0.2, lean = 0, bob = 0;
  if (pose === 'walk' || pose === 'run') {
    const amp = pose === 'run' ? 0.75 : 0.45;
    legF = sw * amp; legB = -sw * amp;
    kneeF = Math.max(0, -Math.cos(ph)) * (pose === 'run' ? 1.1 : 0.6);
    kneeB = Math.max(0, Math.cos(ph)) * (pose === 'run' ? 1.1 : 0.6);
    armF = -sw * amp * 0.8 + 0.2; armB = sw * amp * 0.8;
    foreF = 0.6; foreB = 0.5;
    lean = pose === 'run' ? 0.18 : 0.05; bob = Math.abs(Math.cos(ph)) * (pose === 'run' ? 5 : 3);
  } else if (pose === 'attack') {
    const c = ((t * 1.3 + seed * 0.37) % 1 + 1) % 1; // wind-up then strike
    const k = c < 0.6 ? c / 0.6 : 1 - (c - 0.6) / 0.4;
    armF = -2.7 * k + 0.9 * (1 - k); foreF = -0.3 * k + 0.4;
    legF = 0.45; legB = -0.35; kneeF = 0.3; lean = 0.12 * (1 - k);
  } else if (pose === 'shoot') {
    armF = 1.45; foreF = 1.55; armB = 1.25; foreB = 1.7; legF = 0.3; legB = -0.25; kneeF = 0.15;
  } else if (pose === 'cheer') {
    armF = Math.PI - 0.35 + Math.sin(ph * 1.6) * 0.25; foreF = Math.PI - 0.1; armB = 0.4; bob = Math.max(0, Math.sin(ph * 1.6)) * 4;
  } else if (pose === 'point') {
    armF = 1.75; foreF = 1.65;
  } else if (pose === 'ride') {
    legF = 1.2; kneeF = -1.3; legB = 1.0; kneeB = -1.25; armF = 0.9; foreF = 1.3;
  } else if (pose === 'stand') {
    const br = Math.sin(t * 1.9 + seed * 2.3); bob = br * 1.1; armF += br * 0.06; armB -= br * 0.05;
  }
  const dead = pose === 'dead' || pose === 'fall';
  const fk = pose === 'dead' ? 1 : pose === 'fall' ? fallK : 0;

  const hipY = -42, shY = -72, headY = -86, hr = 9;
  const thigh = 22, shin = 21, upper = 16, fore = 15;
  const [kFx, kFy] = seg(0, hipY, legF, thigh), [fFx, fFy] = seg(kFx, kFy, legF - kneeF, shin);
  const [kBx, kBy] = seg(0, hipY, legB, thigh), [fBx, fBy] = seg(kBx, kBy, legB - kneeB, shin);
  const [eFx, eFy] = seg(0, shY, armF, upper), [hFx, hFy] = seg(eFx, eFy, foreF, fore);
  const [eBx, eBy] = seg(0, shY, armB, upper), [hBx, hBy] = seg(eBx, eBy, foreB, fore);
  const lw = 5.2;
  const limb = (pts: [number, number][]) => <polyline points={pts.map(([a, b]) => P(a, b)).join(' ')} fill="none" stroke={ink} strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" />;

  // ---------- costume pieces ----------
  const long = kit === 'sultan' || kit === 'janissary' || kit === 'saadian' || kit === 'mamluk' || kit === 'chief' || kit === 'safavid' || kit === 'corsair' || kit === 'arab' || kit === 'monk' || kit === 'king';
  const hem = pose === 'ride' ? -34 : long ? (kit === 'sultan' ? -8 : -22) : -38;
  const flare = pose === 'run' || pose === 'walk' ? sw * 3 : 0;
  const robe = (
    <path d={`M-7,${shY - 2} L7,${shY - 2} L${long ? 15 + flare : 10},${hem} L${long ? -15 + flare : -10},${hem} Z`} fill={color} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
  );
  const sash = <path d={`M-9,${hipY - 3} L9,${hipY - 3} L9.5,${hipY + 3} L-9.5,${hipY + 3} Z`} fill={kit === 'sultan' ? accent : kit === 'knight' ? '#6d6d6d' : '#f3e6c6'} stroke={ink} strokeWidth={2} />;
  const metal = kit === 'knight' || kit === 'byzantine' || kit === 'legion' || kit === 'persian' || kit === 'helm' || kit === 'punic';
  const armour = metal ? (
    <g><path d={`M-8,${shY - 2} L8,${shY - 2} L9,${hipY + 2} L-9,${hipY + 2} Z`} fill={kit === 'knight' || kit === 'persian' || kit === 'helm' ? '#9ea3a8' : kit === 'punic' ? '#efe6d0' : '#b9a46a'} stroke={ink} strokeWidth={2.5} />
      {kit === 'legion' ? <path d={`M-8,${shY + 6} h17 M-8,${shY + 13} h17 M-9,${shY + 20} h18`} stroke={ink} strokeWidth={1.6} /> : null}
      {kit === 'persian' || kit === 'helm' ? <path d={`M-8,${shY + 6} h17 M-8,${shY + 12} h17 M-9,${shY + 18} h18 M-9,${shY + 24} h18`} stroke={ink} strokeWidth={1} strokeDasharray="2 2" /> : null}</g>
  ) : null;
  const belts = kit === 'tricorn' || kit === 'shako' || kit === 'mitre' || kit === 'bearskin' ? (
    <g><path d={`M-7,${shY} L7,${hipY} M7,${shY} L-7,${hipY}`} stroke={paper} strokeWidth={3.4} /><path d={`M-7,${shY} L7,${hipY} M7,${shY} L-7,${hipY}`} stroke={ink} strokeWidth={0.8} /></g>
  ) : null;
  const skirt = metal ? (
    <path d={`M-10,${hipY} L10,${hipY} L13,${hipY + 16} L-13,${hipY + 16} Z`} fill={color} stroke={ink} strokeWidth={2.5} />
  ) : null;

  const hat = (() => {
    const hy = headY;
    switch (kit) {
      case 'janissary': // white börk folding back + spoon plume
        return <g><path d={`M-9,${hy - 4} C-10,${hy - 22} 0,${hy - 30} 7,${hy - 27} C3,${hy - 20} -8,${hy - 16} -22,${hy - 8} L-17,${hy - 2} Z`} fill={paper} stroke={ink} strokeWidth={2.5} strokeLinejoin="round" />
          <rect x={-10} y={hy - 7} width={20} height={5} fill={accent} stroke={ink} strokeWidth={2} /><path d={`M6,${hy - 7} l2,-10`} stroke={ink} strokeWidth={2} /></g>;
      case 'sultan':
        return <g><ellipse cx={0} cy={hy - 12} rx={15} ry={13} fill={paper} stroke={ink} strokeWidth={2.5} /><path d={`M-12,${hy - 10} Q0,${hy - 4} 12,${hy - 10}`} fill="none" stroke={ink} strokeWidth={1.6} />
          <path d={`M-5,${hy - 24} L0,${hy - 31} L5,${hy - 24} Z`} fill={color} stroke={ink} strokeWidth={2} /><path d={`M3,${hy - 22} q8,-14 2,-22`} fill="none" stroke={accent} strokeWidth={3} strokeLinecap="round" /><circle cx={4} cy={hy - 18} r={2.6} fill={accent} stroke={ink} strokeWidth={1.2} /></g>;
      case 'sipahi':
        return <g><ellipse cx={0} cy={hy - 6} rx={11} ry={7} fill={paper} stroke={ink} strokeWidth={2.5} /><path d={`M-6,${hy - 9} L0,${hy - 24} L6,${hy - 9} Z`} fill="#9ea3a8" stroke={ink} strokeWidth={2} /></g>;
      case 'mamluk':
        return <g><ellipse cx={0} cy={hy - 6} rx={12} ry={7} fill={paper} stroke={ink} strokeWidth={2.5} /><path d={`M-7,${hy - 9} Q0,${hy - 26} 7,${hy - 9} Z`} fill={color} stroke={ink} strokeWidth={2} /></g>;
      case 'byzantine':
        return <g><path d={`M-10,${hy - 1} Q-10,${hy - 15} 0,${hy - 15} Q10,${hy - 15} 10,${hy - 1} Z`} fill="#b9a46a" stroke={ink} strokeWidth={2.5} /><path d={`M-12,${hy - 14} Q0,${hy - 30} 10,${hy - 18} Q0,${hy - 22} -12,${hy - 14} Z`} fill={color} stroke={ink} strokeWidth={2} /></g>;
      case 'knight':
        return <g><ellipse cx={0} cy={hy - 5} rx={16} ry={3.5} fill="#9ea3a8" stroke={ink} strokeWidth={2.2} /><path d={`M-9,${hy - 5} Q0,${hy - 22} 9,${hy - 5} Z`} fill="#9ea3a8" stroke={ink} strokeWidth={2.5} /><path d={`M0,${hy - 18} q-6,-8 -14,-6`} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
      case 'saadian': // pointed burnous hood
        return <g><path d={`M-12,${hy + 6} Q-14,${hy - 12} -4,${hy - 22} L2,${hy - 14} Q12,${hy - 8} 11,${hy + 4} Z`} fill={color} stroke={ink} strokeWidth={2.5} strokeLinejoin="round" /><ellipse cx={1} cy={hy - 9} rx={10} ry={5} fill={paper} stroke={ink} strokeWidth={2} /></g>;
      case 'corsair':
        return <g><ellipse cx={0} cy={hy - 8} rx={12} ry={8} fill="#b0222f" stroke={ink} strokeWidth={2.5} /><path d={`M-12,${hy - 6} q-6,6 -4,12`} stroke="#b0222f" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
      case 'safavid': // tall red qizilbash cap
        return <g><rect x={-5} y={hy - 30} width={10} height={22} rx={3} fill="#b0222f" stroke={ink} strokeWidth={2.2} /><ellipse cx={0} cy={hy - 8} rx={12} ry={6} fill={paper} stroke={ink} strokeWidth={2.2} /></g>;
      case 'chief':
        return <g><ellipse cx={0} cy={hy - 8} rx={12} ry={8} fill={paper} stroke={ink} strokeWidth={2.5} /><path d={`M-12,${hy - 6} Q0,${hy - 2} 12,${hy - 6}`} fill="none" stroke={color} strokeWidth={3} /></g>;
      case 'tricorn':
        return <g><path d={`M-15,${hy - 5} Q-6,${hy - 22} 0,${hy - 14} Q6,${hy - 22} 15,${hy - 5} Q0,${hy - 9} -15,${hy - 5} Z`} fill={ink} stroke={ink} strokeWidth={2} strokeLinejoin="round" /><circle cx={6} cy={hy - 10} r={2.4} fill={paper} /></g>;
      case 'militia':
        return <g><ellipse cx={0} cy={hy - 6} rx={16} ry={3.5} fill="#6b4a2a" stroke={ink} strokeWidth={2} /><path d={`M-8,${hy - 6} L-7,${hy - 18} L7,${hy - 18} L8,${hy - 6} Z`} fill="#6b4a2a" stroke={ink} strokeWidth={2} /></g>;
      case 'mitre':
        return <g><path d={`M-9,${hy - 4} L-3,${hy - 34} Q3,${hy - 38} 7,${hy - 30} L9,${hy - 4} Z`} fill="#c9a227" stroke={ink} strokeWidth={2.4} strokeLinejoin="round" /><path d={`M-9,${hy - 8} h18`} stroke={color} strokeWidth={3} /></g>;
      case 'native':
        return <g><path d={`M-9,${hy - 5} h18`} stroke={color} strokeWidth={3.5} /><path d={`M-4,${hy - 6} q-6,-16 -2,-26 q4,10 2,26 Z`} fill={paper} stroke={ink} strokeWidth={1.8} /><path d={`M-12,${hy + 2} q-2,10 2,16`} stroke={ink} strokeWidth={3} fill="none" /></g>;
      case 'king':
        return <path d={`M-10,${hy - 6} L-10,${hy - 20} L-5,${hy - 13} L0,${hy - 23} L5,${hy - 13} L10,${hy - 20} L10,${hy - 6} Z`} fill="#e0b13a" stroke={ink} strokeWidth={2.2} strokeLinejoin="round" />;
      case 'shako':
        return <g><rect x={-8} y={hy - 28} width={16} height={22} fill={ink} /><rect x={-9} y={hy - 9} width={18} height={4} fill={ink} /><path d={`M0,${hy - 28} q-2,-8 2,-14 q3,7 -2,14`} fill={color} stroke={ink} strokeWidth={1.5} /><circle cx={0} cy={hy - 20} r={2.5} fill="#e0b13a" /></g>;
      case 'bicorne':
        return <g><path d={`M-18,${hy - 6} Q-8,${hy - 28} 0,${hy - 24} Q8,${hy - 28} 18,${hy - 6} Q0,${hy - 12} -18,${hy - 6} Z`} fill={ink} /><circle cx={0} cy={hy - 15} r={3} fill="#3a5fa8" stroke={paper} strokeWidth={1.2} /></g>;
      case 'bearskin':
        return <ellipse cx={0} cy={hy - 18} rx={11} ry={19} fill={ink} />;
      case 'arab':
        return <g><path d={`M-10,${hy - 2} Q-12,${hy - 16} 0,${hy - 17} Q12,${hy - 16} 10,${hy - 2} Z`} fill={paper} stroke={ink} strokeWidth={2.4} /><path d={`M-9,${hy - 6} q-8,14 -6,28`} stroke={paper} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M-9,${hy - 6} q-8,14 -6,28`} stroke={ink} strokeWidth={1.2} fill="none" /><path d={`M-10,${hy - 9} h20`} stroke={color} strokeWidth={2.6} /></g>;
      case 'persian':
        return <g><path d={`M-10,${hy - 2} Q-10,${hy - 20} 0,${hy - 22} Q10,${hy - 20} 10,${hy - 2} Z`} fill="#9ea3a8" stroke={ink} strokeWidth={2.4} /><path d={`M-11,${hy - 2} L-11,${hy + 8} M11,${hy - 2} L11,${hy + 8}`} stroke="#9ea3a8" strokeWidth={4} /><circle cx={0} cy={hy - 24} r={3} fill={color} stroke={ink} strokeWidth={1.2} /></g>;
      case 'helm':
        return <g><path d={`M-10,${hy - 2} L0,${hy - 24} L10,${hy - 2} Z`} fill="#9ea3a8" stroke={ink} strokeWidth={2.4} strokeLinejoin="round" /><path d={`M6,${hy - 3} L6,${hy + 5}`} stroke={ink} strokeWidth={2.6} /></g>;
      case 'monk':
        return <path d={`M-12,${hy + 6} Q-14,${hy - 16} 0,${hy - 17} Q12,${hy - 14} 11,${hy - 2} L6,${hy - 8} Q0,${hy - 10} -4,${hy - 4} Z`} fill={color} stroke={ink} strokeWidth={2.4} strokeLinejoin="round" />;
      case 'legion':
        return <g><path d={`M-10,${hy - 1} Q-10,${hy - 17} 0,${hy - 17} Q10,${hy - 17} 10,${hy - 1} Z`} fill="#c9a24a" stroke={ink} strokeWidth={2.4} /><path d={`M-12,${hy - 16} Q0,${hy - 30} 12,${hy - 16} Z`} fill="#b0222f" stroke={ink} strokeWidth={1.8} /><path d={`M7,${hy - 3} L7,${hy + 7}`} stroke="#c9a24a" strokeWidth={3} /></g>;
      case 'punic':
        return <g><path d={`M-10,${hy - 1} Q-10,${hy - 18} 0,${hy - 18} Q10,${hy - 18} 10,${hy - 1} Z`} fill="#c9a24a" stroke={ink} strokeWidth={2.4} /><path d={`M0,${hy - 18} q-10,-12 -20,-6`} stroke={color} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
      case 'numidian':
        return <g><path d={`M-9,${hy - 3} Q-10,${hy - 14} 0,${hy - 13} Q10,${hy - 14} 9,${hy - 3} Z`} fill="#3a2410" /><path d={`M-9,${hy - 4} h18`} stroke={color} strokeWidth={2.5} /></g>;
      case 'kepi': // flat-topped forward-tilted cap; crown in the side colour
        return <g><path d={`M-9,${hy - 4} L-7,${hy - 20} L9,${hy - 17} L9,${hy - 4} Z`} fill={color} stroke={ink} strokeWidth={2.3} strokeLinejoin="round" /><path d={`M6,${hy - 4} L17,${hy - 2}`} stroke={ink} strokeWidth={3.4} strokeLinecap="round" /><path d={`M-9,${hy - 7} h18`} stroke={ink} strokeWidth={1.4} /></g>;
      case 'slouch': // wide floppy brim
        return <g><path d={`M-20,${hy - 4} Q0,${hy - 12} 20,${hy - 5} Q0,${hy - 1} -20,${hy - 4} Z`} fill={color === '#f3e6c6' ? '#7a5532' : '#7a5532'} stroke={ink} strokeWidth={2} /><path d={`M-9,${hy - 7} Q-8,${hy - 21} 0,${hy - 21} Q8,${hy - 21} 9,${hy - 7} Z`} fill="#7a5532" stroke={ink} strokeWidth={2.2} /><path d={`M-9,${hy - 10} h18`} stroke={color} strokeWidth={2.4} /></g>;
      case 'coonskin': // fur cap with a striped tail
        return <g><path d={`M-10,${hy - 2} Q-11,${hy - 19} 0,${hy - 19} Q11,${hy - 19} 10,${hy - 2} Z`} fill="#8a6238" stroke={ink} strokeWidth={2.3} /><path d={`M-10,${hy - 6} q-6,10 -4,22`} stroke="#8a6238" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M-14,${hy + 2} l3,2 M-15,${hy + 9} l3,2`} stroke={ink} strokeWidth={2.4} /></g>;
      case 'sailor': // round low hat with ribbon
        return <g><ellipse cx={0} cy={hy - 6} rx={14} ry={4} fill={ink} /><path d={`M-9,${hy - 6} L-8,${hy - 15} L8,${hy - 15} L9,${hy - 6} Z`} fill={ink} /><path d={`M-9,${hy - 8} h18`} stroke={paper} strokeWidth={1.4} /><path d={`M-10,${hy - 6} q-5,5 -3,10`} stroke={ink} strokeWidth={2} fill="none" /></g>;
      case 'gi': // US M1 helmet with netting
        return <g><path d={`M-14,${hy - 3} Q-13,${hy - 22} 0,${hy - 22} Q13,${hy - 22} 14,${hy - 3} Q0,${hy - 6} -14,${hy - 3} Z`} fill="#5b6b3a" stroke={ink} strokeWidth={2.4} /><path d={`M-10,${hy - 14} l20,0 M-8,${hy - 18} l16,0 M-6,${hy - 10} l4,-11 M2,${hy - 10} l4,-11`} stroke={ink} strokeWidth={0.9} opacity={0.6} /><path d={`M9,${hy - 3} L8,${hy + 8}`} stroke={ink} strokeWidth={1.6} /></g>;
      case 'stahlhelm': // German coal-scuttle helmet
        return <g><path d={`M-12,${hy + 2} L-12,${hy - 8} Q-11,${hy - 22} 0,${hy - 22} Q11,${hy - 22} 12,${hy - 8} L14,${hy - 4} L10,${hy - 4} L10,${hy + 4} Z`} fill="#59605a" stroke={ink} strokeWidth={2.4} strokeLinejoin="round" /></g>;
      case 'tophat':
        return <g><rect x={-15} y={hy - 9} width={30} height={4} rx={2} fill={ink} /><rect x={-9} y={hy - 34} width={18} height={26} fill={ink} /><path d={`M-9,${hy - 13} h18`} stroke={paper} strokeWidth={1.2} opacity={0.6} /></g>;
      case 'papakha': // tall fur hat (Russian)
        return <g><path d={`M-11,${hy - 3} L-10,${hy - 22} Q0,${hy - 26} 10,${hy - 22} L11,${hy - 3} Z`} fill="#4a3a2a" stroke={ink} strokeWidth={2.3} /><path d={`M-10,${hy - 9} q5,-3 10,0 t10,0 M-10,${hy - 16} q5,-3 10,0 t10,0`} stroke={paper} strokeWidth={1} opacity={0.4} fill="none" /></g>;
      default:
        return null;
    }
  })();

  const beardEl = beard === 'none' ? null : beard === 'moustache'
    ? <path d={`M2,${headY + 3} q5,3 10,-1`} stroke={ink} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    : <path d={`M-3,${headY + 4} Q-1,${headY + (beard === 'long' ? 21 : 14)} 5,${headY + (beard === 'long' ? 20 : 13)} Q10,${headY + 10} 9,${headY + 3} Q3,${headY + 7} -3,${headY + 4} Z`} fill={beard === 'red' ? '#b4471c' : '#5a3a1c'} stroke={ink} strokeWidth={1.5} />;

  // ---------- face (drawn over the hat so moods read at map scale) ----------
  const mood = pose === 'dead' || (pose === 'fall' && fallK > 0.6) ? 'dead' : pose === 'attack' || pose === 'shoot' ? 'angry' : pose === 'run' || pose === 'fall' ? 'scared' : pose === 'cheer' ? 'happy' : 'calm';
  const ey = headY - 0.5;
  const blink = mood === 'calm' && ((t * 0.7 + jit * 5) % 3.2) < 0.12;
  const face2 = (
    <g>
      {mood === 'dead'
        ? <path d={`M1,${ey - 2.5} l3,3 m0,-3 l-3,3 M5.5,${ey - 2.5} l3,3 m0,-3 l-3,3`} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
        : blink ? <path d={`M1.5,${ey} h2.6 M5.8,${ey} h2.6`} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
        : <g fill={ink}><circle cx={2.8} cy={ey} r={mood === 'scared' ? 2.1 : 1.75} /><circle cx={7} cy={ey} r={mood === 'scared' ? 2.1 : 1.75} /></g>}
      {mood === 'angry' ? <path d={`M0.6,${ey - 4.6} L4.2,${ey - 2.6} M9.4,${ey - 4.6} L5.8,${ey - 2.6}`} stroke={ink} strokeWidth={1.7} strokeLinecap="round" /> : null}
      {mood === 'scared' ? <path d={`M0.8,${ey - 3.4} Q2.6,${ey - 5.4} 4.4,${ey - 4} M5.6,${ey - 4} Q7.4,${ey - 5.4} 9.2,${ey - 3.4}`} stroke={ink} strokeWidth={1.3} fill="none" strokeLinecap="round" /> : null}
      {mood === 'happy' ? <path d={`M2,${headY + 3} Q5,${headY + 7.5} 8.2,${headY + 3} Z`} fill={ink} />
        : mood === 'angry' ? <path d={`M2.6,${headY + 4.6} h5 v2.2 h-5 Z`} fill={paper} stroke={ink} strokeWidth={1.2} />
        : mood === 'scared' ? <ellipse cx={5} cy={headY + 4.6} rx={1.7} ry={2.2} fill={ink} />
        : mood === 'dead' ? <path d={`M2.5,${headY + 5} q2.5,-1.5 5,0`} stroke={ink} strokeWidth={1.2} fill="none" />
        : <path d={`M3,${headY + 4} q2.2,1.8 4.4,0`} stroke={ink} strokeWidth={1.3} fill="none" strokeLinecap="round" />}
    </g>
  );
  const crest = Math.sin(t * 3.1 + seed * 1.7) * (pose === 'run' || pose === 'attack' ? 4 : 1.5);
  const hand = (hx: number, hy: number) => <circle cx={hx} cy={hy} r={3.1} fill={paper} stroke={ink} strokeWidth={2} />;
  const boot = (fx: number, fy: number) => <ellipse cx={fx + 2.6} cy={fy - 0.5} rx={5} ry={2.8} fill={ink} />;

  // ---------- weapons (in the front hand) ----------
  const wAng = (Math.atan2(hFy - eFy, hFx - eFx) * 180) / Math.PI;
  const weaponEl = (() => {
    switch (weapon) {
      case 'spear': return <g transform={`translate(${hFx},${hFy}) rotate(${pose === 'attack' ? -14 + Math.sin(ph * 1.3) * 10 : -70})`}><line x1={-30} y1={0} x2={46} y2={0} stroke={ink} strokeWidth={3.2} strokeLinecap="round" /><path d="M46,-4 L58,0 L46,4 Z" fill="#9ea3a8" stroke={ink} strokeWidth={1.6} /></g>;
      case 'sword': return <g transform={`translate(${hFx},${hFy}) rotate(${wAng})`}><line x1={0} y1={0} x2={30} y2={0} stroke="#cfd3d6" strokeWidth={4} strokeLinecap="round" /><line x1={0} y1={0} x2={30} y2={0} stroke={ink} strokeWidth={1.2} /><line x1={2} y1={-6} x2={2} y2={6} stroke={ink} strokeWidth={3} /></g>;
      case 'kilij': return <g transform={`translate(${hFx},${hFy}) rotate(${wAng})`}><path d="M0,0 Q18,-2 30,-10" fill="none" stroke="#cfd3d6" strokeWidth={4.5} strokeLinecap="round" /><path d="M0,0 Q18,-2 30,-10" fill="none" stroke={ink} strokeWidth={1.2} /><line x1={2} y1={-5} x2={2} y2={5} stroke={accent} strokeWidth={3} /></g>;
      case 'axe': return <g transform={`translate(${hFx},${hFy}) rotate(${wAng})`}><line x1={-4} y1={0} x2={30} y2={0} stroke={ink} strokeWidth={3.2} /><path d="M22,-2 Q30,-14 34,-2 Z" fill="#9ea3a8" stroke={ink} strokeWidth={1.6} /></g>;
      case 'musket': {
        const fire = pose === 'shoot' && ((t + seed * 0.7) % 2.2) < 0.18;
        return <g transform={`translate(${hFx - 6},${hFy - 2}) rotate(${pose === 'shoot' ? -2 : -62})`}><line x1={-16} y1={0} x2={40} y2={0} stroke="#5a3a1c" strokeWidth={4.5} strokeLinecap="round" /><line x1={8} y1={0} x2={40} y2={0} stroke={ink} strokeWidth={2.5} />
          {fire ? <g><circle cx={48} cy={0} r={8} fill="#f6c453" /><circle cx={60} cy={-3} r={11} fill="rgba(220,210,190,0.8)" /></g> : null}</g>;
      }
      case 'bow': return <g transform={`translate(${hFx},${hFy})`}><path d="M0,-20 Q14,0 0,20" fill="none" stroke="#5a3a1c" strokeWidth={3.5} /><line x1={0} y1={-20} x2={0} y2={20} stroke={ink} strokeWidth={1} /></g>;
      case 'banner': {
        const wave = Math.sin(t * 5 + seed) * 4;
        return <g transform={`translate(${hFx},${hFy})`}><line x1={0} y1={18} x2={0} y2={-70} stroke={ink} strokeWidth={3.5} strokeLinecap="round" />
          <path d={`M0,-70 Q14,${-74 + wave} 30,-70 L34,-58 L30,-46 Q14,${-50 + wave} 0,-46 Z`} fill={p.bannerColor ?? color} stroke={ink} strokeWidth={2.2} strokeLinejoin="round" /></g>;
      }
      default: return null;
    }
  })();
  const shieldEl = shield === 'none' ? null : shield === 'round'
    ? <g transform={`translate(${hBx + 2},${hBy - 4})`}><circle r={12} fill={color} stroke={ink} strokeWidth={2.8} /><circle r={4} fill={accent} stroke={ink} strokeWidth={1.5} /><circle r={8} fill="none" stroke={ink} strokeWidth={1} strokeDasharray="2 3" /></g>
    : shield === 'scutum' ? <g transform={`translate(${hBx + 4},${hBy - 6})`}><rect x={-12} y={-22} width={24} height={40} rx={4} fill={color} stroke={ink} strokeWidth={2.8} /><circle r={4.5} fill="#c9a24a" stroke={ink} strokeWidth={1.4} /><path d="M-8,-16 h16 M-8,12 h16" stroke="#e0b13a" strokeWidth={2} /></g>
    : <g transform={`translate(${hBx + 4},${hBy - 6})`}><path d="M-11,-14 L11,-14 L11,2 Q0,20 0,22 Q0,20 -11,2 Z" fill={color} stroke={ink} strokeWidth={2.8} strokeLinejoin="round" /><path d="M0,-14 L0,20 M-11,-4 L11,-4" stroke={paper} strokeWidth={3} /></g>;

  const rot = dead ? fk * 88 : lean * 57;
  const drop = dead ? fk * 6 : 0;
  return (
    <g transform={`translate(${x},${y + drop}) scale(${s * face},${s})`} opacity={opacity}>
      {pose !== 'ride' ? <ellipse cx={dead ? fk * 40 : 0} cy={1.5} rx={dead ? 14 + fk * 30 : 15 - bob} ry={3.6} fill="rgba(42,29,16,0.28)" /> : null}
      <g transform={`translate(0,${-bob}) rotate(${rot}, 0, 0)`}>
        {/* back limbs */}
        {pose !== 'ride' ? limb([[0, hipY], [kBx, kBy], [fBx, fBy]]) : null}{pose !== 'ride' ? boot(fBx, fBy) : null}
        {limb([[0, shY], [eBx, eBy], [hBx, hBy]])}{shield === 'none' ? hand(hBx, hBy) : null}
        {shieldEl}
        {limb([[0, hipY], [kFx, kFy], [fFx, fFy]])}{boot(fFx, fFy)}
        {/* body */}
        {limb([[0, hipY], [0, shY]])}
        {armour}{skirt}
        {kit !== 'civilian' && !metal ? robe : null}{belts}
        {kit === 'sultan' || kit === 'janissary' || kit === 'saadian' || kit === 'chief' || kit === 'corsair' || kit === 'arab' || kit === 'king' || kit === 'native' ? sash : null}
        {/* head */}
        <circle cx={0} cy={headY} r={hr} fill={paper} stroke={ink} strokeWidth={3.2} />
        {beardEl}
        <g transform={`rotate(${crest}, 0, ${headY})`}>{hat}</g>
        {face2}
        {/* front arm + weapon */}
        {weaponEl}
        {limb([[0, shY], [eFx, eFy], [hFx, hFy]])}{hand(hFx, hFy)}
      </g>
    </g>
  );
};
