import React from 'react';
import { lineWidth, palette } from '../theme';

/**
 * Peças faciais reutilizáveis por QUALQUER personagem humano do projeto.
 * Coordenadas locais: (0,0) = centro da peça.
 */

type EyeProps = {
  id: string;
  side: -1 | 1;
  open: number;
  wide: number;
  squint: number;
  pupil: number;
  gazeX: number;
  gazeY: number;
  skin: string;
  iris?: string;
  size?: number;
};

export const Eye: React.FC<EyeProps> = ({
  id,
  side,
  open,
  wide,
  squint,
  pupil,
  gazeX,
  gazeY,
  skin,
  iris = palette.iris,
  size = 1,
}) => {
  const rx = 26 * size * (1 + wide * 0.12);
  const ry = 30 * size * (1 + wide * 0.2);
  const o = Math.max(0, Math.min(1, open));
  const yTop = -ry + (1 - o) * 2 * ry * 0.98;
  const k = ry * 0.32 * o; // curvatura da pálpebra
  const yBot = ry - Math.min(squint, 0.95) * ry * 0.9;
  const kb = ry * 0.18;
  const irisR = 16 * size * (1 - wide * 0.12);
  const ix = gazeX * rx * 0.62;
  const iy = gazeY * ry * 0.4;
  const clip = `eye-${id}`;
  const lidTop = `M ${-rx - 6} ${-ry - 8} L ${rx + 6} ${-ry - 8} L ${rx + 6} ${yTop + k} Q 0 ${yTop - k} ${-rx - 6} ${yTop + k} Z`;
  const lidBot = `M ${-rx - 6} ${ry + 8} L ${rx + 6} ${ry + 8} L ${rx + 6} ${yBot - kb} Q 0 ${yBot + kb} ${-rx - 6} ${yBot - kb} Z`;
  const lashLine = `M ${-rx - 2} ${yTop + k * 0.92} Q 0 ${yTop - k} ${rx + 2} ${yTop + k * 0.92}`;
  // canto externo da cílios (lado do rosto)
  const flickX = side * rx;
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <ellipse rx={rx} ry={ry} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <ellipse rx={rx} ry={ry} fill={palette.sclera} />
        <circle cx={ix} cy={iy} r={irisR} fill={iris} />
        <circle cx={ix} cy={iy} r={irisR} fill="none" stroke={palette.ink} strokeWidth={2} opacity={0.5} />
        <circle cx={ix} cy={iy} r={7.5 * size * pupil} fill={palette.ink} />
        <circle cx={ix - 5 * size} cy={iy - 6 * size} r={4.2 * size} fill="#fff" />
        <circle cx={ix + 4 * size} cy={iy + 5 * size} r={1.8 * size} fill="#fff" opacity={0.8} />
        {/* sombra da pálpebra na esclera */}
        <path d={`M ${-rx} ${yTop + k} Q 0 ${yTop - k} ${rx} ${yTop + k} L ${rx} ${yTop + k + 9} Q 0 ${yTop - k + 9} ${-rx} ${yTop + k + 9} Z`} fill={palette.ink} opacity={0.12 * o} />
        <path d={lidBot} fill={skin} />
        <path d={lidTop} fill={skin} />
        <path d={`M ${-rx} ${yBot - kb} Q 0 ${yBot + kb} ${rx} ${yBot - kb}`} fill="none" stroke={palette.skinShade} strokeWidth={2.5} opacity={squint > 0.05 ? 0.9 : 0} />
      </g>
      <ellipse rx={rx} ry={ry} fill="none" stroke={palette.ink} strokeWidth={2} opacity={0.25 + 0.5 * o} />
      <path d={lashLine} fill="none" stroke={palette.ink} strokeWidth={6} strokeLinecap="round" />
      <path
        d={`M ${flickX * 0.95} ${yTop + k * 0.85} l ${side * 11} ${-7 * (0.4 + o * 0.6)}`}
        stroke={palette.ink}
        strokeWidth={5}
        strokeLinecap="round"
      />
    </g>
  );
};

type BrowProps = { side: -1 | 1; inner: number; outer: number; color: string; size?: number };

export const Brow: React.FC<BrowProps> = ({ side, inner, outer, color, size = 1 }) => {
  const ix = -side * 22 * size;
  const ox = side * 28 * size;
  const iy = -inner * 26;
  const oy = -outer * 15;
  // quanto mais a ponta interna sobe, mais reta a sobrancelha (lê como medo, não raiva)
  const my = (iy + oy) / 2 - 7 + Math.max(0, inner) * 5;
  return (
    <path
      d={`M ${ix} ${iy} Q ${(ix + ox) / 2} ${my} ${ox} ${oy}`}
      fill="none"
      stroke={color}
      strokeWidth={lineWidth.brow * size}
      strokeLinecap="round"
    />
  );
};

type MouthProps = {
  id: string;
  open: number;
  width: number;
  curve: number;
  clench: number;
};

export const Mouth: React.FC<MouthProps> = ({ id, open, width, curve, clench }) => {
  const w = 36 + width * 60;
  const o = open * 72;
  const c = curve * 17;
  const cx = w * 0.32 + o * 0.28;
  const u = c * 0.7 - o * 0.25 - clench * 4;
  const l = c * 0.7 + o + clench * 9;
  const d = `M ${-w / 2} ${-c} C ${-cx} ${u} ${cx} ${u} ${w / 2} ${-c} C ${cx} ${l} ${-cx} ${l} ${-w / 2} ${-c} Z`;
  const upperMid = -0.25 * c + 0.75 * u;
  const lowerMid = -0.25 * c + 0.75 * l;
  const gap = lowerMid - upperMid;
  const clip = `mouth-${id}`;
  const teethH = Math.min(10, gap * 0.35) + clench * 6;
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <path d={d} />
        </clipPath>
      </defs>
      {gap > 1.5 && (
        <g clipPath={`url(#${clip})`}>
          <rect x={-w} y={-40} width={w * 2} height={120} fill={palette.mouth} />
          <ellipse cx={0} cy={lowerMid + 4} rx={w * 0.32} ry={Math.max(2, gap * 0.28)} fill={palette.tongue} />
          <rect x={-w} y={upperMid - 30} width={w * 2} height={30 + teethH} fill={palette.teeth} />
          {clench > 0.1 && (
            <rect x={-w} y={lowerMid - teethH * 0.9} width={w * 2} height={40} fill={palette.teeth} />
          )}
          {clench > 0.1 &&
            [-2, -1, 0, 1, 2].map((i) => (
              <line key={i} x1={i * w * 0.16} x2={i * w * 0.16} y1={-40} y2={80} stroke={palette.skinShade} strokeWidth={1.5} opacity={0.6 * clench} />
            ))}
        </g>
      )}
      <path d={d} fill={gap > 1.5 ? 'none' : 'none'} stroke={palette.ink} strokeWidth={lineWidth.outline} strokeLinejoin="round" strokeLinecap="round" />
      {/* lábio inferior sugerido */}
      <path
        d={`M ${-w * 0.18} ${lowerMid + 12} Q 0 ${lowerMid + 17} ${w * 0.18} ${lowerMid + 12}`}
        fill="none"
        stroke={palette.skinShade}
        strokeWidth={3}
        strokeLinecap="round"
        opacity={0.7}
      />
    </g>
  );
};

export const SweatDrop: React.FC<{ amount: number }> = ({ amount }) => {
  if (amount < 0.02) return null;
  return (
    <g transform={`scale(${0.4 + amount * 0.6})`} opacity={Math.min(1, amount * 1.5)}>
      <path d="M 0 -18 C 7 -6 12 2 12 9 A 12 12 0 0 1 -12 9 C -12 2 -7 -6 0 -18 Z" fill={palette.sweat} stroke={palette.ink} strokeWidth={3} />
      <ellipse cx={-4} cy={6} rx={2.5} ry={4} fill="#fff" />
    </g>
  );
};
