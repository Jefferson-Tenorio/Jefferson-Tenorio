import { noise2D } from '@remotion/noise';
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Pt, safeId, smoothPath } from '../rig/paths';
import { palette } from '../theme';

/**
 * O INQUILINO — entidade. Silhueta alta e magra feita de "fumaça sólida".
 * Regra de design: quase nada de detalhe. O medo vem dos OLHOS, do SORRISO
 * e de movimentos errados (inclinação de cabeça impossível, pescoço que estica).
 */
export type EntityPose = {
  /** 0..1 */
  eyeOpen: number;
  /** 0..1 brilho dos olhos */
  glow: number;
  /** 0..1 o sorriso se abre de orelha a orelha */
  grin: number;
  /** 0..1 dentes se separam (boca abre) */
  jaw: number;
  /** graus — use valores "errados" (>25) para inquietar */
  headTilt: number;
  /** 0..1 pescoço estica */
  neck: number;
  /** 0..1 braço direito avança em direção à câmera/vítima */
  reach: number;
  /** -1..1 */
  gazeX: number;
  /** 0..1 o contorno "ferve" */
  writhe: number;
  /** 0..1 rim light de lua */
  rim: number;
};

export const entityPose = (p: Partial<EntityPose>): EntityPose => ({
  eyeOpen: 1,
  glow: 0.6,
  grin: 0,
  jaw: 0,
  headTilt: 0,
  neck: 0,
  reach: 0,
  gazeX: 0,
  writhe: 0.4,
  rim: 0.5,
  ...p,
});

export const EntityStates = {
  /** só os olhos na escuridão */
  lurking: entityPose({ eyeOpen: 0.45, glow: 0.9, rim: 0, writhe: 0.2 }),
  watching: entityPose({ eyeOpen: 1, glow: 0.7, headTilt: 12, rim: 0.4 }),
  grin: entityPose({ eyeOpen: 0.8, glow: 0.8, grin: 1, headTilt: 28, neck: 0.3, rim: 0.5, writhe: 0.6 }),
  lunge: entityPose({ eyeOpen: 1, glow: 1, grin: 1, jaw: 1, headTilt: -8, neck: 0.7, reach: 1, rim: 0.7, writhe: 1 }),
};

const BODY: Pt[] = [
  [-40, 92], [40, 92], [108, 150], [134, 205], [118, 320], [98, 480], [112, 620],
  [84, 760], [124, 905], [44, 860], [0, 925], [-52, 872], [-122, 905], [-88, 760],
  [-108, 620], [-92, 480], [-114, 320], [-132, 205], [-102, 150],
];

export const Inquilino: React.FC<{ pose: EntityPose; seed?: string }> = ({ pose: p, seed = 'inq' }) => {
  const frame = useCurrentFrame();
  const id = safeId(`inq-${seed}`);
  const w = p.writhe;
  const body = BODY.map(([x, y], i): Pt => {
    const n = noise2D(`${seed}-b${i}`, frame * 0.035, i * 0.5);
    const amp = (4 + (y / 925) * 22) * w;
    return [x + n * amp, y + noise2D(`${seed}-by${i}`, frame * 0.03, i) * amp * 0.5];
  });
  const neckLift = p.neck * 70;
  const headY = -10 - neckLift;
  const tilt = p.headTilt + noise2D(`${seed}-tilt`, frame * 0.02, 0) * 3 * w;

  // braço: ombro → cotovelo → mão (reach leva a mão pra frente/cima)
  const arm = (side: -1 | 1, reach: number) => {
    const sx = side * 118;
    const sy = 190;
    const ex = side * (150 - reach * 10);
    const ey = 440 - reach * 230;
    const hx = side * (150 - reach * 140);
    const hy = 700 - reach * 520;
    const sway = noise2D(`${seed}-arm${side}`, frame * 0.025, 0) * 10 * w;
    const fingers = [-2, -1, 0, 1, 2].map((k) => {
      const ang = Math.PI / 2 - reach * Math.PI * 0.9 + k * 0.16 * side;
      const len = 70 + (k === 0 ? 18 : Math.abs(k) === 1 ? 8 : -10);
      const bend = noise2D(`${seed}-f${side}${k}`, frame * 0.05, k) * 0.25;
      const a2 = ang + bend;
      return `M ${hx + sway} ${hy} q ${Math.cos(ang) * len * 0.55} ${Math.sin(ang) * len * 0.55} ${Math.cos(a2) * len} ${Math.sin(a2) * len}`;
    });
    return (
      <g>
        <path d={`M ${sx} ${sy} Q ${ex + sway} ${ey} ${hx + sway} ${hy}`} fill="none" stroke={palette.void} strokeWidth={22} strokeLinecap="round" />
        <path d={`M ${sx} ${sy} Q ${ex + sway} ${ey} ${hx + sway} ${hy}`} fill="none" stroke={palette.moon} strokeWidth={2} strokeLinecap="round" opacity={p.rim * 0.4} transform="translate(-9 0)" />
        {fingers.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={palette.void} strokeWidth={7} strokeLinecap="round" />
        ))}
      </g>
    );
  };

  const eyeRy = 17 * Math.max(0.04, p.eyeOpen);
  const grinW = 34 + p.grin * 92;
  const lift = p.grin * 26; // cantos sobem
  const jaw = p.jaw * 60;
  const upper = `M ${-grinW / 2} ${-lift} Q 0 ${16 + p.grin * 8} ${grinW / 2} ${-lift}`;
  const lowerY = 16 + p.grin * 22 + jaw;
  const mouthD = `${upper} Q 0 ${lowerY + 12} ${-grinW / 2} ${-lift} Z`;
  const teethCount = 14;

  return (
    <g>
      <defs>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x={-600} y={-500} width={1200} height={1500}>
          <rect x={-600} y={-500} width={1200} height={1500} fill={`url(#${id}-fade)`} />
        </mask>
        <filter id={`${id}-glow`} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation={6} />
        </filter>
        <clipPath id={`${id}-mouth`}>
          <path d={mouthD} />
        </clipPath>
      </defs>

      <g mask={`url(#${id}-mask)`}>
        {arm(-1, 0)}
        <path d={smoothPath(body)} fill={palette.void} />
        <path d={smoothPath(body)} fill="none" stroke={palette.moon} strokeWidth={3} opacity={p.rim * 0.45} transform="translate(-3 0)" />
        {/* pescoço */}
        <path d={`M -22 ${110} L -16 ${headY + 60} L 16 ${headY + 60} L 22 ${110} Z`} fill={palette.void} />
        {arm(1, p.reach)}
      </g>

      {/* cabeça */}
      <g transform={`translate(0 ${headY}) rotate(${tilt} 0 60)`}>
        <ellipse rx={72} ry={108} fill={palette.void} />
        <ellipse rx={72} ry={108} fill="none" stroke={palette.moon} strokeWidth={3} opacity={p.rim * 0.5} transform="translate(-3 0)" />

        {/* olhos */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 30} -22) rotate(${s * -8})`}>
            <ellipse rx={15} ry={eyeRy + 4} fill={palette.entityGlow} opacity={p.glow * 0.6} filter={`url(#${id}-glow)`} />
            <ellipse rx={13} ry={eyeRy} fill={palette.entityEye} />
            {p.eyeOpen > 0.2 && <circle cx={p.gazeX * 5} cy={1} r={2.6} fill={palette.void} />}
          </g>
        ))}

        {/* sorriso */}
        {p.grin > 0.02 && (
          <g transform="translate(0 40)">
            <path d={mouthD} fill={palette.void} stroke={palette.entityEye} strokeWidth={2.5} opacity={Math.min(1, p.grin * 2)} />
            <g clipPath={`url(#${id}-mouth)`} opacity={Math.min(1, p.grin * 2)}>
              {Array.from({ length: teethCount }).map((_, i) => {
                const x = -grinW / 2 + ((i + 0.5) / teethCount) * grinW;
                const h = 15 - Math.abs(x / grinW) * 8;
                return (
                  <g key={i}>
                    <path d={`M ${x - 3.5} -40 L ${x + 3.5} -40 L ${x} ${8 + h} Z`} fill={palette.entityEye} transform={`translate(0 ${-lift * 0.4 + 2})`} />
                    <path d={`M ${x - 3} ${lowerY + 30} L ${x + 3} ${lowerY + 30} L ${x} ${lowerY - h + 6} Z`} fill={palette.entityEye} opacity={0.9} />
                  </g>
                );
              })}
            </g>
          </g>
        )}
      </g>
    </g>
  );
};
