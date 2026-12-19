/** "Epic" cover for seven-years (render: node --import tsx scripts/history-map/covers.ts seven-years <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/seven-years/assets/geo.json';
import { CoverEpic } from '../../CoverEpic';
import type { Geo, MP } from '../../MapFilm';

const geo = geoRaw as unknown as Geo & Record<string, MP>;
const r = geo.region;
registerRoot(() => (
  <Composition id="CoverEpic" component={() => (
    <CoverEpic art="cover/epic.png"
      map={{ land: geo.land, box: [-104, 18, -40, 58], relief: { img: 'relief.jpg', region: [r.W, r.S, r.E, r.N] }, landColor: '#b8d64a', reliefOpacity: 0.95, sea: ['#1d5f8f', '#061a2c'],
        layers: [{ g: geo.canada!, color: '#3fae3a' }, { g: geo.louisianaE!, color: '#3fae3a' }, { g: geo.louisianaW!, color: '#3fae3a' }, { g: geo.florida!, color: '#f2c230' }, { g: geo.newSpain!, color: '#f2c230' }, { g: geo.thirteen!, color: '#e3161f' }],
        fires: [[-79.65, 39.88, 0.7]] }}
      arrow={{ x1: 470, y1: 640, x2: 1080, y2: 330, bend: 0.22 }} />
  )} durationInFrames={1} fps={30} width={1920} height={1080} />
));
