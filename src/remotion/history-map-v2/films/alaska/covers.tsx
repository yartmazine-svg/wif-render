/** Alaska Purchase YouTube covers (3 choices): ChatGPT art + title + inset map. */
import React from 'react';
import { Composition } from 'remotion';
import geoRaw from '../../../../../deliverables/alaska/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const inset: Inset = { land: geo.land!, box: [-200, 40, -110, 73], layers: [{ g: geo.canada!, color: '#b0222f' }, { g: geo.westUS!, color: '#24508f' }, { g: geo.alaska!, color: '#d9a033' }], label: { text: '1867', ll: [-186, 44] } };
const G = '#f2b134';
export const Covers: React.FC = () => (
  <>
    <Composition id="Cover1" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover1.png" lines={[{ text: 'ALASKA', color: G, size: 170 }, { text: 'FOR 2¢ AN ACRE', size: 100 }]} pos="tl" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover2" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover2.png" lines={[{ text: "SEWARD'S FOLLY?", color: G, size: 130 }, { text: '$7.2 MILLION', size: 110 }]} pos="tc" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover3" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover3.png" lines={[{ text: 'WHY RUSSIA', size: 120 }, { text: 'SOLD ALASKA', color: G, size: 130 }]} pos="tr" inset={inset} insetPos="br" />} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
