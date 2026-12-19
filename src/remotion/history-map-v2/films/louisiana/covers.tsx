/** Louisiana Purchase YouTube covers (3 choices): ChatGPT art + title + inset map. */
import React from 'react';
import { Composition } from 'remotion';
import geoRaw from '../../../../../deliverables/louisiana/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const inset: Inset = { land: geo.land!, box: [-126, 24, -64, 50], layers: [{ g: geo.us1803!, color: '#24508f' }, { g: geo.purchase!, color: '#d9a033' }], label: { text: '1803', ll: [-120, 28] } };
const G = '#f2b134';
export const Covers: React.FC = () => (
  <>
    <Composition id="Cover1" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover1.png" lines={[{ text: 'AMERICA', size: 140 }, { text: 'DOUBLED', color: G, size: 160 }, { text: 'OVERNIGHT', size: 120 }]} pos="tl" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover2" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover2.png" lines={[{ text: 'HALF A CONTINENT', size: 110 }, { text: 'FOR $15 MILLION', color: G, size: 120 }]} pos="tc" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover3" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover3.png" lines={[{ text: 'WHY NAPOLEON', size: 110 }, { text: 'SOLD IT', color: G, size: 160 }]} pos="tr" inset={inset} insetPos="br" />} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
