# Asset tools for a programmatic 2D video pipeline (Remotion/React/SVG), as of Dec 2026

How to read these notes:
- **[V]** means the item was checked in a web search or fetch during this session (Dec 2026), and the cited URL backs it.
- **[KB]** means the item comes from established prior knowledge (stable, long-lived open-source projects and products). The link is the official homepage or repo, but **its current version, price or license was not re-checked this session**. Verify before you rely on it.
- Network note: `www.remotion.dev` could not be fetched directly from this session because the DNS lookup failed. Facts about Remotion come from search-result excerpts of remotion.dev pages.
- The table columns are spreadsheet-ready: Name | Category | Type | License/Cost | Install/Access | Remotion compatibility | Quality (1-5, researcher judgement) | Alternatives/duplicates | Status flag.

---

## 1. SVG / vector tooling (optimization, React conversion, tracing, path math, design export, Lottie, Rive)

### Takeaway
The core open-source chain is stable and free: SVGO, then @svgr/cli to make React components, with potrace or vtracer for tracing and svgpath or flatten-js for path math. All of it plugs straight into Remotion because Remotion renders React and SVG. Recraft is the strongest *AI* vectorizer/vector generator with a public API (`POST /v1/images/vectorize`; prompt-to-SVG uses the `recraftv4_1_vector` model). Lottie (via @remotion/lottie) and Rive (via @remotion/rive `RemotionRiveCanvas`) are the two animation-file formats that Remotion supports first-class.

### Cited Findings
- Recraft vectorize endpoint: `POST /v1/images/vectorize` on `https://external.api.recraft.ai`. It accepts PNG, JPG or WEBP up to 10 MB and 16 MP, uses Bearer auth, and needs a positive API-units balance. For prompt-to-SVG, Recraft's docs point to the `_vector` models, e.g. `recraftv4_1_vector` (Recraft V4.1) [V] — [Recraft docs](https://www.recraft.ai/docs/api-reference/tools/vectorize)
- Recraft vectorize is also resold by fal.ai (`fal-ai/recraft/vectorize`), WaveSpeed (~$0.015/SVG, reseller price) and Runware [V] — [fal.ai](https://fal.ai/models/fal-ai/recraft/vectorize/api); [WaveSpeed](https://wavespeed.ai/models/recraft-ai/recraft-vectorize/image-to-vector); [Runware](https://runware.ai/docs/tools/vectorize)
- vtracer (visioncortex) converts color raster to SVG. Its README lists an official Node package `@visioncortex/vtracer`, a WASM build with no native dependency, still in alpha (1.0.0-alpha.x). There are also a CLI, a desktop app, a Python package (`pip install vtracer`) and a web app. Wrappers include @neplex/vectorizer and vectortracer [V] — [GitHub visioncortex/vtracer](https://github.com/visioncortex/vtracer); [@neplex/vectorizer](https://github.com/neplextech/vectorizer)
- Remotion's `RemotionRiveCanvas` (from `@remotion/rive`) syncs a Rive animation to Remotion time. Its ref exposes Rive runtime objects such as `getArtboard()`, and the docs example sets a text run [V] — [remotion.dev/docs/rive/remotionrivecanvas](https://remotion.dev/docs/rive/remotionrivecanvas)
- Rive's React runtime supports data binding (view models) through hooks. Pre-render binding goes in `onRiveReady` [V] — [Rive React data binding](https://rive.app/docs/runtimes/react/data-binding)
- Bodymovin, by Hernan Torrisi, is the original AE-to-Lottie-JSON exporter. The LottieFiles AE plugin is based on it and exports Lottie JSON, Optimized JSON, dotLottie, Optimized dotLottie and TGS. A changelog shows v4.13.0 released Oct 22, 2026. A LottieFiles blog says Bodymovin is "free for individuals, $20 for businesses/teams" (vendor-sourced and unconfirmed) [V] — [LottieFiles: Bodymovin vs LottieFiles plugin](https://lottiefiles.com/blog/working-with-lottie-animations/bodymovin-or-lottiefiles-for-after-effects); [LottieFiles AE plugin](https://lottiefiles.com/plugins/after-effects)

### Catalog rows — SVG/vector

| Name | Category | Type | License/Cost | Install/Access | Remotion compatibility | Quality | Alternatives | Flag |
|---|---|---|---|---|---|---|---|---|
| SVGO | SVG optimize | Node lib + CLI | MIT, free | `npm i -D svgo` — https://github.com/svg/svgo | Pre-process step; output usable as `<img>`/inline | 5 | svgcleaner (unmaintained), Scour (Python) | [KB] |
| SVGR (@svgr/cli, @svgr/core) | SVG → React (TSX) components | CLI + lib | MIT, free | `npm i -D @svgr/cli` → `npx @svgr/cli --typescript -d out src` — https://react-svgr.com | Excellent: components can be animated with `useCurrentFrame()`/`interpolate()` per path | 5 | svg-to-jsx, svg2jsx.com (web), Figma plugins | [KB] |
| Inkscape CLI (1.x) | SVG edit/convert/export (PNG/PDF/EPS, text-to-path, actions) | Desktop + CLI | GPL-2.0+, free | `apt install inkscape`; `inkscape in.svg --export-type=png --export-filename=out.png`; `--actions=` — https://inkscape.org | Pre-process (e.g., convert text to paths, plain SVG) | 4 | rsvg-convert (librsvg), resvg | [KB] |
| resvg / @resvg/resvg-js | SVG → PNG renderer (Rust) | lib/CLI | MPL-2.0 / Apache | `npm i @resvg/resvg-js` — https://github.com/linebender/resvg | Thumbnails/rasterize SVG for sprite atlases | 5 | librsvg, sharp (uses librsvg) | [KB] |
| potrace | B/W bitmap → vector tracing | CLI/C lib | GPL-2.0 | `apt install potrace` — https://potrace.sourceforge.net | Logos/line art → SVG paths | 4 (mono only) | vtracer (color), autotrace | [KB] |
| potrace (npm, JS port) | Same in Node | lib | GPL-2.0 | `npm i potrace` — https://github.com/tooolbox/node-potrace | Node pipeline | 3 | esm-potrace-wasm | [KB] |
| vtracer (visioncortex) | Color raster → SVG | Rust CLI, Python, WASM npm, web app | MIT, free | `cargo install vtracer` / `pip install vtracer` / `npm i @visioncortex/vtracer` (alpha) — https://github.com/visioncortex/vtracer | Converts AI-generated PNG characters into SVG layers | 4 | Recraft vectorize (AI, paid), Adobe Illustrator Image Trace, Vectorizer.AI | [V] |
| Recraft API (vectorize + vector generation) | AI vectorizer + prompt→SVG | Cloud API | Paid API units | https://www.recraft.ai/docs | Native SVG output → feed to SVGO+SVGR | 5 (best AI vector) | Vectorizer.AI, Adobe Illustrator | [V] |
| Vectorizer.AI | AI raster→vector | Web + API | Paid subscription/API credits | https://vectorizer.ai/api | Same as above | 4-5 | Recraft | [KB] — pricing unverified |
| Adobe Illustrator Image Trace / Firefly vector ("Text to Vector Graphic") | Vectorization / gen | Desktop app (CC) | Paid Creative Cloud | https://www.adobe.com/products/illustrator.html | Manual export to SVG | 4 | — | [KB]. Adobe's Firefly Services APIs focus on raster; no public vectorize API confirmed — flag |
| svgpath | Path transform/scale/abs/rel (JS) | lib | MIT | `npm i svgpath` — https://github.com/fontello/svgpath | Normalize paths before morphing | 4 | svg-path-commander | [KB] |
| svg-path-commander | Path parse/normalize/transform | lib | MIT | `npm i svg-path-commander` — https://github.com/thednp/svg-path-commander | Same | 4 | svgpath | [KB] |
| @flatten-js/core | 2D geometry (boolean ops, intersections) | lib | MIT | `npm i @flatten-js/core` — https://github.com/alexbol99/flatten-js | Geometric computations | 3 | paper.js, clipper-lib | [KB] |
| paper.js | Vector graphics scripting, booleans | lib | MIT | `npm i paper` — http://paperjs.org | Booleans/offsets precomputed | 4 | flatten-js | [KB] |
| flubber | Shape morphing interpolation | lib | MIT | `npm i flubber` — https://github.com/veltman/flubber | Morph between SVG shapes driven by frame | 4 (old but works) | @remotion/paths `interpolatePath` | [KB] |
| @remotion/paths, @remotion/shapes | Path utils (getLength, evolvePath, interpolatePath), primitive shapes | lib | Remotion license | `npx remotion add @remotion/paths` — https://www.remotion.dev/docs/paths | Native | 5 | svgpath, flubber | [KB] |
| Figma REST API (`GET /v1/images/:key?format=svg`) | Export frames/nodes to SVG/PNG | API | Free with Figma account (rate limits) | https://www.figma.com/developers/api | Automate asset export → SVGO → SVGR | 5 | Penpot API | [KB] |
| Figma plugins: "Figma to Code" (bernaferrari), Anima, Locofy, Builder.io Visual Copilot | Figma → React/HTML | Plugins | Free/freemium | https://www.figma.com/community | Generates JSX; usually needs manual cleanup | 3 | Figma Dev Mode / Code Connect | [KB] |
| Penpot | Open-source design tool, native SVG | Web/self-host | MPL-2.0, free | https://penpot.app | SVG-native export | 4 | Figma | [KB] |
| Lottie (Bodymovin AE plugin) | AE → Lottie JSON | AE extension | Open source (MIT) core; see pricing note above | https://github.com/airbnb/lottie-web / https://aescripts.com/bodymovin | Via @remotion/lottie | 5 | LottieFiles AE plugin | [V] |
| LottieFiles AE plugin / LottieFiles platform / Lottie Creator | Export, host, edit Lottie, dotLottie | Plugin + web | Freemium | https://lottiefiles.com/plugins/after-effects | JSON → @remotion/lottie; dotLottie must be unpacked to JSON (verify @remotion/lottie dotLottie support) | 5 | Bodymovin, Rive | [V] |
| @remotion/lottie | Render Lottie synced to frames | lib | Remotion license | `npx remotion add @remotion/lottie` — https://www.remotion.dev/docs/lottie | Native | 5 | lottie-web direct | [KB] |
| Rive editor + runtimes (@rive-app/react-canvas, @remotion/rive) | Interactive vector animation, state machines, data binding | Web/desktop editor + runtimes | Editor freemium/paid (paid tiers needed for exports in recent plans — verify); runtimes MIT | https://rive.app ; `npx remotion add @remotion/rive` | Native component RemotionRiveCanvas | 5 | Lottie | [V] (pricing unverified) |
| SVGator | Web SVG animation editor | SaaS | Freemium/paid | https://www.svgator.com | Exports animated SVG/Lottie | 3 | Rive, LottieFiles Creator | [KB] |
| Glaxnimate | Open-source vector animation / Lottie editor (KDE) | Desktop | GPL-3.0 | https://glaxnimate.org | Lottie export → @remotion/lottie | 3 | Lottie Creator, Synfig | [KB] |

### Inferences
- A deterministic pipeline is AI PNG → (rembg/BRIA) → vtracer or Recraft vectorize → SVGO → SVGR → animate per-path in Remotion. Recraft's native `_vector` models skip the tracing step and give cleaner layers.
- For character animation inside Remotion, Rive (data binding plus state machines, exposed via ref) is more controllable programmatically than Lottie. Lottie wins on the size of its asset library and on After Effects workflows.

### Gaps
- I did not verify current Rive pricing and export-plan restrictions, or whether @remotion/lottie natively loads `.lottie` (dotLottie) files.
- No public Adobe Illustrator vectorization API was confirmed.
- I did not check the Vectorizer.AI price list.

---

## 2. Raster / image processing, background removal, segmentation, upscaling

### Takeaway
sharp (libvips) is the default Node raster tool, with ImageMagick and Pillow for scripting. For background removal, rembg (MIT, multiple models) is the free default. BRIA RMBG-2.0's open weights are **non-commercial** (CC BY-NC 4.0); commercial use needs BRIA's API or a license. For segmentation, SAM 2 is Apache-2.0. SAM 3 (Nov 19, 2025) adds text-prompted "concept" segmentation under a custom royalty-free SAM License that permits commercial use with restrictions.

### Cited Findings
- BRIA RMBG-2.0 Hugging Face weights are CC BY-NC 4.0, gated, and non-commercial. Commercial use needs an agreement with BRIA, and the Bria API includes a commercial license [V] — [HF briaai/RMBG-2.0](https://huggingface.co/briaai/RMBG-2.0); [GitHub Bria-AI/RMBG-2.0](https://github.com/Bria-AI/RMBG-2.0)
- SAM 3 was released by Meta on Nov 19, 2025, under the "SAM License". That is a custom license (not Apache like SAM/SAM 2) that is royalty-free and allows commercial use, but bans military/weapons uses. Checkpoints are gated on Hugging Face, and a later SAM 3.1 checkpoint is referenced [V] — [GitHub facebookresearch/sam3](https://github.com/facebookresearch/sam3); [Roboflow license summary](https://roboflow.com/model-licenses/segment-anything-3); [Meta blog](https://ai.meta.com/blog/segment-anything-model-3/). InfoQ calls it "open-source license", which conflicts with the custom-license framing — [InfoQ](https://www.infoq.com/news/2025/11/meta-sam3)

### Catalog rows — raster

| Name | Category | Type | License/Cost | Install/Access | Remotion compatibility | Quality | Alternatives | Flag |
|---|---|---|---|---|---|---|---|---|
| sharp | Resize/convert/composite (libvips) | Node lib | Apache-2.0 | `npm i sharp` — https://sharp.pixelplumbing.com | Pre-processing; Node only (not in browser bundle) | 5 | jimp (pure JS, slower) | [KB] |
| libvips | Fast image processing core | C lib/CLI | LGPL-2.1 | `apt install libvips-tools` — https://www.libvips.org | Backend of sharp; `vips` CLI | 5 | ImageMagick | [KB] |
| ImageMagick 7 | Swiss-army raster CLI (sprite montage, trims) | CLI | ImageMagick License (Apache-like) | `apt install imagemagick`; `magick` — https://imagemagick.org | `magick montage` for sprite sheets | 4 | GraphicsMagick, libvips | [KB] |
| Pillow | Python imaging | Python lib | MIT-CMU (HPND) | `pip install pillow` — https://python-pillow.org | Python-side asset prep | 4 | OpenCV | [KB] |
| OpenCV | CV/compositing | lib | Apache-2.0 | `pip install opencv-python` — https://opencv.org | Pre-processing | 4 | — | [KB] |
| rembg | Background removal (u2net, isnet, birefnet, bria models, SAM) | Python lib/CLI/HTTP server | MIT (models have own licenses) | `pip install "rembg[cpu]"`; `rembg i in.png out.png` — https://github.com/danielgatis/rembg | Batch cut-outs of characters | 4 | BRIA, BiRefNet, remove.bg | [KB] |
| BiRefNet | High-quality dichotomous segmentation / matting | Model | MIT | https://github.com/ZhengPeng7/BiRefNet | Via rembg or ComfyUI | 5 | RMBG-2.0 (which builds on BiRefNet arch) | [KB] |
| BRIA RMBG-2.0 | Background removal model | Open weights (gated) + API | CC BY-NC 4.0 weights; commercial via BRIA API/license | https://huggingface.co/briaai/RMBG-2.0 ; https://bria.ai | Cut-outs | 5 | BiRefNet (MIT, commercial-safe) | [V] |
| @imgly/background-removal(-node) | In-browser/Node BG removal (ONNX) | JS lib | AGPL-3.0 (commercial license from IMG.LY) — verify | `npm i @imgly/background-removal-node` — https://github.com/imgly/background-removal-js | Runs in Node pipelines | 4 | rembg | [KB] license flag |
| remove.bg API | Background removal | Cloud API | Paid credits (free low-res previews) | https://www.remove.bg/api | HTTP call in asset prep | 5 | Photoroom API, Clipdrop, BRIA API | [KB] pricing unverified |
| Photoroom API | BG removal + edits | Cloud API | Paid | https://www.photoroom.com/api | Same | 5 | remove.bg | [KB] |
| SAM 2 (Segment Anything 2) | Image+video promptable segmentation | Model | Apache-2.0 | https://github.com/facebookresearch/sam2 | Masks for parts → rig layers; video tracking | 5 | SAM 3 | [KB] |
| SAM 3 / 3.1 | Text-prompted concept segmentation (images+video) | Model | SAM License (custom, commercial OK w/ restrictions) | https://github.com/facebookresearch/sam3 | Auto-split characters into "arm", "head" layers | 5 | Grounded-SAM, SAM 2 | [V] |
| Real-ESRGAN | Upscaling (incl. anime model) | Model/CLI (ncnn-vulkan binaries) | BSD-3-Clause | https://github.com/xinntao/Real-ESRGAN | Upscale generated sprites | 4 | upscayl (GUI, AGPL), SUPIR, Topaz (paid), Clarity upscaler | [KB] |
| Upscayl | Desktop upscaler GUI (Real-ESRGAN-based) | Desktop | AGPL-3.0 | https://github.com/upscayl/upscayl | Manual | 4 | — | [KB] |
| Photopea | Browser PSD editor | Web app | Free w/ ads / premium | https://www.photopea.com ; scripting API https://www.photopea.com/api | PSD layers → PNGs for rigging | 4 | GIMP, Krita | [KB] |
| GIMP 3 | Raster editor | Desktop | GPL-3.0 | https://www.gimp.org | Manual | 4 | Krita, Photopea | [KB] |
| ag-psd / psd.js | Read PSD layers in JS | lib | MIT | `npm i ag-psd` — https://github.com/Agamnentzar/ag-psd | Auto-export PSD layers as character parts | 4 | psd-tools (Python) | [KB] |
| TexturePacker / free-tex-packer | Sprite sheet/atlas packing | Desktop/CLI | Paid (TexturePacker) / MIT (free-tex-packer) | https://www.codeandweb.com/texturepacker ; https://github.com/odrame/free-tex-packer | Atlas + JSON → frame-indexed `<Img>` cropping in Remotion | 4 | ImageMagick montage, spritesmith | [KB] |

### Inferences
- For commercial video output, choose MIT-licensed BiRefNet (via rembg) over the RMBG-2.0 open weights, or pay for the BRIA or remove.bg API.
- SAM 3's text-prompted masks are the most promising way to automatically decompose AI-generated characters into rig parts.

### Gaps
- I did not verify current remove.bg or Photoroom prices, or the IMG.LY license terms.
- I did not verify the latest status of Real-ESRGAN maintenance (it was mostly dormant in my prior knowledge).

---

## 3. AI image generation and consistent characters / sprites

### Takeaway
As of late 2026, the top API image models with strong reference-image consistency are OpenAI **gpt-image-2** (the docs also mention newer 2.x variants whose naming I could not confirm), Google **Nano Banana Pro / Gemini 3 Pro Image** (~$0.134 per 1K/2K image, $0.24 per 4K; the preview ID was reportedly shut down June 2026; "Nano Banana 2.1" is reportedly recommended for new projects) and **FLUX.2** (Nov 25, 2025; pro/flex/dev, up to 10 reference images; open klein variants). Recraft is the one to pick for native SVG. Midjourney still has **no official API** (wrappers violate its ToS). Open-weight pipelines (ComfyUI with FLUX/SDXL, LoRA and IP-Adapter) give the most control over character consistency.

### Cited Findings
- OpenAI's docs list GPT Image models including "our latest, gpt-image-2". gpt-image-1.5 (Dec 2025) remains for legacy use. DALL-E 2/3 were retired May 12, 2026. The docs/aggregators also mention gpt-image-2.5/2.6 variant names, which I could **not confirm** [V] — [OpenAI image generation guide](https://developers.openai.com/api/docs/guides/image-generation); [OpenAI community: Introducing gpt-image-2](https://community.openai.com/t/introducing-gpt-image-2-available-today-in-the-api-and-codex/1379479/1)
- Nano Banana Pro (Gemini 3 Pro Image): ~$0.134 per 1K/2K image and $0.24 per 4K. It is reportedly not on the free tier. The `gemini-3-pro-image-preview` ID was reportedly shut down June 25, 2026, in favor of `gemini-3-pro-image`. These are mostly third-party sources; check official pricing [V, moderate confidence] — [Google Cloud model page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/3-pro-image); [OpenRouter listing](https://openrouter.ai/models/google/gemini-3-pro-image-20260528)
- FLUX.2 was released Nov 25, 2025, as [pro], [flex] and [dev] (open weights, non-commercial dev license — verify), with an open Apache-2.0 VAE. It supports multi-reference editing (up to 10 refs) and edits up to 4MP. A GitHub mirror says FLUX.2 [klein] was released Jan 15, 2026 (Apache-2.0 announced) [V] — [BFL blog](https://bfl.ai/blog/flux-2); [The Decoder](https://the-decoder.com/black-forest-labs-launches-flux-2-with-a-new-multi-reference-feature/); [Replicate](https://replicate.com/blog/run-flux-2-on-replicate)
- Midjourney: no official API, SDK or keys as of Sep 30, 2026. Third-party "Midjourney APIs" are unofficial wrappers, and its ToS prohibits automation [V, vendor-blog sources] — [aifreeapi guide](https://www.aifreeapi.com/en/posts/midjourney-api-guide.md); [apiframe](https://apiframe.ai/blog/best-midjourney-apis)

### Catalog rows — AI image

| Name | Category | Type | License/Cost | Access | Consistency features | Quality | Alternatives | Flag |
|---|---|---|---|---|---|---|---|---|
| OpenAI gpt-image-2 (Image API / Responses tool) | Text→image, edit, multi-image reference | API | Paid per token/image | `npm i openai` — https://developers.openai.com/api/docs/guides/image-generation | Reference images, masks, transparent background (verify for v2) | 5 | Nano Banana Pro | [V] |
| Google Nano Banana Pro (Gemini 3 Pro Image) / Nano Banana (Gemini 2.5 Flash Image) | Gen + conversational edit | API (Gemini API / Vertex) | ~$0.134/img 1-2K; $0.24 4K | `npm i @google/genai` — https://ai.google.dev | Multi-reference character consistency | 5 | gpt-image-2, FLUX.2 | [V] |
| Google Imagen 4 | Text→image | API | Paid | https://ai.google.dev/gemini-api/docs/imagen | Less editing-oriented | 4 | Nano Banana | [KB] status 2026 unverified |
| FLUX.2 [pro/flex/dev/klein] (Black Forest Labs) | Gen + multi-ref edit | API (bfl.ai) + open weights | API paid; dev non-commercial license; klein Apache-2.0 | https://docs.bfl.ai ; https://huggingface.co/black-forest-labs | Up to 10 references; LoRA trainable (dev/klein) | 5 | FLUX.1 Kontext | [V] |
| FLUX.1 Kontext | In-context editing / character consistency | API + dev weights | Paid / non-commercial dev | https://bfl.ai | Strong single-reference consistency | 4 | FLUX.2 | [KB] |
| Stable Diffusion (SDXL, SD 3.5) — Stability AI | Open-weight gen | Weights + API | Stability Community License (free <$1M revenue) | https://stability.ai ; https://huggingface.co/stabilityai | Huge LoRA/ControlNet ecosystem (SDXL) | 3-4 | FLUX, Qwen-Image | [KB] |
| Qwen-Image / Qwen-Image-Edit (Alibaba) | Open-weight gen/edit, strong text | Weights | Apache-2.0 | https://huggingface.co/Qwen/Qwen-Image | Edit-based consistency | 4 | FLUX.2 | [KB] — version as of 2026 unverified |
| ComfyUI | Node-based diffusion workflow engine | Desktop/server, API (JSON workflows over HTTP/WebSocket) | GPL-3.0, free | https://github.com/comfyanonymous/ComfyUI ; https://www.comfy.org | Automatable via its API: LoRA, IP-Adapter, ControlNet, OpenPose | 5 | Forge, InvokeAI, Diffusers | [KB] |
| ComfyUI nodes: ComfyUI-Manager, IPAdapter_plus, ControlNet aux, PuLID/InstantID, rembg/BiRefNet nodes | Consistency & control | Extensions | Mostly GPL/Apache | via ComfyUI-Manager | Face/identity & pose consistency | 4 | — | [KB] |
| Hugging Face Diffusers | Python diffusion library | lib | Apache-2.0 | `pip install diffusers` — https://github.com/huggingface/diffusers | Scriptable LoRA/IP-Adapter | 5 | ComfyUI | [KB] |
| LoRA training: kohya_ss / ai-toolkit (ostris) / fal & Replicate trainers | Character LoRA | Tools/APIs | Apache/free; hosted paid | https://github.com/bmaltais/kohya_ss ; https://github.com/ostris/ai-toolkit | Best consistency for a recurring cast | 5 | Reference-image models | [KB] |
| IP-Adapter | Image-prompt adapter | Model | Apache-2.0 | https://github.com/tencent-ailab/IP-Adapter | Style/identity reference | 4 | Native multi-ref (FLUX.2, Nano Banana) | [KB] |
| Recraft (V3, V4/V4.1, `_vector` models) | Raster + native SVG + style consistency | API + web | Paid API units | https://www.recraft.ai/docs | Custom styles from reference images; SVG output | 5 for vector | — | [V] |
| Ideogram (3.0) | Gen, strong typography | Web + API | Paid API | https://developer.ideogram.ai | Character reference feature (verify) | 4 | gpt-image-2 | [KB] |
| Midjourney (v7) | Gen | Web/Discord only | Subscription; **no official API** | https://www.midjourney.com | `--cref`/omni-reference in-app | 5 aesthetics | — | [V] no API |
| Leonardo.ai | Gen platform | Web + API | Paid API credits | https://docs.leonardo.ai | Character reference, trained elements | 4 | — | [KB] |
| Replicate | Model hosting marketplace | API | Pay per second/prediction | `npm i replicate` — https://replicate.com | Hosts FLUX.2, SDXL, rembg, Real-ESRGAN, LoRA trainers | 5 | fal.ai | [V] |
| fal.ai | Fast model inference marketplace | API | Pay per use | `npm i @fal-ai/client` — https://fal.ai | Hosts FLUX, Recraft, Nano Banana, video models | 5 | Replicate, Runware, WaveSpeed | [V] |
| Sprite-sheet generation (practice) | Technique | — | — | Prompt a grid ("4x4 sprite sheet, same character, poses…") with multi-ref models, then slice with sharp/ImageMagick | Then `<Img>` + frame index in Remotion | 3 (often inconsistent; needs cleanup) | Generating separate rig parts + Rive/Spine | [KB] / inference |

### Inferences
- For a recurring 2D cast, generate a "character sheet" once (gpt-image-2, Nano Banana Pro or FLUX.2 multi-ref) and reuse it as a reference in every call. Escalate to a trained LoRA (FLUX.2 klein/dev, SDXL) if drift persists.
- Generating **separate body-part layers** (or segmenting them with SAM 3) and then animating via SVG, Rive or Spine is more robust for programmatic animation than AI-generated frame-by-frame sprite sheets.

### Gaps
- I could not confirm the official per-image price of gpt-image-2, or the exact identity and status of "gpt-image-2.5/2.6".
- I did not verify the "Nano Banana 2.1" recommendation on official Google pages.
- I did not re-check Ideogram, Leonardo or Imagen 4 status in 2026.
- I did not confirm the FLUX.2 [dev] license text.

---

## 4. 2D rigging / animation authoring tools and web-usable export formats

### Takeaway
The best authoring tools for the web are Rive (first-class Remotion integration), Lottie via After Effects (first-class via @remotion/lottie) and Spine (spine-ts runtimes). Spine runtimes are free to integrate, but distributing content requires a Spine editor license. spine-pixi-v8 and v7 are maintained; the original spine-pixi is not. Live2D's web SDK is a proprietary Core plus an open framework, and is free for individuals and businesses under ¥10M revenue, with a publication agreement needed. Desktop animators (Moho, Toon Boom, OpenToonz, Synfig, Blender Grease Pencil, Krita) mostly export **video or PNG sequences**, which Remotion consumes as `<OffthreadVideo>`/`<Img>` sequences.

### Cited Findings
- Spine Runtimes License: integration is permitted under Section 2 of the Spine Editor License. In practice the runtimes are free to integrate, but a Spine license is needed to distribute products using them. spine-pixi-v8/v7 are maintained, the original spine-pixi is not maintained, and spine-pixi-v8 renders via WebGL, WebGPU or Canvas [V] — [Spine Runtimes License](https://eu.esotericsoftware.com/spine-runtimes-license); [spine-pixi docs](https://esotericsoftware.com/spine-pixi.md); [Esoteric forum](https://esotericsoftware.com/forum/d/10414)
- Live2D Cubism SDK for Web: Cubism Core is proprietary and not on GitHub (download from Live2D); the Framework is under the Live2D Open Software License. Individuals and small businesses (annual revenue ≤ ¥10,000,000) are exempt from fees (except "Expandable Applications"). Publication requires an agreement at least 1 month before release [V] — [Live2D SDK license](https://www.live2d.com/en/sdk/license/); [Cubism SDK for Web docs](https://docs.live2d.com/en/cubism-sdk-manual/cubism-sdk-for-web)
- Rive React runtime data binding and the Remotion Rive canvas: see section 1 [V].

### Catalog rows — 2D rigging/animation

| Name | Category | Type | License/Cost | Access | Web/Remotion export path | Quality | Alternatives | Flag |
|---|---|---|---|---|---|---|---|---|
| Rive | Vector rig + state machine + bones/meshes | Editor (web/desktop) + runtimes | Freemium editor; MIT runtimes | https://rive.app | `.riv` → `@remotion/rive` (native) | 5 | Lottie, Spine | [V] |
| Spine (Esoteric Software) | Skeletal 2D animation, meshes, IK | Desktop editor + runtimes | Essential ~$69 / Professional ~$369 per user (verify); runtimes need a license | https://esotericsoftware.com | JSON/.skel + atlas → `@esotericsoftware/spine-player` / spine-webgl / spine-pixi-v8 / spine-threejs; drive time per frame in Remotion (custom canvas component; no official @remotion/spine) | 5 | DragonBones (free), Rive | [V] license; prices [KB] |
| DragonBones | Free skeletal animation (Spine-like) | Desktop editor + runtimes | Free (MIT runtimes) | https://github.com/DragonBones | Pixi/Phaser runtimes; can export Spine JSON | 2 (appears unmaintained for years) | Spine, Rive | [KB] — status unverified (no search results) |
| Live2D Cubism | Deformation-based 2D "2.5D" puppets (VTuber style) | Desktop editor + SDKs | Editor Free/Pro subscription; SDK terms above | https://www.live2d.com | `.moc3` + Cubism Web SDK (or pixi-live2d-display, community) in canvas | 5 for that style | Inochi2D (open source) | [V] |
| Inochi2D | Open-source Live2D-like puppets | Desktop | BSD-2 | https://inochi2d.com | No mature web runtime (verify) | 3 | Live2D | [KB] |
| Moho (Pro/Debut, Lost Marble) | Bone + vector animation | Desktop | Paid (one-time) | https://moho.lostmarble.com | Video/PNG sequence; limited SVG export | 4 | Toon Boom Harmony | [KB] |
| Toon Boom Harmony | Pro TV 2D animation (rigs, deformers) | Desktop | Subscription (Essentials/Advanced/Premium) | https://www.toonboom.com | Video/PNG seq | 5 (industry) | Moho | [KB] |
| OpenToonz / Tahoma2D | Open-source 2D animation (Studio Ghibli heritage) | Desktop | BSD-3 | https://opentoonz.github.io ; https://tahoma2d.org | Video/PNG seq | 3-4 | Krita | [KB] |
| Synfig Studio | Open-source vector tween + bones | Desktop + CLI renderer | GPL-3.0 | https://www.synfig.org | `synfig` CLI → PNG seq; Lottie export plugin exists | 3 | Glaxnimate | [KB] |
| Blender Grease Pencil (v3 in Blender 4.3+) | 2D drawing/animation in 3D | Desktop (scriptable Python, headless CLI) | GPL, free | https://www.blender.org | Headless render to PNG/video; SVG export of strokes | 4 | — | [KB] |
| Adobe Character Animator | Webcam/voice-driven puppet | Desktop (CC) | Paid CC | https://www.adobe.com/products/character-animator.html | Video export; lip-sync | 4 | Cartoon Animator | [KB] |
| Cartoon Animator 5 (Reallusion) | 2D character rigging, face/lip-sync, mocap | Desktop | Paid | https://www.reallusion.com/cartoon-animator | Video/PNG seq; SVG import | 4 | Character Animator | [KB] (version unverified) |
| Krita | Raster frame-by-frame animation | Desktop | GPL-3.0 | https://krita.org | PNG seq / video | 4 | OpenToonz | [KB] |
| Adobe After Effects + Bodymovin/LottieFiles | Motion graphics + Lottie | Desktop | Paid CC | https://www.adobe.com/products/aftereffects.html | Lottie JSON → @remotion/lottie | 5 | Rive | [V] plugin |
| Cavalry | Procedural motion design, Lottie export (verify) | Desktop | Freemium | https://cavalry.scenegroup.co | Lottie / video | 4 | AE | [KB] |
| Lottie Creator (LottieFiles) | Browser Lottie authoring | Web | Freemium | https://lottiefiles.com/lottie-creator | Lottie/dotLottie | 4 | Rive | [KB] |
| Pure-code rigging in Remotion (SVGR components + `interpolate`/`spring`, @remotion/paths) | DIY skeletal via nested `<g transform>` | Technique | Free | — | Native | 4 (max control) | Rive | inference |

### Inferences
- Ranked by programmatic control in Remotion: (1) code-rigged SVG components, (2) Rive (frame-synced and data-bound), (3) Lottie (frame-synced, with limited runtime param changes), (4) Spine/Live2D, which need a custom canvas wrapper seeked per frame, (5) video and PNG-sequence exports from desktop tools.

### Gaps
- I could not verify DragonBones' maintenance status or current Spine and Rive prices.
- I found no evidence of an official Remotion integration for Spine or Live2D. A custom wrapper is assumed to be needed.

---

## 5. Video / media processing and AI video generation

### Takeaway
FFmpeg remains the backbone (Remotion bundles it for rendering). As of Feb 1, 2026, `@remotion/media-parser` and `@remotion/webcodecs` are **deprecated in favor of Mediabunny**, which Remotion uses internally (@remotion/media, media-utils, Studio, convert) and sponsors. Among AI video APIs, OpenAI's **Sora 2 / Videos API was reportedly shut down Sep 24, 2026**. Veo 3.1 (Gemini API/Vertex), Runway (Gen-4 Turbo $0.05/s, Gen-4.5 $0.12/s, credits at $0.01) and Kling have APIs; Luma's pricing was not found.

### Cited Findings
- "As of February 1st 2026, Media Parser is now deprecated! We recommend migrating to Mediabunny." `@remotion/media-parser` and `@remotion/webcodecs` are deprecated, and Remotion uses Mediabunny (v1.64.0 at the time indexed) internally and sponsors it at $1000/month [V] — [remotion.dev/docs/mediabunny](https://remotion.dev/docs/mediabunny/); [Remotion blog: mediabunny](https://www.remotion.dev/blog/mediabunny)
- Sora 2 / OpenAI Videos API reportedly shut down Sep 24, 2026. Before that, Sora 2 Pro cost ~$0.30/s (720p) and $0.70/s (1080p) [V, secondary sources] — [dev.to](https://dev.to/mr_manushukla/sora-2-and-the-videos-api-shut-down-on-24-september-2026-the-migration-and-the-real-cost-per-second-bek); [activepieces](https://www.activepieces.com/blog/sora-2-api-pricing-per-second-and-per-plan-in-2026.md)
- Runway API: credits at $0.01, Gen-4 Turbo 5 credits/s, Gen-4.5 12 credits/s. Veo 3.1 Lite is ~$0.03-0.05/s at 720p (sources conflict). Kling 3.0 is ~$0.08/s at 720p without audio (reseller figure) [V, secondary] — [invideo pricing roundup](https://invideo.io/blog/ai-video-model-pricing); [CometAPI](https://www.cometapi.com/ai-video-api-pricing/)

### Catalog rows — video/media

| Name | Category | Type | License/Cost | Access | Remotion compatibility | Quality | Alternatives | Flag |
|---|---|---|---|---|---|---|---|---|
| FFmpeg | Transcode, trim, concat, extract frames, alpha (ProRes 4444/VP9 alpha) | CLI/lib | LGPL/GPL | `apt install ffmpeg` — https://ffmpeg.org | Remotion ships its own FFmpeg; use for pre/post-processing | 5 | GStreamer | [KB] |
| ffmpeg.wasm | FFmpeg in browser | lib | LGPL/MIT wrapper | `npm i @ffmpeg/ffmpeg` — https://github.com/ffmpegwasm/ffmpeg.wasm | Client-side tools; slow | 3 | Mediabunny/WebCodecs | [KB] |
| Mediabunny | Pure-TS media read/write/convert via WebCodecs (MP4/WebM/etc.) | lib | MPL-2.0 (verify) | `npm i mediabunny` — https://mediabunny.dev | Recommended by Remotion; used internally | 5 | @remotion/media-parser (deprecated) | [V] (license [KB]) |
| @remotion/media-parser, @remotion/webcodecs | Parse/convert media | lib | Remotion license | — | **Deprecated Feb 2026** | — | Mediabunny | [V] |
| @remotion/media / `<Video>`, `<OffthreadVideo>`, `<Audio>`, @remotion/gif, @remotion/media-utils | Media embedding in compositions | lib | Remotion license | https://www.remotion.dev/docs | Native | 5 | — | [V partial] |
| MoviePy (v2) | Python video editing scripts | lib | MIT | `pip install moviepy` — https://github.com/Zulko/moviepy | Alternative stack (not React) | 3 | Remotion | [KB] |
| Shotstack | JSON-timeline video render API | Cloud API | Paid | https://shotstack.io | Alternative to Remotion Lambda | 4 | Creatomate | [KB] |
| Creatomate | Template-based video render API | Cloud API | Paid | https://creatomate.com | Alternative | 4 | Shotstack | [KB] |
| Remotion Lambda / Cloud Run | Remotion's own serverless render | lib + AWS/GCP | Remotion license + cloud cost | https://www.remotion.dev/docs/lambda | Native | 5 | Shotstack | [KB] |
| Runway API (Gen-4 Turbo, Gen-4.5) | AI video (image→video) | API | $0.05-0.12/s | https://docs.dev.runwayml.com | Clips → `<OffthreadVideo>` | 4-5 | Veo | [V] |
| Google Veo 3.1 (Gemini API / Vertex) | AI video with audio | API | ~$0.03-0.40/s by tier (verify) | https://ai.google.dev/gemini-api/docs/video | Same | 5 | Kling | [V] partial |
| Kling (Kuaishou) 2.x/3.0 | AI video | API (official + resellers) | ~$0.08/s 720p (reseller) | https://klingai.com (dev: https://app.klingai.com/global/dev) | Same | 4-5 | Veo | [V] partial |
| OpenAI Sora 2 | AI video | API **reportedly shut down 2026-09-24** | — | — | Avoid for new work | — | Veo, Runway | [V] secondary |
| Luma Dream Machine (Ray 2/Ray 3) | AI video | API | Pricing not found | https://lumalabs.ai/api | Same | 4 | — | [KB] pricing gap |
| Open-weight video: Wan 2.x (Alibaba), HunyuanVideo, LTX-Video | Self-hosted AI video | Weights | Apache-2.0 (Wan), custom (Hunyuan), LTX open license | https://github.com/Wan-Video ; https://github.com/Lightricks/LTX-Video | Via ComfyUI | 4 | — | [KB] versions unverified |

### Inferences
- New Remotion projects should use Mediabunny rather than @remotion/media-parser or webcodecs.
- AI video is best treated as B-roll or background plates. For deterministic 2D character animation, SVG, Rive and Lottie are more reliable than generative video.

### Gaps
- I did not verify Luma's API price, Kling's official developer pricing, the Mediabunny license, or the official confirmation of the Sora shutdown on openai.com.

---

## 6. Asset libraries (icons, illustrations, Lottie, fonts, stock)

### Takeaway
Iconify (200k+ icons across 150+ sets, one API) plus Lucide covers icons. unDraw, Open Peeps, Humaaans and Open Doodles cover illustrations. LottieFiles free animations cover motion. Google Fonts via `@remotion/google-fonts` covers type. Pexels and Pixabay have free APIs for stock. Licenses differ per set, so check each icon set's license in Iconify.

### Cited Findings
- None of the library facts below were re-verified this session; all rows are [KB]. Links are the official homepages.

| Name | Category | Type | License/Cost | Access | Remotion compatibility | Quality | Alternatives | Flag |
|---|---|---|---|---|---|---|---|---|
| Iconify | Unified icon framework (many sets) | lib + API + JSON | Framework MIT; each icon set has its own license | `npm i @iconify/react` or `@iconify/json` — https://iconify.design ; API https://api.iconify.design | Offline JSON preferred for render determinism | 5 | — | [KB] |
| Lucide | Icon set | React lib | ISC | `npm i lucide-react` — https://lucide.dev | SVG components; animate strokes | 5 | Heroicons, Tabler, Phosphor | [KB] |
| Tabler Icons / Phosphor / Heroicons | Icon sets | React libs | MIT | https://tabler.io/icons ; https://phosphoricons.com ; https://heroicons.com | Same | 5 | — | [KB] |
| unDraw | SVG illustrations, recolorable | Web download | unDraw license (free, commercial OK, no attribution; no redistribution as a pack) | https://undraw.co | SVGR → animate | 4 | Storyset, DrawKit | [KB] |
| Open Peeps (Pablo Stanley) | Hand-drawn mix-and-match characters | Download | CC0 | https://www.openpeeps.com | Modular body parts → ideal for SVG rigs | 4 | Humaaans | [KB] |
| Humaaans (Pablo Stanley) | Mix-and-match people illustrations | Download | CC0 (per site; verify) | https://www.humaaans.com | Modular parts | 4 | Open Peeps | [KB] |
| Open Doodles | Sketchy illustrations | Download | CC0 | https://www.opendoodles.com | SVG | 3 | — | [KB] |
| Storyset (Freepik) | Animated-ready illustrations | Web | Free w/ attribution / premium | https://storyset.com | SVG/Lottie-like export | 4 | unDraw | [KB] |
| DiceBear | Avatar generator (many styles, deterministic seeds) | lib + HTTP API | MIT code; styles vary (CC0/CC BY) | `npm i @dicebear/core @dicebear/collection` — https://www.dicebear.com | Deterministic SVG avatars | 4 | Boring Avatars | [KB] |
| LottieFiles free animations | Lottie library | Web/API | Lottie Simple License (free use) — verify | https://lottiefiles.com/free-animations | @remotion/lottie | 4 | IconScout | [KB] |
| Google Fonts / @remotion/google-fonts | Fonts | Web + lib | OFL/Apache mostly | `npx remotion add @remotion/google-fonts` — https://fonts.google.com | Native font loading with delayRender | 5 | Fontsource (`npm i @fontsource/*`) | [KB] |
| Fontsource | Self-hosted font npm packages | lib | OFL etc. | https://fontsource.org | Bundled fonts | 5 | Google Fonts | [KB] |
| Pexels API | Free stock photo/video | API | Free (Pexels License; attribution requested; rate limits) | https://www.pexels.com/api | B-roll | 4 | Pixabay | [KB] |
| Pixabay API | Free stock images/video/vectors | API | Free (Pixabay Content License) | https://pixabay.com/api/docs | B-roll, vectors | 4 | Pexels, Unsplash API | [KB] |
| Unsplash API | Stock photos | API | Free (Unsplash License; guidelines) | https://unsplash.com/developers | Photos | 4 | Pexels | [KB] |
| OpenMoji / Twemoji / Noto Emoji | Emoji SVG sets | Download/npm | CC BY-SA 4.0 / CC BY 4.0 / Apache-2.0 | https://openmoji.org ; https://github.com/jdecked/twemoji ; https://github.com/googlefonts/noto-emoji | SVG emojis in video | 4 | Fluent Emoji (MIT) | [KB] |
| Kenney assets | Game sprites, UI | Download | CC0 | https://kenney.nl/assets | Sprite sheets | 4 | OpenGameArt | [KB] |

### Inferences
- CC0 modular sets (Open Peeps, Humaaans) are the fastest route to programmatically rigged characters: their parts are already separate SVG groups.
- To keep renders deterministic and offline-safe, bundle icon JSON (`@iconify/json`) instead of calling the Iconify API at render time.

### Gaps
- No license or pricing in this section was re-verified in Dec 2026, particularly the LottieFiles free-animation license, the Humaaans license and the Pexels/Pixabay rate limits.
- This section relies on prior knowledge; the report writer should mark it as lower-confidence.
