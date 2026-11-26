import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  COLORS,
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  PILLARS,
  STAGE_PANELS,
} from '../theme';

const PillarIcon: React.FC<{ icon: string; color: string; size?: number }> = ({
  icon,
  color,
  size = 24,
}) => {
  switch (icon) {
    case 'brain':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
          <path
            d="M8 12h8M12 8v8M9 9l6 6M15 9l-6 6"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'bolt':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
            fill={color}
            fillOpacity="0.18"
          />
        </svg>
      );
    case 'eye':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12z"
            stroke={color}
            strokeWidth="2"
          />
          <circle cx="12" cy="12" r="3.2" fill={color} />
        </svg>
      );
    case 'code':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M5 17c2-3 4-3 6 0s4 3 6 0"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );
  }
};

/** 4 charming 3D paper-cut miniatures for Neon's native modalities */
const ModalityMiniature: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) {
    // Paper Code Terminal & Document Stack
    return (
      <svg width="116" height="92" viewBox="0 0 116 92">
        <rect x="14" y="64" width="88" height="16" rx="3" fill="#2d3c4e" stroke="#18222e" strokeWidth="2" />
        <rect x="22" y="20" width="72" height="48" rx="4" fill="#f3ebd8" stroke="#2d3c4e" strokeWidth="3" />
        <rect x="28" y="28" width="60" height="32" rx="2" fill="#1b2b3b" />
        <path d="M36 40 l8 5 -8 5" stroke="#47e0b0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <line x1="48" y1="50" x2="72" y2="50" stroke="#f2ca6b" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="32" cy="72" r="4" fill="#d99126" />
        <circle cx="84" cy="72" r="4" fill="#d94c26" />
      </svg>
    );
  }
  if (index === 1) {
    // Paper Prism Camera / Vision Lens
    return (
      <svg width="116" height="92" viewBox="0 0 116 92">
        <rect x="20" y="26" width="76" height="52" rx="8" fill="#ede4cf" stroke="#2a241d" strokeWidth="2.5" />
        <rect x="38" y="14" width="40" height="14" rx="4" fill="#d94c26" stroke="#2a241d" strokeWidth="2" />
        <circle cx="58" cy="52" r="19" fill="#1e3c5c" stroke="#2a241d" strokeWidth="2.5" />
        <circle cx="58" cy="52" r="11" fill="#4aa8d8" />
        <circle cx="54" cy="48" r="4" fill="#ffffff" opacity="0.85" />
        <circle cx="82" cy="36" r="4" fill="#d99126" />
      </svg>
    );
  }
  if (index === 2) {
    // Paper Cinema Clapperboard / Video Engine
    return (
      <svg width="116" height="92" viewBox="0 0 116 92">
        <rect x="18" y="34" width="80" height="48" rx="4" fill="#233242" stroke="#141c26" strokeWidth="2.5" />
        <g transform="rotate(-12 20 34)">
          <rect x="18" y="18" width="80" height="16" rx="3" fill="#f3ebd8" stroke="#141c26" strokeWidth="2" />
          <polygon points="28,18 40,18 34,34 22,34" fill="#1e7d5d" />
          <polygon points="52,18 64,18 58,34 46,34" fill="#1e7d5d" />
          <polygon points="76,18 88,18 82,34 70,34" fill="#1e7d5d" />
        </g>
        <polygon points="50,48 50,68 68,58" fill="#f2ca6b" />
      </svg>
    );
  }
  // Paper Audio Synth & Waveform Tower
  return (
    <svg width="116" height="92" viewBox="0 0 116 92">
      <rect x="16" y="48" width="84" height="34" rx="5" fill="#e8dec5" stroke="#2a241d" strokeWidth="2.5" />
      <rect x="26" y="20" width="10" height="28" rx="3" fill="#8c3178" />
      <rect x="42" y="10" width="10" height="38" rx="3" fill="#245aa8" />
      <rect x="58" y="18" width="10" height="30" rx="3" fill="#1e7d5d" />
      <rect x="74" y="26" width="10" height="22" rx="3" fill="#d99126" />
      <circle cx="34" cy="65" r="7" fill="#d94c26" />
      <circle cx="58" cy="65" r="7" fill="#245aa8" />
      <circle cx="82" cy="65" r="7" fill="#1e7d5d" />
    </svg>
  );
};

/** Illustrated Engineering Style Overlay inside each Accordion Panel */
const StageArtOverlay: React.FC<{ theme: string }> = ({ theme }) => {
  if (theme === 'amber') {
    // Planning: warm amber architectural silhouette & graph
    return (
      <svg width="100%" height="100%" viewBox="0 0 180 128" preserveAspectRatio="none">
        <defs>
          <linearGradient id="amberSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d96b1f" />
            <stop offset="65%" stopColor="#f0ad42" />
            <stop offset="100%" stopColor="#261910" />
          </linearGradient>
        </defs>
        <rect width="180" height="128" fill="url(#amberSky)" />
        <circle cx="132" cy="44" r="18" fill="#fff0c2" opacity="0.9" />
        <path d="M0 95 L38 72 L72 86 L116 62 L152 80 L180 68 L180 128 L0 128 Z" fill="#21160e" />
        <path d="M24 92 L58 64 L96 74 L132 44" stroke="#fff4d2" strokeWidth="2.2" fill="none" strokeDasharray="4 3" />
        <circle cx="58" cy="64" r="4.5" fill="#fff4d2" />
        <circle cx="96" cy="74" r="4.5" fill="#fff4d2" />
      </svg>
    );
  }
  if (theme === 'halftone') {
    // Coding: crisp blue-cream halftone schematic
    return (
      <svg width="100%" height="100%" viewBox="0 0 180 128" preserveAspectRatio="none">
        <rect width="180" height="128" fill="#e6eef7" />
        <rect width="180" height="58" fill="#2970b8" opacity="0.22" />
        <rect x="14" y="16" width="152" height="96" rx="5" fill="#183252" />
        <rect x="26" y="30" width="58" height="8" rx="2" fill="#f2ca6b" />
        <rect x="26" y="46" width="110" height="7" rx="2" fill="#63c5f0" />
        <rect x="40" y="60" width="84" height="7" rx="2" fill="#7be0ad" />
        <rect x="40" y="74" width="96" height="7" rx="2" fill="#d94c26" />
        <rect x="26" y="88" width="66" height="7" rx="2" fill="#e6eef7" />
      </svg>
    );
  }
  if (theme === 'pixel') {
    // Debugging: pixel-crisp matrix with green verification checks
    return (
      <svg width="100%" height="100%" viewBox="0 0 180 128" preserveAspectRatio="none">
        <rect width="180" height="128" fill="#12312a" />
        <rect x="14" y="14" width="70" height="44" fill="#1e6e53" />
        <rect x="96" y="14" width="70" height="44" fill="#235aa6" />
        <rect x="14" y="68" width="152" height="46" fill="#1b4d3e" />
        <path d="M36 36 l10 10 20 -20" stroke="#9bf5c6" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M118 36 l10 10 20 -20" stroke="#f2ca6b" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="28" y="84" width="124" height="14" fill="#47e0b0" opacity="0.85" />
      </svg>
    );
  }
  // Deployment: neon violet-cyan glowing constellation
  return (
    <svg width="100%" height="100%" viewBox="0 0 180 128" preserveAspectRatio="none">
      <defs>
        <linearGradient id="neonBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1238" />
          <stop offset="60%" stopColor="#421c61" />
          <stop offset="100%" stopColor="#132e4f" />
        </linearGradient>
      </defs>
      <rect width="180" height="128" fill="url(#neonBg)" />
      <path d="M0 104 L180 104" stroke="#47e0f5" strokeWidth="2" opacity="0.65" />
      <rect x="24" y="54" width="22" height="50" fill="#2f1c52" stroke="#ff5cc8" strokeWidth="2" />
      <rect x="64" y="34" width="26" height="70" fill="#252861" stroke="#47e0f5" strokeWidth="2" />
      <rect x="108" y="46" width="24" height="58" fill="#2f1c52" stroke="#f2ca6b" strokeWidth="2" />
      <rect x="146" y="62" width="18" height="42" fill="#252861" stroke="#47e0f5" strokeWidth="2" />
      <circle cx="77" cy="22" r="6" fill="#47e0f5" />
      <circle cx="120" cy="30" r="5" fill="#ff5cc8" />
    </svg>
  );
};

export const PopupBookStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline milestones:
  // 120..255: Dialogue + stacking 5 colored sheets + navy hardcover closes (at 210..248)
  // 255..345: Navy hardcover opens upright (255..295) + 5 standee cards pop up (288..340)
  // 345..420: Coastal Neon Observatory backdrop + lighthouse + yellow agent pop up
  // 420..495: 4-panel accordion screen unfolds + yellow agent shifts right
  // 495..585: 4 modality miniatures pop up
  // 585..675: 4 colored engineering style overlays & top tags flip in
  // 675..780: Purple gramophone + waves + red playhead sweep + 5 red checkmarks
  // 780..915: Comparison pull-back (stage stays open)
  // 915..1035: Book closes (920..958), buried in gray cards, 5 checked cards march up (980..1030)
  // 1035..1140: Grand Finale! Book bursts back open (1035..1068) with full diorama!

  // 1. Cover state:
  // Before 210: open flat (no navy lid visible yet)
  // 210..248: closes flat onto book (coverClose = 0 -> 1)
  // 255..295: opens upright to 90deg (bookOpen = 0 -> 1)
  // 920..958: closes flat again (reClose = 0 -> 1)
  // 1035..1072: bursts back open upright (finaleOpen = 0 -> 1)
  const closeFirst = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const openFirst = spring({
    frame: Math.max(0, frame - 256),
    fps,
    config: { damping: 15, stiffness: 105 },
  });
  const closeSecond = spring({
    frame: Math.max(0, frame - 922),
    fps,
    config: { damping: 16, stiffness: 125 },
  });
  const openFinale = spring({
    frame: Math.max(0, frame - 1035),
    fps,
    config: { damping: 13, stiffness: 115 },
  });

  // Effective open factor for the upright pop-up diorama (0 = closed flat, 1 = open upright)
  const dioramaOpen =
    frame < 255
      ? 0
      : frame < 922
      ? openFirst
      : frame < 1035
      ? 1 - closeSecond
      : openFinale;

  // Closed navy cover visibility (when closed flat on table)
  const closedCoverOpacity =
    frame >= 210 && frame < 268
      ? interpolate(frame, [210, 224, 256, 268], [0, 1, 1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : frame >= 930 && frame < 1044
      ? interpolate(frame, [930, 948, 1035, 1044], [0, 1, 1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Flat open dialogue board visibility (115..218)
  const dialogueBoardOpacity =
    frame >= 115 && frame <= 218
      ? interpolate(frame, [115, 126, 210, 218], [0, 1, 1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Nameplates ('开发者' & '✦ NEON') visibility (120..255)
  const nameplateOpacity =
    frame >= 118 && frame <= 262
      ? interpolate(frame, [118, 130, 250, 262], [0, 1, 1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Backdrop pop-up (345+)
  const backdropPop =
    frame >= 345
      ? spring({
          frame: frame - 345,
          fps,
          config: { damping: 14, stiffness: 120 },
        }) * dioramaOpen
      : 0;

  // Yellow agent figure (366+)
  const agentPop =
    frame >= 366
      ? spring({
          frame: frame - 366,
          fps,
          config: { damping: 13, stiffness: 150 },
        }) * dioramaOpen
      : 0;
  const agentShiftRight = spring({
    frame: Math.max(0, frame - 426),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  // 4-panel accordion unfold (420+)
  const accordionPop =
    frame >= 420
      ? spring({
          frame: frame - 420,
          fps,
          config: { damping: 14, stiffness: 115 },
        }) * dioramaOpen
      : 0;

  // Gramophone pop-up (678+)
  const gramophonePop =
    frame >= 678
      ? spring({
          frame: frame - 678,
          fps,
          config: { damping: 13, stiffness: 140 },
        }) * dioramaOpen
      : 0;

  // Playhead sweep across the 4 panels (685..775 and again in finale 1060..1135)
  const playheadProgress =
    frame >= 685 && frame <= 915
      ? interpolate((frame - 685) % 90, [0, 90], [0, 1])
      : frame >= 1060
      ? interpolate((frame - 1060) % 85, [0, 85], [0, 1])
      : 0;

  // Lighthouse beam sweep angle
  const beamSweep = Math.sin(frame * 0.065) * 14;

  // Standee cards visibility (pop up 286..340, hide briefly when book closes 925..978, march back up 980..1030, stay up in finale)
  const getCardPop = (idx: number) => {
    if (frame < 284) return 0;
    if (frame < 922) {
      return spring({
        frame: Math.max(0, frame - (284 + idx * 10)),
        fps,
        config: { damping: 13, stiffness: 170 },
      });
    }
    if (frame < 976) {
      return 1 - closeSecond;
    }
    return spring({
      frame: Math.max(0, frame - (976 + idx * 9)),
      fps,
      config: { damping: 13, stiffness: 175 },
    });
  };

  return (
    <div
      style={{
        position: 'relative',
        width: 1220,
        height: 760,
        perspective: 1800,
      }}
    >
      {/* ==================== 1. FLAT DIALOGUE BOARD (Scene 2: 120..225) ==================== */}
      {dialogueBoardOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 235,
            width: 940,
            height: 360,
            opacity: dialogueBoardOpacity,
            transform: 'perspective(1200px) rotateX(34deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Open cream folio */}
          <div
            style={{
              width: '100%',
              height: '100%',
              background: COLORS.navyCover,
              padding: 10,
              boxSizing: 'border-box',
              boxShadow: '0 26px 46px rgba(0,0,0,0.6)',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ flex: 1, background: COLORS.paperCream }} />
            <div
              style={{
                flex: 1,
                background: COLORS.paperCream,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* 5 colored sheets stacking onto lower half (182..208) */}
              {PILLARS.map((p, idx) => {
                const sheetProg = spring({
                  frame: Math.max(0, frame - (180 + idx * 5)),
                  fps,
                  config: { damping: 15, stiffness: 160 },
                });
                if (frame < 180 + idx * 5) return null;
                return (
                  <div
                    key={p.id}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      bottom: idx * 7,
                      background: p.color,
                      transform: `translateY(${interpolate(sheetProg, [0, 1], [-180, 0])}px)`,
                      boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== 2. NAMEPLATES & SPEECH BUBBLES (Scene 2: 120..255) ==================== */}
      {nameplateOpacity > 0.01 && (
        <>
          {/* Left Nameplate: 开发者 */}
          <div
            style={{
              position: 'absolute',
              left: -135,
              top: 470,
              width: 195,
              height: 112,
              background: COLORS.paperCream,
              borderBottom: `8px solid ${COLORS.amber}`,
              boxShadow: '0 14px 26px rgba(0,0,0,0.52)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: 'rotate(-7deg)',
              opacity: nameplateOpacity,
              zIndex: 25,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 44,
                fontWeight: 700,
                color: COLORS.inkDark,
              }}
            >
              开发者
            </span>
          </div>

          {/* Right Nameplate: ✦ NEON */}
          <div
            style={{
              position: 'absolute',
              right: -135,
              top: 470,
              width: 215,
              height: 112,
              background: COLORS.paperCream,
              borderBottom: `8px solid ${COLORS.blue}`,
              boxShadow: '0 14px 26px rgba(0,0,0,0.52)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              transform: 'rotate(7deg)',
              opacity: nameplateOpacity,
              zIndex: 25,
            }}
          >
            <span style={{ fontSize: 30, color: COLORS.blue }}>✦</span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: '0.06em',
                color: COLORS.navyCover,
              }}
            >
              NEON
            </span>
          </div>

          {/* 5 Colored Speech Bubbles popping up (126..182) */}
          {frame < 205 &&
            PILLARS.map((p, idx) => {
              const bubbleStart = 126 + idx * 10;
              if (frame < bubbleStart) return null;
              const pop = spring({
                frame: frame - bubbleStart,
                fps,
                config: { damping: 11, stiffness: 190 },
              });
              const vanish = interpolate(frame, [182, 198], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const isLeft = p.side === 'left';
              const stackIndex = isLeft
                ? [0, 2, 4].indexOf(idx)
                : [1, 3].indexOf(idx);
              const xPos = isLeft ? -82 + stackIndex * 10 : 1095 - stackIndex * 10;
              const yPos = 355 - stackIndex * 108;

              return (
                <div
                  key={p.id}
                  style={{
                    position: 'absolute',
                    left: xPos,
                    top: yPos,
                    width: 118,
                    height: 92,
                    borderRadius: '50%',
                    background: p.color,
                    border: '4px solid #f3ebd8',
                    boxShadow: '12px 18px 24px rgba(0,0,0,0.48)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${pop * vanish})`,
                    zIndex: 28,
                  }}
                >
                  <PillarIcon icon={p.icon} color="#f5eedc" size={40} />
                </div>
              );
            })}
        </>
      )}

      {/* ==================== 3. CLOSED NAVY HARDCOVER (Scene 2 end & Scene 10) ==================== */}
      {closedCoverOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 115,
            top: 395,
            width: 990,
            height: 230,
            opacity: closedCoverOpacity,
            transform: `perspective(1200px) rotateX(${interpolate(
              frame < 500 ? closeFirst : closeSecond,
              [0, 1],
              [62, 26]
            )}deg)`,
            zIndex: 22,
          }}
        >
          {/* Hardcover box */}
          <div
            style={{
              width: '100%',
              height: '100%',
              background: `linear-gradient(180deg, #193659 0%, ${COLORS.navyCover} 70%, ${COLORS.navyCoverDark} 100%)`,
              borderRadius: 6,
              boxShadow: '0 24px 44px rgba(0,0,0,0.68)',
              padding: 18,
              boxSizing: 'border-box',
              position: 'relative',
            }}
          >
            {/* Gold foil double border */}
            <div
              style={{
                width: '100%',
                height: '100%',
                border: `3px solid ${COLORS.goldFoil}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 58,
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  color: COLORS.goldLight,
                  textShadow: '0 2px 6px rgba(0,0,0,0.45)',
                }}
              >
                GEMINI 4 NEON
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 20,
                  letterSpacing: '0.28em',
                  color: COLORS.goldFoil,
                  opacity: 0.9,
                }}
              >
                多维协同智能立体引擎
              </div>
            </div>

            {/* 5 colored index tabs sticking out the front */}
            <div
              style={{
                position: 'absolute',
                left: 65,
                right: 65,
                bottom: -18,
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              {PILLARS.map((p) => (
                <div
                  key={p.id}
                  style={{
                    width: 68,
                    height: 22,
                    background: p.color,
                    borderRadius: '0 0 4px 4px',
                    boxShadow: '0 6px 10px rgba(0,0,0,0.4)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== 4. OPEN 3D POP-UP BOOK STAGE (Scenes 3–9 & 11) ==================== */}
      {dioramaOpen > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 115,
            top: 32,
            width: 990,
            height: 605,
            opacity: interpolate(dioramaOpen, [0, 0.18], [0, 1], {
              extrapolateRight: 'clamp',
            }),
            zIndex: 20,
          }}
        >
          {/* VERTICAL BACK WALL (Navy cover folded 90° upright) */}
          <div
            style={{
              position: 'absolute',
              left: 38,
              top: 10,
              width: 914,
              height: 416,
              background: COLORS.navyCover,
              padding: 12,
              boxSizing: 'border-box',
              transformOrigin: 'bottom center',
              transform: `perspective(1400px) rotateX(${interpolate(
                dioramaOpen,
                [0, 1],
                [-82, 0]
              )}deg)`,
              boxShadow: '0 16px 38px rgba(0,0,0,0.62)',
            }}
          >
            {/* Inner Cream Page */}
            <div
              style={{
                width: '100%',
                height: '100%',
                background: COLORS.paperCream,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* LAYER 1: Coastal Neon Observatory & Lighthouse Backdrop */}
              {backdropPop > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    transformOrigin: 'bottom center',
                    transform: `scaleY(${backdropPop})`,
                  }}
                >
                  <svg
                    width="890"
                    height="392"
                    viewBox="0 0 890 392"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={COLORS.skyTop} />
                        <stop offset="55%" stopColor={COLORS.skyMid} />
                        <stop offset="100%" stopColor={COLORS.skyHorizon} />
                      </linearGradient>
                      <linearGradient id="lightBeam" x1="1" y1="0.5" x2="0" y2="0.5">
                        <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.68" />
                        <stop offset="100%" stopColor="#fff3b0" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Starry Teal Night Sky */}
                    <rect width="890" height="255" fill="url(#nightSky)" />
                    {[
                      [80, 42], [150, 72], [295, 36], [390, 58], [470, 28],
                      [555, 66], [640, 38], [820, 46], [855, 82], [60, 110],
                    ].map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="2.2" fill="#f6ecc9" opacity="0.75" />
                    ))}

                    {/* Glowing Full Moon */}
                    <circle cx="242" cy="118" r="76" fill="#f6ecc9" opacity="0.14" />
                    <circle cx="242" cy="118" r="56" fill={COLORS.moonCream} />

                    {/* Sweeping Lighthouse Beam */}
                    <g transform={`translate(736, 98) rotate(${beamSweep})`}>
                      <polygon points="0,-10 -310,-62 -310,48 0,10" fill="url(#lightBeam)" />
                    </g>

                    {/* Layered Paper Mountains */}
                    <path
                      d="M0 240 L110 198 L220 226 L360 175 L510 218 L660 182 L780 224 L890 195 L890 265 L0 265 Z"
                      fill={COLORS.mountainMid}
                    />
                    <path
                      d="M0 250 L170 215 L310 245 L465 196 L620 242 L770 212 L890 240 L890 272 L0 272 Z"
                      fill={COLORS.mountainDark}
                    />

                    {/* Colorful Paper-Cut Architecture / Houses along Horizon */}
                    {[
                      { x: 52, w: 36, h: 42, c: COLORS.coral },
                      { x: 92, w: 34, h: 52, c: COLORS.amber },
                      { x: 130, w: 38, h: 46, c: COLORS.paperCream },
                      { x: 172, w: 34, h: 56, c: COLORS.blue },
                      { x: 210, w: 36, h: 44, c: COLORS.green },
                      { x: 250, w: 34, h: 48, c: COLORS.purple },
                    ].map((h, i) => (
                      <g key={i}>
                        <rect x={h.x} y={248 - h.h} width={h.w} height={h.h} fill={h.c} />
                        <polygon
                          points={`${h.x - 3},${248 - h.h} ${h.x + h.w / 2},${232 - h.h} ${
                            h.x + h.w + 3
                          },${248 - h.h}`}
                          fill="#1c2730"
                        />
                        <rect
                          x={h.x + h.w / 2 - 4}
                          y={248 - h.h + 12}
                          width="8"
                          height="10"
                          fill="#fff0bd"
                        />
                      </g>
                    ))}

                    {/* Deep Ocean Water & Moon Shimmer */}
                    <rect x="0" y="248" width="890" height="144" fill={COLORS.oceanDeep} />
                    {[268, 286, 304, 322, 342].map((wy, i) => (
                      <rect
                        key={i}
                        x={210 + (i % 2) * 14}
                        y={wy}
                        width={62 - i * 8}
                        height="4"
                        rx="2"
                        fill={COLORS.moonCream}
                        opacity={0.7 - i * 0.1}
                      />
                    ))}
                    <path
                      d="M0 326 Q110 314 220 326 T440 326 T660 326 T890 326 L890 392 L0 392 Z"
                      fill={COLORS.oceanMid}
                      opacity="0.65"
                    />

                    {/* Right Cliff & Striped Neon Beacon Lighthouse */}
                    <path d="M620 285 Q690 218 790 220 L890 215 L890 392 L605 392 Z" fill={COLORS.cliffDark} />
                    <g transform="translate(718, 62)">
                      {/* Lighthouse Tower */}
                      <polygon points="10,165 20,42 46,42 56,165" fill={COLORS.paperCream} />
                      <polygon points="15,130 51,130 53,152 13,152" fill={COLORS.coral} />
                      <polygon points="18,86 48,86 50,108 16,108" fill={COLORS.coral} />
                      {/* Lantern Room */}
                      <rect x="19" y="20" width="28" height="22" fill="#fff3b0" stroke="#1d2428" strokeWidth="2" />
                      <polygon points="14,20 33,4 52,20" fill={COLORS.coral} />
                    </g>
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* HORIZONTAL FLOOR STAGE (Cream page lying on table) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 418,
              width: 990,
              height: 178,
              background: COLORS.navyCover,
              padding: '8px 12px 12px 12px',
              boxSizing: 'border-box',
              clipPath: 'polygon(3.8% 0%, 96.2% 0%, 100% 100%, 0% 100%)',
              boxShadow: '0 26px 46px rgba(0,0,0,0.68)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                background: `linear-gradient(180deg, ${COLORS.paperWarm} 0%, ${COLORS.paperCream} 100%)`,
                clipPath: 'polygon(3.2% 0%, 96.8% 0%, 99.6% 100%, 0.4% 100%)',
              }}
            />
          </div>

          {/* LAYER 2 & 4: 4-PANEL ZIGZAG ACCORDION SCREEN (420+) */}
          {accordionPop > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: 162,
                top: 280,
                width: 668,
                height: 192,
                display: 'flex',
                alignItems: 'flex-end',
                transformOrigin: 'bottom center',
                transform: `scaleX(${accordionPop}) scaleY(${interpolate(
                  accordionPop,
                  [0, 1],
                  [0.65, 1]
                )})`,
                zIndex: 30,
              }}
            >
              {/* Sweeping Red Playhead Triangle (685+) */}
              {frame >= 685 && (
                <div
                  style={{
                    position: 'absolute',
                    left: interpolate(playheadProgress, [0, 1], [12, 648]),
                    top: -28,
                    zIndex: 45,
                    filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.45))',
                  }}
                >
                  <svg width="24" height="22" viewBox="0 0 24 22">
                    <polygon points="0,0 24,0 12,20" fill={COLORS.stampRed} />
                  </svg>
                </div>
              )}

              {STAGE_PANELS.map((panel, idx) => {
                const skewY = idx % 2 === 0 ? -4 : 4;
                const overlayProg =
                  frame >= 585 + idx * 14
                    ? spring({
                        frame: frame - (585 + idx * 14),
                        fps,
                        config: { damping: 14, stiffness: 155 },
                      })
                    : 0;

                const miniatureProg =
                  frame >= 496 + idx * 14
                    ? spring({
                        frame: frame - (496 + idx * 14),
                        fps,
                        config: { damping: 12, stiffness: 170 },
                      }) * dioramaOpen
                    : 0;

                return (
                  <div
                    key={panel.stage}
                    style={{
                      position: 'relative',
                      width: 167,
                      height: 176,
                      background: COLORS.paperCream,
                      border: '2px solid #b7ab94',
                      boxShadow: '0 10px 20px rgba(0,0,0,0.42)',
                      transform: `skewY(${skewY}deg)`,
                      padding: 8,
                      boxSizing: 'border-box',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    {/* Colored Top Style Banner (Scene 7: 585+) */}
                    {overlayProg > 0.01 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 16,
                          right: 16,
                          top: -32,
                          height: 30,
                          background: panel.tagColor,
                          color: '#fff8ea',
                          fontFamily: FONT_SANS,
                          fontSize: 17,
                          fontWeight: 700,
                          letterSpacing: '0.12em',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '4px 4px 0 0',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.35)',
                          transformOrigin: 'bottom center',
                          transform: `scaleY(${overlayProg})`,
                        }}
                      >
                        {panel.tag}
                      </div>
                    )}

                    {/* Header row: Stage + Latency */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        marginBottom: 6,
                        borderBottom: '1.5px solid #d5cab2',
                        paddingBottom: 4,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONT_SANS,
                          fontSize: 15,
                          fontWeight: 700,
                          color: COLORS.inkDark,
                        }}
                      >
                        {panel.stage}
                      </span>
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 17,
                          fontWeight: 800,
                          color: COLORS.coral,
                        }}
                      >
                        {panel.latency}
                      </span>
                    </div>

                    {/* Panel Canvas: subtle blueprint sketch -> vibrant engineering overlay */}
                    <div
                      style={{
                        flex: 1,
                        position: 'relative',
                        background: '#ece4d0',
                        border: '1px solid #cfc4ad',
                        overflow: 'hidden',
                      }}
                    >
                      {/* Base pencil sketch label */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: FONT_SANS,
                          fontSize: 14,
                          color: '#8f8473',
                        }}
                      >
                        {panel.modality}
                      </div>

                      {/* Vibrant Style Overlay */}
                      {overlayProg > 0.01 && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            transformOrigin: 'bottom center',
                            transform: `scaleY(${overlayProg})`,
                          }}
                        >
                          <StageArtOverlay theme={panel.theme} />
                        </div>
                      )}
                    </div>

                    {/* LAYER 3: 3D Paper-Cut Miniature in front of each panel */}
                    {miniatureProg > 0.01 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 26,
                          bottom: -48,
                          transformOrigin: 'bottom center',
                          transform: `skewY(${-skewY}deg) scale(${miniatureProg})`,
                          filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.45))',
                          zIndex: 38,
                        }}
                      >
                        <ModalityMiniature index={idx} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* LAYER 5: PURPLE CONTEXT GRAMOPHONE ON LEFT (678+) */}
          {gramophonePop > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: 38,
                top: 392,
                transformOrigin: 'bottom center',
                transform: `scale(${gramophonePop})`,
                filter: 'drop-shadow(0 12px 14px rgba(0,0,0,0.5))',
                zIndex: 39,
              }}
            >
              <svg width="142" height="145" viewBox="0 0 142 145">
                {/* Base box */}
                <rect x="22" y="92" width="74" height="42" rx="4" fill="#5e2152" stroke="#2d0e27" strokeWidth="2.5" />
                <rect x="30" y="102" width="58" height="22" rx="2" fill="#8c3178" />
                {/* Horn */}
                <path
                  d="M54 92 C48 64, 62 46, 98 22 C112 40, 118 64, 108 86 C86 78, 70 84, 58 92 Z"
                  fill="#a63c8f"
                  stroke="#3d1335"
                  strokeWidth="2.5"
                />
                <ellipse cx="104" cy="54" rx="14" ry="30" transform="rotate(-18 104 54)" fill="#4d1842" />
                {/* Animated Context Waves */}
                {[0, 1, 2].map((w) => {
                  const pulse = ((frame * 0.06 + w * 0.33) % 1);
                  return (
                    <path
                      key={w}
                      d={`M${112 + pulse * 24} ${40 - pulse * 10} Q${124 + pulse * 26} 54 ${
                        112 + pulse * 24
                      } ${68 + pulse * 10}`}
                      stroke="#f2ca6b"
                      strokeWidth="3"
                      fill="none"
                      opacity={1 - pulse}
                      strokeLinecap="round"
                    />
                  );
                })}
              </svg>
            </div>
          )}

          {/* YELLOW-COATED PAPER AGENT FIGURE ON RIGHT (366+) */}
          {agentPop > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: interpolate(agentShiftRight, [0, 1], [678, 848]),
                top: interpolate(agentShiftRight, [0, 1], [340, 396]),
                transformOrigin: 'bottom center',
                transform: `scale(${agentPop})`,
                filter: 'drop-shadow(0 12px 14px rgba(0,0,0,0.48))',
                zIndex: 40,
              }}
            >
              <svg width="108" height="156" viewBox="0 0 108 156">
                {/* Legs */}
                <rect x="38" y="114" width="11" height="32" rx="4" fill="#232c38" />
                <rect x="57" y="114" width="11" height="32" rx="4" fill="#232c38" />
                {/* Yellow Raincoat / Jacket */}
                <path
                  d="M28 60 Q53 50 78 60 L84 118 L22 118 Z"
                  fill="#f2c438"
                  stroke="#2b2114"
                  strokeWidth="2.5"
                />
                {/* Head & Hair */}
                <circle cx="53" cy="36" r="19" fill="#f7dec0" stroke="#2b2114" strokeWidth="2.5" />
                <path d="M33 34 C33 14, 73 14, 73 34 C66 26, 40 26, 33 34 Z" fill="#261c15" />
                <circle cx="47" cy="37" r="2.2" fill="#261c15" />
                <circle cx="59" cy="37" r="2.2" fill="#261c15" />
                {/* Blueprint Card held in hands */}
                <rect x="32" y="72" width="42" height="32" rx="2" fill="#fff6de" stroke="#b59445" strokeWidth="2" />
                <line x1="39" y1="82" x2="67" y2="82" stroke="#245aa8" strokeWidth="2.5" />
                <line x1="39" y1="92" x2="59" y2="92" stroke="#d94c26" strokeWidth="2.5" />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* ==================== 5. FIVE ANGLED STANDEE PILLAR CARDS ==================== */}
      <div
        style={{
          position: 'absolute',
          left: 55,
          right: 55,
          top: 572,
          display: 'flex',
          justifyContent: 'space-between',
          zIndex: 42,
          pointerEvents: 'none',
        }}
      >
        {PILLARS.map((p, idx) => {
          const pop = getCardPop(idx);
          if (pop <= 0.01) return null;

          const angle = (idx - 2) * 4.5;
          const checkProg =
            frame >= 705 + idx * 10
              ? spring({
                  frame: frame - (705 + idx * 10),
                  fps,
                  config: { damping: 11, stiffness: 220 },
                })
              : 0;

          return (
            <div
              key={p.id}
              style={{
                position: 'relative',
                width: 196,
                height: 76,
                background: `linear-gradient(180deg, ${COLORS.paperCream} 0%, ${COLORS.paperWarm} 100%)`,
                borderBottom: `8px solid ${p.color}`,
                boxShadow: '0 14px 26px rgba(0,0,0,0.52)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                transformOrigin: 'bottom center',
                transform: `rotate(${angle}deg) scale(${pop}) translateY(${interpolate(
                  pop,
                  [0, 1],
                  [45, 0]
                )}px)`,
              }}
            >
              <PillarIcon icon={p.icon} color={p.color} size={26} />
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 23,
                  fontWeight: 700,
                  color: COLORS.inkDark,
                  letterSpacing: '0.03em',
                }}
              >
                {p.label}
              </span>

              {/* Red Verification Checkmark (Scene 8+) */}
              {checkProg > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    right: -12,
                    top: -16,
                    transform: `scale(${checkProg}) rotate(6deg)`,
                    filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.4))',
                  }}
                >
                  <svg width="34" height="34" viewBox="0 0 34 34">
                    <path
                      d="M5 18 L13 26 L29 7"
                      stroke={COLORS.stampRed}
                      strokeWidth="5.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
