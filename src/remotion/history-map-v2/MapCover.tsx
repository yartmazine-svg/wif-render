/** History-map YouTube cover v2 ("map hero"): the whole frame is the map (relief, saturated territories, raised land,
 *  big labels, curved arrows, fire), with 2-5 words of condensed-style title on black boxes and our logo.
 *  Technique taken from top history-map channels; our own colours, type and brand. Morocco is drawn whole by geo data. */
import React from 'react';
import { AbsoluteFill, Img, continueRender, delayRender, staticFile } from 'remotion';
import type { MP } from './MapFilm';

const fh = delayRender('mapcover-font');
new FontFace('Mont', `url(${staticFile('Montserrat-VF.ttf')})`, { weight: '100 900', style: 'normal' }).load()
  .then((f) => { document.fonts.add(f); continueRender(fh); }).catch(() => continueRender(fh));

type LL = [number, number];
export interface MCLayer { g: MP; color: string; hatch?: boolean }
export interface MCLabel { text: string; ll: LL; size?: number; rot?: number; color?: string; spacing?: number }
export interface MCArrow { from: LL; to: LL; bend?: number; color?: string; width?: number }
export interface MCTitle { text: string; color?: string; size?: number }
export interface MapCoverProps {
  land: MP; box: [number, number, number, number]; relief?: { img: string; region: [number, number, number, number] };
  layers: MCLayer[]; labels?: MCLabel[]; arrows?: MCArrow[]; fires?: [number, number, number?][];
  title: MCTitle[]; titlePos?: 'tl' | 'tr'; logo?: string; logoPos?: 'bl' | 'br'; sea?: [string, string]; hideLogo?: boolean; landColor?: string; reliefOpacity?: number;
}

const W1 = 1920, H1 = 1080;

export const MapCover: React.FC<MapCoverProps> = ({ land, box, relief, layers, labels = [], arrows = [], fires = [], title, titlePos = 'tl', logo = 'img/wif-history-logo.png', logoPos = 'br', sea = ['#2f7fae', '#0b2f4d'], hideLogo = false, landColor = '#eadbb4', reliefOpacity = 0.6 }) => {
  const [W, S, E, N] = box; const c = Math.cos((((S + N) / 2) * Math.PI) / 180);
  const k = Math.max(W1 / ((E - W) * c), H1 / (N - S));
  const ox = (W1 - (E - W) * c * k) / 2, oy = (H1 - (N - S) * k) / 2;
  const px = (lon: number) => ox + (lon - W) * c * k, py = (lat: number) => oy + (N - lat) * k;
  const P = (lon: number, lat: number) => `${px(lon).toFixed(1)},${py(lat).toFixed(1)}`;
  const d = (mp: MP) => mp.map((p) => p.map((r) => r.map(([x, y], i) => `${i ? 'L' : 'M'}${P(x!, y!)}`).join('') + 'Z').join('')).join('');
  const landD = d(land);
  return (
    <AbsoluteFill style={{ background: sea[1] }}>
      <svg width={W1} height={H1} style={{ position: 'absolute' }}>
        <defs>
          <radialGradient id="sea" cx="45%" cy="40%" r="80%"><stop offset="0" stopColor={sea[0]} /><stop offset="1" stopColor={sea[1]} /></radialGradient>
          <pattern id="waves" width="46" height="22" patternUnits="userSpaceOnUse"><path d="M0 11 Q11.5 4 23 11 T46 11" fill="none" stroke="#ffffff" strokeOpacity="0.09" strokeWidth="2" /></pattern>
          <pattern id="hatch" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="22" fill="#ffffff" fillOpacity="0.38" /></pattern>
          <clipPath id="landClip"><path d={landD} /></clipPath>
          <filter id="raise" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#04121f" floodOpacity="0.75" /></filter>
          <filter id="glow"><feGaussianBlur stdDeviation="7" /></filter>
          <radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.55" /></radialGradient>
          <marker id="head" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="context-stroke" /></marker>
        </defs>
        <rect width={W1} height={H1} fill="url(#sea)" />
        <rect width={W1} height={H1} fill="url(#waves)" />
        {/* coast glow (shallow water) */}
        <path d={landD} fill="none" stroke="#9fd6ef" strokeOpacity={0.35} strokeWidth={26} strokeLinejoin="round" filter="url(#glow)" />
        <g filter="url(#raise)"><path d={landD} fill={landColor} /></g>
        <g clipPath="url(#landClip)">
          {/* the clip group is isolated: give the relief multiply a land backdrop inside it (only for custom land colours, old covers unchanged) */}
          {landColor !== '#eadbb4' ? <path d={landD} fill={landColor} /> : null}
          {layers.map((l, i) => <path key={i} d={d(l.g)} fill={l.color} fillRule="evenodd" />)}
          {layers.filter((l) => l.hatch).map((l, i) => <path key={'h' + i} d={d(l.g)} fill="url(#hatch)" fillRule="evenodd" />)}
          {relief ? <image href={staticFile(relief.img)} x={px(relief.region[0])} y={py(relief.region[3])} width={px(relief.region[2]) - px(relief.region[0])} height={py(relief.region[1]) - py(relief.region[3])} preserveAspectRatio="none" style={{ mixBlendMode: 'multiply', filter: reliefOpacity > 0.6 ? 'contrast(1.6)' : undefined }} opacity={reliefOpacity} /> : null}
          {layers.map((l, i) => <path key={'b' + i} d={d(l.g)} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={7} />)}
          {layers.map((l, i) => <path key={'s' + i} d={d(l.g)} fill="none" stroke="#1b120a" strokeWidth={3} />)}
        </g>
        <path d={landD} fill="none" stroke="#1b120a" strokeWidth={3} />
        {arrows.map((a, i) => {
          const [x1, y1] = [px(a.from[0]), py(a.from[1])], [x2, y2] = [px(a.to[0]), py(a.to[1])];
          const mx = (x1 + x2) / 2 - (y2 - y1) * (a.bend ?? 0.25), my = (y1 + y2) / 2 + (x2 - x1) * (a.bend ?? 0.25);
          const pd = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`; const w = a.width ?? 16;
          return <g key={i}><path d={pd} fill="none" stroke="#1b120a" strokeWidth={w + 8} strokeLinecap="round" /><path d={pd} fill="none" stroke={a.color ?? '#ffffff'} strokeWidth={w} strokeLinecap="round" markerEnd="url(#head)" /></g>;
        })}
        {fires.map((f, i) => <Fire key={i} x={px(f[0])} y={py(f[1])} s={f[2] ?? 1} seed={i} />)}
        {labels.map((l, i) => (
          <text key={i} x={px(l.ll[0])} y={py(l.ll[1])} transform={`rotate(${l.rot ?? 0} ${px(l.ll[0])} ${py(l.ll[1])})`} textAnchor="middle" dominantBaseline="middle" fontFamily="Mont" fontWeight={900} fontSize={l.size ?? 64} letterSpacing={l.spacing ?? 2} fill={l.color ?? '#ffffff'} stroke="#1b120a" strokeWidth={(l.size ?? 64) / 6} paintOrder="stroke" strokeLinejoin="round">{l.text}</text>
        ))}
        <rect width={W1} height={H1} fill="url(#vig)" />
      </svg>
      <div style={{ position: 'absolute', top: 44, ...(titlePos === 'tl' ? { left: 44, alignItems: 'flex-start' } : { right: 44, alignItems: 'flex-end' }), display: 'flex', flexDirection: 'column', gap: 10, fontFamily: "'Mont', sans-serif", fontWeight: 900 }}>
        {title.map((t, i) => <div key={i} style={{ background: '#0b0b0b', color: t.color ?? '#ffffff', fontSize: t.size ?? 118, lineHeight: 1, padding: '10px 22px 6px', letterSpacing: -3, textTransform: 'uppercase', boxShadow: '0 10px 30px rgba(0,0,0,0.55)' }}>{t.text}</div>)}
      </div>
      {hideLogo ? null : <Img src={staticFile(logo)} style={{ position: 'absolute', bottom: 30, ...(logoPos === 'br' ? { right: 36 } : { left: 36 }), width: 230, filter: 'brightness(0) invert(0.97) drop-shadow(0 0 3px rgba(0,0,0,0.9)) drop-shadow(0 3px 10px rgba(0,0,0,0.8))' }} />}
    </AbsoluteFill>
  );
};

/** Procedural flame: three stacked tongues + glow. */
const Fire: React.FC<{ x: number; y: number; s: number; seed: number }> = ({ x, y, s, seed }) => {
  const j = (n: number) => Math.sin(seed * 12.9898 + n * 78.233) * 0.5 + 0.5;
  const tongue = (h: number, w: number, dx: number, col: string, n: number) => {
    const tip = -h * (0.85 + j(n) * 0.3), sw = (j(n + 1) - 0.5) * w * 0.9;
    return <path d={`M${dx - w / 2},0 C${dx - w / 2},${tip * 0.45} ${dx + sw - w * 0.15},${tip * 0.7} ${dx + sw},${tip} C${dx + sw + w * 0.1},${tip * 0.65} ${dx + w / 2},${tip * 0.4} ${dx + w / 2},0 Z`} fill={col} />;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={-30} rx={70} ry={60} fill="#ff7a1a" opacity={0.45} filter="url(#glow)" />
      {tongue(120, 60, -28, '#c4260e', 1)}{tongue(150, 70, 18, '#e2471a', 3)}{tongue(105, 50, 46, '#d0330f', 5)}
      {tongue(95, 46, -8, '#ff9a1f', 7)}{tongue(70, 36, 22, '#ffd35a', 9)}{tongue(40, 22, 4, '#fff1b8', 11)}
    </g>
  );
};
