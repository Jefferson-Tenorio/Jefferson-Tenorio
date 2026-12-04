# Voice, TTS, STT/alignment, lip-sync and sound design for a Remotion pipeline (state as of Dec 2026)

Research method note: about 17 web searches, run on 2026-12-04. Many results were vendor or SEO blogs, and each one is flagged where used. Rows marked **[UNVERIFIED-THIS-SESSION]** point to the official repo or page, but their license, price or pt-BR facts were not re-checked in this session and need a check before production use. Quality ratings (1 to 5) are researcher judgment (inference), not cited facts.

Spreadsheet columns used in all catalog tables: `Name | Type | License/Cost | Access/Install | pt-BR | Quality (1-5, inference) | Remotion integration note | Status/Alternatives | Link`

---

## 1. Commercial TTS APIs (ElevenLabs, OpenAI, Google/Gemini, Azure, Polly, Cartesia, PlayHT, Hume, Resemble, Murf, WellSaid, Fish Audio)

### Takeaway
ElevenLabs is the most complete single vendor for this pipeline: TTS with v3 audio tags (GA March 2026), voice design, SFX, music, STT (Scribe v2) and an MCP server. For lip-sync data, Azure Speech (viseme events) and Amazon Polly (speech marks) are the only big TTS APIs that return mouth-shape timing natively. Two vendors on the original list are gone: PlayHT (Meta acquisition, shut down end of 2025) and Hume Octave TTS (API access ended 13 Nov 2026).

### Cited Findings
- ElevenLabs v3 became publicly available in March 2026. v3/v4 do not support SSML and use inline "audio tags" instead, through the UI or the API (model_id `eleven_v3` on Create speech and Stream speech endpoints) — [ElevenLabs blog: v3 audio tags](https://elevenlabs.io/blog/v3-audiotags); [ElevenLabs help: audio tags](https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-audio-tags-work-with-eleven-v3-alpha)
- v3 sound-effect tags such as [gunshot], [explosion] and [clapping] insert non-speech audio into the speech — [ElevenLabs help](https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-audio-tags-work-with-eleven-v3-alpha)
- Sound Effects v2 and Eleven Music v2 (default since May 2026, 3 s to 5 min, vocal or instrumental) come from a third-party guide only. The official changelog shows the Music API launched for paid users in 2025 — [invideo blog (secondary)](https://invideo.io/blog/elevenlabs-ai-voice-models/); [ElevenLabs changelog](https://elevenlabs.io/docs/ja/changelog/2025/8/20)
- ElevenLabs API pricing page — [elevenlabs.io/pricing/api](https://elevenlabs.io/pricing/api)
- OpenAI `gpt-4o-mini-tts`: current snapshot `gpt-4o-mini-tts-2025-12-15`, 2000 max input tokens, $0.60 per 1M text input tokens and $12.00 per 1M audio output tokens. It takes natural-language `instructions` for style. Launch coverage estimated about 1.5 cents per minute. Some localized pages appear to mark it deprecated while the English page does not, so its status is uncertain — [OpenAI model page](https://developers.openai.com/api/docs/models/gpt-4o-mini-tts); [OpenAI pricing](https://developers.openai.com/api/docs/pricing); [Neowin](https://www.neowin.net/news/openai-announces-next-generation-audio-models-to-power-voice-agents/)
- Google Gemini TTS controls style, tone, accent and pace with natural-language prompts. It supports multi-speaker output (up to 2 speakers per the API guide snapshot, via MultiSpeakerVoiceConfig). Cloud TTS lists the IDs `gemini-2.5-flash-tts`, `gemini-2.5-flash-lite-preview-tts` and `gemini-3.1-flash-tts-preview` — [Cloud TTS Gemini-TTS docs](https://cloud.google.com/text-to-speech/docs/gemini-tts); [Gemini API speech generation](https://ai.google.dev/gemini-api/docs/speech-generation); [Google blog](https://blog.google/technology/developers/gemini-2-5-text-to-speech)
- Gemini-TTS language table: a search snippet showed pt-PT as "Preview". pt-BR was not confirmed in the results — [Cloud TTS Gemini-TTS docs (pt-br)](https://cloud.google.com/text-to-speech/docs/gemini-tts?hl=pt-br)
- Azure Speech neural TTS can emit viseme IDs, SVG, or blendshapes (55 facial values per frame at 60 FPS, ARKit-like names), requested via the SSML `mstts:viseme` element and the SDK's viseme event. Viseme IDs map to IPA phonemes. A Microsoft Q&A answer (possibly dated) says viseme IDs work in all viseme-supported locales, but SVG is en-US only and blendshapes are en-US and zh-CN only — [Microsoft Learn: viseme](https://learn.microsoft.com/azure/ai-services/speech-service/how-to-speech-synthesis-viseme); [MS Q&A](https://learn.microsoft.com/en-gb/answers/questions/1294289/viseme-support-for-python); [MS Q&A blendshape](https://learn.microsoft.com/en-us/answers/questions/1185396/azure-speech-poor-viseme-blendshape-quality)
- PlayHT/PlayAI: Meta hired or acquired the roughly 35-person PlayAI team in July 2025, and it joined Meta Superintelligence Labs. The API reportedly stopped in late July 2025 and sign-ups closed in August 2025. Third-party sources put the final shutdown at about 31 Dec 2025, with accounts, clones and API keys deleted. The exact date comes from secondary sources only — [heise](https://heise.de/-10485862); [texttolab (secondary)](https://texttolab.com/blog/play-ht-shutdown-alternatives); [Murf transition guide](https://murf.ai/blog/play-ai-transition-guide)
- Hume AI is sunsetting its TTS (Octave) and EVI APIs. Access ends 13 Nov 2026, after which account data is deleted. The public pricing page was removed around Oct 2026 — [Hume dev docs](https://dev.hume.ai/docs/text-to-speech-tts/overview); [Stork (secondary)](https://www.stork.ai/blog/hume-ai-alternatives-2026); [usagepricing snapshot](https://www.usagepricing.com/blueprint/activity/hume-ai-2026-10-15-pricing-page-removed)
- The same Stork article claims LMNT has also shut down (secondary source, unverified) — [Stork](https://www.stork.ai/blog/playht-alternatives-2026.md)
- Cartesia: Sonic 3 (Oct 2025) and Sonic 3.5 (GA May 2026) support 42 languages, including Portuguese `pt` per the Sonic 3.5 docs. The docs call Sonic 3.6 the latest model (44 languages). Pricing is credit-based at about 1 credit per character (secondary) — [Cartesia docs: Sonic 3.5](https://docs.cartesia.ai/build-with-cartesia/tts-models/sonic-3-5.md); [Cartesia docs: latest](https://docs.cartesia.ai/build-with-cartesia/tts-models/latest.md); [eesel (secondary)](https://www.eesel.ai/blog/cartesia-sonic-3-pricing)

### Catalog rows — commercial TTS
| Name | Type | License/Cost | Access/Install | pt-BR | Quality | Remotion integration note | Status/Alternatives | Link |
|---|---|---|---|---|---|---|---|---|
| ElevenLabs TTS (eleven_v3, Multilingual v2, Flash/Turbo) | Cloud TTS, expressive | Paid credits; free tier | REST/SDK `@elevenlabs/elevenlabs-js`; `npx @elevenlabs/cli` | Yes (Portuguese in multilingual models) | 5 | Pre-render MP3 in a Node script, then use `<Audio>`/`<Html5Audio>`. The with-timestamps endpoint returns character alignment, which can drive captions and approximate lip-sync. | Active. Best all-round choice. | https://elevenlabs.io/docs |
| ElevenLabs Voice Design | Voice-from-prompt | Paid credits | API / MCP (`creative_design_voice`) | Yes | 5 | Design one voice per character, then save it and reuse the voice_id | Active | https://elevenlabs.io/docs |
| ElevenLabs Sound Effects (v2?) | Text-to-SFX | Paid credits | API / MCP | n/a | 4 | Generate a WAV per cue and place it with `<Sequence from>` | Active; "v2" from a secondary source | https://elevenlabs.io/docs |
| ElevenLabs Music (Eleven Music) | Text-to-music | Paid (commercial-cleared per vendor) [UNVERIFIED-THIS-SESSION] | API | Lyrics in pt possible [UNVERIFIED] | 4 | Background bed; duck it with a `volume` callback | Active | https://elevenlabs.io/docs |
| ElevenLabs Dubbing | Video dubbing | Paid | API | Yes | 4 | Out of scope for a synthetic pipeline; only useful for localizing finished renders | Active [UNVERIFIED-THIS-SESSION] | https://elevenlabs.io/docs |
| OpenAI gpt-4o-mini-tts | Cloud TTS + style instructions | $0.60/1M in tok, $12/1M audio out tok | `openai` SDK `audio.speech.create` | Multilingual; quality in pt-BR is acceptable but voices are English-tuned (inference) | 4 | Cheap and simple; no timestamps, so pair with Whisper for word timing | Possibly deprecated on some localized pages; verify | https://developers.openai.com/api/docs/models/gpt-4o-mini-tts |
| Google Cloud TTS (Chirp 3 HD, Neural2, WaveNet) | Cloud TTS, SSML | Pay per char [UNVERIFIED-THIS-SESSION] | `@google-cloud/text-to-speech` | Yes, pt-BR voices [UNVERIFIED-THIS-SESSION] | 4 | SSML `<mark>` timepoints give sync points | Active | https://cloud.google.com/text-to-speech |
| Gemini TTS (2.5 Flash/Pro TTS, 3.1 Flash TTS preview) | Prompt-steerable TTS, 2-speaker | Token pricing | Gemini API / Cloud TTS | pt-PT preview seen; pt-BR unconfirmed | 4-5 | Good for dialogue scenes (2 speakers in one call); needs STT for timing | Active | https://ai.google.dev/gemini-api/docs/speech-generation |
| Azure AI Speech (neural TTS) | Cloud TTS, SSML, **visemes** | Pay per char; free F0 tier [UNVERIFIED-THIS-SESSION] | `microsoft-cognitiveservices-speech-sdk` (npm) | Yes, pt-BR neural voices (Francisca, Antonio...) [UNVERIFIED-THIS-SESSION] | 4 | **Best API for 2D lip-sync:** viseme ID plus audio offset, mapped to mouth sprites; word-boundary events for captions | Active | https://learn.microsoft.com/azure/ai-services/speech-service/how-to-speech-synthesis-viseme |
| Amazon Polly | Cloud TTS, SSML, **speech marks** | Pay per char [UNVERIFIED-THIS-SESSION] | AWS SDK `SynthesizeSpeech` with `OutputFormat=json`, `SpeechMarkTypes=[viseme,word]` | Yes (Camila, Vitória, Thiago neural) [UNVERIFIED-THIS-SESSION] | 3-4 | Speech marks JSON (time ms + viseme) maps directly to frames | Active | https://docs.aws.amazon.com/polly/latest/dg/speechmarks.html |
| Cartesia Sonic 3.x | Low-latency cloud TTS | Credit-based | REST/WebSocket, `@cartesia/cartesia-js` | `pt` supported | 4 | Returns word timestamps over WebSocket [UNVERIFIED-THIS-SESSION]; optimized for realtime, which matters little for offline render | Active | https://docs.cartesia.ai |
| PlayHT / PlayAI | Cloud TTS | — | — | — | — | — | **Shut down (2025)**. Do not use. | https://heise.de/-10485862 |
| Hume Octave | Emotional TTS | — | — | — | — | — | **API ended 13 Nov 2026** | https://dev.hume.ai/docs/text-to-speech-tts/overview |
| Resemble AI (cloud) | TTS + cloning | Paid [UNVERIFIED-THIS-SESSION] | API | Yes [UNVERIFIED] | 4 | Same vendor as open Chatterbox; the cloud adds a managed API | Active [UNVERIFIED-THIS-SESSION] | https://www.resemble.ai |
| Murf AI | Studio + API TTS | Paid [UNVERIFIED-THIS-SESSION] | API | Yes [UNVERIFIED] | 3-4 | Mostly a studio product; the API exists | Active | https://murf.ai |
| WellSaid | Enterprise TTS | Paid [UNVERIFIED-THIS-SESSION] | API | Limited/English-first [UNVERIFIED] | 4 (EN) | Weak fit for pt-BR | Active [UNVERIFIED] | https://wellsaidlabs.com |
| Fish Audio (cloud API) | TTS + cloning | Paid API, cheap [UNVERIFIED-THIS-SESSION] | REST API | Yes, multilingual [UNVERIFIED] | 4 | Good price/quality; large community voice library | Active | https://fish.audio |

### Inferences
- For a 2D cartoon pipeline, a strong production combo is ElevenLabs v3 for acting, a word-alignment STT pass for captions, and Rhubarb for mouth shapes. An alternative is Azure TTS, which gives voice, visemes and word boundaries in a single call but is less expressive.
- Because two vendors died in 12 months, the pipeline should keep the TTS provider behind an adapter interface.

### Gaps
- Exact current per-character prices for ElevenLabs, Azure, Polly, Google, Murf and WellSaid were not fetched this session.
- pt-BR voice lists for Azure, Polly and Google were not re-verified. Gemini-TTS pt-BR status is unconfirmed.
- ElevenLabs Music/SFX version numbers (v2) rest on a secondary source.

---

## 2. Open-source TTS (Kokoro, XTTS-v2, F5, Piper, StyleTTS2, Bark, Chatterbox, Dia, OpenVoice, CSM, Orpheus, Fish Speech, Zonos, IndexTTS, Higgs)

### Takeaway
For commercially safe, local pt-BR TTS, the best options are **Chatterbox Multilingual (MIT, dedicated pt-BR finetune)** and **Kokoro-82M (Apache-2.0; 3 pt-BR voices, lightweight)**. XTTS-v2 sounds good in Portuguese, but its weights are non-commercial (CPML) and Coqui the company is defunct. Several newer expressive models (Higgs Audio v3, Fish Audio S2) use research or non-commercial weight licenses.

### Cited Findings
- XTTS-v2 is licensed under the Coqui Public Model License (CPML), which allows only non-commercial use of the model and its outputs. A fork of the code is maintained at idiap/coqui-ai-TTS. The model weights remain under CPML — [HF model card](https://huggingface.co/coqui/XTTS-v2); [GitHub discussion #4145](https://github.com/coqui-ai/TTS/discussions/4145); [idiap fork docs](https://coqui-tts.readthedocs.io/en/latest/_sources/models/xtts.md.txt)
- Chatterbox (Resemble AI) is MIT-licensed, including commercial use. Chatterbox Multilingual covers 23 languages including Portuguese, and has dedicated finetunes `ResembleAI/Chatterbox-Multilingual-pt-br` and pt-PT. Every output carries a PerTh watermark. The NVIDIA-packaged build carries the NVIDIA Open Model Agreement — [HF README](https://huggingface.co/ResembleAI/chatterbox/blob/main/README.md); [Resemble model page](https://www.resemble.ai/learn/models/chatterbox-multilingual); [Resemble announcement](https://resemble.ai/introducing-chatterbox-multilingual-open-source-tts-for-23-languages); [NVIDIA model card](https://build.nvidia.com/resembleai/chatterbox-multilingual-tts/modelcard)
- Kokoro-82M is Apache-2.0. Its pt-BR voices are `pf_dora` (female), `pm_alex` and `pm_santa` (male). The canonical VOICES.md was seen only via a mirror, and the voice file `pf_dora.pt` exists in hexgrad/Kokoro-82M — [HF voice file](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/voices/pf_dora.pt); [VOICES.md mirror](https://huggingface.co/ssbtech/models-part2/blob/main/VOICES.md); [tutorial (pt)](https://thomazrb.github.io/posts/python-tts-kokoro); [license summary (secondary)](https://www.siliconflow.com/articles/en/best-open-source-text-to-speech-models)
- Higgs Audio: V3 weights are under Boson AI's research/non-commercial license, and commercial use needs a separate license. V2 was listed as Apache-2.0 (secondary sources, conflicting) — [Cekura (secondary)](https://www.cekura.ai/blogs/open-source-tts); [Modal (secondary)](https://modal.com/blog/open-source-tts)
- Fish Audio S2 Pro weights use the "Fish Audio Research License" (free for research; commercial use requires an agreement) — [secondary comparison](https://www.bitdoze.com/md/best-open-source-tts.md)
- VibeVoice (Microsoft): sources conflict. One says the weights were pulled and the TTS code was removed in Sept 2025. Treat it as unusable for production — [pinggy (secondary)](https://pinggy.io/blog/best_open_source_self_hosted_text_to_speech_models/)
- IndexTTS2 is listed as Apache-2.0 with Zh/En support. An IndexTTS 2.5 technical report exists (arXiv 2601.03888) — [arXiv](https://arxiv.org/html/2601.03888v3); [secondary table](https://www.cekura.ai/blogs/open-source-tts)
- Dia (Nari Labs, original) is Apache-2.0. No license was found for Dia2 — [AssemblyAI blog (secondary)](https://www.assemblyai.com/blog/free-open-source-text-to-speech)

### Catalog rows — open-source TTS
| Name | Type | License | Install | pt-BR | Quality | GPU | Remotion note | Status/Alternatives | Link |
|---|---|---|---|---|---|---|---|---|---|
| Kokoro-82M | Small TTS (no cloning) | Apache-2.0 | `pip install kokoro`; ONNX/`kokoro-js` (transformers.js) [UNVERIFIED-THIS-SESSION] | Yes: pf_dora, pm_alex, pm_santa (quality: OK, less natural than EN; inference) | 3 for pt, 4 for EN | CPU OK | Can run in Node via kokoro-js inside a pre-render script | Active; best lightweight option | https://huggingface.co/hexgrad/Kokoro-82M |
| Chatterbox / Chatterbox Multilingual (+ Turbo) | Zero-shot cloning TTS with emotion-exaggeration control | MIT (watermarked) | `pip install chatterbox-tts` | **Yes, dedicated pt-BR finetune** | 4 | ~6-8 GB VRAM recommended [UNVERIFIED] | Best open choice for commercial pt-BR | Active | https://huggingface.co/ResembleAI/chatterbox |
| Coqui XTTS-v2 | Cloning TTS, 17 languages incl. pt | **CPML non-commercial** | `pip install coqui-tts` (idiap fork) | Yes (good) | 4 | ~4-6 GB VRAM [UNVERIFIED] | Non-commercial projects only | Coqui company closed; code fork maintained by idiap | https://huggingface.co/coqui/XTTS-v2 |
| F5-TTS | Flow-matching cloning TTS | Code MIT; base weights CC-BY-NC (Emilia data) [UNVERIFIED-THIS-SESSION] | `pip install f5-tts` | Community pt-BR finetunes exist [UNVERIFIED] | 4 | GPU | Check weight license | Active | https://github.com/SWivid/F5-TTS |
| Piper | Fast local VITS TTS | MIT (code; archived rhasspy/piper, development moved to OHF-Voice/piper1-gpl under GPL) [UNVERIFIED-THIS-SESSION]; per-voice licenses | binary / `pip install piper-tts` | Yes: pt_BR voices (faber, edresson...) [UNVERIFIED] | 2-3 | CPU | Robotic tone; fine for drafts and placeholders | Active | https://github.com/OHF-Voice/piper1-gpl |
| StyleTTS2 | Style-diffusion TTS | MIT code; pretrained model has a disclosure clause [UNVERIFIED] | git clone | EN-centric | 4 EN | GPU | Research-grade, unmaintained | Superseded | https://github.com/yl4579/StyleTTS2 |
| Bark (Suno) | Generative TTS with nonverbal sounds | MIT | `pip install` from git | Has pt speaker presets | 2-3 | GPU | Unstable, old (2023) | Legacy; superseded by Dia/Chatterbox | https://github.com/suno-ai/bark |
| Dia / Dia2 (Nari Labs) | Dialogue TTS with [S1]/[S2] and nonverbals | Dia: Apache-2.0; Dia2: unverified | git / HF | EN only [UNVERIFIED] | 4 EN | GPU ~10 GB [UNVERIFIED] | Good for EN dialogue scenes | Active | https://github.com/nari-labs/dia |
| OpenVoice v2 (MyShell) | Tone-color cloning | MIT [UNVERIFIED-THIS-SESSION] | git | Cross-lingual | 3 | GPU | Voice conversion layer on top of another TTS | Stagnant | https://github.com/myshell-ai/OpenVoice |
| Sesame CSM-1B | Conversational speech model | Apache-2.0 [UNVERIFIED-THIS-SESSION] | HF (gated) | EN only | 3-4 EN | GPU | Conversational; little value for offline narration | Active | https://github.com/SesameAILabs/csm |
| Orpheus TTS (Canopy Labs) | Llama-based emotive TTS with tags (<laugh>) | Apache-2.0 [UNVERIFIED-THIS-SESSION] | git / vLLM | Multilingual research previews; pt unclear | 4 EN | GPU (3B) | Emotive tags similar to ElevenLabs v3 | Active | https://github.com/canopyai/Orpheus-TTS |
| Fish Speech / OpenAudio S1 / Fish Audio S2 | Multilingual cloning TTS | Weights: research/non-commercial (S2 Pro: Fish Audio Research License) | git / Docker | Yes [UNVERIFIED] | 4-5 | GPU | Commercial use needs an agreement or the paid API | Active | https://github.com/fishaudio/fish-speech |
| Zonos (Zyphra) | Cloning TTS with emotion conditioning | Apache-2.0 [UNVERIFIED-THIS-SESSION] | Docker | Multilingual incl. pt? [UNVERIFIED] | 3-4 | GPU (6 GB+) | | Active | https://github.com/Zyphra/Zonos |
| IndexTTS2 / 2.5 (Bilibili) | Duration-controllable, emotion-disentangled TTS | Listed Apache-2.0 (secondary); verify the repo LICENSE | git | Zh/En only | 4-5 Zh/En | GPU | **Explicit duration control** is attractive for frame-locked video | Active | https://github.com/index-tts/index-tts |
| Higgs Audio (Boson AI) | LLM-based expressive audio generation | v2 Apache-2.0 (?); v3 research/non-commercial | git | Multilingual [UNVERIFIED] | 4-5 | Large GPU (24 GB+) [UNVERIFIED] | License risk for v3 | Active | https://github.com/boson-ai/higgs-audio |
| Qwen3-TTS (Alibaba) | Multilingual TTS | Open weights (license per card) [UNVERIFIED-THIS-SESSION] | HF | Includes Portuguese [UNVERIFIED] | 4 | GPU | Named as a "commercial-safe" pick by a secondary source | Active | https://huggingface.co/Qwen |
| VibeVoice (Microsoft) | Long-form multi-speaker TTS | MIT, but weights/code pulled | — | — | — | — | **Avoid** | https://github.com/microsoft/VibeVoice |

### Inferences
- For pt-BR at commercial scale with self-hosting: Chatterbox Multilingual pt-BR first, Kokoro as the light fallback, and a paid API (ElevenLabs) for hero voices.
- IndexTTS2's duration control would be uniquely useful for fitting speech to a fixed number of frames, but it lacks Portuguese.

### Gaps
- No objective pt-BR MOS benchmark across open models was found.
- GPU requirements are mostly unverified (taken from typical repo READMEs).
- F5-TTS weight license, Piper repo move, Zonos/Orpheus/CSM licenses and Qwen3-TTS language list were not re-verified this session.

---

## 3. Speech-to-text and word timing / forced alignment

### Takeaway
Remotion has first-party packages: `@remotion/install-whisper-cpp` (local and free; needs 16 kHz 16-bit WAV), `@remotion/openai-whisper` (cloud API to `Caption[]`), and `@remotion/whisper-web` (in-browser WASM, slower). All of them output the shared `Caption` type from `@remotion/captions`. When the script is known (it is, with TTS), forced alignment (WhisperX/MFA) or TTS-native timestamps beat pure ASR.

### Cited Findings
- `@remotion/install-whisper-cpp` runs Whisper.cpp locally (fast, free, needs a server). It requires 16-bit 16 kHz WAV input. `transcribe()` followed by `toCaptions()` produces `Caption[]`. Install it pinned to the same version as `remotion` — [Remotion docs: install-whisper-cpp](https://remotion.dev/docs/install-whisper-cpp); [toCaptions](https://www.remotion.dev/docs/install-whisper-cpp/to-captions); [Transcribing audio](https://www.remotion.dev/docs/captions/transcribing)
- `@remotion/openai-whisper` converts OpenAI Whisper API output to `Caption` objects. `@remotion/whisper-web` transcribes in the browser via WASM — [Remotion docs: openai-whisper](https://www.remotion.dev/docs/openai-whisper); [Transcribing audio](https://www.remotion.dev/docs/captions/transcribing)
- `@remotion/captions` API (Caption type, createTikTokStyleCaptions, etc.) — [Remotion captions API](https://www.remotion.dev/docs/captions/api)
- The template-tiktok repo: for non-English audio, set WHISPER_MODEL to a model without the `.en` suffix — [template-tiktok](https://github.com/remotion-dev/template-tiktok)
- ElevenLabs Scribe v2 returns words with timestamps and speaker IDs, plus language detection. Batch price is about $0.22/h per the API pricing table, but an FAQ reportedly says "from $0.40/h", so the figures conflict. Scribe v2 Realtime is about $0.39/h — [ElevenLabs STT docs](https://elevenlabs.io/docs/overview/capabilities/speech-to-text); [ElevenLabs API pricing](https://elevenlabs.io/pricing/api); [Introducing Scribe v2](https://elevenlabs.io/blog/introducing-scribe-v2)
- The ElevenLabs connector in this environment exposes `creative_transcribe_audio` (observed directly in this session's tool list)

### Catalog rows — STT/alignment
| Name | Type | License/Cost | Install | pt-BR | Quality | Remotion note | Link |
|---|---|---|---|---|---|---|---|
| @remotion/install-whisper-cpp | Remotion package wrapping whisper.cpp | Remotion license (free for individuals/small companies; company license otherwise) [UNVERIFIED-THIS-SESSION] + MIT whisper.cpp | `npx remotion add @remotion/install-whisper-cpp` / npm | Yes (multilingual models, e.g. large-v3-turbo) | 4 | Native `Caption[]` output; convert audio to 16 kHz WAV with ffmpeg first | https://remotion.dev/docs/install-whisper-cpp |
| @remotion/openai-whisper | Adapter for OpenAI transcription API | OpenAI pay per minute | npm | Yes | 4 | Use `timestamp_granularities: ["word"]`, then `openAiWhisperApiToCaptions()` | https://www.remotion.dev/docs/openai-whisper |
| @remotion/whisper-web | In-browser WASM Whisper | Free | npm | Yes | 3 | For client-side editors; slower | https://www.remotion.dev/docs/captions/transcribing |
| @remotion/captions | Caption type and TikTok-style paging | Free | npm | n/a | 5 | Hub format for all sources | https://www.remotion.dev/docs/captions/api |
| OpenAI Whisper (open model) | ASR | MIT | `pip install openai-whisper` | Yes (good) | 4 | Word timestamps are approximate | https://github.com/openai/whisper |
| whisper.cpp | C/C++ ASR | MIT | build / brew | Yes | 4 | Used by the Remotion package | https://github.com/ggml-org/whisper.cpp |
| faster-whisper | CTranslate2 Whisper | MIT | `pip install faster-whisper` | Yes | 4 | `word_timestamps=True`; about 4x faster than the reference implementation [UNVERIFIED] | https://github.com/SYSTRAN/faster-whisper |
| WhisperX | ASR + wav2vec2 forced alignment + diarization | BSD-2 [UNVERIFIED-THIS-SESSION] | `pip install whisperx` | Yes (pt alignment model available) [UNVERIFIED] | 5 for word timing | Best open word timing; map the JSON to `Caption` | https://github.com/m-bain/whisperX |
| ElevenLabs Scribe v2 | Cloud ASR | ~$0.22-0.40/h (conflicting) | API / MCP | Yes | 5 | Word and character timestamps, speaker IDs | https://elevenlabs.io/docs/overview/capabilities/speech-to-text |
| Deepgram (Nova-3) | Cloud ASR | Paid per min [UNVERIFIED-THIS-SESSION] | `@deepgram/sdk` | pt-BR supported [UNVERIFIED] | 4-5 | Word timestamps | https://developers.deepgram.com |
| AssemblyAI (Universal) | Cloud ASR | Paid per hour [UNVERIFIED-THIS-SESSION] | `assemblyai` npm | pt supported [UNVERIFIED] | 4-5 | Word timestamps | https://www.assemblyai.com/docs |
| Montreal Forced Aligner | Forced alignment (word + phone) | MIT [UNVERIFIED-THIS-SESSION] | conda | Portuguese (incl. BR) pretrained acoustic model and dictionary [UNVERIFIED] | 5 | Phone-level TextGrid, so you can derive visemes from phonemes yourself | https://montreal-forced-aligner.readthedocs.io |
| Gentle | Kaldi forced aligner | MIT | Docker | **English only** | 3 | Legacy; EN only | https://github.com/lowerquality/gentle |
| TTS-native timestamps (ElevenLabs with-timestamps, Azure WordBoundary, Polly word marks, Google SSML marks) | Alignment from TTS | Included | API | Yes | 5 | Skips the STT step entirely | (see section 1) |

### Inferences
- Recommended flow: TTS with timestamps, or TTS followed by WhisperX/MFA alignment against the known script. Normalize everything to `Caption[]` JSON in `public/`, then read it with `staticFile()` plus `useCurrentFrame`.

### Gaps
- Remotion license terms, Deepgram/AssemblyAI pricing and pt support, and MFA Portuguese model names were not verified this session.

---

## 4. Lip-sync (2D mouth-shape driven, and AI video lip-sync)

### Takeaway
For cartoon 2D characters in Remotion, **Rhubarb Lip Sync** (JSON mouthCues, shapes A–F plus optional G, H, X) is the standard choice: deterministic, offline and free, and each cue converts directly to frame ranges and mouth sprites. Azure visemes and Polly speech marks are the API alternatives. AI video lip-sync models (Wav2Lip, LatentSync, MuseTalk, sync.so) operate on rendered pixels and suit realistic faces. Only LatentSync and sync.so claim anime/animated support, and both are tested by their vendors only.

### Cited Findings
- Rhubarb outputs TSV, XML or JSON. The JSON has a `mouthCues` array with `start`, `end` and `value` entries. It uses 6 basic shapes (A–F) plus 3 optional extended shapes (G, H, X). A `--dialogFile` option improves accuracy — [rhubarb-lip-sync repo mirror](https://github.com/meshonline/rhubarb-lip-sync); [Replicate wrapper readme](https://replicate.com/emiliacb/rhubarb/readme); canonical repo: https://github.com/DanielSWolf/rhubarb-lip-sync
- A WebAssembly build exists (`rhubarb-lip-sync-wasm`, and `lip-sync-engine`) that returns mouth cue JSON — [unpkg README](https://unpkg.com/rhubarb-lip-sync-wasm@0.1.8/README.md); [socket.dev](https://socket.dev/npm/package/lip-sync-engine)
- No Remotion-specific Rhubarb integration was found. Mapping cue times to frames is custom code — [search result, absence noted]
- wawa-lipsync (MIT, TypeScript) does real-time lipsync with the Web Audio API. You connect an `<audio>` element and read the current viseme each frame. It is aimed at 2D/3D characters — [jsDelivr README](https://cdn.jsdelivr.net/npm/wawa-lipsync@0.0.2/README.md)
- Alternatives: wLipSync (MFCC WASM port of uLipSync), HeadAudio (audio worklet outputting Oculus visemes), TalkingHead 3D — [wLipSync](https://github.com/mrxz/wLipSync); [HeadAudio](https://github.com/kyr0/HeadAudio); [TalkingHead](https://unpkg.com/@met4citizen/talkinghead@1.5.0/README.md)
- Azure viseme IDs map to IPA phonemes (see section 1) — [Microsoft Learn](https://learn.microsoft.com/azure/ai-services/speech-service/how-to-speech-synthesis-viseme)
- LatentSync (ByteDance): the README's demo includes anime clips (sourced from VASA-1). fal.ai and other hosts offer it — [LatentSync README](https://raw.githubusercontent.com/bytedance/LatentSync/main/README.md); [fal LatentSync](https://fal.ai/models/fal-ai/latentsync)
- MuseTalk (Tencent Lyra Lab): real-time latent inpainting on a 256 px face region. No anime evidence was found — [MuseTalk GitHub](https://github.com/TMElyralab/MuseTalk); [arXiv](https://arxiv.org/html/2410.10122v3)
- sync.so (lipsync-2) is a hosted API. The vendor claims it works on animated characters, "from Pixar-level animations to AI generated characters" — [YC launch](https://www.ycombinator.com/launches/NBu-sync-we-built-the-most-natural-lipsync-model-in-the-world-again)

### Catalog rows — lip-sync
| Name | Type | License/Cost | Install | Language-independent? | Suits 2D cartoon? | Remotion note | Link |
|---|---|---|---|---|---|---|---|
| Rhubarb Lip Sync | Audio to mouth-shape cues (A–F, G, H, X) | MIT [UNVERIFIED-THIS-SESSION] | Prebuilt binary; CLI `rhubarb -f json -d dialog.txt audio.wav` | Has a phonetic recognizer (EN) and a language-agnostic "phonetic" mode for non-English [UNVERIFIED] | **Yes, best fit** | Run in a pre-render step, then frame = cue.start*fps and pick the sprite `<Img>` by `value` | https://github.com/DanielSWolf/rhubarb-lip-sync |
| rhubarb-lip-sync-wasm / lip-sync-engine | WASM port | npm | `npm i rhubarb-lip-sync-wasm` | same | Yes | Runs in Node without a native binary | https://unpkg.com/rhubarb-lip-sync-wasm@0.1.8/README.md |
| Azure Speech visemes | TTS-side viseme events (22 IDs) | Paid with TTS | SDK | pt-BR viseme ID support likely; SVG/blendshape EN/ZH only (per Q&A) | Yes (map 22 IDs to 6-9 sprites) | Collect events with offsets (100-ns ticks), then frames | https://learn.microsoft.com/azure/ai-services/speech-service/how-to-speech-synthesis-viseme |
| Amazon Polly speech marks (viseme) | TTS-side viseme JSON | Paid with TTS | AWS SDK | Per voice | Yes | Separate request with `OutputFormat=json` | https://docs.aws.amazon.com/polly/latest/dg/speechmarks.html |
| wawa-lipsync | Realtime Web Audio viseme detection | MIT | `npm i wawa-lipsync` | Yes (acoustic) | Yes for live web; **not deterministic for Remotion render** (Web Audio analysis is not frame-synced at render time; inference) | Better to precompute with Rhubarb | https://cdn.jsdelivr.net/npm/wawa-lipsync@0.0.2/README.md |
| Oculus/Meta OVR LipSync | Unity/Unreal viseme plugin (15 visemes) | Meta SDK license [UNVERIFIED-THIS-SESSION] | Unity package | Yes | Indirect | Not JS; the viseme set is a useful reference standard | https://developers.meta.com/horizon/documentation/unity/audio-ovrlipsync-unity/ |
| Phoneme-to-viseme mapping (MFA/WhisperX phones to Preston Blair sprites) | DIY approach | Free | — | Needs a pt phone set | Yes | Most control over pt-BR | (MFA link above) |
| Wav2Lip | GAN video lip-sync | Non-commercial research (LRS2) [UNVERIFIED-THIS-SESSION] | git | Yes | Poor on cartoons (inference) | Post-process a rendered MP4 | https://github.com/Rudrabha/Wav2Lip |
| SadTalker | Single image to talking head | Apache-2.0 [UNVERIFIED-THIS-SESSION] | git | Yes | Realistic faces only | Not suited to 2D sprites | https://github.com/OpenTalker/SadTalker |
| LatentSync (ByteDance) | Diffusion video lip-sync | Apache-2.0 [UNVERIFIED-THIS-SESSION] | git / fal.ai | Yes | Some anime demos | Post-process option for rendered characters | https://github.com/bytedance/LatentSync |
| MuseTalk | Real-time video lip-sync | MIT-ish [UNVERIFIED-THIS-SESSION] | git / fal.ai | Yes | Unproven | Speed pick | https://github.com/TMElyralab/MuseTalk |
| sync.so (lipsync-2 / -pro) | Hosted lip-sync API | Paid | API | Yes | Vendor claims animated characters | Post-process API | https://sync.so |
| HeyGen | Avatar video SaaS + API | Paid | API | Yes (pt-BR) | Photoreal avatars; not 2D cartoons | Different paradigm | https://www.heygen.com |
| Hedra (Character-3) | Image + audio to talking video | Paid | Web/API [UNVERIFIED] | Yes | Works on stylized and illustrated images per vendor [UNVERIFIED] | Clips can be imported as `<OffthreadVideo>` | https://www.hedra.com |

### Inferences
- For deterministic, frame-accurate 2D cartoon lip-sync in Remotion: precompute Rhubarb JSON (or Azure visemes) into `public/`, then pick a sprite per frame. Avoid realtime Web Audio analyzers at render time.
- AI video lip-sync makes sense only if characters are pre-rendered as raster video. It is overkill and lossy for vector/sprite characters.

### Gaps
- No Remotion-specific Rhubarb template or package was found.
- Rhubarb's support for Portuguese (its phonetic recognizer) was not verified.
- Licenses for Wav2Lip, SadTalker, LatentSync and MuseTalk were not re-checked.

---

## 5. Sound design: SFX, music, libraries, processing, Remotion audio

### Takeaway
Generative SFX: ElevenLabs SFX (paid) or Stable Audio Open (community license; commercial use allowed under $1M revenue per derivative cards, verify). Music: Suno has no public API (closed partner beta), and download rules changed after its Warner deal. Udio disabled downloads after its UMG settlement. ElevenLabs Music or royalty-free libraries are safer for automated pipelines. BBC Sound Effects (RemArc) is **non-commercial only**.

### Cited Findings
- Stable Audio Open: launched in 2024 under a non-commercial research license. Later cards cite the Stability AI Community License (free for research/non-commercial; commercial for entities under $1M annual revenue; enterprise license above that). Not confirmed from stability.ai directly — [HF stable-audio-open-1.0](https://huggingface.co/stabilityai/stable-audio-open-1.0); [Stability news](https://stability.ai/news/stable-audio-open-research-paper); license page https://stability.ai/license
- Stability announced a "Stable Audio 3" model family with open-weight models — [Stability news](https://stability.ai/news-updates/meet-stable-audio-3-the-model-family-built-for-artistic-experimentation-with-open-weight-models)
- Suno: Warner Music Group settled and signed a licensing deal (Nov 2025). Licensed v6 models launched around Sept 2026 with WMG, BMG and Believe. Downloads require a paid account, with monthly caps for subscribers. There is no public API (closed partner beta per a vendor blog). UMG and Sony litigation continued as of Apr 2026 — [Billboard](https://billboard.com/pro/suno-warner-music-sign-ai-licensing-deal-settle-lawsuit/); [MBW v6](https://musicbusinessworldwide.com/suno-v6-ai-music-models-launch-in-partnership-with-wmg-bmg-and-believe); [MBW download caps](https://www.musicbusinessworldwide.com/suno-limits-subscribers-downloads-per-month/); [Opus roundup](https://www.opus.pro/blog/ai-music-news-april-2026); [mubert (vendor, caution)](https://mubert.com/blog/?p=6618)
- Udio reportedly disabled downloads after its settlement with Universal (secondary) — [MBW](https://www.musicbusinessworldwide.com/suno-limits-subscribers-downloads-per-month/)
- BBC Sound Effects: free for personal, educational and research use under the RemArc licence, with BBC credit required. Commercial use requires a paid license via Pro Sound Effects — [CDM](https://cdm.link/bbc-gives-away-16k-wav-sound-effects-disallows-using/); [MusicRadar](https://www.musicradar.com/news/free-bbc-sound-effect-samples); site https://sound-effects.bbcrewind.co.uk

### Catalog rows — sound design and audio tooling
| Name | Type | License/Cost | Access | Remotion note | Status/Alternatives | Link |
|---|---|---|---|---|---|---|
| ElevenLabs Sound Effects | Text-to-SFX API | Paid credits | API / MCP | Generate per cue and cache in `public/sfx` | Active | https://elevenlabs.io/docs |
| Stable Audio Open 1.0 / Small | Open text-to-audio (SFX, loops, ≤47 s) | Stability Community License (verify) | HF / `stable-audio-tools` | Local SFX generation; GPU | Active; Stable Audio 3 family announced | https://huggingface.co/stabilityai/stable-audio-open-1.0 |
| AudioCraft (MusicGen / AudioGen) | Open music/SFX generation | Code MIT; weights CC-BY-NC 4.0 [UNVERIFIED-THIS-SESSION] | `pip install audiocraft` | Non-commercial weights | Stale since 2024 | https://github.com/facebookresearch/audiocraft |
| Suno | Text-to-music | Paid plans; download caps; no public API | Web app | No official automation | Unofficial "Suno API" wrappers violate ToS (inference) | https://suno.com |
| Udio | Text-to-music | — | Web | Downloads disabled (reported) | Not pipeline-friendly | https://www.udio.com |
| Eleven Music | Text-to-music API | Paid | API | Automatable | Active | https://elevenlabs.io/docs |
| Freesound API | CC-licensed SFX database | Free API key; per-sound CC0/CC-BY/CC-BY-NC | REST APIv2 | Filter `license:"Creative Commons 0"` for no-attribution use | Active [UNVERIFIED-THIS-SESSION] | https://freesound.org/docs/api/ |
| Pixabay Audio (music + SFX) | Royalty-free library | Pixabay Content License [UNVERIFIED-THIS-SESSION] | Web (Pixabay API covers images/video; audio API availability unverified) | Manual download | Active | https://pixabay.com/sound-effects/ |
| BBC Sound Effects | Archive (~33k clips) | RemArc: **non-commercial only**; commercial via Pro Sound Effects | Web | Not for monetized videos | Active | https://sound-effects.bbcrewind.co.uk |
| Sonniss GDC Game Audio Bundle | Yearly free SFX bundle | Royalty-free, commercial OK, no attribution [UNVERIFIED-THIS-SESSION] | Download | Good base library | Annual | https://sonniss.com/gameaudiogdc |
| Tone.js / Web Audio API | Procedural audio in the browser | MIT | npm `tone` | Not rendered by Remotion directly; pre-render offline (`Tone.Offline`) to WAV, then `<Audio>` (inference) | Active | https://tonejs.github.io |
| ffmpeg loudnorm | Loudness normalization (EBU R128) | LGPL/GPL | ffmpeg CLI | Normalize TTS clips to e.g. -16 LUFS / -1 dBTP before render [UNVERIFIED target] | Active | https://ffmpeg.org/ffmpeg-filters.html#loudnorm |
| SoX | CLI audio processing | GPL | apt/brew | Trim silence, resample to 16 kHz for whisper.cpp | Mature | https://sourceforge.net/projects/sox/ |
| Remotion `<Audio>` / `<Html5Audio>` / `@remotion/media` `<Audio>` | Audio layer | Remotion license | npm | `volume` accepts a frame callback (ducking, fades via `interpolate`); `startFrom`/`trimBefore`, `playbackRate`, `loop` [UNVERIFIED-THIS-SESSION exact prop names in v4.x] | Active | https://www.remotion.dev/docs/audio |
| @remotion/media-utils | Audio data and visualization | Remotion license | npm | `useAudioData`, `visualizeAudio`, `getAudioDurationInSeconds` for waveforms and to size compositions to TTS length via `calculateMetadata` | Active | https://www.remotion.dev/docs/media-utils |

### Inferences
- For a commercial channel, use ElevenLabs SFX/Music or CC0 Freesound / Sonniss assets, and avoid BBC RemArc, AudioCraft weights and Suno/Udio automation.
- Size each scene to its audio duration with `calculateMetadata` plus `getAudioDurationInSeconds` (or parse it from the TTS output).

### Gaps
- Licenses for Pixabay, Sonniss and AudioCraft weights, and the exact Remotion audio prop names in the latest 4.x, were not re-verified this session.

---

## 6. MCP servers / Claude Skills for audio

### Takeaway
ElevenLabs has an official MCP server. The GitHub `elevenlabs/elevenlabs-mcp` (Python, uv) covers TTS, STT, SFX, voice management and agents, and is reportedly deprecated in favor of a hosted MCP. The hosted ElevenLabs connector is live in this very session, with tools such as `creative_generate_speech`, `creative_design_voice`, `creative_save_designed_voice`, `creative_transcribe_audio`, `creative_list_voices` and `creative_generate_video`. The latter supports lip-sync flows per its own instructions.

### Cited Findings
- The official repo covers TTS, STT, sound effect generation, voice management and Conversational AI agents. It needs an `ELEVENLABS_API_KEY`, and one directory lists the local server as deprecated in favor of the hosted MCP — [GitHub elevenlabs-mcp](https://github.com/elevenlabs/elevenlabs-mcp); [PyPI](https://pypi.org/project/elevenlabs-mcp); [Docker MCP catalog](https://hub.docker.com/mcp/server/elevenlabs/overview); [mcpservers.org](https://mcpservers.org/servers/elevenlabs/elevenlabs-mcp)
- The hosted ElevenLabs MCP tools listed above, and the `npx -y @elevenlabs/cli@latest onboard init` onboarding command, were observed directly in this session's tool/server instructions (primary observation, Dec 2026)
- The Remotion "remotion-best-practices" agent skill includes a rule file on transcribing captions (seen mirrored in third-party repos) — [mirror](https://docs.creem.io/.cursor/skills/remotion-best-practices/rules/transcribe-captions)

### Catalog rows
| Name | Type | Cost | Access | Note | Link |
|---|---|---|---|---|---|
| ElevenLabs hosted MCP / Claude connector | MCP (TTS, voice design, STT, SFX/video, flows) | Uses ElevenLabs credits | claude.ai connector / hosted MCP | Live here; generations are async (poll flow status) | https://elevenlabs.io/docs |
| elevenlabs/elevenlabs-mcp | Local MCP (Python) | Credits | `uvx elevenlabs-mcp` | Possibly deprecated, so prefer the hosted one | https://github.com/elevenlabs/elevenlabs-mcp |
| ElevenLabs CLI | Dev onboarding CLI | Free | `npx @elevenlabs/cli` | Scaffolds the SDK into a project | https://www.npmjs.com/package/@elevenlabs/cli |
| Remotion agent skills (remotion-best-practices) | Claude/Cursor skill rules | Free | `npx skills add remotion-dev/skills` [UNVERIFIED-THIS-SESSION] | Includes captions/transcription and audio rules | https://github.com/remotion-dev/skills |

### Inferences
- An agentic pipeline can call ElevenLabs via MCP for one-off asset generation. Batch production should use the SDK in scripts for reproducibility and caching.

### Gaps
- Other audio MCP servers (e.g. Whisper/Azure/OpenAI audio MCPs, freesound MCP) were not searched for and remain unverified.
- The exact install command for the Remotion skills repo was not verified.
