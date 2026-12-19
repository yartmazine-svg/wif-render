/** Classic cover for seven-years: ChatGPT art + title + inset map (render: covers.ts seven-years <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/seven-years/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const inset: Inset = {
  land: geo.land!, box: [-100, 0, 100, 66],
  layers: [...['thirteen', 'britain', 'prussia', 'bengal'].map((k) => ({ g: geo[k]!, color: '#b0222f' })), ...['canada', 'louisianaE', 'louisianaW', 'france', 'austria', 'russia'].map((k) => ({ g: geo[k]!, color: '#24508f' }))],
  label: { text: '1754–1763', ll: [-40, 10] },
};
const G = '#f2b134';
registerRoot(() => (
  <Composition id="CoverOld" component={() => <Cover logo="img/wif-history-logo.png" img="cover/oldcover.png" lines={[{ text: 'WORLD WAR', size: 120 }, { text: 'ZERO', color: G, size: 170 }]} pos="tr" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
));
