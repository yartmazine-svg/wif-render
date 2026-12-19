/** Barbary Wars YouTube covers (3 choices): ChatGPT art + title + inset map (Morocco whole). */
import React from 'react';
import { Composition } from 'remotion';
import geoRaw from '../../../../../deliverables/barbary/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const inset: Inset = { land: geo.land!, box: [-82, 22, 30, 50], layers: [{ g: geo.us1783!, color: '#24508f' }, { g: geo.morocco!, color: '#1f9a55' }, { g: geo.algiers!, color: '#b0222f' }, { g: geo.tunis!, color: '#c4881e' }, { g: geo.tripoli!, color: '#6a3d8f' }], label: { text: '1801', ll: [-40, 30] } };
const G = '#f2b134';
export const Covers: React.FC = () => (
  <>
    <Composition id="Cover1" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover1.png" lines={[{ text: "AMERICA'S", size: 120 }, { text: 'FIRST WAR', color: G, size: 150 }, { text: 'OVERSEAS', size: 120 }]} pos="tl" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover2" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover2.png" lines={[{ text: 'THE SHORES', size: 130 }, { text: 'OF TRIPOLI', color: G, size: 150 }]} pos="tc" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover3" component={() => <Cover logo="img/wif-history-logo.png" img="cover/cover3.png" lines={[{ text: 'USA VS THE', size: 110 }, { text: 'BARBARY', color: G, size: 150 }, { text: 'STATES', size: 110 }]} pos="tr" />} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
