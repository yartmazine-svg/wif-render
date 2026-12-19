/** "Map hero" covers for spain (render: node --import tsx scripts/history-map/covers.ts spain <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/spain/assets/geo.json';
import { MapCover, type MapCoverProps } from '../../MapCover';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const relief = { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] as [number, number, number, number] };
const G = '#f2b134', RED = '#b0222f';
const base: Omit<MapCoverProps, 'title'> = {
  land: geo.land, box: [-27, 31.5, 27, 54], relief,
  layers: [
    { g: geo.france!, color: '#3d6db0' }, { g: geo.england!, color: '#7b3f8c' }, { g: geo.ireland!, color: '#7b3f8c', hatch: true }, { g: geo.ottomanSule!, color: '#2e7d5b' },
    { g: geo.algiers!, color: '#2e7d5b', hatch: true }, { g: geo.tripoli!, color: '#2e7d5b', hatch: true }, { g: geo.morocco!, color: '#a0522d' }, { g: geo.dutchNorth!, color: '#e07b22' },
    { g: geo.germany!, color: '#6d6d6d', hatch: true }, { g: geo.venice!, color: '#5b7fa6' },
    { g: geo.spain!, color: RED }, { g: geo.portugal!, color: RED }, { g: geo.southNL!, color: RED }, { g: geo.naples!, color: RED }, { g: geo.sicily!, color: RED },
    { g: geo.sardinia!, color: RED }, { g: geo.milan!, color: RED }, { g: geo.franche!, color: RED },
  ],
  labels: [{ text: 'SPAIN', ll: [-4.2, 40.0], size: 92, spacing: 6, color: G }, { text: 'FRANCE', ll: [2.4, 46.8], size: 56 },
    { text: 'OTTOMANS', ll: [22.5, 42.3], size: 44 }],
  arrows: [{ from: [2.4, 47.5], to: [-1.5, 42.6], bend: 0.15 }, { from: [-4.5, 49.6], to: [-7, 44.6], bend: -0.2 }, { from: [18.5, 35.5], to: [5.5, 38.4], bend: 0.15 }],
  fires: [[4.4, 51.22, 0.55], [21.0, 38.3, 0.5]],
};
const C: React.FC<{ id: string; p: MapCoverProps }> = ({ id, p }) => <Composition id={id} component={() => <MapCover {...p} />} durationInFrames={1} fps={30} width={1920} height={1080} />;
registerRoot(() => (
  <>
    <C id="CoverMap1" p={{ ...base, title: [{ text: 'Spain', color: G, size: 150 }, { text: 'vs the World', size: 104 }], titlePos: 'tl', logoPos: 'br' }} />
    <C id="CoverMap2" p={{ ...base, title: [{ text: 'Broke 4 Times', color: G, size: 110 }, { text: 'While Winning', size: 100 }], titlePos: 'tl', logoPos: 'br' }} />
  </>
));
