/** Test entry: "map hero" covers v2 for texas (render: node --import tsx scripts/history-map/covers.ts texas <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/texas/assets/geo.json';
import { MapCover, type MapCoverProps } from '../../MapCover';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const base: Omit<MapCoverProps, 'title'> = {
  land: geo.land, box: [-131, 14, -64, 46], relief: { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] },
  layers: [{ g: geo.usPre!, color: '#2c63b5' }, { g: geo.mexico!, color: '#3f9a4a' }, { g: geo.gadsden!, color: '#3f9a4a' }, { g: geo.texasClaim!, color: '#b5162b' }, { g: geo.cession!, color: '#e0402a', hatch: true }],
  labels: [
    { text: 'USA', ll: [-87, 33.8], size: 120, spacing: 8 },
    { text: 'MEXICO', ll: [-106.3, 25.6], size: 92, rot: -38, spacing: 6 },
    { text: 'TEXAS', ll: [-99.5, 31.2], size: 70, rot: -8 },
    { text: 'LOST 1848', ll: [-114.5, 38.5], size: 64, rot: -12, color: '#ffd35a' },
  ],
  arrows: [{ from: [-97.3, 28.2], to: [-100.6, 25.3], bend: 0.2, color: '#ffffff' }, { from: [-90.2, 28.6], to: [-96.6, 19.6], bend: -0.25, color: '#ffffff' }, { from: [-96.2, 19.3], to: [-99.0, 19.7], bend: 0.35, color: '#ffffff' }],
  fires: [[-99.1, 19.5, 0.9], [-100.9, 24.9, 0.6]],
};
const C: React.FC<{ id: string; p: MapCoverProps }> = ({ id, p }) => <Composition id={id} component={() => <MapCover {...p} />} durationInFrames={1} fps={30} width={1920} height={1080} />;
registerRoot(() => (
  <>
    <C id="CoverMap1" p={{ ...base, title: [{ text: 'Mexico Lost 55%', color: '#f2b134' }, { text: 'In One Treaty', size: 96 }], titlePos: 'tr', logoPos: 'bl' }} />
    <C id="CoverMap2" p={{ ...base, title: [{ text: 'How Mexico', size: 100 }, { text: 'Lost Its North', color: '#f2b134' }], titlePos: 'tr', logoPos: 'bl' }} />
  </>
));
