import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { E, ExpressionName } from '../characters/expressions';
import { EntityStates, Inquilino } from '../characters/Inquilino';
import { Lia } from '../characters/Lia';
import { FilmGrain, Vignette } from '../fx/Atmosphere';
import { actFace } from '../rig/face';
import { fonts, palette } from '../theme';

const bgStyle: React.CSSProperties = {
  background: `radial-gradient(ellipse at 30% 20%, ${palette.bg2} 0%, ${palette.bg} 70%)`,
};

const Title: React.FC<{ title: string; sub: string }> = ({ title, sub }) => (
  <div style={{ position: 'absolute', top: 34, left: 60, color: palette.sclera }}>
    <div style={{ fontFamily: fonts.title, fontSize: 46, letterSpacing: 2 }}>{title}</div>
    <div style={{ fontFamily: fonts.ui, fontSize: 20, color: palette.moon, marginTop: 4 }}>{sub}</div>
  </div>
);

const LABELS: Record<ExpressionName, string> = {
  neutral: 'neutra',
  calm: 'calma',
  curious: 'curiosa',
  suspicious: 'desconfiada',
  worried: 'preocupada',
  scared: 'com medo',
  frozen: 'congelada',
  terror: 'terror / grito',
  relief: 'alívio',
  sad: 'triste',
  surprised: 'surpresa',
};

/** Folha de expressões da Lia (still) */
export const LiaExpressionSheet: React.FC = () => {
  const names = Object.keys(E) as ExpressionName[];
  const cols = 6;
  return (
    <AbsoluteFill style={bgStyle}>
      <Title title="LIA — Folha de Expressões v1" sub="Rig 2D paramétrico · Gótico Flat · todas as expressões interpoláveis entre si" />
      <div style={{ position: 'absolute', top: 150, left: 40, right: 40, bottom: 30, display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 14 }}>
        {names.map((n) => (
          <div key={n} style={{ background: 'rgba(143,166,201,0.06)', borderRadius: 14, border: '1px solid rgba(143,166,201,0.18)', position: 'relative' }}>
            <svg viewBox="-250 -215 500 560" style={{ width: '100%', height: '100%' }}>
              <Lia face={E[n]} seed={n} still />
            </svg>
            <div style={{ position: 'absolute', bottom: 10, width: '100%', textAlign: 'center', fontFamily: fonts.ui, fontSize: 20, color: palette.sclera, textShadow: '0 2px 6px #000' }}>
              {LABELS[n]} <span style={{ color: palette.moon, fontSize: 14 }}>· E.{n}</span>
            </div>
          </div>
        ))}
        <div style={{ gridColumn: 'span 1', fontFamily: fonts.ui, color: palette.moon, fontSize: 15, padding: 14, lineHeight: 1.45 }}>
          <b style={{ color: palette.sclera }}>Sinais de medo</b>
          <br />• sobrancelha interna sobe
          <br />• pupila contrai
          <br />• ombros encolhem
          <br />• palidez + suor
          <br />• respiração acelera
          <br />• tremor fino
        </div>
      </div>
      <Vignette strength={0.5} />
      <FilmGrain opacity={0.06} />
    </AbsoluteFill>
  );
};

/** Folha de estados do Inquilino (still) */
export const EntitySheet: React.FC = () => {
  const states = Object.keys(EntityStates) as (keyof typeof EntityStates)[];
  const labels = { lurking: 'à espreita', watching: 'observando', grin: 'sorriso', lunge: 'ataque' };
  return (
    <AbsoluteFill style={bgStyle}>
      <Title title="O INQUILINO — Estados v1" sub="Silhueta de fumaça sólida · contorno vivo · medo pelos olhos, sorriso e ângulos errados" />
      <div style={{ position: 'absolute', top: 150, left: 40, right: 40, bottom: 30, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {states.map((s) => (
          <div key={s} style={{ background: s === 'lurking' ? '#000' : 'rgba(143,166,201,0.06)', borderRadius: 14, border: '1px solid rgba(143,166,201,0.18)', position: 'relative', overflow: 'hidden' }}>
            <svg viewBox="-330 -260 660 1060" style={{ width: '100%', height: '100%' }}>
              <Inquilino pose={EntityStates[s]} seed={s} />
            </svg>
            <div style={{ position: 'absolute', bottom: 12, width: '100%', textAlign: 'center', fontFamily: fonts.ui, fontSize: 22, color: palette.sclera }}>
              {labels[s]} <span style={{ color: palette.moon, fontSize: 15 }}>· EntityStates.{s}</span>
            </div>
          </div>
        ))}
      </div>
      <Vignette strength={0.5} />
      <FilmGrain opacity={0.06} />
    </AbsoluteFill>
  );
};

/** Teste de atuação: mostra a QUALIDADE da transição entre emoções + vida automática */
export const ActingTest: React.FC = () => {
  const frame = useCurrentFrame();
  const f = actFace(frame, [
    { at: 0, face: E.neutral },
    { at: 30, face: E.curious, blend: 14 },
    { at: 60, face: E.suspicious, blend: 12 },
    { at: 95, face: E.worried, blend: 16 },
    { at: 120, face: E.frozen, blend: 5, ease: 'snap' },
    { at: 140, face: E.terror, blend: 4, ease: 'snap' },
  ]);
  return (
    <AbsoluteFill style={bgStyle}>
      <svg viewBox="-300 -260 600 640" style={{ width: '100%', height: '100%' }}>
        <Lia face={f} seed="acting" underLight={0.35} />
      </svg>
      <div style={{ position: 'absolute', top: 24, left: 30, fontFamily: fonts.ui, color: palette.moon, fontSize: 26 }}>frame {frame}</div>
      <Vignette />
      <FilmGrain />
    </AbsoluteFill>
  );
};
