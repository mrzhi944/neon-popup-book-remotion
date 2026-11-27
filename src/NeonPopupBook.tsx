import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { GrayCardFlood } from './components/GrayCardFlood';
import { MechanicalBox } from './components/MechanicalBox';
import { PopupBookStage } from './components/PopupBookStage';
import { SoundTrack } from './components/SoundTrack';
import { SubtitleBar } from './components/SubtitleBar';
import { WoodTable } from './components/WoodTable';
import { COLORS } from './theme';

export const NeonPopupBook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ==================== SCENE TRANSITIONS & CAMERA CHOREOGRAPHY ====================
  // Scene 1 (0..120): Center Mechanical LEGACY Box
  const introBoxExit = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  // Scene 2..8 (120..780): Center PopupBookStage (gentle cinematic push-in during diorama build)
  const bookStageEnter = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  // Scene 9 (780..915): Pull back to side-by-side comparison (LEGACY Box left, ≠ center, NEON Book right)
  const comparePullback = spring({
    frame: Math.max(0, frame - 780),
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  // Scene 10 -> 11 (975..1065): Push back in on the NEON Pop-Up Book for the Grand Finale
  const finalePushIn = spring({
    frame: Math.max(0, frame - 980),
    fps,
    config: { damping: 16, stiffness: 88 },
  });

  // Camera scale & offset for the Pop-Up Book stage
  const dioramaPush = interpolate(frame, [345, 760], [1, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bookScale =
    frame < 780
      ? dioramaPush
      : interpolate(comparePullback, [0, 1], [1.08, 0.78]) +
        interpolate(finalePushIn, [0, 1], [0, 0.28]);

  const bookOffsetX =
    interpolate(bookStageEnter, [0, 1], [180, 0]) +
    interpolate(comparePullback, [0, 1], [0, 295]) -
    interpolate(finalePushIn, [0, 1], [0, 295]);

  const bookOffsetY =
    interpolate(comparePullback, [0, 1], [0, 42]) -
    interpolate(finalePushIn, [0, 1], [0, 32]);

  // Comparison LEGACY box on the left (780..1045)
  const leftBoxX =
    interpolate(comparePullback, [0, 1], [-420, 118]) -
    interpolate(finalePushIn, [0, 1], [0, 520]);

  // Burst shake intensity on left box during Scene 10 card flood (915..985)
  const burstShake =
    frame >= 915 && frame <= 985
      ? interpolate(frame, [915, 926, 972, 985], [0, 1, 1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Big coral-red '≠' symbol slamming down between LEGACY and NEON (848..920)
  const neqPop =
    frame >= 848
      ? spring({
          frame: frame - 848,
          fps,
          config: { damping: 11, stiffness: 200 },
        })
      : 0;
  const neqFadeOut = interpolate(frame, [910, 925], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: COLORS.woodDark }}>
      {/* Warm Wooden Tabletop & Overhead Studio Spotlight */}
      <WoodTable />

      {/* SCENE 1: Intro Mechanical LEGACY Box (0..124) */}
      {frame < 126 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(calc(-50% - ${introBoxExit * 1350}px), -52%) scale(1.18)`,
            opacity: interpolate(introBoxExit, [0.7, 1], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            zIndex: 24,
          }}
        >
          <MechanicalBox localFrame={frame} playIntroSequence />
        </div>
      )}

      {/* SCENE 9–10: Left Comparison LEGACY Box (780..1045) */}
      {frame >= 778 && frame <= 1055 && (
        <div
          style={{
            position: 'absolute',
            left: leftBoxX,
            top: 292,
            transform: 'scale(0.86)',
            transformOrigin: 'top left',
            zIndex: 22,
          }}
        >
          <MechanicalBox
            localFrame={frame}
            playIntroSequence={false}
            keepRejectedCard
            showAverageBadge={frame >= 845 && frame < 920}
            burstShake={burstShake}
          />
        </div>
      )}

      {/* SCENE 10–11: Sea of Generic Gray Cards Flooded Across Tabletop */}
      <GrayCardFlood startFrame={915} />

      {/* SCENE 2–11: Centerpiece 3D NEON Pop-Up Book Stage */}
      {frame >= 114 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(calc(-50% + ${bookOffsetX}px), calc(-50% + ${bookOffsetY}px)) scale(${bookScale})`,
            opacity: interpolate(bookStageEnter, [0, 0.35], [0, 1], {
              extrapolateRight: 'clamp',
            }),
            zIndex: 25,
          }}
        >
          <PopupBookStage />
        </div>
      )}

      {/* SCENE 9: Bold Coral-Red '≠' Comparison Symbol */}
      {frame >= 848 && frame <= 926 && (
        <div
          style={{
            position: 'absolute',
            left: 696,
            top: 565,
            transform: `translate(-50%, -50%) scale(${neqPop}) rotate(-6deg)`,
            opacity: neqPop * neqFadeOut,
            zIndex: 55,
            filter: 'drop-shadow(0 14px 20px rgba(0,0,0,0.62))',
          }}
        >
          <svg width="134" height="134" viewBox="0 0 134 134">
            <rect x="18" y="42" width="98" height="18" rx="4" fill={COLORS.coral} stroke="#f3ebd8" strokeWidth="3" />
            <rect x="18" y="76" width="98" height="18" rx="4" fill={COLORS.coral} stroke="#f3ebd8" strokeWidth="3" />
            <path
              d="M90 18 L44 116"
              stroke={COLORS.coral}
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M90 18 L44 116"
              stroke="#f3ebd8"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        </div>
      )}

      {/* Hand-torn Paper Subtitle Strip */}
      <SubtitleBar />

      {/* Earshot Frame-Accurate Paper-Craft SFX & Warm Studio Bed */}
      <SoundTrack />
    </AbsoluteFill>
  );
};
