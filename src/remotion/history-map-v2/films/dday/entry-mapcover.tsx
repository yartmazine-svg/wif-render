/** "Map hero" covers v2 for dday (render: node --import tsx scripts/history-map/covers.ts dday <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/dday/assets/geo.json';
import { MapCover, type MapCoverProps } from '../../MapCover';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const relief = { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] as [number, number, number, number] };
const G = '#f2b134';
const base: Omit<MapCoverProps, 'title'> = {
  land: geo.land, box: [-9.5, 46, 9.7, 53], relief,
  layers: [{ g: geo.ireland!, color: '#7fae6a' }, { g: geo.uk!, color: '#2c63b5' }, { g: geo.germany!, color: '#3f3f3f' }, { g: geo.occZone!, color: '#6b6b6b' }, { g: geo.lowlands!, color: '#6b6b6b' }, { g: geo.bh24!, color: '#e8a630' }],
  labels: [{ text: 'BRITAIN', ll: [-2.4, 52.2], size: 90, spacing: 6 }, { text: 'NORMANDY', ll: [-0.6, 48.65], size: 70, color: G }, { text: 'OCCUPIED FRANCE', ll: [3.2, 47.4], size: 64, rot: -4 }],
  arrows: [{ from: [-1.1, 50.75], to: [-0.75, 49.45], bend: 0.12 }, { from: [-2.45, 50.6], to: [-1.1, 49.5], bend: 0.18 }, { from: [0.1, 50.75], to: [-0.25, 49.4], bend: -0.12 }],
  fires: [[-0.55, 49.25, 0.5]],
};
const C: React.FC<{ id: string; p: MapCoverProps }> = ({ id, p }) => <Composition id={id} component={() => <MapCover {...p} />} durationInFrames={1} fps={30} width={1920} height={1080} />;
registerRoot(() => (
  <>
    <C id="CoverMap1" p={{ ...base, title: [{ text: '156,000 Men', color: G }, { text: 'In One Day', size: 104 }], titlePos: 'tr', logoPos: 'bl' }} />
    <C id="CoverMap2" p={{ ...base, title: [{ text: 'The Army That', size: 100 }, { text: 'Did Not Exist', color: G, size: 104 }], titlePos: 'tr', logoPos: 'bl' }} />
  </>
));
