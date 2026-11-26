import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_SERIF, SUBTITLES } from '../theme';

export const SubtitleBar: React.FC = () => {
  const frame = useCurrentFrame();
  const active = SUBTITLES.find((cue) => frame >= cue.start && frame <= cue.end);

  if (!active) return null;

  const fadeIn = interpolate(frame, [active.start, active.start + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [active.end - 6, active.end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(fadeIn, [0, 1], [8, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 44,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity,
        transform: `translateY(${translateY}px)`,
        zIndex: 80,
      }}
    >
      <div
        style={{
          position: 'relative',
          background: `linear-gradient(180deg, ${COLORS.paperCream} 0%, ${COLORS.paperWarm} 100%)`,
          padding: '15px 46px',
          boxShadow: '0 10px 26px rgba(0, 0, 0, 0.55), 0 2px 4px rgba(0,0,0,0.3)',
          clipPath:
            'polygon(1.2% 3%, 98.8% 1%, 99.6% 24%, 99.1% 51%, 99.8% 79%, 98.6% 98%, 1.4% 97%, 0.4% 76%, 1.1% 48%, 0.3% 21%)',
          border: '1px solid rgba(110, 90, 62, 0.22)',
        }}
      >
        <span
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: COLORS.inkDark,
            whiteSpace: 'nowrap',
            display: 'block',
          }}
        >
          {active.text}
        </span>
      </div>
    </div>
  );
};
