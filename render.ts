/** Cloud chunk render (video only, no audio). FILM=<film> CHUNK=<i> node --import tsx render.ts -> out/cNN.mp4 (frames i*1800 .. +1799). */
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const film = process.env.FILM ?? 'seven-years', i = Number(process.env.CHUNK ?? 0), SIZE = 1800;
mkdirSync('out', { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/remotion/history-map-v2/films', film, 'entry.tsx'), publicDir: path.resolve('deliverables', film, 'assets') });
try {
  const props = { withAudio: false };
  const composition = await selectComposition({ serveUrl, id: 'Film', inputProps: props });
  const a = i * SIZE, b = Math.min(composition.durationInFrames - 1, a + SIZE - 1);
  if (a > b) { console.log('nothing to render'); process.exit(0); }
  let last = -1;
  await renderMedia({ serveUrl, composition, inputProps: props, codec: 'h264', crf: 18, pixelFormat: 'yuv420p', muted: true, concurrency: Number(process.env.CONC ?? 2),
    frameRange: [a, b], outputLocation: `out/${film}-c${String(i).padStart(2, '0')}.mp4`, timeoutInMilliseconds: 120000,
    onProgress: ({ progress }) => { const p = Math.floor(progress * 20); if (p !== last) { last = p; console.log(`${film} chunk ${i} ${p * 5}%`); } } });
  console.log('DONE', film, i, a, b, composition.durationInFrames);
} finally { rmSync(serveUrl, { recursive: true, force: true }); }
