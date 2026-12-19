/** D-Day YouTube covers (3 choices): ChatGPT art + title + inset map. */
import React from 'react';
import { Composition } from 'remotion';
import geoRaw from '../../../../../deliverables/dday/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const inset: Inset = { land: geo.land!, box: [-6, 46, 6, 53], layers: [{ g: geo.uk!, color: '#b0222f' }, { g: geo.occZone!, color: '#6f6f6f' }, { g: geo.bh24!, color: '#24508f' }, { g: geo.calais!, color: '#9b59b6' }], label: { text: '1944', ll: [-5, 47] } };
const G = '#f2b134';
export const Covers: React.FC = () => (
  <>
    <Composition id="Cover1" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover1.png" lines={[{ text: 'D-DAY', color: G, size: 190 }, { text: 'ON THE MAP', size: 100 }]} pos="tl" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover2" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover2.png" lines={[{ text: 'THE ARMY', size: 110 }, { text: 'THAT DID NOT EXIST', color: G, size: 100 }]} pos="tc" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover3" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover3.png" lines={[{ text: '156,000 MEN', color: G, size: 130 }, { text: 'IN ONE DAY', size: 120 }]} pos="tr" inset={inset} insetPos="br" />} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
