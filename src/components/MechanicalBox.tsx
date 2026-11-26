import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS, FONT_SERIF } from '../theme';

interface MechanicalBoxProps {
  /** Frame relative to the box's intro animation (0 = start of video) */
  localFrame: number;
  /** Whether to show the '平均水平' badge taped on the front (Scene 9) */
  showAverageBadge?: boolean;
  /** 0..1 intensity of box shaking when spewing cards (Scene 10) */
  burstShake?: number;
  /** Whether the initial prompt card & output card sequence should play */
  playIntroSequence?: boolean;
  /** Whether the rejected card stays visible on the table below the box */
  keepRejectedCard?: boolean;
}

export const MechanicalBox: React.FC<MechanicalBoxProps> = ({
  localFrame,
  showAverageBadge = false,
  burstShake = 0,
  playIntroSequence = true,
  keepRejectedCard = false,
}) => {
  const { fps } = useVideoConfig();

  // Prompt card enters (0..22), rises to top slot (24..46), drops into slot (46..60)
  const promptLift = playIntroSequence
    ? interpolate(localFrame, [22, 44], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;
  const promptInsert = playIntroSequence
    ? interpolate(localFrame, [46, 62], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  // Crank spins while processing (54..84) and during burst
  const crankAngle =
    (playIntroSequence
      ? interpolate(localFrame, [52, 84], [0, 720], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0) +
    burstShake * Math.sin(localFrame * 1.4) * 360;

  // Output card slides out of bottom slot (72..92)
  const outputSlide = playIntroSequence
    ? spring({
        frame: Math.max(0, localFrame - 72),
        fps,
        config: { damping: 14, stiffness: 150 },
      })
    : keepRejectedCard
    ? 1
    : 0;

  // Red X stamp slams down (92..106)
  const stampProgress = playIntroSequence
    ? spring({
        frame: Math.max(0, localFrame - 92),
        fps,
        config: { damping: 12, stiffness: 220 },
      })
    : keepRejectedCard
    ? 1
    : 0;

  // Box vibration while cranking or bursting
  const crankJiggle =
    playIntroSequence && localFrame >= 54 && localFrame <= 82
      ? Math.sin(localFrame * 1.9) * 3
      : 0;
  const burstJiggleX = burstShake * Math.sin(localFrame * 2.3) * 9;
  const burstJiggleY = burstShake * Math.cos(localFrame * 2.9) * 5;

  const badgeSpring = showAverageBadge
    ? spring({
        frame: Math.max(0, localFrame - 845),
        fps,
        config: { damping: 13, stiffness: 180 },
      })
    : 0;

  return (
    <div
      style={{
        position: 'relative',
        width: 520,
        height: 460,
        transform: `translate(${crankJiggle + burstJiggleX}px, ${burstJiggleY}px)`,
      }}
    >
      {/* Ground shadow */}
      <div
        style={{
          position: 'absolute',
          left: 44,
          top: 325,
          width: 450,
          height: 70,
          background: 'rgba(0, 0, 0, 0.55)',
          filter: 'blur(22px)',
          borderRadius: '50%',
        }}
      />

      {/* Rejected flat output card on the table */}
      {(outputSlide > 0.01 || keepRejectedCard) && (
        <div
          style={{
            position: 'absolute',
            left: 112,
            top: interpolate(outputSlide, [0, 1], [270, 355]),
            width: 245,
            height: 112,
            background: '#dbd5c7',
            border: '2px solid #b8b09e',
            boxShadow: '0 10px 22px rgba(0,0,0,0.45)',
            transform: `perspective(600px) rotateX(48deg) rotateZ(-3deg)`,
            opacity: interpolate(outputSlide, [0, 0.25], [0, 1], {
              extrapolateRight: 'clamp',
            }),
            padding: 12,
            boxSizing: 'border-box',
          }}
        >
          {/* Generic dull wireframe lines */}
          <div
            style={{
              width: '100%',
              height: '100%',
              background: '#c9c4b8',
              padding: 10,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ width: '58%', height: 8, background: '#a7a296', borderRadius: 2 }} />
            <div style={{ width: '85%', height: 6, background: '#b3aea2', borderRadius: 2 }} />
            <div style={{ width: '72%', height: 6, background: '#b3aea2', borderRadius: 2 }} />
            <div style={{ width: '40%', height: 6, background: '#b3aea2', borderRadius: 2 }} />
          </div>

          {/* Red X Stamp */}
          {stampProgress > 0.01 && (
            <div
              style={{
                position: 'absolute',
                right: 18,
                top: 16,
                width: 64,
                height: 64,
                borderRadius: '50%',
                border: `6px solid ${COLORS.stampRed}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${interpolate(stampProgress, [0, 1], [2.4, 1])}) rotate(-12deg)`,
                opacity: interpolate(stampProgress, [0, 0.3], [0, 0.94], {
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <svg width="36" height="36" viewBox="0 0 36 36">
                <path
                  d="M7 7 L29 29 M29 7 L7 29"
                  stroke={COLORS.stampRed}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* Prompt Card sliding into top slot (clipped behind top edge once inserted) */}
      {playIntroSequence && promptInsert < 0.99 && (
        <div
          style={{
            position: 'absolute',
            left: interpolate(promptLift, [0, 1], [275, 118]),
            top: interpolate(promptLift, [0, 1], [220, -24]) + interpolate(promptInsert, [0, 1], [0, 118]),
            width: 256,
            height: 152,
            background: `linear-gradient(180deg, ${COLORS.paperCream} 0%, ${COLORS.paperWarm} 100%)`,
            border: '2px solid #c6bba3',
            boxShadow: '0 14px 28px rgba(0,0,0,0.42)',
            padding: '16px 20px',
            boxSizing: 'border-box',
            transform: `rotate(${interpolate(promptLift, [0, 1], [4, 0])}deg)`,
            zIndex: promptLift > 0.7 ? 2 : 12,
            clipPath: `inset(0px 0px ${interpolate(promptInsert, [0, 1], [0, 152])}px 0px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 16,
              color: COLORS.inkMuted,
              marginBottom: 10,
              letterSpacing: '0.04em',
            }}
          >
            单轮复杂提示词
          </div>
          <div
            style={{
              height: 1,
              background: '#c9bfa8',
              marginBottom: 14,
            }}
          />
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.inkDark,
              lineHeight: 1.45,
            }}
          >
            写架构、查漏洞、做全栈决策
          </div>
        </div>
      )}

      {/* 3D Cardboard Box SVG */}
      <svg
        width="520"
        height="380"
        viewBox="0 0 520 380"
        style={{ position: 'absolute', left: 0, top: 10, zIndex: 5, overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="boxFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d7ccb4" />
            <stop offset="100%" stopColor="#bfb299" />
          </linearGradient>
          <linearGradient id="boxTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e5dcc8" />
            <stop offset="100%" stopColor="#cfc3aa" />
          </linearGradient>
          <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9e9077" />
            <stop offset="100%" stopColor="#857862" />
          </linearGradient>
        </defs>

        {/* Top face */}
        <polygon
          points="70,88 128,44 438,44 388,88"
          fill="url(#boxTop)"
          stroke="#9d9079"
          strokeWidth="1.5"
        />
        {/* Top PROMPT IN slot */}
        <polygon points="145,62 365,62 355,70 135,70" fill="#2c241c" />
        <text
          x="248"
          y="83"
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize="13"
          letterSpacing="3"
          fill="#6e6353"
        >
          PROMPT IN
        </text>

        {/* Right side face */}
        <polygon
          points="388,88 438,44 438,292 388,336"
          fill="url(#boxSide)"
          stroke="#736651"
          strokeWidth="1.5"
        />

        {/* Front face */}
        <polygon
          points="70,88 388,88 388,336 70,336"
          fill="url(#boxFront)"
          stroke="#a1937c"
          strokeWidth="1.5"
        />

        {/* Subtle paper seam & rivets */}
        <line x1="70" y1="98" x2="388" y2="98" stroke="#b5a78e" strokeWidth="1" opacity="0.6" />
        <circle cx="88" cy="108" r="3" fill="#8f826b" opacity="0.6" />
        <circle cx="370" cy="108" r="3" fill="#8f826b" opacity="0.6" />

        {/* Box Title */}
        <text
          x="229"
          y="186"
          textAnchor="middle"
          fontFamily={FONT_SERIF}
          fontSize="66"
          fontWeight="700"
          letterSpacing="8"
          fill="#261f19"
        >
          LEGACY
        </text>
        <text
          x="229"
          y="222"
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize="17"
          letterSpacing="4"
          fill="#5c5244"
        >
          SINGLE-PASS AI MODEL
        </text>

        {/* Front output slot */}
        <rect x="128" y="272" width="202" height="16" rx="2" fill="#272019" />
        <rect x="132" y="275" width="194" height="4" fill="#130f0b" />

        {/* Hand Crank Mechanism on right side */}
        <g transform="translate(415, 200)">
          {/* Brass hub */}
          <ellipse cx="0" cy="0" rx="10" ry="15" fill="#8f6528" stroke="#5c3e12" strokeWidth="1.5" />
          <g transform={`rotate(${crankAngle})`}>
            {/* Crank arm */}
            <rect x="-4" y="-5" width="46" height="10" rx="4" fill="#c7953e" stroke="#7d581b" strokeWidth="1.5" />
            {/* Red wooden knob */}
            <rect x="34" y="-12" width="18" height="24" rx="5" fill="#c93b2b" stroke="#851e13" strokeWidth="1.5" />
          </g>
        </g>
      </svg>

      {/* Optional '平均水平' paper badge (Scene 9 comparison) */}
      {showAverageBadge && badgeSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 112,
            top: 248,
            width: 246,
            height: 62,
            background: COLORS.paperCream,
            border: '2px solid #b7ab94',
            boxShadow: '0 8px 18px rgba(0,0,0,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            zIndex: 14,
            transform: `scale(${badgeSpring}) rotate(-2deg)`,
            opacity: badgeSpring,
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#8b8170' }} />
          <span
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 30,
              fontWeight: 700,
              color: COLORS.inkDark,
              letterSpacing: '0.08em',
            }}
          >
            平均水平
          </span>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#8b8170' }} />
        </div>
      )}
    </div>
  );
};
