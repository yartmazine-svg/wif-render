/** Film 7 YouTube covers (3 choices): ChatGPT art + title + exact inset map (Morocco whole). */
import React from 'react';
import { Composition } from 'remotion';
import geoRaw from '../../../../../deliverables/carthage-v2/assets/geo.json';
import { Cover, type Inset } from '../../Cover';
import type { MP } from '../../MapFilm';

const geo = geoRaw as unknown as Record<string, MP>;
const inset: Inset = { land: geo.land!, box: [-12, 26, 37, 48], layers: [{ g: geo.rome237!, color: '#b0222f' }, { g: geo.carthage218!, color: '#6a3d8f' }, { g: geo.morocco!, color: '#1f9a55' }], label: { text: '218 BC', ll: [3, 34] } };
const G = '#f2b134';
export const Covers: React.FC = () => (
  <>
    <Composition id="Cover1" component={() => <Cover img="cover/cover1.png" lines={[{ text: 'HANNIBAL', size: 160 }, { text: 'VS ROME', color: G, size: 160 }]} pos="tl" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover2" component={() => <Cover img="cover/cover2.png" lines={[{ text: 'ROME VS', size: 130 }, { text: 'CARTHAGE', color: G, size: 160 }]} pos="tc" inset={inset} insetPos="bl" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cover3" component={() => <Cover img="cover/cover3.png" lines={[{ text: 'THE WAR THAT', size: 110 }, { text: 'MADE ROME', color: G, size: 150 }]} pos="tr" />} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
