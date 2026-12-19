/** "Map hero" covers v2 for alaska (render: node --import tsx scripts/history-map/covers.ts alaska <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/alaska/assets/geo.json';
import { MapCover, type MapCoverProps } from '../../MapCover';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const relief = { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] as [number, number, number, number] };
const G = '#f2b134';
const base: Omit<MapCoverProps, 'title'> = {
  land: geo.land, box: [-205, 44, -101, 74], relief,
  layers: [{ g: geo.russiaFE!, color: '#b5162b' }, { g: geo.canada!, color: '#3f9a4a' }, { g: geo.westUS!, color: '#2c63b5' }, { g: geo.alaska!, color: '#e8a630' }],
  labels: [{ text: 'ALASKA', ll: [-152, 64.5], size: 120, rot: -6, spacing: 8 }, { text: 'RUSSIA', ll: [-197.5, 57], size: 66, rot: -75 }, { text: '$7.2 MILLION', ll: [-168, 56.6], size: 64, color: G }],
  arrows: [{ from: [-184, 60.5], to: [-160, 61.5], bend: -0.25, color: G }],
};
const C: React.FC<{ id: string; p: MapCoverProps }> = ({ id, p }) => <Composition id={id} component={() => <MapCover {...p} />} durationInFrames={1} fps={30} width={1920} height={1080} />;
registerRoot(() => (
  <>
    <C id="CoverMap1" p={{ ...base, title: [{ text: 'Russia Sold This', size: 100 }, { text: 'For 2¢ an Acre', color: G }], titlePos: 'tl', logoPos: 'bl' }} />
    <C id="CoverMap2" p={{ ...base, title: [{ text: 'Why Russia', size: 104 }, { text: 'Sold Alaska', color: G }], titlePos: 'tl', logoPos: 'bl' }} />
  </>
));
