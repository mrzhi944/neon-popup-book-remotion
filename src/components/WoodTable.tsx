import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS } from '../theme';

export const WoodTable: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 72% 65% at 50% 42%, ${COLORS.woodBase} 0%, ${COLORS.woodMid} 52%, ${COLORS.woodDark} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle horizontal walnut wood grain lines */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, opacity: 0.24 }}
      >
        <defs>
          <pattern
            id="woodGrain"
            width="640"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 14 Q160 6 320 16 T640 12"
              stroke="#120902"
              strokeWidth="2"
              fill="none"
              opacity="0.65"
            />
            <path
              d="M0 36 Q200 44 400 32 T640 38"
              stroke="#784d25"
              strokeWidth="1.5"
              fill="none"
              opacity="0.35"
            />
            <path
              d="M0 64 Q140 56 300 68 T640 62"
              stroke="#120902"
              strokeWidth="2.5"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M0 92 Q240 100 480 88 T640 96"
              stroke="#784d25"
              strokeWidth="1.2"
              fill="none"
              opacity="0.3"
            />
            <path
              d="M0 112 Q180 106 360 114 T640 110"
              stroke="#0f0702"
              strokeWidth="1.8"
              fill="none"
              opacity="0.55"
            />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#woodGrain)" />
      </svg>

      {/* Warm overhead studio key light */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 46% 36%, rgba(255, 214, 148, 0.14) 0%, rgba(255, 190, 110, 0.04) 40%, rgba(0, 0, 0, 0.52) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
