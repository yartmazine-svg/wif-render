/** Civil War YouTube covers (3 choices): ChatGPT art + title + inset map. */
import React from 'react';
import { Composition } from 'remotion';
import geoRaw from '../../../../../deliverables/civilwar/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const inset: Inset = { land: geo.land!, box: [-107, 24, -66, 48], layers: [{ g: geo.free!, color: '#24508f' }, { g: geo.border!, color: '#6f86ad' }, { g: geo.csa!, color: '#a33a2a' }], label: { text: '1861', ll: [-104, 27] } };
const G = '#f2b134';
export const Covers: React.FC = () => (
  <>
    <Composition id="Cover1" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover1.png" lines={[{ text: 'HOW THE UNION', size: 110 }, { text: 'CUT THE SOUTH', color: G, size: 130 }, { text: 'APART', size: 110 }]} pos="tl" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover2" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover2.png" lines={[{ text: 'THE ANACONDA', color: G, size: 140 }, { text: 'PLAN', size: 120 }]} pos="tc" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover3" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover3.png" lines={[{ text: 'THE CIVIL WAR', size: 120 }, { text: 'ON THE MAP', color: G, size: 140 }]} pos="tr" inset={inset} insetPos="br" />} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
