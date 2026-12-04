import { Easing, interpolate } from 'remotion';

/**
 * Parâmetros faciais universais. Toda expressão é só um conjunto destes números,
 * então qualquer expressão pode ser misturada/interpolada com qualquer outra.
 */
export type Face = {
  /** 0 = fechado, 1 = aberto */
  eyeOpen: number;
  /** 0..1 — olho arregalado (esclera maior) */
  eyeWide: number;
  /** 0..1 — pálpebra inferior subindo (desconfiança, sorriso genuíno) */
  squint: number;
  /** escala da pupila: 0.4 (pânico) .. 1.3 (fascínio) */
  pupil: number;
  /** direção do olhar -1..1 */
  gazeX: number;
  gazeY: number;
  /** -1..1 — ponta interna da sobrancelha (+ preocupação, − raiva) */
  browInner: number;
  /** -1..1 — ponta externa da sobrancelha */
  browOuter: number;
  /** 0..1 */
  mouthOpen: number;
  /** 0..1 */
  mouthWidth: number;
  /** -1 (triste) .. 1 (sorriso) */
  mouthCurve: number;
  /** 0..1 — mandíbula tensa / dentes cerrados à mostra */
  teethClench: number;
  /** graus */
  headTilt: number;
  /** -1..1 — giro falso 3/4 */
  headTurn: number;
  /** 0..1 — ombros encolhidos */
  shoulderRaise: number;
  /** 0..1 — perde a cor do rosto */
  pallor: number;
  /** 0..1 — rubor */
  blush: number;
  /** 0..1 */
  sweat: number;
  /** 0..1 — tremor fino do corpo */
  tremble: number;
  /** multiplicador da respiração (1 = calma, 3 = ofegante) */
  breathRate: number;
};

export const neutralFace: Face = {
  eyeOpen: 1,
  eyeWide: 0,
  squint: 0.12,
  pupil: 1,
  gazeX: 0,
  gazeY: 0,
  browInner: 0,
  browOuter: 0,
  mouthOpen: 0,
  mouthWidth: 0.35,
  mouthCurve: 0.05,
  teethClench: 0,
  headTilt: 0,
  headTurn: 0,
  shoulderRaise: 0,
  pallor: 0,
  blush: 0.15,
  sweat: 0,
  tremble: 0,
  breathRate: 1,
};

export const face = (p: Partial<Face>): Face => ({ ...neutralFace, ...p });

export const blendFaces = (a: Face, b: Face, t: number): Face => {
  const out = { ...a };
  (Object.keys(a) as (keyof Face)[]).forEach((k) => {
    out[k] = a[k] + (b[k] - a[k]) * t;
  });
  return out;
};

export type FaceKey = {
  /** frame em que a expressão está 100% atingida */
  at: number;
  face: Face;
  /** frames para chegar nela vindo da anterior (default 9) */
  blend?: number;
  /** curva de chegada */
  ease?: 'smooth' | 'snap' | 'slow';
};

const easings = {
  smooth: Easing.inOut(Easing.cubic),
  snap: Easing.out(Easing.back(1.6)),
  slow: Easing.inOut(Easing.sin),
};

/**
 * Timeline de atuação: lista de chaves de expressão → face no frame atual.
 * Ex.: [{at:0, face: E.neutral}, {at:40, face: E.suspicious, blend:15}]
 */
export const actFace = (frame: number, keys: FaceKey[]): Face => {
  if (keys.length === 0) return neutralFace;
  let current = keys[0].face;
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    const blend = k.blend ?? 9;
    const start = k.at - blend;
    if (frame <= start) break;
    const t = interpolate(frame, [start, k.at], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: easings[k.ease ?? 'smooth'],
    });
    current = blendFaces(current, k.face, t);
  }
  return current;
};
