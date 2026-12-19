/** "Map hero" covers v2 for louisiana (render: node --import tsx scripts/history-map/covers.ts louisiana <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/louisiana/assets/geo.json';
import { MapCover, type MapCoverProps } from '../../MapCover';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const relief = { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] as [number, number, number, number] };
const G = '#f2b134';
const base: Omit<MapCoverProps, 'title'> = {
  land: geo.land, box: [-128, 22, -61, 52], relief,
  layers: [{ g: geo.newSpain!, color: '#3f9a4a' }, { g: geo.florida!, color: '#3f9a4a' }, { g: geo.canada!, color: '#b5162b' }, { g: geo.us1803!, color: '#2c63b5' }, { g: geo.purchase!, color: '#e8a630' }],
  labels: [{ text: 'LOUISIANA', ll: [-103, 40], size: 96, rot: -14, spacing: 6 }, { text: 'USA', ll: [-82, 36], size: 90 }, { text: 'SPAIN', ll: [-110, 30], size: 70, rot: -8 }, { text: 'BRITAIN', ll: [-108, 50.3], size: 60 }],
  arrows: [{ from: [-84, 37.5], to: [-95, 36.5], bend: -0.25 }],
};
const C: React.FC<{ id: string; p: MapCoverProps }> = ({ id, p }) => <Composition id={id} component={() => <MapCover {...p} />} durationInFrames={1} fps={30} width={1920} height={1080} />;
registerRoot(() => (
  <>
    <C id="CoverMap1" p={{ ...base, title: [{ text: 'Half a Continent', size: 104 }, { text: 'For $15 Million', color: G }], titlePos: 'tr', logoPos: 'bl' }} />
    <C id="CoverMap2" p={{ ...base, title: [{ text: 'Why Napoleon', size: 104 }, { text: 'Sold It', color: G }], titlePos: 'tr', logoPos: 'bl' }} />
  </>
));
