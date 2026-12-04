import { noise2D } from '@remotion/noise';
import { random } from 'remotion';
import { Face } from './face';

/**
 * "Vida" automática: piscadas, respiração, micro-sacadas dos olhos e tremor.
 * 100% determinística (só depende de frame + seed), então o render é estável.
 */
export type Life = {
  /** 0 = aberto, 1 = fechado (piscada) */
  blink: number;
  /** -1..1 ciclo de respiração */
  breath: number;
  saccadeX: number;
  saccadeY: number;
  trembleX: number;
  trembleY: number;
};

const blinkCurve = (f: number) => {
  // 2 frames fechando, 1 fechado, 4 abrindo
  if (f < 0 || f > 7) return 0;
  if (f < 2) return f / 2;
  if (f < 3) return 1;
  return 1 - (f - 3) / 4;
};

export const getLife = (
  frame: number,
  fps: number,
  seed: string,
  f: Pick<Face, 'breathRate' | 'tremble' | 'eyeWide'>,
): Life => {
  // Piscadas: medo arregalado pisca MENOS (olhar fixo)
  const blinkSlowdown = 1 + f.eyeWide * 1.5;
  let t = Math.round(fps * 0.6);
  let blink = 0;
  for (let i = 0; i < 200 && t <= frame; i++) {
    blink = Math.max(blink, blinkCurve(frame - t));
    const interval = fps * (2 + random(`${seed}-blink-${i}`) * 2.5) * blinkSlowdown;
    t += Math.round(interval);
  }

  const breath = Math.sin((frame / fps) * Math.PI * 2 * 0.25 * f.breathRate);

  // Sacadas: o olhar "salta" em degraus (como olho real), não desliza
  const step = Math.floor(frame / Math.round(fps * 0.45));
  const saccadeX = noise2D(`${seed}-sx`, step * 0.7, 0) * 0.12;
  const saccadeY = noise2D(`${seed}-sy`, step * 0.7, 0) * 0.08;

  const amp = f.tremble * 2.6;
  const trembleX = noise2D(`${seed}-tx`, frame * 0.8, 0) * amp;
  const trembleY = noise2D(`${seed}-ty`, frame * 0.8, 0) * amp * 0.6;

  return { blink, breath, saccadeX, saccadeY, trembleX, trembleY };
};
