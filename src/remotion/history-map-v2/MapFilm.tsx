/**
 * Generic history-map film renderer (parchment + pro stick men), generalised from ottoman/film/Film.tsx.
 * Each film supplies a Plan (geo, timeline, camera, layers, labels, cards, illustrations, arrows, stick-men scenes).
 * v2 (2026-12-15): old-atlas sea ripples + graticule, inner border bands, ink draw-on of new borders, compass rose,
 *   paper halo + drop shadow under stick men / castles.
 * Assets come from the film's publicDir: Montserrat-VF.ttf, Montserrat-Italic-VF.ttf, relief.jpg, mix.wav, img/, ill/, cover/.
 */
import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { type Ctx, type LL, lin, ramp, win } from './lib';
import { Clouds, Ships, WaveMarks, bleedCircle, seaSpots, wobbleGeo } from './mapcraft';

export const FPS = 30;
export type MP = number[][][][];
export interface Geo { region: { W: number; S: number; E: number; N: number }; land: MP; [k: string]: unknown }
export interface Timeline { duration: number; beats: { id: string; chapter: string; start: number; end: number }[] }
export interface Layer { g: MP; role: string; from: number; to: number; reveal?: LL; rd?: number; hatch?: boolean; fade?: number }
export interface Label { k: 'tag' | 'big' | 'note'; ll: LL; text: string; a: number; b: number; size?: number; color?: string }
export interface CardDef { img: string; name: string; dates: string; a: number; b: number }
export interface IllDef { img: string; a: number; d: number; caption?: string }
export interface ArrowDef { from: LL; to: LL; a: number; d: number; bend?: number; hold?: number; color?: string }
export interface Plan {
  geo: Geo; timeline: Timeline; colors: Record<string, string>; hatchRoles: string[];
  cam: [number, number, number, number][]; layers: Layer[]; years: [number, string][]; rewind?: { a: number; b: number; from: number; to: number; suffix?: string };
  labels: Label[]; cards: CardDef[]; ills: IllDef[]; arrows: ArrowDef[];
  scenes: (x: Ctx) => void; mapExtra?: (t: number, pathOf: (mp: MP) => string) => React.ReactNode;
  endTitle: string; endSub?: string; sources: string; cover?: string; relief?: string; wash?: string;
  /** v2.2 opt-in camera: punch-ins [t, hold s = 2.2, amount = 0.35] and a gentle handheld drift */ punch?: [number, number?, number?][]; drift?: boolean;
  /** top-right watermark + end-card logo (publicDir path); default img/wif-logo-clean.png (darkened) */ logo?: string;
  /** v3: multiplies every camera zoom (atlas films read better wider) */ camScale?: number;
  /** v3 (2026-12-19, opt-in): 'atlas' = dark sea, grey relief land, saturated flat territories with white edges, white label
   *  boxes, gold-on-black date pill bottom-right, no paper wash/compass/clouds. Default 'parchment' = unchanged v2 look. */ theme?: 'parchment' | 'atlas';
  /** v3.1 speed (2026-12-19, opt-in): skip drawing the map while a full-screen overlay (battle board, scene) covers it */ hideMap?: (t: number) => boolean;
  /** v3.1 speed (opt-in, atlas): pre-filtered relief images [multiply layer, screen layer] instead of CSS filters on relief.jpg */ reliefBaked?: [string, string];
}
/** Atlas theme palette (also used by fx helpers). */
export const ATLAS = { sea: '#0a0f15', land: '#7a8087', edge: '#f2f0ea', ink: '#0d1117', box: '#fbfaf6' };

export const INK = '#2a1d10', PAPER = '#f3e6c6';
// v2.1 old-atlas sea: deep water darker, banded shallows lighter toward the coast, teal ink for sea marks
const SEA = ['#93aba2', '#a3b8ab', '#b0c2b2', '#bccab8', '#c8d2bf'], SEA_INK = '#2d4844';
const font = "'Mont', 'Montserrat', sans-serif";

const fontHandle = delayRender('montserrat');
Promise.all([
  new FontFace('Mont', `url(${staticFile('Montserrat-VF.ttf')})`, { weight: '100 900', style: 'normal' }).load(),
  new FontFace('Mont', `url(${staticFile('Montserrat-Italic-VF.ttf')})`, { weight: '100 900', style: 'italic' }).load(),
]).then((fs) => { fs.forEach((f) => document.fonts.add(f)); continueRender(fontHandle); }).catch(() => continueRender(fontHandle));

/** Timing helpers bound to a timeline: s(id, off) = beat start + off, e(id, off) = beat end + off. */
export function timing(tl: Timeline) {
  const ST = new Map(tl.beats.map((b) => [b.id, b.start])), EN = new Map(tl.beats.map((b) => [b.id, b.end]));
  const s = (id: string, o = 0) => { const v = ST.get(id); if (v === undefined) throw new Error('beat ' + id); return v + o; };
  const e = (id: string, o = 0) => { const v = EN.get(id); if (v === undefined) throw new Error('beat ' + id); return v + o; };
  return { s, e, T: tl.duration };
}
export const durationFrames = (tl: Timeline) => Math.ceil(tl.duration * FPS);

const Pill: React.FC<{ text: string; o: number }> = ({ text, o }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 44, display: 'flex', justifyContent: 'center', opacity: o }}>
    <div style={{ background: INK, color: PAPER, fontFamily: font, fontWeight: 800, fontSize: 40, padding: '8px 32px', borderRadius: 40, letterSpacing: 1, border: `2px solid ${PAPER}` }}>{text}</div>
  </div>
);
const Card: React.FC<{ src: string; name: string; dates: string; o: number }> = ({ src, name, dates, o }) => (
  <div style={{ position: 'absolute', right: 70, top: 140, width: 330, opacity: o, transform: `translateX(${(1 - o) * 60}px) rotate(-1.5deg)`, background: PAPER, padding: 10, border: `3px solid ${INK}`, boxShadow: '0 16px 40px rgba(42,29,16,0.45)', zIndex: 8 }}>
    <Img src={staticFile(src)} style={{ width: '100%', height: 390, objectFit: 'cover', objectPosition: 'top', filter: 'sepia(0.3)' }} />
    <div style={{ fontFamily: font, fontStyle: 'italic', fontWeight: 900, fontSize: 30, color: INK, marginTop: 8, lineHeight: 1.05 }}>{name}</div>
    <div style={{ fontFamily: font, fontWeight: 700, fontSize: 19, color: '#6b4a2a' }}>{dates}</div>
  </div>
);

export const MapFilm: React.FC<{ plan: Plan; withAudio: boolean; noIll?: boolean }> = ({ plan, withAudio, noIll }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const { geo, timeline: TL, colors: COL } = plan;
  const A = plan.theme === 'atlas';
  const T = TL.duration, total = durationFrames(TL);
  if ((frame === 0 || frame === total - 1) && plan.cover) return <AbsoluteFill><Img src={staticFile(plan.cover)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></AbsoluteFill>;

  const PX = 60; const { W, N, E, S } = geo.region; const PW = (E - W) * PX, PH = (N - S) * PX;
  const toP = (lon: number, lat: number): [number, number] => [(lon - W) * PX, (N - lat) * PX];
  const pathOf = (mp: MP) => { const c = pathCache.get(mp); if (c) return c; const s = mp.map((p) => p.map((r) => r.map(([x, y], i) => { const [a, b] = toP(x!, y!); return `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`; }).join('') + 'Z').join('')).join(''); pathCache.set(mp, s); return s; };
  /** v2.1: hand-drawn territory outline (inland borders wobble, coast stays exact). */
  const pathW = (mp: MP) => pathOf(wobbleGeo(mp, geo.land));
  const spots = seaSpots(geo.land, geo.region);

  // camera
  const K = plan.cam;
  // fly to each key in <= 3.4 s, then hold with a slow push-in (stills settle, motion stays alive)
  const camAt = (tt: number) => {
    let j = 0; while (j < K.length - 2 && tt > K[j + 1]![0]) j++;
    const a = K[j]!, b = K[j + 1]!; const span = b[0] - a[0]; const mv = Math.min(span, 3.4);
    const k = ramp(tt, b[0] - mv, mv); const hold = tt < b[0] - mv ? lin(tt, a[0], Math.max(0.1, span - mv)) : 1;
    return { a, b, k, z: (plan.camScale ?? 1) * Math.exp(Math.log(a[3]) + (Math.log(b[3]) - Math.log(a[3])) * k) * (1 + (A ? 0.09 : 0.035) * hold * (1 - k)) };
  };
  const { a: ka, b: kb, k: kk, z: z0 } = camAt(t);
  // v2.2 (opt-in): punch-ins — fast zoom-in hits (0.22 s) on a key moment, held, then eased back; plus a gentle handheld drift
  let pm = 1;
  for (const [pt, pd = 2.2, pa = 0.35] of plan.punch ?? []) { if (t < pt || t > pt + pd + 0.7) continue; pm *= 1 + pa * (Easing.out(Easing.cubic)(Math.min(1, (t - pt) / 0.22)) - ramp(t, pt + pd, 0.7)); }
  const z = z0 * pm;
  const dX = plan.drift ? Math.sin(t * 0.37) * 10 + Math.sin(t * 0.91 + 1.3) * 4 : 0, dY = plan.drift ? Math.cos(t * 0.29) * 7 + Math.sin(t * 0.77) * 3 : 0;
  const [cx, cy] = toP(ka[1] + (kb[1] - ka[1]) * kk, ka[2] + (kb[2] - ka[2]) * kk);
  // how "big" the current camera flight is (0 = holding), for fly-through clouds
  const move = Math.sin(Math.PI * kk) * Math.min(1, Math.abs(Math.log(kb[3] / ka[3])) * 1.2 + Math.hypot(kb[1] - ka[1], kb[2] - ka[2]) / 12);
  const scr = (ll: LL) => { const [px, py] = toP(ll[0], ll[1]); return [(px - cx) * z + 960 + dX, (py - cy) * z + 540 + dY] as const; };

  const layerEls = plan.layers.map((ly, li) => {
    if (t < ly.from || t > ly.to + 0.8) return null;
    const fi = ly.reveal ? 1 : ramp(t, ly.from, ly.fade ?? 0.8); const fo = ly.to >= 1e8 ? 1 : 1 - ramp(t, ly.to, 0.8); const o = fi * fo;
    if (o <= 0.001) return null;
    let clip: React.ReactNode = null;
    if (ly.reveal) { const k = ramp(t, ly.from, ly.rd ?? 1.2); const [rx, ry] = toP(ly.reveal[0], ly.reveal[1]); clip = <clipPath id={`rv${li}`}><path d={bleedCircle(rx, ry, k * 4600 + 1, li * 3.7)} /></clipPath>; }
    const col = COL[ly.role] ?? '#888';
    const d = pathW(ly.g);
    if (A) { const dA = pathOf(ly.g); // atlas: solid saturated fill, crisp white edge (exact borders, no wobble)
      return <g key={li} opacity={o} clipPath={clip ? `url(#rv${li})` : undefined}>{clip}<path d={dA} fill={ly.hatch ? `url(#h-${ly.role})` : col} fillRule="evenodd" stroke={ATLAS.edge} strokeOpacity={0.85} strokeWidth={1.6 / z} /></g>; }
    // watercolor territory: flat wash + pigment pooled at the edge (dark rim, then a colour band) + hand-drawn outline
    return <g key={li} opacity={o} clipPath={clip ? `url(#rv${li})` : undefined}>{clip}<clipPath id={`lc${li}`}><path d={d} /></clipPath><path d={d} fill={ly.hatch ? `url(#h-${ly.role})` : col} fillRule="evenodd" stroke={ly.hatch ? col : INK} strokeOpacity={ly.hatch ? 0.8 : 0.5} strokeWidth={1.8 / z} />
      {ly.hatch ? null : <g clipPath={`url(#lc${li})`}><path d={d} fill="none" stroke={col} strokeWidth={22 / z} opacity={0.8} /><path d={d} fill="none" stroke={INK} strokeWidth={7 / z} opacity={0.22} /></g>}</g>;
  });
  // v2: new borders are inked on (a pen tracing the outline) during their first 2.6 s
  const inkEls = plan.layers.map((ly, li) => {
    if (ly.hatch || t < ly.from || t > ly.from + 3.2) return null;
    const k = lin(t, ly.from, 2.6), o = 1 - ramp(t, ly.from + 2.6, 0.6);
    return <path key={'ink' + li} d={A ? pathOf(ly.g) : pathW(ly.g)} pathLength={1} fill="none" stroke={A ? '#ffffff' : INK} strokeWidth={3.2 / z} strokeDasharray={`${k} 1`} strokeLinecap="round" opacity={0.85 * o} />;
  });
  const grat: React.ReactNode[] = [];
  for (let lo = Math.ceil(W / 5) * 5; lo <= E; lo += 5) { const [a] = toP(lo, 0); grat.push(<line key={'lo' + lo} x1={a} y1={0} x2={a} y2={PH} />); }
  for (let la = Math.ceil(S / 5) * 5; la <= N; la += 5) { const [, b] = toP(0, la); grat.push(<line key={'la' + la} x1={0} y1={b} x2={PW} y2={b} />); }

  const x: Ctx = { t, scr, svg: [], html: [], z, zAt: (tt: number) => camAt(tt).z };
  plan.scenes(x);

  const arrows = plan.arrows.map((ar) => {
    const k = ramp(t, ar.a, ar.d); if (k <= 0) return null; const op = 1 - ramp(t, ar.a + ar.d + (ar.hold ?? 4), 0.6); if (op <= 0) return null;
    const bend = ar.bend ?? -0.15, col = A && (!ar.color || ar.color === INK) ? '#ffffff' : ar.color ?? INK;
    const [x1, y1] = toP(ar.from[0], ar.from[1]), [x2, y2] = toP(ar.to[0], ar.to[1]);
    const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend; const len = Math.hypot(x2 - x1, y2 - y1) * 1.2;
    const qx = (1 - k) ** 2 * x1 + 2 * (1 - k) * k * mx + k ** 2 * x2, qy = (1 - k) ** 2 * y1 + 2 * (1 - k) * k * my + k ** 2 * y2;
    const tx = 2 * (1 - k) * (mx - x1) + 2 * k * (x2 - mx), ty = 2 * (1 - k) * (my - y1) + 2 * k * (y2 - my);
    if (A) { // atlas: white dotted line drawn on, with a head
      const mask = `arm${ar.a}-${ar.from[0]}`.replace(/\./g, '_');
      return <g key={`ar${ar.a}-${ar.from[0]}`} opacity={op}><mask id={mask} maskUnits="userSpaceOnUse" x={-1e5} y={-1e5} width={2e5} height={2e5}><path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke="#fff" strokeWidth={14 / z} strokeDasharray={`${len * k} ${len * 2}`} /></mask>
        <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke={col} strokeWidth={5 / z} strokeDasharray={`${0.1 / z} ${14 / z}`} strokeLinecap="round" mask={`url(#${mask})`} />
        <path d="M-18,-12 L4,0 L-18,12 z" fill={col} transform={`translate(${qx},${qy}) rotate(${(Math.atan2(ty, tx) * 180) / Math.PI}) scale(${1.3 / z})`} /></g>; }
    return <g key={`ar${ar.a}-${ar.from[0]}`} opacity={op}><path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke={col} strokeWidth={7 / z} strokeDasharray={`${len * k} ${len * 2}`} strokeLinecap="round" />
      <path d="M-18,-12 L4,0 L-18,12 z" fill={col} transform={`translate(${qx},${qy}) rotate(${(Math.atan2(ty, tx) * 180) / Math.PI}) scale(${1.5 / z})`} /></g>;
  });

  const ill = (noIll ? [] : plan.ills).map((il) => { const o = win(t, il.a, il.a + il.d, 0.5); if (o <= 0) return null; const kb2 = lin(t, il.a, il.d);
    return <AbsoluteFill key={il.img + il.a} style={{ zIndex: 20, opacity: o, background: 'rgba(42,29,16,0.55)', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 1480, height: 833, border: `10px solid ${PAPER}`, outline: `3px solid ${INK}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', overflow: 'hidden', position: 'relative' }}>
        <Img src={staticFile(il.img)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.02 + kb2 * 0.08}) translateX(${(kb2 - 0.5) * -20}px)` }} />
        <div style={{ position: 'absolute', right: 10, bottom: 6, fontFamily: font, fontSize: 14, fontWeight: 700, color: 'rgba(243,230,198,0.8)' }}>{il.caption ?? 'AI illustration'}</div>
      </div></AbsoluteFill>; });

  const chapStarts: { a: number; title: string; n: number }[] = []; { let prev = ''; let n = 0; for (const b of TL.beats) { if (b.chapter !== prev) { prev = b.chapter; if (b.chapter.startsWith('Chapter')) { n++; chapStarts.push({ a: b.start - 1.2, title: b.chapter.replace(/^Chapter \d+ — /, ''), n }); } } } }
  const chap = chapStarts.map((ch) => { const o = win(t, ch.a, ch.a + 3.6, 0.5); if (o <= 0) return null;
    if (A) return <div key={ch.n} style={{ position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${(1 - o) * -20}px)`, zIndex: 9 }}>
      <div style={{ background: 'rgba(10,15,21,0.92)', border: '2px solid rgba(255,255,255,0.25)', borderRadius: 10, padding: '8px 40px 12px', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.6)' }}>
        <div style={{ fontFamily: font, fontWeight: 800, fontSize: 20, letterSpacing: 6, color: '#f2b134' }}>CHAPTER {ch.n}</div>
        <div style={{ fontFamily: font, fontWeight: 900, fontStyle: 'italic', fontSize: 50, color: '#fff' }}>{ch.title.toUpperCase()}</div></div></div>;
    return <div key={ch.n} style={{ position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${(1 - o) * -20}px)`, zIndex: 9 }}>
      <div style={{ background: PAPER, border: `3px solid ${INK}`, padding: '8px 40px 12px', textAlign: 'center', boxShadow: '0 10px 30px rgba(42,29,16,0.4)' }}>
        <div style={{ fontFamily: font, fontWeight: 800, fontSize: 20, letterSpacing: 6, color: COL.accent ?? '#b0222f' }}>CHAPTER {ch.n}</div>
        <div style={{ fontFamily: font, fontWeight: 900, fontStyle: 'italic', fontSize: 50, color: INK }}>{ch.title.toUpperCase()}</div></div></div>; });

  const labelEls = plan.labels.map((lb, li) => { const o = win(t, lb.a, lb.b, 0.5); if (o <= 0) return null; const [lx, ly] = scr(lb.ll);
    if (A) { // atlas labels: white italic caps with a black outline / white box with black text
      if (lb.k === 'big') return <div key={li} style={{ position: 'absolute', left: lx, top: ly, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * o})`, opacity: o, fontFamily: font, fontStyle: 'italic', fontWeight: 900, fontSize: (lb.size ?? 60) * 1.05, color: '#ffffff', whiteSpace: 'nowrap', letterSpacing: 0.5, WebkitTextStroke: `${Math.max(2, (lb.size ?? 60) / 16)}px ${ATLAS.ink}`, paintOrder: 'stroke fill', textShadow: '0 4px 14px rgba(0,0,0,0.55)' }}>{lb.text}</div>;
      if (lb.k === 'note') return <div key={li} style={{ position: 'absolute', left: lx, top: ly, transform: 'translate(-50%,-50%)', opacity: o, fontFamily: font, fontWeight: 800, fontSize: 21, letterSpacing: 2, color: '#ffffff', whiteSpace: 'nowrap', textShadow: '0 1px 3px #000, 0 0 10px rgba(0,0,0,0.8)' }}>{lb.text}</div>;
      return <div key={li} style={{ position: 'absolute', left: lx, top: ly, transform: `translate(-50%,-8px) scale(${0.8 + 0.2 * o})`, transformOrigin: '50% 0', opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: '#fff', border: `4px solid ${ATLAS.ink}`, boxShadow: '0 0 0 2px #fff', marginBottom: 7 }} />
        <div style={{ background: ATLAS.box, color: ATLAS.ink, fontFamily: font, fontWeight: 800, fontSize: 22, padding: '4px 12px', borderRadius: 3, whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>{lb.text}</div></div>; }
    if (lb.k === 'big') return <div key={li} style={{ position: 'absolute', left: lx, top: ly, transform: `translate(-50%,-50%) translateY(${(1 - o) * 14}px)`, opacity: o, fontFamily: font, fontStyle: 'italic', fontWeight: 900, fontSize: lb.size ?? 60, color: lb.color ?? INK, whiteSpace: 'nowrap', textShadow: `0 0 14px ${PAPER}, 0 0 4px ${PAPER}` }}>{lb.text}</div>;
    if (lb.k === 'note') return <div key={li} style={{ position: 'absolute', left: lx, top: ly, transform: 'translate(-50%,-50%)', opacity: o, fontFamily: font, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: '#4a3420', whiteSpace: 'nowrap', textShadow: `0 0 8px ${PAPER}` }}>{lb.text}</div>;
    return <div key={li} style={{ position: 'absolute', left: lx, top: ly, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * o})`, opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: 14, height: 14, borderRadius: 7, background: PAPER, border: `3px solid ${INK}`, marginBottom: 6 }} />
      <div style={{ background: PAPER, color: INK, fontFamily: font, fontWeight: 800, fontSize: 22, padding: '3px 10px', border: `2px solid ${INK}`, whiteSpace: 'nowrap' }}>{lb.text}</div></div>; });

  let year = plan.years[0]?.[1] ?? ''; for (const [a, txt] of plan.years) if (t >= a) year = txt;
  if (plan.rewind && t > plan.rewind.a && t < plan.rewind.b) { const r = plan.rewind; year = String(Math.round(r.from + (r.to - r.from) * ramp(t, r.a, r.b - r.a))) + (r.suffix ?? ''); }
  const lastBeat = TL.beats[TL.beats.length - 1]!;
  const endO = win(t, lastBeat.start, T + 2, 0.6);
  const cardEls = plan.cards.map((cd) => { const o = win(t, cd.a, cd.b, 0.5); return o > 0 ? <Card key={cd.img + cd.a} src={cd.img} name={cd.name} dates={cd.dates} o={o} /> : null; });

  return (
    <AbsoluteFill style={{ background: A ? ATLAS.sea : SEA[0], overflow: 'hidden' }}>
      {withAudio ? <Audio src={staticFile('mix.wav')} /> : null}
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <clipPath id="land"><path d={pathOf(geo.land)} /></clipPath>
          {plan.hatchRoles.map((r) => (
            <pattern key={r} id={`h-${r}`} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={14} height={14} fill={COL[r]} fillOpacity={0.15} /><rect width={5} height={14} fill={COL[r]} fillOpacity={0.85} /></pattern>))}
          <filter id="halo" filterUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
            <feMorphology in="SourceAlpha" operator="dilate" radius={2.4} result="d" /><feFlood floodColor={PAPER} /><feComposite in2="d" operator="in" result="o" />
            <feGaussianBlur in="SourceAlpha" stdDeviation={3} /><feOffset dy={5} /><feComponentTransfer><feFuncA type="linear" slope={0.35} /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <pattern id="wash" width={512} height={512} patternUnits="userSpaceOnUse"><image href={staticFile(plan.wash ?? 'wash.jpg')} width={512} height={512} /></pattern>
          <filter id="pn"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0.22 0" /></filter>
        </defs>
        {plan.hideMap?.(t) ? null : A ? <g transform={`translate(${960 + dX},${540 + dY}) scale(${z}) translate(${-cx},${-cy})`}>
          {/* atlas: near-black sea, faint coastal glow, grey land, saturated territories, relief over everything on land, crisp white coast */}
          <path d={pathOf(geo.land)} fill="none" stroke="#1c2733" strokeOpacity={0.9} strokeWidth={46 / z} strokeLinejoin="round" />
          <path d={pathOf(geo.land)} fill="none" stroke="#2c3b49" strokeOpacity={0.9} strokeWidth={16 / z} strokeLinejoin="round" />
          <g clipPath="url(#land)"><rect x={0} y={0} width={PW} height={PH} fill={ATLAS.land} /></g>
          <g opacity={0.97}>{layerEls}{plan.mapExtra?.(t, pathOf)}</g>
          <g clipPath="url(#land)" style={{ mixBlendMode: 'multiply' }} opacity={0.62}><image href={staticFile(plan.reliefBaked?.[0] ?? plan.relief ?? 'relief.jpg')} x={0} y={0} width={PW} height={PH} preserveAspectRatio="none" style={plan.reliefBaked ? undefined : { filter: 'grayscale(1) contrast(1.35) brightness(1.12)' }} /></g>
          <g clipPath="url(#land)" style={{ mixBlendMode: 'screen' }} opacity={0.16}><image href={staticFile(plan.reliefBaked?.[1] ?? plan.relief ?? 'relief.jpg')} x={0} y={0} width={PW} height={PH} preserveAspectRatio="none" style={plan.reliefBaked ? undefined : { filter: 'grayscale(1) contrast(1.6)' }} /></g>
          <path d={pathOf(geo.land)} fill="none" stroke={ATLAS.edge} strokeWidth={1.7 / z} />
          {inkEls}
          {arrows}
        </g> : <g transform={`translate(${960 + dX},${540 + dY}) scale(${z}) translate(${-cx},${-cy})`}>
          {/* banded shallows: a soft wide glow, then inked depth lines, each band lighter toward the coast */}
          <path d={pathOf(geo.land)} fill="none" stroke={SEA[1]} strokeOpacity={0.7} strokeWidth={150 / z} strokeLinejoin="round" />
          {[84, 56, 32].map((w, wi) => <g key={w}><path d={pathOf(geo.land)} fill="none" stroke={SEA_INK} strokeOpacity={0.32 - wi * 0.05} strokeWidth={w / z} strokeLinejoin="round" /><path d={pathOf(geo.land)} fill="none" stroke={SEA[wi + 2]} strokeWidth={(w - 3) / z} strokeLinejoin="round" /></g>)}
          <g stroke={SEA_INK} strokeOpacity={0.16} strokeWidth={1.3 / z} strokeDasharray={`${6 / z} ${5 / z}`}>{grat}</g>
          <WaveMarks spots={spots} toP={toP} t={t} z={z} ink={SEA_INK} />
          <g clipPath="url(#land)"><rect x={0} y={0} width={PW} height={PH} fill="#efe3c4" /></g>
          <path d={pathOf(geo.land)} fill="none" stroke={INK} strokeOpacity={0.22} strokeWidth={14 / z} />
          <g opacity={0.66}>{layerEls}{plan.mapExtra?.(t, pathOf)}</g>
          <g clipPath="url(#land)" style={{ mixBlendMode: 'multiply' }} opacity={0.42}><image href={staticFile(plan.relief ?? 'relief.jpg')} x={0} y={0} width={PW} height={PH} preserveAspectRatio="none" style={{ filter: 'sepia(0.6) contrast(1.05)' }} /></g>
          {/* watercolor paper wash over land + sea, fixed to the map so it travels with the camera */}
          <rect x={0} y={0} width={PW} height={PH} fill="url(#wash)" style={{ mixBlendMode: 'multiply' }} opacity={0.6} />
          <path d={pathOf(geo.land)} fill="none" stroke={INK} strokeWidth={1.8 / z} />
          {inkEls}
          <Ships spots={spots} toP={toP} t={t} z={z} ink={SEA_INK} paper={PAPER} land={geo.land} />
          {arrows}
        </g>}
        {A ? null : <Clouds toP={toP} region={geo.region} t={t} z={z} cx={cx} cy={cy} move={move} cam={[ka[1] + (kb[1] - ka[1]) * kk, ka[2] + (kb[2] - ka[2]) * kk]} />}
        {A ? null : <Compass />}
        <g filter="url(#halo)">{x.svg}</g>
        {A ? null : <rect width={1920} height={1080} filter="url(#pn)" style={{ mixBlendMode: 'multiply' }} />}
      </svg>
      {labelEls}
      {x.html}
      {cardEls}
      {chap}
      {A ? <div style={{ position: 'absolute', right: 40, bottom: 46, opacity: 1 - endO, background: '#05080c', color: '#f2b134', fontFamily: font, fontWeight: 800, fontSize: 40, padding: '6px 28px', borderRadius: 40, border: '2px solid rgba(242,177,52,0.55)', boxShadow: '0 6px 20px rgba(0,0,0,0.6)' }}>{year}</div>
        : <Pill text={year} o={1 - endO} />}
      <div style={{ position: 'absolute', left: 36, bottom: 20, fontFamily: font, fontWeight: 600, fontSize: 15, color: A ? 'rgba(255,255,255,0.6)' : 'rgba(42,29,16,0.75)' }}>{plan.sources}</div>
      {A ? <Img src={staticFile(plan.logo ?? 'img/wif-logo-clean.png')} style={{ position: 'absolute', right: 30, top: 24, width: 200, filter: 'brightness(0) invert(0.96) drop-shadow(0 2px 6px rgba(0,0,0,0.8))' }} />
        : plan.logo ? <Img src={staticFile(plan.logo)} style={{ position: 'absolute', right: 30, top: 24, width: 200, opacity: 1, filter: 'drop-shadow(0 0 3px rgba(246,238,220,0.95)) drop-shadow(0 0 10px rgba(246,238,220,0.85)) drop-shadow(0 2px 4px rgba(0,0,0,0.25))' }} />
        : <Img src={staticFile('img/wif-logo-clean.png')} style={{ position: 'absolute', right: 34, top: 28, width: 170, opacity: 0.9, filter: 'brightness(0.25) sepia(1)' }} />}
      <CtaOverlay plan={plan} t={t} />
      {ill}
      <AbsoluteFill style={{ pointerEvents: 'none', background: A ? 'radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(0,0,0,0.45) 100%)' : 'radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(70,45,15,0.5) 100%)' }} />
      {endO > 0 ? <AbsoluteFill style={{ zIndex: 30, opacity: endO, background: 'rgba(42,29,16,0.82)', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontFamily: font, fontStyle: 'italic', fontWeight: 900, fontSize: 84, color: PAPER, textAlign: 'center' }}>{plan.endTitle}</div>
        <div style={{ fontFamily: font, fontWeight: 800, fontSize: 36, color: '#e0b13a' }}>{plan.endSub ?? 'TELL US IN THE COMMENTS ↓'}</div>
        <Img src={staticFile(plan.logo ?? 'img/wif-logo-clean.png')} style={{ width: 300, marginTop: 20, filter: plan.logo ? 'brightness(0) invert(0.92) sepia(0.35)' : undefined }} /></AbsoluteFill> : null}
    </AbsoluteFill>
  );
};
/** Mid-film call-to-action overlay (beat 'cta' in the timeline; spec codex-styles/cine-vox/STYLE.md): lower centre,
 * LIKE then SUBSCRIBE pills as they are spoken, then the comment question. Cue points = word positions in the CTA line. */
const CtaOverlay: React.FC<{ plan: Plan; t: number }> = ({ plan, t }) => {
  const b = plan.timeline.beats.find((x) => x.id === 'cta'); if (!b) return null;
  const d = b.end - b.start, k = (t - b.start) / d;
  const o = Math.max(0, Math.min(1, (t - b.start + 0.3) / 0.5, (b.end + 0.6 - t) / 0.5)); if (o <= 0) return null;
  const pop = (at: number) => { const q = Math.max(0, Math.min(1, (k - at) * d / 0.35)); return { opacity: q, transform: `scale(${0.6 + 0.4 * q + Math.sin(q * Math.PI) * 0.12})` }; };
  const liked = k > 0.35, subbed = k > 0.58, pulse = k > 0.4 && !subbed ? 1 + Math.sin(t * 12) * 0.05 : 1;
  const pill = (bg: string, fg: string): React.CSSProperties => ({ fontFamily: font, fontWeight: 900, fontSize: 34, letterSpacing: 1.5, padding: '12px 30px', borderRadius: 40, background: bg, color: fg, border: `4px solid ${INK}`, boxShadow: '0 8px 22px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', gap: 12 });
  return <div style={{ position: 'absolute', left: 0, right: 0, bottom: 150, zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: o, transform: `translateY(${(1 - o) * 40}px)` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 22, background: 'rgba(243,230,198,0.94)', border: `4px solid ${INK}`, borderRadius: 18, padding: '14px 26px', boxShadow: '0 12px 30px rgba(0,0,0,0.35)' }}>
      <Img src={staticFile(plan.logo ?? 'img/wif-logo-clean.png')} style={{ width: 150, filter: plan.logo ? undefined : 'brightness(0.25) sepia(1)' }} />
      <div style={{ ...pill(liked ? '#2f7a4a' : PAPER, liked ? PAPER : INK), ...pop(0.02) }}>{liked ? '✔' : '👍'} LIKE</div>
      <div style={{ ...pill(subbed ? '#7a6a55' : '#c0392b', PAPER), ...pop(0.06), ...(pulse !== 1 ? { transform: `scale(${pulse})` } : {}) }}>{subbed ? '✔ SUBSCRIBED' : 'SUBSCRIBE'}</div>
    </div>
    <div style={{ fontFamily: font, fontStyle: 'italic', fontWeight: 900, fontSize: 40, color: PAPER, background: INK, padding: '8px 26px', borderRadius: 10, ...pop(0.6) }}>WHICH STORY SHOULD WE MAP NEXT? ↓</div>
  </div>;
};
const pathCache = new Map<MP, string>();
/** v2: old-atlas compass rose (screen space, bottom-left). */
const Compass: React.FC = () => {
  const cx = 130, cy = 890, R = 62;
  const star = (r: number, n: number, rot: number) => Array.from({ length: n * 2 }, (_, j) => { const a = (j * Math.PI) / n + rot, rr = j % 2 ? r * 0.22 : r; return `${(cx + Math.sin(a) * rr).toFixed(1)},${(cy - Math.cos(a) * rr).toFixed(1)}`; }).join(' ');
  return <g opacity={0.55}>
    <circle cx={cx} cy={cy} r={R + 8} fill="none" stroke={INK} strokeWidth={1.5} /><circle cx={cx} cy={cy} r={R + 3} fill="none" stroke={INK} strokeWidth={0.8} strokeDasharray="2 4" />
    <polygon points={star(R * 0.7, 4, Math.PI / 4)} fill={PAPER} stroke={INK} strokeWidth={1.4} />
    <polygon points={star(R, 4, 0)} fill={INK} stroke={INK} strokeWidth={1.4} />
    <circle cx={cx} cy={cy} r={5} fill={PAPER} stroke={INK} strokeWidth={1.5} />
    <text x={cx} y={cy - R - 14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill={INK}>N</text>
  </g>;
};
