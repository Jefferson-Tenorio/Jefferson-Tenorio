/**
 * Bíblia visual do projeto — TODO asset lê daqui.
 * Estilo: "Gótico Flat" — vetor limpo, contorno de tinta, luz de lua fria
 * vinda da esquerda, sombras em bloco, paleta dessaturada com 1 acento quente.
 */
export const palette = {
  // Ambiente
  bg: '#0b0d14',
  bg2: '#161b28',
  moon: '#8fa6c9',
  beam: '#ffe7ad',
  // Linha
  ink: '#120d12',
  // Lia
  skin: '#ecd5c3',
  skinShade: '#c49c8c',
  blush: '#d98b86',
  pallor: '#a9bccb',
  hair: '#1d1519',
  hairHi: '#4a3540',
  hoodie: '#6e2a2c',
  hoodieShade: '#47181b',
  sclera: '#f6f1e9',
  iris: '#5a3e2b',
  mouth: '#2b0e14',
  teeth: '#f3eee4',
  tongue: '#a3454c',
  sweat: '#cfe3f3',
  // O Inquilino
  void: '#050507',
  entityEye: '#f4f1e8',
  entityGlow: '#c9d8ff',
} as const;

export const lineWidth = {
  outline: 5,
  detail: 3.5,
  brow: 11,
} as const;

export const fonts = {
  title: "'DejaVu Serif', Georgia, serif",
  ui: "'DejaVu Sans', Arial, sans-serif",
} as const;

/** Linguagem de movimento padrão */
export const motion = {
  /** Duração padrão de transição de expressão (frames @30fps) */
  exprBlend: 9,
  spring: {
    snappy: { damping: 14, mass: 0.6, stiffness: 180 },
    soft: { damping: 22, mass: 1, stiffness: 90 },
    jolt: { damping: 8, mass: 0.4, stiffness: 320 },
  },
} as const;
