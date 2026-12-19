/** "Map hero" covers for seven-years (render: node --import tsx scripts/history-map/covers.ts seven-years <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/seven-years/assets/geo.json';
import { MapCover, type MapCoverProps } from '../../MapCover';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const relief = { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] as [number, number, number, number] };
const G = '#f2b134', RED = '#c8202f', BLUE = '#2f6fe0';
const base: Omit<MapCoverProps, 'title'> = {
  land: geo.land, box: [-100, -2, 100, 66], relief,
  layers: [...['thirteen', 'britain', 'prussia', 'hanover', 'bengal'].map((k) => ({ g: geo[k] as MP, color: RED })),
    ...['canada', 'louisianaE', 'louisianaW', 'france', 'austria', 'russia', 'sweden', 'senegal'].map((k) => ({ g: geo[k] as MP, color: BLUE })),
    ...['spain', 'newSpain', 'cuba', 'florida'].map((k) => ({ g: geo[k] as MP, color: '#e0b12a', hatch: true }))],
  labels: [{ text: '1754', ll: [-79, 33], size: 60, color: G, rot: -8 }],
  arrows: [{ from: [-79.65, 39.88], to: [10, 50], bend: -0.18 }, { from: [-79.65, 39.88], to: [86, 23], bend: -0.25 }, { from: [-79.65, 39.88], to: [-16, 15], bend: 0.12 }],
  fires: [[-79.65, 39.88, 0.8], [12, 51, 0.6], [88.2, 23.8, 0.55], [-71.2, 46.8, 0.5]],
};
const C: React.FC<{ id: string; p: MapCoverProps }> = ({ id, p }) => <Composition id={id} component={() => <MapCover {...p} />} durationInFrames={1} fps={30} width={1920} height={1080} />;
registerRoot(() => (
  <>
    <C id="CoverMap1" p={{ ...base, title: [{ text: '15 Minutes', color: G, size: 130 }, { text: 'That Started', size: 96 }, { text: 'a World War', size: 104 }], titlePos: 'tr', logoPos: 'bl' }} />
  </>
));
