/** Lewis and Clark YouTube covers (3 choices): ChatGPT art + title + inset map with the route. */
import React from 'react';
import { Composition } from 'remotion';
import geoRaw from '../../../../../deliverables/lewisclark/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const inset: Inset = { land: geo.land!, box: [-126, 26, -66, 52], layers: [{ g: geo.us1803!, color: '#24508f' }, { g: geo.purchase!, color: '#c99a48' }, { g: geo.oregon!, color: '#6f7f4f' }], label: { text: '1804', ll: [-120, 30] } };
const G = '#f2b134';
export const Covers: React.FC = () => (
  <>
    <Composition id="Cover1" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover1.png" lines={[{ text: '8,000 MILES', color: G, size: 160 }, { text: 'INTO THE', size: 100 }, { text: 'UNKNOWN', size: 150 }]} pos="tl" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover2" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover2.png" lines={[{ text: 'ACROSS AMERICA', size: 120 }, { text: 'BEFORE THE MAP', color: G, size: 120 }]} pos="tc" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover3" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover3.png" lines={[{ text: 'WHO KEPT', size: 120 }, { text: 'THEM ALIVE?', color: G, size: 150 }]} pos="tr" inset={inset} insetPos="br" />} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
