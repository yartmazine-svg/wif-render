/** "Map hero" covers v2 for civilwar (render: node --import tsx scripts/history-map/covers.ts civilwar <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/civilwar/assets/geo.json';
import { MapCover, type MapCoverProps } from '../../MapCover';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const relief = { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] as [number, number, number, number] };
const G = '#f2b134';
const base: Omit<MapCoverProps, 'title'> = {
  land: geo.land, box: [-106, 24, -58, 46], relief,
  layers: [{ g: geo.mexico!, color: '#3f9a4a' }, { g: geo.canada!, color: '#8a8f98' }, { g: geo.terr!, color: '#7fa3d6' }, { g: geo.free!, color: '#2c63b5' }, { g: geo.border!, color: '#7fa3d6' }, { g: geo.csa!, color: '#b5162b' }],
  labels: [{ text: 'UNION', ll: [-94, 41.5], size: 100, spacing: 6 }, { text: 'CONFEDERACY', ll: [-95.5, 31.0], size: 84, rot: -6, spacing: 4 }],
  arrows: [{ from: [-89.3, 37.2], to: [-91.0, 32.2], bend: 0.12, width: 22 }, { from: [-84.4, 33.7], to: [-81.2, 32.1], bend: -0.3, width: 22 }, { from: [-77.0, 38.9], to: [-77.4, 37.6], bend: 0.3 }],
  fires: [[-84.4, 33.8, 0.85], [-77.4, 37.55, 0.7]],
};
const C: React.FC<{ id: string; p: MapCoverProps }> = ({ id, p }) => <Composition id={id} component={() => <MapCover {...p} />} durationInFrames={1} fps={30} width={1920} height={1080} />;
registerRoot(() => (
  <>
    <C id="CoverMap1" p={{ ...base, title: [{ text: 'Cut the South', color: G }, { text: 'In Two', size: 104 }], titlePos: 'tr', logoPos: 'bl' }} />
    <C id="CoverMap2" p={{ ...base, title: [{ text: 'The Anaconda', color: G }, { text: 'Plan', size: 104 }], titlePos: 'tr', logoPos: 'bl' }} />
  </>
));
