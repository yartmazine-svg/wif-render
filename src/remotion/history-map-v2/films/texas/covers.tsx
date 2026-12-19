/** Texas / Mexican-American War YouTube covers (3 choices): ChatGPT art + title + inset map. */
import React from 'react';
import { Composition } from 'remotion';
import geoRaw from '../../../../../deliverables/texas/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const inset: Inset = { land: geo.land!, box: [-126, 14, -76, 50], layers: [{ g: geo.usPre!, color: '#24508f' }, { g: geo.mexico!, color: '#2f7a4a' }, { g: geo.texasClaim!, color: '#b0222f' }, { g: geo.cession!, color: '#d9a033' }], label: { text: '1848', ll: [-121, 20] } };
const G = '#f2b134';
export const Covers: React.FC = () => (
  <>
    <Composition id="Cover1" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover1.png" lines={[{ text: 'HOW MEXICO', size: 120 }, { text: 'LOST ITS NORTH', color: G, size: 130 }]} pos="tl" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover2" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover2.png" lines={[{ text: '525,000 SQ MILES', color: G, size: 130 }, { text: 'IN ONE TREATY', size: 110 }]} pos="tc" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover3" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover3.png" lines={[{ text: 'DESTINY', size: 130 }, { text: 'OR LAND GRAB?', color: G, size: 120 }]} pos="tr" inset={inset} insetPos="br" />} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
