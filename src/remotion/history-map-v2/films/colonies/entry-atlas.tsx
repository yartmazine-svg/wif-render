/** TEST entry for the v3 "atlas" look on colonies (ENTRY=entry-atlas.tsx node --import tsx scripts/history-map/film2.ts colonies test …).
 *  Same plan + theme 'atlas', saturated colours, and the new fx: 3D-miniature props, PD portrait diamond, dotted connectors. */
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { link, portrait, prop } from '../../fx';
import { FPS, type Layer, MapFilm, type Plan, durationFrames, timing } from '../../MapFilm';
import { plan as base } from './plan';

const { s, e } = timing(base.timeline);
const g = base.geo as unknown as Record<string, Layer['g']>;
const A0 = s('hook3'), A1 = e('hook4');
const ctx = (k: string, role: string, from = A0, to = A1): Layer => ({ g: g[k]!, role, from, to, fade: 0.01 });
// context map for the hook: who held what around 1664–1676 (simplified)
const context: Layer[] = [
  ...['massachusetts', 'newHampshire', 'rhodeIsland', 'connecticut', 'virginia', 'maryland', 'carolina'].map((k) => ctx(k, 'eng')),
  // the hook goes 1675 -> 1676 -> 1664: New York is English in the first two scenes, Dutch only in the 1664 one
  ...['newYork', 'newJersey', 'delaware'].map((k) => ctx(k, 'eng', A0, s('hook3', 11))), ctx('newNetherland', 'dutch', s('hook3', 11), s('hook3', 14)), ...['newYork', 'newJersey', 'delaware'].map((k) => ctx(k, 'eng', s('hook3', 14), A1)),
  ctx('newFrance', 'fr'), ctx('florida', 'sp'),
];
const plan: Plan = {
  ...base, theme: 'atlas', drift: true, camScale: 0.42, layers: [...context, ...base.layers],
  years: [...base.years.filter(([a]) => a < s('hook3') || a >= s('hook4')), [s('hook3'), '1675'], [s('hook3', 6), '1676'], [s('hook3', 11), '1664']].sort((p, q) => p[0] - q[0]) as Plan['years'],
  labels: [...base.labels,
    { k: 'big', ll: [-73.2, 45.6], text: 'NEW FRANCE', a: s('hook3', 0.5), b: e('hook3'), size: 40 },
    { k: 'big', ll: [-79.2, 37.9], text: 'VIRGINIA', a: s('hook3', 6), b: s('hook3', 11), size: 40 },
    { k: 'big', ll: [-75.4, 42.3], text: 'NEW NETHERLAND', a: s('hook3', 11), b: s('hook3', 14), size: 34 },
    { k: 'big', ll: [-75.4, 42.3], text: 'NEW YORK', a: s('hook3', 14), b: e('hook3'), size: 36 }],
  colors: { ...base.colors, eng: '#d42a35', native: '#4f9e3a', dutch: '#f08a24', fr: '#3b78d8', sp: '#e0b12a', quaker: '#8a5cc2', royal: '#a51d30', neutral: '#9aa0a6', accent: '#f2b134' },
  scenes: (x) => {
    base.scenes(x);
    // New England war, 1675
    prop(x, 'aNEburn', 'props/burning.png', [-72.0, 42.8], s('hook3', 1.4), s('hook3', 5.8), { w: 190 });
    link(x, 'aNElink', [-70.67, 41.96], [-72.0, 42.8], s('hook3', 1.8), s('hook3', 5.8), { caption: "KING PHILIP'S WAR · 1675", d: 0.8, bend: -0.3 });
    // Bacon's Rebellion, 1676
    link(x, 'aVAlink', [-77.4, 37.6], [-76.78, 37.21], s('hook3', 6.6), s('hook3', 10.8), { caption: "BACON'S REBELLION · 1676", d: 0.9, bend: 0.25 });
    prop(x, 'aVAletter', 'props/letter.png', [-77.55, 37.7], s('hook3', 7.4), s('hook3', 10.8), { w: 120, caption: "Rebels' demands" });
    // New Amsterdam, 1664
    prop(x, 'aNYship1', 'props/warship.png', [-72.6, 39.7], s('hook3', 11), e('hook3', 0.3), { w: 130, drift: [-73.4, 40.2] });
    prop(x, 'aNYship2', 'props/warship.png', [-71.4, 39.8], s('hook3', 11.5), e('hook3', 0.3), { w: 105, drift: [-72.4, 40.25] });
    portrait(x, 'aStuy', 'portraits/stuyvesant.jpg', [-76.6, 41.75], s('hook3', 12.2), e('hook3', 0.3), 'PETER STUYVESANT', { sub: 'Dutch director-general', color: '#f08a24' });
    link(x, 'aNYlink', [-76.0, 41.3], [-74.01, 40.71], s('hook3', 12.6), e('hook3', 0.3), { caption: 'SURRENDER · 1664', d: 0.7 });
  },
};
const Film: React.FC<{ withAudio: boolean; noIll?: boolean }> = ({ withAudio, noIll }) => <MapFilm plan={plan} withAudio={withAudio} noIll={noIll} />;
registerRoot(() => <Composition id="Film" component={Film} durationInFrames={durationFrames(plan.timeline)} fps={FPS} width={1920} height={1080} defaultProps={{ withAudio: true }} />);
