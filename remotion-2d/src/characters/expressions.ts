import { face } from '../rig/face';

/**
 * Biblioteca de expressões — reutilizável por qualquer personagem que use o rig `Face`.
 * Cada uma foi pensada com base em sinais faciais reais (FACS simplificado):
 *  - medo  = sobrancelha interna SOBE + olhos arregalados + pupila contrai + boca estica
 *  - surpresa = sobrancelhas inteiras sobem, boca cai aberta, pupila normal
 *  - desconfiança = pálpebra inferior sobe, olhar lateral, sobrancelha assimétrica
 */
export const E = {
  neutral: face({}),

  calm: face({ eyeOpen: 0.82, squint: 0.2, mouthCurve: 0.25, blush: 0.25, breathRate: 0.8 }),

  curious: face({
    eyeOpen: 1,
    eyeWide: 0.15,
    browInner: 0.35,
    browOuter: 0.5,
    gazeX: 0.55,
    headTilt: 6,
    headTurn: 0.25,
    mouthCurve: 0,
    mouthWidth: 0.25,
  }),

  suspicious: face({
    eyeOpen: 0.72,
    squint: 0.5,
    browInner: -0.45,
    browOuter: 0.2,
    gazeX: 0.85,
    headTurn: -0.2,
    headTilt: -4,
    mouthCurve: -0.25,
    mouthWidth: 0.25,
    breathRate: 1.2,
  }),

  worried: face({
    eyeOpen: 1,
    eyeWide: 0.25,
    browInner: 0.9,
    browOuter: -0.3,
    pupil: 0.85,
    mouthCurve: -0.45,
    mouthWidth: 0.3,
    mouthOpen: 0.05,
    shoulderRaise: 0.3,
    pallor: 0.2,
    blush: 0,
    breathRate: 1.8,
    tremble: 0.15,
  }),

  scared: face({
    eyeOpen: 1,
    eyeWide: 0.75,
    squint: 0,
    browInner: 1,
    browOuter: 0.2,
    pupil: 0.6,
    mouthOpen: 0.22,
    mouthWidth: 0.7,
    mouthCurve: -0.4,
    teethClench: 0.6,
    shoulderRaise: 0.7,
    pallor: 0.55,
    blush: 0,
    sweat: 0.7,
    breathRate: 2.6,
    tremble: 0.6,
    headTilt: -3,
  }),

  /** congelado: o momento em que ela SENTE algo atrás dela */
  frozen: face({
    eyeOpen: 1,
    eyeWide: 1,
    squint: 0,
    browInner: 0.7,
    browOuter: 0.6,
    pupil: 0.42,
    gazeX: -0.9,
    gazeY: 0.1,
    mouthOpen: 0.04,
    mouthWidth: 0.2,
    mouthCurve: -0.15,
    shoulderRaise: 0.85,
    pallor: 0.85,
    blush: 0,
    sweat: 1,
    breathRate: 0.2,
    tremble: 0.25,
  }),

  terror: face({
    eyeOpen: 1,
    eyeWide: 1,
    squint: 0,
    browInner: 1,
    browOuter: 0.75,
    pupil: 0.4,
    mouthOpen: 1,
    mouthWidth: 0.55,
    mouthCurve: -0.3,
    shoulderRaise: 1,
    pallor: 0.9,
    blush: 0,
    sweat: 1,
    breathRate: 3,
    tremble: 1,
    headTilt: 4,
  }),

  relief: face({
    eyeOpen: 0.55,
    squint: 0.3,
    browInner: 0.55,
    browOuter: -0.2,
    mouthOpen: 0.12,
    mouthWidth: 0.45,
    mouthCurve: 0.45,
    pallor: 0.25,
    blush: 0.2,
    sweat: 0.4,
    breathRate: 0.6,
    headTilt: 5,
    shoulderRaise: 0,
  }),

  sad: face({
    eyeOpen: 0.7,
    squint: 0.15,
    browInner: 0.85,
    browOuter: -0.55,
    gazeY: 0.55,
    mouthCurve: -0.7,
    mouthWidth: 0.3,
    headTilt: -7,
    pallor: 0.1,
    blush: 0.35,
  }),

  surprised: face({
    eyeOpen: 1,
    eyeWide: 0.8,
    browInner: 0.8,
    browOuter: 0.9,
    pupil: 1,
    mouthOpen: 0.55,
    mouthWidth: 0.2,
    mouthCurve: 0,
    headTilt: 0,
    breathRate: 1.5,
  }),
};

export type ExpressionName = keyof typeof E;
