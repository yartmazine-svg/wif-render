/** History-map YouTube cover: ChatGPT art (no text) + our title type, an exact inset map (Morocco always whole) and the logo. */
import React from 'react';
import { AbsoluteFill, Img, continueRender, delayRender, staticFile } from 'remotion';
import type { MP } from './MapFilm';

const fh = delayRender('cover-font');
Promise.all([
  new FontFace('Mont', `url(${staticFile('Montserrat-VF.ttf')})`, { weight: '100 900', style: 'normal' }).load(),
  new FontFace('Mont', `url(${staticFile('Montserrat-Italic-VF.ttf')})`, { weight: '100 900', style: 'italic' }).load(),
]).then((fs) => { fs.forEach((f) => document.fonts.add(f)); continueRender(fh); }).catch(() => continueRender(fh));

export interface CoverLine { text: string; color?: string; size?: number }
export interface Inset { land: MP; box: [number, number, number, number]; layers: { g: MP; color: string }[]; label?: { text: string; ll: [number, number]; color?: string } }
const stroke = '0 0 2px #000, 4px 4px 0 #1a0f06, -2px -2px 0 #1a0f06, 2px -2px 0 #1a0f06, -2px 2px 0 #1a0f06, 0 10px 30px rgba(0,0,0,0.6)';

const MiniMap: React.FC<{ inset: Inset; w: number; h: number }> = ({ inset, w, h }) => {
  const [W, S, E, N] = inset.box; const kx = w / (E - W), ky = h / (N - S); const k = Math.min(kx, ky);
  const ox = (w - (E - W) * k) / 2, oy = (h - (N - S) * k) / 2;
  const P = (lon: number, lat: number) => `${(ox + (lon - W) * k).toFixed(1)},${(oy + (N - lat) * k).toFixed(1)}`;
  const d = (mp: MP) => mp.map((p) => p.map((r) => r.map(([x, y], i) => `${i ? 'L' : 'M'}${P(x!, y!)}`).join('') + 'Z').join('')).join('');
  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      <rect width={w} height={h} fill="#e9dcb8" />
      <path d={d(inset.land)} fill="#f6ecd0" stroke="#2a1d10" strokeWidth={1.6} />
      {inset.layers.map((l, i) => <path key={i} d={d(l.g)} fill={l.color} fillOpacity={0.88} stroke="#2a1d10" strokeWidth={1.4} fillRule="evenodd" />)}
      {inset.label ? <text x={ox + (inset.label.ll[0] - W) * k} y={oy + (N - inset.label.ll[1]) * k} textAnchor="middle" fontFamily="Mont" fontStyle="italic" fontWeight={900} fontSize={30} fill="#fff" stroke="#1a0f06" strokeWidth={6} paintOrder="stroke">{inset.label.text}</text> : null}
    </svg>
  );
};

export const Cover: React.FC<{ img: string; lines: CoverLine[]; pos?: 'tl' | 'tr' | 'tc'; inset?: Inset; insetPos?: 'bl' | 'br'; logo?: string }> = ({ img, lines, pos = 'tl', inset, insetPos = 'bl', logo }) => (
  <AbsoluteFill>
    <Img src={staticFile(img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(20,10,4,0.6) 0%, rgba(20,10,4,0) 42%)' }} />
    <div style={{ position: 'absolute', top: 40, ...(pos === 'tl' ? { left: 60 } : pos === 'tr' ? { right: 60, textAlign: 'right' as const } : { left: 0, right: 0, textAlign: 'center' as const }), fontFamily: "'Mont', sans-serif", fontStyle: 'italic', fontWeight: 900, lineHeight: 0.95, transform: 'rotate(-3deg)' }}>
      {lines.map((l, i) => <div key={i} style={{ fontSize: l.size ?? 150, color: l.color ?? '#fff', textShadow: stroke }}>{l.text}</div>)}
    </div>
    {inset ? <div style={{ position: 'absolute', bottom: 40, ...(insetPos === 'bl' ? { left: 44 } : { right: 44 }), border: '8px solid #f3e6c6', outline: '3px solid #1a0f06', boxShadow: '0 14px 40px rgba(0,0,0,0.6)', transform: 'rotate(-2deg)' }}><MiniMap inset={inset} w={520} h={330} /></div> : null}
    <Img src={staticFile(logo ?? 'img/wif-logo-clean.png')} style={{ position: 'absolute', ...(insetPos === 'br' ? (logo ? { left: 40, bottom: 34 } : { right: 40, top: 40 }) : { right: 40, bottom: 34 }), width: logo ? 240 : 210, filter: (logo ? 'brightness(0) invert(0.96) sepia(0.25) ' : '') + 'drop-shadow(0 3px 8px rgba(0,0,0,0.7))' }} />
  </AbsoluteFill>
);
