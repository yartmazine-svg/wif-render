/** "Epic" cover for colonies (render: node --import tsx scripts/history-map/covers.ts colonies <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/colonies/assets/geo.json';
import { CoverEpic } from '../../CoverEpic';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
const thirteen = ['massachusetts', 'newHampshire', 'rhodeIsland', 'connecticut', 'newYork', 'newJersey', 'pennsylvania', 'delaware', 'maryland', 'virginia', 'carolina', 'georgia'];
registerRoot(() => (
  <Composition id="CoverEpic" component={() => (
    <CoverEpic art="cover/epic.png"
      map={{ land: geo.land, box: [-92, 22, -32, 52], relief: { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] }, landColor: '#b8d64a', reliefOpacity: 0.95, sea: ['#1d5f8f', '#061a2c'],
        layers: [{ g: geo.newFrance!, color: '#3fae3a' }, { g: geo.florida!, color: '#f2c230' }, ...thirteen.map((k) => ({ g: geo[k]!, color: '#e3161f' }))] }}
      arrow={{ x1: 470, y1: 600, x2: 1130, y2: 300, bend: 0.22 }} />
  )} durationInFrames={1} fps={30} width={1920} height={1080} />
));
