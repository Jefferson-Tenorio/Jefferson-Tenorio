# Skills, MCP servers, agentes e repositórios para produção de vídeo, animação e áudio com Claude (estado: dez/2026)

Nota de método: a API do GitHub (gh/curl) e os domínios remotion.dev e skills.sh estavam bloqueados pelo proxy desta sessão. Por isso a verificação foi feita com WebFetch nas páginas do github.com e com WebSearch. Estrelas = valor exibido na página do GitHub no dia da coleta (4/dez/2026). Itens marcados com [NÃO VERIFICADO] aparecem só em buscas ou diretórios de terceiros; não abri a página do repositório.

## 1. Formato de Claude Agent Skills, onde instalar, repositório oficial anthropics/skills, ecossistema `npx skills` / skills.sh e marketplaces de plugins

### Takeaway
Uma skill é uma pasta com `SKILL.md` (frontmatter YAML + instruções em Markdown) que segue o padrão aberto Agent Skills (agentskills.io). No Claude Code ela é instalada em `~/.claude/skills/`, `.claude/skills/` ou via plugin/marketplace. O repositório anthropics/skills tem 19 skills; as relacionadas a mídia são `slack-gif-creator`, `algorithmic-art` e `canvas-design`, mais as de design `frontend-design`, `theme-factory` e `brand-guidelines`. Não há skill oficial da Anthropic de vídeo, áudio ou Remotion. A CLI `npx skills add <owner/repo>` (skills.sh) é o caminho de instalação usado por Remotion, HeyGen e outros.

### Cited Findings
- Formato: a skill é um diretório com `SKILL.md`. O frontmatter traz `name` e `description` (recomendada, porque o Claude a usa para decidir quando carregar a skill) e, opcionalmente, `disable-model-invocation`, `user-invocable`, `allowed-tools`, `context: fork`, `agent`, `model`, `paths` e `hooks`. A recomendação é manter o arquivo com menos de 500 linhas e mover referências para arquivos de apoio — [Claude Code Docs: Skills](https://code.claude.com/docs/en/skills)
- Locais de instalação: Enterprise (managed settings); Pessoal `~/.claude/skills/<nome>/SKILL.md`; Projeto `.claude/skills/<nome>/SKILL.md`; Aninhado `<subdir>/.claude/skills/`; Plugin `<plugin>/skills/<nome>/SKILL.md`, invocado como `/plugin:skill`. A precedência é enterprise > pessoal > projeto — [Claude Code Docs: Skills](https://code.claude.com/docs/en/skills)
- As skills seguem o padrão aberto Agent Skills (agentskills.io). Fora do Claude Code (API e claude.ai), só seis campos de frontmatter são aceitos: `name`, `description`, `license`, `compatibility`, `metadata` e `allowed-tools`. Qualquer outro campo faz o upload falhar — [Claude Code Docs: Skills](https://code.claude.com/docs/en/skills)
- Skills ativadas no claude.ai são sincronizadas para `~/.claude/skills/synced/` (somente leitura local). Na API, as skills são enviadas pela Skills API. A injeção `` !`command` `` não funciona na API nem no chat do claude.ai — [Claude Code Docs: Skills](https://code.claude.com/docs/en/skills)
- No claude.ai web, as skills são ativadas em Settings > Capabilities. Na API, ficam no endpoint `/v1/skills` — [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills)
- anthropics/skills: cerca de 204,3k estrelas. Os skills de documentos (docx/pdf/pptx/xlsx) são abertos (Apache 2.0, segundo o README); a licença por skill fica na pasta de cada uma. Instalação no Claude Code: `/plugin marketplace add anthropics/skills`, depois `/plugin install document-skills@anthropic-agent-skills` ou `/plugin install example-skills@anthropic-agent-skills` — [anthropics/skills](https://github.com/anthropics/skills)
- As 19 pastas em `skills/`: academy-guide, algorithmic-art, brand-guidelines, canvas-design, claude-api, discernment-nudge, doc-coauthoring, docx, frontend-design, internal-comms, mcp-builder, pdf, pptx, skill-creator, slack-gif-creator, theme-factory, web-artifacts-builder, webapp-testing, xlsx — [anthropics/skills/tree/main/skills](https://github.com/anthropics/skills/tree/main/skills)
- Skills relacionadas a mídia nesse repositório: `slack-gif-creator` (GIFs animados), `algorithmic-art` (arte generativa com p5.js) e `canvas-design` (arte visual em PNG/PDF) — [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)
- `npx skills add <owner/repo>` é a CLI do ecossistema skills.sh. A Remotion a recomenda (`npx skills add remotion-dev/skills`), que instala em `.agents/skills` com symlink de `.claude/skills` — [remotion-dev/skills](https://github.com/remotion-dev/skills); busca citando [remotion.dev/docs/ai/skills](https://www.remotion.dev/docs/ai/skills)
- O skills.sh também hospeda pacotes de skills Remotion não oficiais: buainoai/remotion-skills, chatae-labs/remotion-skills, dojocodinglabs/remotion-superpowers, yangagent/remotion-video-skill e oakoss/agent-skills (`--skill remotion`) [NÃO VERIFICADO: listados só nos resultados de busca] — [skills.sh/buainoai/remotion-skills](https://www.skills.sh/buainoai/remotion-skills), [skills.sh/dojocodinglabs/remotion-superpowers](https://skills.sh/dojocodinglabs/remotion-superpowers)
- O marketplace oficial de plugins `claude-plugins-official` existe; o plugin da Figma é instalado com `claude plugin install figma@claude-plugins-official` — [busca citando docs da Figma](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation)
- O GitHub CLI também instala skills: `gh skill install remotion-dev/skills` — [remotion-dev/skills](https://github.com/remotion-dev/skills)

### Inferences
- Há três formas de instalação equivalentes para um mesmo pacote: (a) `npx skills add`, que funciona para vários agentes; (b) `/plugin marketplace add` + `/plugin install`, específica do Claude Code; (c) copiar a pasta para `~/.claude/skills`. Para claude.ai e API, a skill precisa respeitar os seis campos de frontmatter.
- A Anthropic não oferece skill própria de vídeo ou áudio. A produção de vídeo vem de skills de fornecedores (Remotion, HeyGen, fal, Replicate, OpenAI, MiniMax, Venice).

### Gaps
- Não consegui abrir skills.sh nem remotion.dev (bloqueados pelo proxy). As contagens de instalação do skills.sh não foram coletadas.
- A licença global do repositório anthropics/skills não aparece na página.

## 2. Skills e regras da Remotion para agentes

### Takeaway
O repositório oficial é `remotion-dev/skills` (cerca de 8,7k estrelas, 14 skills, a principal é `/remotion-best-practices`), instalado com `npx remotion skills add` ou `npx skills add remotion-dev/skills`. O MCP hospedado da Remotion foi desativado em 26/out/2026 e substituído pela skill `/remotion-docs`.

### Cited Findings
- remotion-dev/skills: cerca de 8,7k estrelas, 978 forks, 103 commits. Instalação: `npx remotion skills add` (dentro de um projeto), `npx skills add remotion-dev/skills`, `gh skill install remotion-dev/skills`; em projetos novos, `npx create-video@latest --skills` — [remotion-dev/skills](https://github.com/remotion-dev/skills)
- As 14 skills: remotion-best-practices, remotion-create, remotion-markup, remotion-studio, remotion-render (inclui exportação OpenTimelineIO), remotion-maps (Mapbox/MapLibre/MapTiler/GeoJSON/CesiumJS), remotion-elements, remotion-captions, remotion-saas, remotion-interactivity, remotion-docs, remotion-license, remotion-upgrade, remotion-multimedia (Mediabunny) — [remotion-dev/skills](https://github.com/remotion-dev/skills)
- O MCP hospedado da Remotion foi desativado em 26/out/2026; a recomendação é instalar as Agent Skills e usar `/remotion-docs` — busca citando [remotion.dev/docs/ai/mcp](https://www.remotion.dev/docs/ai/mcp) (página não aberta)
- remotion-dev/remotion: cerca de 77,6k estrelas. A licença é especial e exige licença de empresa em alguns casos. O README anuncia "Make videos agentically", inclui `.agents/skills`, `.claude`, `.codex` e `AGENTS.md`, e linka o Editor Starter — [remotion-dev/remotion](https://github.com/remotion-dev/remotion)
- O skills.sh também lista `npx skills add remotion-dev/remotion` (repositório principal) com remotion-best-practices — busca citando [skills.sh/remotion-dev/remotion](https://www.skills.sh/remotion-dev/remotion)
- A skill google-labs-code/remotion gera vídeos de walkthrough a partir de designs do Stitch — [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)
- Segundo uma fonte secundária, a Remotion exige Company License paga para empresas com mais de 3 pessoas — busca ([remotionvideo.com blog](https://www.remotionvideo.com/blog/ai-video-generator-github), terceiro)

### Inferences
- Para Claude Code, o caminho recomendado é `npx skills add remotion-dev/skills`, com `/remotion-best-practices` como ponto de entrada. O MCP antigo não é mais opção.

### Gaps
- Não verifiquei Cursor rules nem `llms.txt` da Remotion porque remotion.dev estava inacessível.
- A licença do repositório remotion-dev/skills não aparece na página.

## 3. Coleções comunitárias de skills: itens de vídeo, animação, áudio e design

### Takeaway
VoltAgent/awesome-agent-skills (cerca de 37,8k estrelas, MIT) é a lista mais rica em mídia: Remotion, fal (cerca de 15 skills), Replicate, OpenAI (sora, speech, transcribe, imagegen, figma-*), Figma, GSAP (8), MiniMax, Venice e HeyGen Hyperframes. ComposioHQ/awesome-claude-skills (cerca de 81k estrelas, Apache-2.0) traz automações de YouTube, TikTok, Canva e Figma via Composio. travisvn/awesome-claude-skills (cerca de 16k estrelas) é mais genérica.

### Cited Findings
Todos os itens desta seção vêm de [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills), salvo indicação em contrário:
- Vídeo: remotion-dev/remotion; google-labs-code/remotion; anthropics/slack-gif-creator; fal-ai-community/fal-generate, fal-kling-o3, fal-video-edit, fal-lip-sync, fal-upscale; veniceai/venice-video; openai/sora; heygen-com/hyperframes; degausai/wonda; MiniMax-AI/cli; AbubakrChan/product-launch-motion; ColinGPT9/clips-kitty; SupercmoHQ/superCMO-skills.
- Animação e motion: greensock/gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins, gsap-utils, gsap-react, gsap-performance, gsap-frameworks; vercel-labs/react-view-transitions; flutter/flutter-animating-apps; MiniMax-AI/frontend-dev e shader-dev; expo/building-native-ui.
- Áudio, música e fala: openai/speech, openai/transcribe; fal-ai-community/fal-audio; veniceai/venice-audio-speech, venice-audio-music, venice-audio-transcription; microsoft/podcast-generation, azure-ai-transcription-py, azure-ai-voicelive-*; google-gemini/gemini-live-api-dev.
- Imagem e 3D: anthropics/algorithmic-art, canvas-design; openai/imagegen; replicate/replicate; fal-image-edit, fal-realtime, fal-restore, fal-train, fal-tryon, fal-vision, fal-3d; MiniMax-AI/gif-sticker-maker; hermoso-ai/hermoso.
- Design e Figma: figma/figma-implement-design, figma-generate-design, figma-generate-library, figma-create-design-system-rules, figma-code-connect-components, figma-create-new-file, figma-use (e espelhos openai/figma-*); anthropics/frontend-design, theme-factory, brand-guidelines; garrytan/design-consultation, design-review; google-labs-code/design-md, stitch-loop.
- YouTube: op7418/Youtube-clipper-skill; dreammis/youtube-upload (em social-auto-upload); arcmira/find-quotes.
- Não há skill de ElevenLabs, ffmpeg ou Blender nos trechos lidos da VoltAgent. Cerca de 24k caracteres finais da página não foram lidos.
- ComposioHQ/awesome-claude-skills (cerca de 81k estrelas, Apache-2.0): Video Downloader, youtube-transcript (michalparkola/tapestry-skills), Pixelbin-Media-Generation, YouTube Automation, TikTok Automation, Canva Automation, Figma Automation, Image Enhancer, imagen (sanjay3290/ai-skills), anydesign, Slack GIF Creator, Canvas Design, Theme Factory. Não há itens de áudio ou Remotion — [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)
- travisvn/awesome-claude-skills (cerca de 16k estrelas, licença não exibida): algorithmic-art, canvas-design, slack-gif-creator, frontend-design, alonw0/web-asset-generator, zarazhangrui/frontend-slides, chrisvoncsefalvay/claude-d3js-skill. Não há itens de vídeo ou áudio — [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills)
- heygen-com/hyperframes: Apache-2.0, converte HTML/CSS/JS em MP4 (alternativa à Remotion sem React). Instalação: `npx skills add heygen-com/hyperframes` ou `claude plugin marketplace add heygen-com/hyperframes` + `claude plugin install hyperframes@hyperframes`. Requer Node 22.19+ e FFmpeg. A página mostra cerca de 95,7k estrelas, número que parece alto e merece reconferência — [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)

### Inferences
- A sobreposição é grande: as skills da Anthropic aparecem nas três listas, e ComposioHQ e travisvn duplicam canvas-design e slack-gif-creator. Para Remotion e motion, as entradas mais relevantes são Remotion, Hyperframes, GSAP e as skills fal/Replicate de geração de assets.

### Gaps
- Não verifiquei individualmente cada repositório de skill comunitária: estrelas e licença vêm só das listas.

## 4. MCP servers de mídia

### Takeaway
Confirmados: o ElevenLabs MCP local (MIT, arquivado em 20/ago/2026, substituído pelo MCP hospedado `https://api.elevenlabs.io/v1/mcp` com OAuth); o Blender MCP (cerca de 37,2k estrelas, GPL-3.0 desde a v2.4.0); e o Figma MCP remoto `https://mcp.figma.com/mcp`. Os MCPs de fal.ai, Replicate e Remotion têm confirmação parcial ou dependem de terceiros. Há vários MCPs de FFmpeg da comunidade.

### Cited Findings
- elevenlabs/elevenlabs-mcp: cerca de 1,6k estrelas, MIT. Rodava via `uvx elevenlabs-mcp` com `ELEVENLABS_API_KEY`. Ferramentas: TTS, speech_to_text, isolate_audio, speech_to_speech, video_to_music, clonagem e design de voz. Foi arquivado em 20/ago/2026 e substituído pelo MCP hospedado `https://api.elevenlabs.io/v1/mcp` (OAuth, sem instalação) — [elevenlabs/elevenlabs-mcp](https://github.com/elevenlabs/elevenlabs-mcp)
- Observação direta: esta própria sessão tem um conector ElevenLabs com ferramentas `creative_generate_video`, `creative_generate_speech`, `creative_generate_image`, `creative_transcribe_audio` e de agentes de voz. Isso indica que o conector hospedado já expõe geração de vídeo e imagem além de áudio (inferência a partir das ferramentas disponíveis, não de documentação).
- ahujasid/blender-mcp: cerca de 37,2k estrelas, GPL-3.0 desde a v2.4.0 (MIT até a 2.3.4). Instalação: `uvx mcp-for-blender setup`; no Claude Code, `claude mcp add blender uvx mcp-for-blender`. Integra Poly Haven, geração 3D (Tripo, Hunyuan3D, Hyper3D Rodin, Meshy), Sketchfab e geração de imagem e vídeo via fal.ai. Atenção: o socket não tem autenticação e `execute_blender_code` executa Python arbitrário — [ahujasid/blender-mcp](https://github.com/ahujasid/blender-mcp)
- Figma MCP remoto: `claude mcp add --transport http figma-remote-mcp https://mcp.figma.com/mcp`. O caminho recomendado é o plugin `claude plugin install figma@claude-plugins-official`, que inclui MCP e skills. Acesso completo exige assento Dev ou Full; outros assentos têm limite mensal. Só clientes do catálogo MCP da Figma se conectam, e o Claude Code está no catálogo — busca citando [Figma help](https://help.figma.com/hc/en-us/articles/35281350665623) e [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide). Um usuário de fórum (ago/2026) relatou que `get_design_context` exigia o servidor desktop; é relato isolado, não oficial.
- Remotion MCPs da comunidade [NÃO VERIFICADO no GitHub]: mcp-use/remotion-mcp-app (MCP App com player ao vivo; `npm run dev` em localhost:3000/mcp); chrishayuk/chuk-mcp-remotion (Python, MIT, foco em vídeos estilo YouTube); stephengpope/remotion-media-mcp (geração de assets via KIE API); pacote npm `remotion-mcp-server` — [busca](https://github.com/mcp-use/remotion-mcp-app), [glama chuk-mcp-remotion](https://glama.ai/mcp/servers/@chrishayuk/chuk-mcp-remotion)
- MCPs de FFmpeg e vídeo [NÃO VERIFICADO no GitHub, só busca e diretórios]: kyanitelabs/mcp-video, renomeado para "Kinocut" (81 a 87 ferramentas FFmpeg + Remotion/Hyperframes; `claude mcp add mcp-video -- uvx --from mcp-video mcp-video`); Kush36Agrawal/Video_Editor_MCP; beambuilder/ffmpeg-mcp-server; video-creator/ffmpeg-mcp (cerca de 154 estrelas, MIT, segundo diretório); conneroisu/vfx-mcp; video-dev/ffmpeg-mcp-comp (marcado "EXPLORATION ONLY") — [busca: kyanitelabs.github.io/mcp-video](https://kyanitelabs.github.io/mcp-video/), [Kush36Agrawal/Video_Editor_MCP](https://github.com/Kush36Agrawal/Video_Editor_MCP), [enterprisedna video-creator-ffmpeg-mcp](https://enterprisedna.co/directories/mcp/video-creator-ffmpeg-mcp)
- fal.ai: há fontes de terceiros que apontam para um endpoint hospedado `mcp.fal.ai/mcp` com API key e outras que apontam para `docs.fal.ai/mcp` (só documentação). As fontes divergem e o ponto não foi confirmado — [pulsemcp](https://www.pulsemcp.com/servers/fal-ai-documentation), [mcp.film/mcps/fal](https://mcp.film/mcps/fal/)
- Replicate: o MCP remoto oficial estaria em `mcp.replicate.com`, cobrindo a API HTTP completa e listado no MCP Registry (fev/2026), segundo diretórios de terceiros — [busca: chatforest](https://chatforest.com/reviews/image-generation-mcp-servers/)
- Canva: aparece como conector OAuth no Claude, sem URL confirmada. Para ComfyUI, só aparece "Comfy Cloud" em uma listagem, sem confirmação — [promptsrush](https://promptsrush.com/blog/best-mcps-for-generating-images-claude)

### Inferences
- Para um pipeline Remotion + Claude Code, os MCPs mais sólidos são o ElevenLabs hospedado (voz, música e SFX), o Figma remoto (design para código), o Blender MCP (3D) e Replicate/fal (geração de assets). Para edição FFmpeg só existem projetos da comunidade, de qualidade variável.

### Gaps
- Não verifiquei repositórios para ComfyUI MCP (ex.: joenorton/comfyui-mcp-server), Adobe MCP, MCPs de upload para YouTube/TikTok, replicate-mcp-server nem fal-mcp. O orçamento de chamadas acabou.
- Também não verifiquei a lista modelcontextprotocol/servers nem o Smithery.

## 5. Repositórios open source de "gerador de vídeo com IA" e awesome lists

### Takeaway
Confirmados: MoneyPrinterTurbo (cerca de 147,5k estrelas, MIT, Python + FFmpeg + Streamlit, suporta Claude); ShortGPT (cerca de 8,2k estrelas, MIT, Python + MoviePy + OpenAI/ElevenLabs/EdgeTTS); e o template oficial remotion-dev/template-prompt-to-video (cerca de 181 estrelas, OpenAI + ElevenLabs, licença Remotion). Não existe um "awesome-remotion" canônico verificado.

### Cited Findings
- harry0703/MoneyPrinterTurbo: cerca de 147,5k estrelas, MIT. Stack: Python 3.11+, FFmpeg, Streamlit WebUI, API, CLI, Docker, faster-whisper, Edge TTS. LLMs: Anthropic Claude (inclusive assinatura Claude Code), OpenAI, Gemini, DeepSeek, Kimi. Gera roteiro, footage de banco, legendas e música em 9:16, 16:9 ou 1:1 — [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo)
- RayVentura/ShortGPT: cerca de 8,2k estrelas, MIT, não arquivado. Stack: Python, MoviePy, OpenAI, ElevenLabs/EdgeTTS, Pexels/Bing, TinyDB, Docker, Gradio. A data do último commit não foi informada — [RayVentura/ShortGPT](https://github.com/RayVentura/ShortGPT)
- remotion-dev/template-prompt-to-video: cerca de 181 estrelas, licença Remotion (empresa pode precisar de licença paga). Usa TypeScript, OpenAI (roteiro e imagens) e ElevenLabs (voz). `npm run gen` gera um `timeline.json` e `npx remotion render` renderiza — [remotion-dev/template-prompt-to-video](https://github.com/remotion-dev/template-prompt-to-video)
- jeromeetienne/prompt2video: o Claude Code conduz a Remotion para gerar MP4 narrado + PDF de slides [NÃO VERIFICADO: só snippet de busca] — [jeromeetienne/prompt2video](https://github.com/jeromeetienne/prompt2video)
- igounton/remotion-ai-video: história com imagens e voiceover a partir de um prompt [NÃO VERIFICADO] — [igounton/remotion-ai-video](https://github.com/igounton/remotion-ai-video)
- Awesome lists encontradas [NÃO VERIFICADAS]: sasateguh/awesome-ai-video-for-creators (ranking semanal de ferramentas open source de vídeo curto) e JuneYaooo/awesome-ai-media (mais de 150 ferramentas); tópico GitHub `remotion-video` — [sasateguh/awesome-ai-video-for-creators](https://github.com/sasateguh/awesome-ai-video-for-creators), [JuneYaooo/awesome-ai-media](https://github.com/juneyaooo/awesome-ai-media), [topics/remotion-video](https://github.com/topics/remotion-video)
- AbubakrChan/product-launch-motion (URL para vídeo de lançamento a 60 fps) e ColinGPT9/clips-kitty (cortes verticais com legenda) aparecem como skills na VoltAgent — [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)

### Inferences
- MoneyPrinterTurbo e ShortGPT são pipelines Python/MoviePy/FFmpeg, não Remotion. Para "prompt para vídeo com Claude + Remotion", as referências diretas são template-prompt-to-video (oficial) e prompt2video (comunidade), além de Hyperframes como alternativa em HTML.

### Gaps
- Não verifiquei FujiwaraChoki/MoneyPrinter, SamurAIGPT/Text-To-Video-AI, awesome-remotion nem awesome-motion-design. Nenhum "awesome-remotion" apareceu nas buscas.

---

## Tabela pronta para planilha (itens verificados por fetch, salvo [NV] = não verificado)

| Nome | Tipo | Link | Licença/custo | Instalação | Compatibilidade | Qualidade (1-5) | Duplicatas/obs |
|---|---|---|---|---|---|---|---|
| anthropics/skills (slack-gif-creator, algorithmic-art, canvas-design, frontend-design, theme-factory, brand-guidelines) | Skill instalável | https://github.com/anthropics/skills | Por skill (Apache-2.0 nos docs); grátis | `/plugin marketplace add anthropics/skills` → `/plugin install example-skills@anthropic-agent-skills` | Claude Code, claude.ai, API | 5 | Espelhadas em ComposioHQ e travisvn |
| remotion-dev/skills (14 skills) | Skill instalável | https://github.com/remotion-dev/skills | Grátis; Remotion exige licença de empresa em alguns casos | `npx skills add remotion-dev/skills` / `npx remotion skills add` | Claude Code, Codex, Cursor etc. | 5 | Substitui o MCP Remotion desativado em 26/out/2026 |
| remotion-dev/remotion | Repo/framework | https://github.com/remotion-dev/remotion | Remotion License (paga para empresas) | `npx create-video@latest --skills` | Qualquer agente | 5 | cerca de 77,6k estrelas |
| remotion-dev/template-prompt-to-video | Repo/template | https://github.com/remotion-dev/template-prompt-to-video | Remotion License; APIs OpenAI e ElevenLabs pagas | `npm i && npm run gen` | Node | 3 | cerca de 181 estrelas |
| heygen-com/hyperframes | Skill + plugin + framework | https://github.com/heygen-com/hyperframes | Apache-2.0 | `npx skills add heygen-com/hyperframes` ou `claude plugin install hyperframes@hyperframes` | Claude Code, Codex, Cursor, Gemini CLI | 4 | Alternativa HTML à Remotion; contagem de estrelas a reconferir |
| VoltAgent/awesome-agent-skills | Lista/referência | https://github.com/VoltAgent/awesome-agent-skills | MIT | n/a | n/a | 5 | cerca de 37,8k estrelas; a mais completa em mídia |
| ComposioHQ/awesome-claude-skills | Lista/referência | https://github.com/ComposioHQ/awesome-claude-skills | Apache-2.0 | n/a | n/a | 4 | cerca de 81k estrelas; automações YouTube/TikTok/Canva/Figma |
| travisvn/awesome-claude-skills | Lista/referência | https://github.com/travisvn/awesome-claude-skills | Não exibida | n/a | n/a | 3 | cerca de 16k estrelas; pouco conteúdo de mídia |
| fal-ai-community skills (fal-generate, fal-video-edit, fal-lip-sync, fal-audio, fal-upscale, fal-3d...) | Skill instalável | https://officialskills.sh/fal-ai-community/skills/fal-generate | API paga | `npx skills add` [NV] | Multiagente | 4 | via VoltAgent |
| replicate/replicate | Skill instalável | https://officialskills.sh/replicate/skills/replicate | API paga | [NV] | Multiagente | 4 | MCP remoto mcp.replicate.com [NV] |
| openai/sora, speech, transcribe, imagegen | Skill instalável | https://officialskills.sh/openai/skills/sora | API OpenAI paga | [NV] | Multiagente | 3 | via VoltAgent |
| greensock/gsap-* (8) | Skill instalável | https://officialskills.sh/greensock/skills/gsap-core | GSAP grátis | [NV] | Multiagente | 4 | Motion web |
| figma/figma-* skills + Figma MCP remoto | Skill + MCP | https://github.com/figma/mcp-server-guide | Requer assento Dev/Full para uso completo | `claude plugin install figma@claude-plugins-official` | Claude Code (catálogo Figma) | 5 | Espelhos openai/figma-* |
| ElevenLabs MCP (local, arquivado) → MCP hospedado | MCP server | https://github.com/elevenlabs/elevenlabs-mcp | MIT; créditos pagos | Hospedado: `https://api.elevenlabs.io/v1/mcp` (OAuth) | Claude Desktop, Code, claude.ai | 5 | Repo local arquivado em 20/ago/2026 |
| ahujasid/blender-mcp | MCP server | https://github.com/ahujasid/blender-mcp | GPL-3.0 (≥2.4.0) | `claude mcp add blender uvx mcp-for-blender` | Claude Code/Desktop, Cursor etc. | 4 | Risco: execução de código sem autenticação |
| kyanitelabs/mcp-video (Kinocut) | MCP server [NV] | https://kyanitelabs.github.io/mcp-video/ | Open source [NV] | `claude mcp add mcp-video -- uvx --from mcp-video mcp-video` | Claude Code | 3? | FFmpeg + Remotion/Hyperframes |
| Kush36Agrawal/Video_Editor_MCP; video-creator/ffmpeg-mcp; beambuilder/ffmpeg-mcp-server; conneroisu/vfx-mcp | MCP server [NV] | ver seção 4 | Variadas | Variadas | Claude Desktop | 2-3 | Todos dependem de FFmpeg local |
| mcp-use/remotion-mcp-app; chrishayuk/chuk-mcp-remotion; stephengpope/remotion-media-mcp | MCP server [NV] | ver seção 4 | MIT (chuk) | `npm run dev` / uv | Claude Desktop/Code | 2-3 | Comunidade; o MCP oficial foi desativado |
| harry0703/MoneyPrinterTurbo | Repo/agente | https://github.com/harry0703/MoneyPrinterTurbo | MIT | `uv run streamlit` / Docker | Usa Claude via API | 4 | cerca de 147,5k estrelas; não usa Remotion |
| RayVentura/ShortGPT | Repo/agente | https://github.com/RayVentura/ShortGPT | MIT | Docker/Gradio | OpenAI | 3 | cerca de 8,2k estrelas |
| jeromeetienne/prompt2video | Repo [NV] | https://github.com/jeromeetienne/prompt2video | [NV] | [NV] | Claude Code + Remotion | ? | Muito alinhado ao caso de uso |
| sasateguh/awesome-ai-video-for-creators; JuneYaooo/awesome-ai-media | Lista [NV] | ver seção 5 | [NV] | n/a | n/a | ? | Não há awesome-remotion canônico |
