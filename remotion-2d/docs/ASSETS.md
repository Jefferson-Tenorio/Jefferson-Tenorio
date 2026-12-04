# Fase de Assets — Bíblia Visual e Rigs Reutilizáveis

> Status: **v1 aguardando aprovação** (GATE A)

## Padrão visual: "Gótico Flat"
- Vetor limpo (SVG), contorno de tinta `#120d12` com 5px.
- Luz de lua fria vem da **esquerda**. A sombra é em bloco, no lado direito.
- Paleta dessaturada com **um único acento quente** (a luz da lanterna, `#ffe7ad`).
- O terror vem do **contraste**: personagem humano expressivo e quente contra uma entidade quase sem detalhe.
- Toda a paleta e os tempos ficam em `src/theme.ts`. Mudou lá, muda em todos os assets.

## Como os personagens são feitos (reutilizáveis)
| Peça | Arquivo | O que faz |
|---|---|---|
| `Face` (rig universal) | `src/rig/face.ts` | 20 parâmetros numéricos (olhos, pupila, sobrancelhas, boca, mandíbula, ombros, palidez, suor, tremor, respiração) |
| `actFace()` | `src/rig/face.ts` | Linha do tempo de atuação: expressões em quadros-chave com transição suave, rápida ou lenta |
| `getLife()` | `src/rig/life.ts` | Vida automática: piscadas (medo pisca menos), respiração, micro-sacadas dos olhos e tremor. Determinística |
| `Eye`, `Brow`, `Mouth`, `SweatDrop` | `src/rig/FaceParts.tsx` | Peças faciais que **qualquer** humano novo pode usar |
| Biblioteca `E` | `src/characters/expressions.ts` | 11 expressões baseadas em sinais faciais reais |

Um personagem novo só precisa do próprio desenho (cabelo, roupa, formato da cabeça). Expressões, atuação e "vida" já vêm prontas.

## Personagens v1
### Lia (protagonista)
Moletom vinho, cabelo escuro e expressiva. Usa a luz da lanterna por baixo (`underLight`).
Expressões: neutra, calma, curiosa, desconfiada, preocupada, com medo, **congelada**, **terror/grito**, alívio, triste, surpresa.

![Lia](previews/lia-expressoes-v1.png)
![Teste de atuação](previews/lia-teste-atuacao-v1.png)

### O Inquilino (entidade)
Silhueta alta de "fumaça sólida" com o contorno vivo (`writhe`). O pescoço estica, a cabeça faz ângulos impossíveis e o sorriso vai de orelha a orelha.
Estados: `lurking` (à espreita), `watching` (observando), `grin` (sorriso), `lunge` (ataque). Todos são interpoláveis.

![Inquilino](previews/inquilino-estados-v1.png)

## Próximos assets (após aprovação)
- [ ] Lia de corpo inteiro: braços, mão segurando a lanterna, 3/4 de costas
- [ ] Cenário: corredor/quarto em camadas de parallax, porta animável, interruptor
- [ ] Camada Three.js (`@remotion/three`): feixe de lanterna volumétrico, poeira no ar, névoa
- [ ] FX: flicker da lanterna, blackout, tremor de câmera, granulação (já existe), vinheta (já existe)
- [ ] Biblioteca de SFX: rangido, respiração, estática, grito
