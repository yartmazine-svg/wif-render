/** "Map hero" covers for colonies (render: node --import tsx scripts/history-map/covers.ts colonies <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/colonies/assets/geo.json';
import { MapCover, type MapCoverProps } from '../../MapCover';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const relief = { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] as [number, number, number, number] };
const G = '#f2b134', RED = '#b0222f';
const thirteen = ['massachusetts', 'newHampshire', 'rhodeIsland', 'connecticut', 'newYork', 'newJersey', 'pennsylvania', 'delaware', 'maryland', 'virginia', 'carolina', 'georgia'];
const base: Omit<MapCoverProps, 'title'> = {
  land: geo.land, box: [-93, 26.5, -45, 48.5], relief,
  layers: [{ g: geo.newFrance!, color: '#3d6db0', hatch: true }, { g: geo.florida!, color: '#c9a227', hatch: true }, ...thirteen.map((k) => ({ g: geo[k] as MP, color: RED }))],
  labels: [{ text: '13 COLONIES', ll: [-79.5, 36.0], size: 64, spacing: 4, color: G, rot: -8 }, { text: 'NEW FRANCE', ll: [-86.5, 42.5], size: 46 }, { text: 'SPANISH FLORIDA', ll: [-81.0, 28.0], size: 30 }],
  arrows: [{ from: [-48, 40], to: [-75.4, 37.3], bend: 0.12 }, { from: [-48, 44], to: [-69.6, 42.1], bend: -0.1 }],
  fires: [[-76.78, 37.21, 0.5], [-71.6, 42.1, 0.45]],
};
const C: React.FC<{ id: string; p: MapCoverProps }> = ({ id, p }) => <Composition id={id} component={() => <MapCover {...p} />} durationInFrames={1} fps={30} width={1920} height={1080} />;
registerRoot(() => (
  <>
    <C id="CoverMap1" p={{ ...base, labels: base.labels.slice(1), title: [{ text: '13 Colonies', color: G, size: 130 }, { text: 'By Accident', size: 104 }], titlePos: 'tr', logoPos: 'bl' }} />
    <C id="CoverMap2" p={{ ...base, title: [{ text: 'How England', size: 104 }, { text: 'Took America', color: G, size: 116 }], titlePos: 'tr', logoPos: 'bl' }} />
  </>
));
