# Gemini 4 Neon — 3D Pop-Up Book Intro (Remotion)

A 38-second, 1920×1080 @ 30fps Remotion motion-graphics video introducing the **Gemini 4 Neon** model, inspired by tactile stop-motion 3D paper-craft pop-up book design, complete with a **3-track audio mix** (original BGM score, procedural Foley SFX, and Mandarin Chinese narration).

## Visual & Narrative Breakdown

1. **0:00 – 0:04 · Legacy Mechanical Box**: A cardboard crank-box (`LEGACY / SINGLE-PASS AI MODEL`) ingests a complex engineering prompt and produces a flat, generic output card stamped with a red `✕`.
2. **0:04 – 0:08.5 · Collaborative Architecture**: `开发者` and `✦ NEON` exchange five color-coded capability bubbles that stack into a deep-navy, gold-embossed hardcover book (`GEMINI 4 NEON`).
3. **0:08.5 – 0:11.5 · Five Pillars Pop-Up**: The book unfolds 90° upright and five angled index standee cards spring up (`深度推理`, `极速响应`, `原生多模态`, `自主工程`, `超长上下文`).
4. **0:11.5 – 0:26 · Layered 3D Diorama**:
   - **Depth & Reasoning**: Coastal Neon Observatory & sweeping lighthouse beam backdrop + paper agent figure.
   - **Low-Latency Pipeline**: 4-panel zigzag accordion (`12ms → 48ms → 120ms → 200ms`).
   - **Native Multimodal**: 4 paper-cut miniatures (Code Terminal, Prism Camera, Cinema Clapper, Audio Synth Tower).
   - **Autonomous Engineering**: Full-color illustrated panels (`规划`, `编码`, `调试`, `部署`).
   - **Long Context**: Purple context gramophone emitting waves, sweeping playhead, and five red verification checkmarks.
5. **0:26 – 0:38 · Comparison, Card Flood & Grand Finale**: Camera pulls back to contrast `平均水平 ≠ Gemini 4 Neon`; generic gray cards flood the walnut tabletop before the Neon pop-up book bursts back open in full glory.

## 3-Track Audio Pipeline

- **Track 1 — Original BGM Score (`public/sfx/bgm_score.wav`)**: Custom-composed 38.5s D-Major warm wooden marimba, Rhodes electric piano, plucked acoustic bass, and soft brushed shaker score ([scripts/generate_bgm_score.py](scripts/generate_bgm_score.py)).
- **Track 2 — Frame-Accurate Foley SFX (`public/sfx/*.wav`)**: 45 loudness-matched procedural paper-craft sound effects generated via [earshot](https://github.com/Leonxlnx/earshot) from [scripts/sounds.spec.json](scripts/sounds.spec.json).
- **Track 3 — Mandarin Chinese Voiceover (`public/vo/vo_01.wav`–`vo_14.wav`)**: 14 natural-cadence narration clips generated with `edge-tts` (`zh-CN-YunxiNeural`, `-5Hz`, broadcast chest-warmth EQ) via [scripts/generate_vo_edge.py](scripts/generate_vo_edge.py).

## Getting Started

```bash
npm install
```

### Preview in Remotion Studio

```bash
npm run dev
```

### Typecheck

```bash
npm run typecheck
```

### Render Full MP4 Video

```bash
npm run build
```

Output will be written to `out/neon-popup-book.mp4`.

### Regenerate Audio Assets (Optional)

```bash
# Regenerate procedural SFX pack (requires earshot)
earshot make --spec scripts/sounds.spec.json -o public/sfx

# Regenerate original BGM score
uv run --with numpy --with scipy --with soundfile python scripts/generate_bgm_score.py

# Regenerate Mandarin Chinese narration clips
uv run --with edge-tts --with numpy --with scipy --with soundfile python scripts/generate_vo_edge.py
```

## Project Structure

- `src/Root.tsx` — Remotion composition registration (`NeonPopupBook`, 1920×1080, 30fps, 1140 frames)
- `src/theme.ts` — Color palette, typography, pillar/stage definitions, and synced subtitle cues
- `src/NeonPopupBook.tsx` — Master timeline and camera choreography
- `src/components/SoundTrack.tsx` — 3-track audio mix (BGM score, frame-aligned SFX cues, and Chinese narration)
- `src/components/WoodTable.tsx` — Walnut wood-grain tabletop & studio spotlight
- `src/components/MechanicalBox.tsx` — 3D cardboard prompt box with animated crank and stamps
- `src/components/PopupBookStage.tsx` — Multi-layered 3D paper-craft pop-up book diorama
- `src/components/GrayCardFlood.tsx` — Scattered generic output cards flood effect
- `src/components/SubtitleBar.tsx` — Hand-torn cream paper subtitle strip
