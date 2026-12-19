/** Stand-alone entry for film "lewisclark" (bundled by scripts/history-map/film2.ts, publicDir deliverables/lewisclark/assets). */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { FPS, MapFilm, durationFrames } from '../../MapFilm';
import { plan } from './plan';
import { Covers } from './covers';

const Film: React.FC<{ withAudio: boolean; noIll?: boolean }> = ({ withAudio, noIll }) => <MapFilm plan={plan} withAudio={withAudio} noIll={noIll} />;
registerRoot(() => <><Composition id="Film" component={Film} durationInFrames={durationFrames(plan.timeline)} fps={FPS} width={1920} height={1080} defaultProps={{ withAudio: true }} /><Covers /></>);
