/** Look mock-ups for the user to choose (map style + character style), on the D-Day hook scene.
 *  Render: node --import tsx scripts/history-map/covers.ts dday src/remotion/history-map-v2/mockups/entry.tsx */
import React from 'react';
import { AbsoluteFill, Composition, Img, continueRender, delayRender, registerRoot, staticFile } from 'remotion';
import geoRaw from '../../../../deliverables/dday/assets/geo.json';
import type { Geo, MP } from '../MapFilm';
import { Figure } from '../kit/Figure';
import { Chibi } from '../kit/Chibi';

const fh = delayRender('mock-font');
new FontFace('Mont', `url(${staticFile('Montserrat-VF.ttf')})`, { weight: '100 900' }).load().then((f) => { document.fonts.add(f); continueRender(fh); }).catch(() => continueRender(fh));

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const R = geo.region; const INK = '#2a1d10';
const BOX: [number, number, number, number] = [-6, 48.2, 4.5, 52.0];
const W1 = 1920, H1 = 1080;
const [BW, BS, BE, BN] = BOX; const c = Math.cos((((BS + BN) / 2) * Math.PI) / 180);
const k = Math.max(W1 / ((BE - BW) * c), H1 / (BN - BS));
const ox = (W1 - (BE - BW) * c * k) / 2, oy = (H1 - (BN - BS) * k) / 2;
const px = (lon: number) => ox + (lon - BW) * c * k, py = (lat: number) => oy + (BN - lat) * k;
const d = (mp: MP) => mp.map((p) => p.map((r) => r.map(([x, y], i) => `${i ? 'L' : 'M'}${px(x!).toFixed(1)},${py(y!).toFixed(1)}`).join('') + 'Z').join('')).join('');
const LAND = d(geo.land);
const LAYERS: { g: MP; col: string; hatch?: boolean }[] = [{ g: geo.ireland!, col: '#a7b98a' }, { g: geo.uk!, col: '#c0392b' }, { g: geo.occupied!, col: '#5f5f5f', hatch: true }, { g: geo.germany!, col: '#474747' }];
const LANES: [number, number][][] = [[[-1.3, 50.72], [-1.2, 50.2], [-1.17, 49.45]], [[-1.1, 50.72], [-0.95, 50.1], [-0.87, 49.39]], [[-0.95, 50.72], [-0.6, 50.1], [-0.56, 49.36]], [[-0.85, 50.72], [-0.45, 50.1], [-0.42, 49.36]], [[-0.75, 50.72], [-0.3, 50.1], [-0.28, 49.32]]];
const LANE_COL = ['#2c63b5', '#2c63b5', '#c0392b', '#e67e22', '#c0392b'];
const lane = (pts: [number, number][]) => pts.map(([lo, la], i) => `${i ? 'L' : 'M'}${px(lo)},${py(la)}`).join('');

const Label: React.FC<{ ll: [number, number]; text: string; size: number; fill?: string; italic?: boolean }> = ({ ll, text, size, fill = '#fff', italic }) => (
  <text x={px(ll[0])} y={py(ll[1])} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontStyle={italic ? 'italic' : 'normal'} fontSize={size} letterSpacing={3} fill={fill} stroke={INK} strokeWidth={size / 6} paintOrder="stroke" strokeLinejoin="round">{text}</text>
);
const Tag: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: 'absolute', left: 40, top: 36, background: '#0b0b0b', color: '#f2b134', fontFamily: 'Mont', fontWeight: 900, fontSize: 64, padding: '8px 24px 4px' }}>{text}</div>
);
const Overlay: React.FC = () => (
  <>
    {LANES.map((p, i) => <g key={i}><path d={lane(p)} fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d={lane(p)} fill="none" stroke={LANE_COL[i]} strokeWidth={7} strokeDasharray="18 12" strokeLinecap="round" /></g>)}
    <Label ll={[-1.3, 51.35]} text="BRITAIN" size={84} />
    <Label ll={[1.8, 48.75]} text="OCCUPIED FRANCE" size={64} />
    <Label ll={[-0.7, 49.05]} text="NORMANDY" size={50} fill="#f2b134" />
  </>
);

/** B: richer parchment — saturated washes, strong relief, banded shallows, paper grain. */
const MapB: React.FC = () => (
  <AbsoluteFill>
    <svg width={W1} height={H1}>
      <defs>
        <radialGradient id="sea" cx="40%" cy="45%" r="85%"><stop offset="0" stopColor="#8fbfb6" /><stop offset="1" stopColor="#4d8580" /></radialGradient>
        <clipPath id="land"><path d={LAND} /></clipPath>
        <pattern id="hatch" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="18" fill="#000" fillOpacity="0.18" /></pattern>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="3" /><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0 0.1  0 0 0 0.25 0" /></filter>
        <filter id="sh"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1c3533" floodOpacity="0.55" /></filter>
        <radialGradient id="vig" r="75%"><stop offset="0.6" stopOpacity="0" /><stop offset="1" stopColor="#2a1d10" stopOpacity="0.5" /></radialGradient>
      </defs>
      <rect width={W1} height={H1} fill="url(#sea)" />
      {[70, 48, 30, 16].map((w, i) => <path key={w} d={LAND} fill="none" stroke={['#a9d2c6', '#b9dacc', '#cbe3d3', '#dcebdb'][i]} strokeWidth={w} strokeLinejoin="round" />)}
      <g filter="url(#sh)"><path d={LAND} fill="#efe0b8" /></g>
      <g clipPath="url(#land)">
        {LAYERS.map((l, i) => <path key={i} d={d(l.g)} fill={l.col} fillRule="evenodd" />)}
        {LAYERS.filter((l) => l.hatch).map((l, i) => <path key={'h' + i} d={d(l.g)} fill="url(#hatch)" fillRule="evenodd" />)}
        <image href={staticFile('relief.jpg')} x={px(R.W)} y={py(R.N)} width={px(R.E) - px(R.W)} height={py(R.S) - py(R.N)} preserveAspectRatio="none" style={{ mixBlendMode: 'multiply' }} opacity={0.75} />
        {LAYERS.map((l, i) => <path key={'r' + i} d={d(l.g)} fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={14} />)}
      </g>
      <path d={LAND} fill="none" stroke={INK} strokeWidth={3} />
      {LAYERS.map((l, i) => <path key={'o' + i} d={d(l.g)} fill="none" stroke={INK} strokeWidth={2.2} />)}
      <rect width={W1} height={H1} filter="url(#grain)" />
      <Overlay />
      <rect width={W1} height={H1} fill="url(#vig)" />
    </svg>
    <Tag text="B · PARCHMENT 7SSEN" />
  </AbsoluteFill>
);

/** C: satellite (Natural Earth II, public domain) with translucent territories and glowing borders. */
const MapC: React.FC = () => (
  <AbsoluteFill>
    <svg width={W1} height={H1}>
      <defs>
        <clipPath id="land2"><path d={LAND} /></clipPath>
        <filter id="glow"><feGaussianBlur stdDeviation="5" /></filter>
        <radialGradient id="vig2" r="75%"><stop offset="0.6" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.5" /></radialGradient>
      </defs>
      <image href={staticFile('ne2.jpg')} x={px(R.W)} y={py(R.N)} width={px(R.E) - px(R.W)} height={py(R.S) - py(R.N)} preserveAspectRatio="none" style={{ filter: 'saturate(1.25) contrast(1.08)' }} />
      <g clipPath="url(#land2)">
        {LAYERS.map((l, i) => <path key={i} d={d(l.g)} fill={l.col} fillOpacity={0.5} fillRule="evenodd" />)}
        {LAYERS.map((l, i) => <path key={'g' + i} d={d(l.g)} fill="none" stroke={l.col} strokeWidth={18} opacity={0.9} filter="url(#glow)" />)}
      </g>
      {LAYERS.map((l, i) => <path key={'o' + i} d={d(l.g)} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={2.4} />)}
      <Overlay />
      <rect width={W1} height={H1} fill="url(#vig2)" />
    </svg>
    <Tag text="C · SATELLITE" />
  </AbsoluteFill>
);

const MapA: React.FC = () => (<AbsoluteFill><Img src={staticFile('mock/a.jpg')} style={{ width: '100%', height: '100%' }} /><Tag text="A · DABA" /></AbsoluteFill>);

/** Characters: A current stick men (film scale), B bigger stick men, C chibi — 3 GIs vs 2 Germans each. */
const Chars: React.FC = () => {
  const t = 0.35;
  const col = (i: number) => 320 + i * 640;
  return (
    <AbsoluteFill style={{ background: '#e8d9b5' }}>
      <svg width={W1} height={H1}>
        <defs><filter id="grain2"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="5" /><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0 0.1  0 0 0 0.22 0" /></filter></defs>
        <rect width={W1} height={H1} filter="url(#grain2)" />
        {[1, 2].map((i) => <line key={i} x1={i * 640} y1={140} x2={i * 640} y2={1040} stroke={INK} strokeWidth={3} strokeDasharray="10 10" opacity={0.4} />)}
        {/* A: as in the film (Block s 0.6 x GS 1.5 = 0.9) */}
        {[0, 1, 2].map((i) => <Figure key={'a' + i} x={col(0) - 150 + i * 34} y={640 + (i % 2) * 14} s={0.9} kit="gi" color="#24508f" weapon="musket" pose="shoot" t={t} seed={i} />)}
        {[0, 1].map((i) => <Figure key={'ag' + i} x={col(0) + 110 + i * 34} y={640 + (i % 2) * 14} s={0.9} face={-1} kit="stahlhelm" color="#4f4f4f" weapon="musket" pose="shoot" t={t} seed={i + 5} />)}
        {/* B: same figures, twice the size */}
        {[0, 1, 2].map((i) => <Figure key={'b' + i} x={col(1) - 210 + i * 62} y={700 + (i % 2) * 22} s={1.9} kit="gi" color="#24508f" weapon="musket" pose="shoot" t={t} seed={i} />)}
        {[0, 1].map((i) => <Figure key={'bg' + i} x={col(1) + 140 + i * 62} y={700 + (i % 2) * 22} s={1.9} face={-1} kit="stahlhelm" color="#4f4f4f" weapon="musket" pose="shoot" t={t} seed={i + 5} />)}
        {/* C: chibi */}
        {[0, 1, 2].map((i) => <Chibi key={'c' + i} x={col(2) - 220 + i * 70} y={740 + (i % 2) * 26} s={1.25} kit="gi" color="#4d5f86" mood="angry" pose="shoot" t={t + i * 0.3} seed={i} />)}
        {[0, 1].map((i) => <Chibi key={'cg' + i} x={col(2) + 150 + i * 70} y={740 + (i % 2) * 26} s={1.25} face={-1} kit="stahlhelm" color="#5a5f58" mood={i ? 'scared' : 'angry'} pose="shoot" t={t + 0.9} seed={i + 5} />)}
        {['A · DABA', 'B · STICKMEN KBAR', 'C · CHIBI'].map((txt, i) => <text key={txt} x={col(i)} y={950} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={54} fill={INK}>{txt}</text>)}
        <text x={960} y={100} textAnchor="middle" fontFamily="Mont" fontWeight={900} fontSize={60} fill={INK}>CHKHSIYAT — 3 GIs vs 2 GERMANS</text>
      </svg>
    </AbsoluteFill>
  );
};

const C: React.FC<{ id: string; comp: React.FC }> = ({ id, comp }) => <Composition id={id} component={comp} durationInFrames={1} fps={30} width={W1} height={H1} />;
registerRoot(() => <><C id="CoverMockMapA" comp={MapA} /><C id="CoverMockMapB" comp={MapB} /><C id="CoverMockMapC" comp={MapC} /><C id="CoverMockChars" comp={Chars} /></>);
