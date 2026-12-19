/** History-map YouTube cover v3 "epic" (user's reference style, 2026-12-19): one image, no title text.
 *  Left: our exact, saturated relief map (subject country red) melting into the art. Middle: the dramatic AI scene.
 *  Right: a huge face. A thick white curved arrow runs from the map into the scene. AI art = Codex, left ~40 % empty. */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { MapCover, type MapCoverProps } from './MapCover';

export interface CoverEpicProps {
  art: string; map: Omit<MapCoverProps, 'title'>; arrow: { x1: number; y1: number; x2: number; y2: number; bend?: number };
  /** where the map fades into the art, as % of the width */ fade?: [number, number]; logo?: string;
}
export const CoverEpic: React.FC<CoverEpicProps> = ({ art, map, arrow, fade = [36, 50], logo = 'img/wif-history-logo.png' }) => {
  const { x1, y1, x2, y2 } = arrow; const b = arrow.bend ?? 0.28;
  const mx = (x1 + x2) / 2 + (y2 - y1) * b, my = (y1 + y2) / 2 - (x2 - x1) * b;
  const pd = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`; const ang = Math.atan2(y2 - my, x2 - mx);
  const head = (s: number) => `M${x2 + Math.cos(ang) * s},${y2 + Math.sin(ang) * s} L${x2 + Math.cos(ang + 2.5) * s},${y2 + Math.sin(ang + 2.5) * s} L${x2 + Math.cos(ang - 2.5) * s},${y2 + Math.sin(ang - 2.5) * s} Z`;
  const mask = `linear-gradient(to right, #000 0%, #000 ${fade[0]}%, transparent ${fade[1]}%)`;
  return (
    <AbsoluteFill style={{ background: '#05080c' }}>
      <Img src={staticFile(art)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(1.15) contrast(1.08)' }} />
      <AbsoluteFill style={{ WebkitMaskImage: mask, maskImage: mask }}>
        <MapCover {...map} title={[]} hideLogo />
      </AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <path d={pd} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={34} strokeLinecap="round" transform="translate(0,8)" />
        <path d={pd} fill="none" stroke="#ffffff" strokeWidth={24} strokeLinecap="round" />
        <path d={head(52)} fill="#ffffff" stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" />
      </svg>
      <Img src={staticFile(logo)} style={{ position: 'absolute', left: 34, bottom: 28, width: 190, filter: 'brightness(0) invert(0.97) drop-shadow(0 0 3px rgba(0,0,0,0.9)) drop-shadow(0 3px 10px rgba(0,0,0,0.8))' }} />
    </AbsoluteFill>
  );
};
