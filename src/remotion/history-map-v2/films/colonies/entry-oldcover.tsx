/** Classic history-map cover for colonies: ChatGPT art + title + inset map (render: covers.ts colonies <this file>). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import geoRaw from '../../../../../deliverables/colonies/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const thirteen = ['massachusetts', 'newHampshire', 'rhodeIsland', 'connecticut', 'newYork', 'newJersey', 'pennsylvania', 'delaware', 'maryland', 'virginia', 'carolina', 'georgia'];
const inset: Inset = {
  land: geo.land!, box: [-92, 24, -56, 50],
  layers: [{ g: geo.newFrance!, color: '#24508f' }, { g: geo.florida!, color: '#d9a033' }, ...thirteen.filter((k) => geo[k]).map((k) => ({ g: geo[k]!, color: '#b0222f' }))],
  label: { text: '1607–1763', ll: [-80, 27.5] },
};
const G = '#f2b134';
const Root: React.FC = () => (
  <Composition id="CoverOld" component={() => <Cover logo="img/wif-history-logo.png" img="cover/oldcover.png" lines={[{ text: 'HOW ENGLAND', size: 120 }, { text: 'TOOK AMERICA', color: G, size: 130 }]} pos="tr" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
