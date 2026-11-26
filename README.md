# Gemini 4 Neon — 3D Pop-Up Book Intro (Remotion)

A 38-second, 1920×1080 @ 30fps Remotion motion-graphics video introducing the **Gemini 4 Neon** model, inspired by tactile stop-motion 3D paper-craft pop-up book design.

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

### Render a Single Still Frame

```bash
npx remotion still src/index.ts NeonPopupBook out/preview.png --frame=740
```

## Project Structure

- `src/Root.tsx` — Remotion composition registration (`NeonPopupBook`, 1920×1080, 30fps, 1140 frames)
- `src/theme.ts` — Color palette, typography, pillar/stage definitions, and subtitle cues
- `src/NeonPopupBook.tsx` — Master timeline and camera choreography
- `src/components/WoodTable.tsx` — Walnut wood-grain tabletop & studio spotlight
- `src/components/MechanicalBox.tsx` — 3D cardboard prompt box with animated crank and stamps
- `src/components/PopupBookStage.tsx` — Multi-layered 3D paper-craft pop-up book diorama
- `src/components/GrayCardFlood.tsx` — Scattered generic output cards flood effect
- `src/components/SubtitleBar.tsx` — Hand-torn cream paper subtitle strip
