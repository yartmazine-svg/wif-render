/** "Map hero" covers v2 for lewisclark (render: node --import tsx scripts/history-map/covers.ts lewisclark <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/lewisclark/assets/geo.json';
import { MapCover, type MapCoverProps } from '../../MapCover';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const relief = { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] as [number, number, number, number] };
const G = '#f2b134';
const base: Omit<MapCoverProps, 'title'> = {
  land: geo.land, box: [-136, 25, -62, 57], relief,
  layers: [{ g: geo.newSpain!, color: '#3f9a4a' }, { g: geo.florida!, color: '#3f9a4a' }, { g: geo.canada!, color: '#b5162b' }, { g: geo.us1803!, color: '#2c63b5' }, { g: geo.purchase!, color: '#e8a630' }, { g: geo.oregon!, color: '#7a8f3c', hatch: true }],
  labels: [{ text: 'UNKNOWN', ll: [-103, 37], size: 100, rot: -10, spacing: 6 }, { text: 'OREGON', ll: [-119, 43.5], size: 60, rot: -15 }, { text: 'USA', ll: [-80, 37], size: 90 }],
  arrows: [{ from: [-90.2, 38.6], to: [-100.8, 47.0], bend: 0.2, color: G }, { from: [-101.2, 47.3], to: [-123.6, 46.2], bend: 0.08, color: G }],
};
const C: React.FC<{ id: string; p: MapCoverProps }> = ({ id, p }) => <Composition id={id} component={() => <MapCover {...p} />} durationInFrames={1} fps={30} width={1920} height={1080} />;
registerRoot(() => (
  <>
    <C id="CoverMap1" p={{ ...base, title: [{ text: '8,000 Miles', color: G }, { text: 'Into the Unknown', size: 96 }], titlePos: 'tr', logoPos: 'bl' }} />
    <C id="CoverMap2" p={{ ...base, title: [{ text: 'Across America', size: 100 }, { text: 'Before the Map', color: G, size: 100 }], titlePos: 'tr', logoPos: 'bl' }} />
  </>
));
