import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Face } from '../rig/face';
import { Brow, Eye, Mouth, SweatDrop } from '../rig/FaceParts';
import { getLife } from '../rig/life';
import { safeId } from '../rig/paths';
import { lineWidth, palette } from '../theme';

export type LiaProps = {
  face: Face;
  /** semente da "vida" (piscadas etc.) — mude para personagens duplicados */
  seed?: string;
  /** desliga piscadas/respiração (útil para folhas de modelo) */
  still?: boolean;
  /** força de luz de lanterna vinda de baixo (0..1) */
  underLight?: number;
};

/** cabeça com mandíbula: `jaw` 0..1 alonga o queixo quando a boca abre */
const headPath = (jaw: number) => {
  const j = jaw * 34;
  return `M -118 -10 C -120 -112 -64 -142 0 -142 C 64 -142 120 -112 118 -10 C 116 ${72 + j * 0.6} ${62 - j * 0.3} ${136 + j} 0 ${140 + j} C ${-62 + j * 0.3} ${136 + j} -116 ${72 + j * 0.6} -118 -10 Z`;
};

/**
 * LIA — protagonista. Busto (cabeça + ombros), origem no centro da cabeça.
 * Altura aprox.: -175 (topo do cabelo) .. 400 (base do busto).
 */
export const Lia: React.FC<LiaProps> = ({ face: f, seed = 'lia', still = false, underLight = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const id = safeId(`lia-${seed}`);
  const HEAD = headPath(f.mouthOpen);
  const life = still
    ? { blink: 0, breath: 0, saccadeX: 0, saccadeY: 0, trembleX: 0, trembleY: 0 }
    : getLife(frame, fps, seed, f);

  const open = f.eyeOpen * (1 - life.blink);
  const gx = Math.max(-1, Math.min(1, f.gazeX + life.saccadeX));
  const gy = Math.max(-1, Math.min(1, f.gazeY + life.saccadeY));
  const turn = f.headTurn * 26;
  const sr = f.shoulderRaise * 28;
  const breathY = life.breath * (2 + f.breathRate);
  const headDrop = f.shoulderRaise * 12 - breathY * 0.5;

  const shoulders = `M -230 420 C -225 300 -170 ${232 - sr} -88 ${214 - sr} L 88 ${214 - sr} C 170 ${232 - sr} 225 300 230 420 Z`;
  const hood = `M -100 ${206 - sr} C -120 ${160 - sr} -70 ${150 - sr * 0.5} 0 ${158 - sr * 0.5} C 70 ${150 - sr * 0.5} 120 ${160 - sr} 100 ${206 - sr} C 60 ${240 - sr} -60 ${240 - sr} -100 ${206 - sr} Z`;

  return (
    <g transform={`translate(${life.trembleX} ${life.trembleY})`}>
      <defs>
        <clipPath id={`${id}-head`}>
          <path d={HEAD} />
        </clipPath>
        <linearGradient id={`${id}-under`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={palette.beam} stopOpacity={0.55} />
          <stop offset="0.6" stopColor={palette.beam} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* ===== CORPO ===== */}
      <g transform={`translate(0 ${-breathY}) `}>
        {/* cabelo de trás (cai nos ombros) */}
        <path
          d={`M -150 -30 C -170 -150 -80 -200 0 -196 C 90 -200 172 -140 152 -20 C 160 80 150 170 120 ${215 - sr} L -120 ${215 - sr} C -152 170 -160 80 -150 -30 Z`}
          fill={palette.hair}
          transform={`translate(${-turn * 0.3} ${headDrop})`}
        />
        <path d={shoulders} fill={palette.hoodie} stroke={palette.ink} strokeWidth={lineWidth.outline} strokeLinejoin="round" />
        {/* sombra em bloco (luz da esquerda) */}
        <path d={`M 40 ${214 - sr} C 150 ${226 - sr} 222 300 230 420 L 70 420 C 90 330 70 260 40 ${214 - sr} Z`} fill={palette.hoodieShade} opacity={0.85} />
        {/* cordões */}
        <path d={`M -34 ${232 - sr} q -6 50 -2 90`} stroke={palette.sclera} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.85} />
        <path d={`M 34 ${232 - sr} q 6 50 2 90`} stroke={palette.sclera} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.85} />
        {/* pescoço */}
        <path d={`M -34 ${100 + headDrop} L -36 ${222 - sr} L 36 ${222 - sr} L 34 ${100 + headDrop} Z`} fill={palette.skinShade} />
        <path d={hood} fill={palette.hoodieShade} stroke={palette.ink} strokeWidth={lineWidth.outline} strokeLinejoin="round" />
      </g>

      {/* ===== CABEÇA ===== */}
      <g transform={`translate(0 ${headDrop}) rotate(${f.headTilt} 0 120)`}>
        {/* orelhas */}
        <ellipse cx={-116 + turn * 0.4} cy={14} rx={17} ry={26} fill={palette.skin} stroke={palette.ink} strokeWidth={lineWidth.detail} />
        <ellipse cx={116 + turn * 0.4} cy={14} rx={17} ry={26} fill={palette.skinShade} stroke={palette.ink} strokeWidth={lineWidth.detail} />

        <path d={HEAD} fill={palette.skin} />
        <g clipPath={`url(#${id}-head)`}>
          {/* sombra de forma: lado direito + sob o queixo */}
          <path d={`M 70 -160 C 140 -80 150 60 30 160 L 200 200 L 200 -200 Z`} fill={palette.skinShade} opacity={0.75} transform={`translate(${turn * 0.5} 0)`} />
          {/* palidez */}
          <path d={HEAD} fill={palette.pallor} opacity={f.pallor * 0.55} />
          {/* bochechas */}
          <ellipse cx={-64 + turn} cy={52} rx={26} ry={15} fill={palette.blush} opacity={f.blush * 0.7} />
          <ellipse cx={64 + turn} cy={52} rx={26} ry={15} fill={palette.blush} opacity={f.blush * 0.7} />
          {/* olheiras quando pálida */}
          <ellipse cx={-48 + turn} cy={40} rx={24} ry={8} fill={palette.pallor} opacity={f.pallor * 0.8} />
          <ellipse cx={48 + turn} cy={40} rx={24} ry={8} fill={palette.pallor} opacity={f.pallor * 0.8} />
          {/* luz de lanterna por baixo (terror clássico) */}
          {underLight > 0 && <rect x={-200} y={-200} width={400} height={400} fill={`url(#${id}-under)`} opacity={underLight} />}
        </g>
        <path d={HEAD} fill="none" stroke={palette.ink} strokeWidth={lineWidth.outline} />

        {/* ===== ROSTO ===== */}
        <g transform={`translate(${turn} 0)`}>
          <g transform="translate(-48 4)">
            <Eye id={`${id}-l`} side={-1} open={open} wide={f.eyeWide} squint={f.squint} pupil={f.pupil} gazeX={gx} gazeY={gy} skin={palette.skin} />
          </g>
          <g transform="translate(48 4)">
            <Eye id={`${id}-r`} side={1} open={open} wide={f.eyeWide} squint={f.squint} pupil={f.pupil} gazeX={gx} gazeY={gy} skin={palette.skin} />
          </g>
          <g transform={`translate(-48 ${-44 - f.eyeWide * 6})`}>
            <Brow side={-1} inner={f.browInner} outer={f.browOuter} color={palette.hair} />
          </g>
          <g transform={`translate(48 ${-44 - f.eyeWide * 6})`}>
            <Brow side={1} inner={f.browInner} outer={f.browOuter} color={palette.hair} />
          </g>
          {/* nariz */}
          <path d="M -3 34 Q -13 54 -2 58 Q 5 60 10 55" fill="none" stroke={palette.skinShade} strokeWidth={4.5} strokeLinecap="round" transform={`translate(${turn * 0.3} 0)`} />
          <g transform={`translate(${turn * 0.2} ${92 - f.mouthOpen * 6})`}>
            <Mouth id={id} open={f.mouthOpen} width={f.mouthWidth} curve={f.mouthCurve} clench={f.teethClench} />
          </g>
        </g>

        {/* franja */}
        <path
          d={`M -128 -8 C -140 -128 -64 -168 6 -162 C 92 -158 140 -104 128 -4 C 116 -54 92 -80 52 -92 C 34 -62 -6 -52 -46 -66 C -76 -56 -104 -40 -128 -8 Z`}
          fill={palette.hair}
          stroke={palette.ink}
          strokeWidth={lineWidth.outline}
          strokeLinejoin="round"
          transform={`translate(${turn * 0.35} 0)`}
        />
        <path d="M -80 -128 C -50 -146 -10 -150 24 -146" fill="none" stroke={palette.hairHi} strokeWidth={6} strokeLinecap="round" opacity={0.9} transform={`translate(${turn * 0.35} 0)`} />

        <g transform={`translate(${102 + turn * 0.3} -34)`}>
          <SweatDrop amount={f.sweat} />
        </g>
      </g>
    </g>
  );
};
