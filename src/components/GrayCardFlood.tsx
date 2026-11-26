import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface GrayCard {
  id: number;
  delay: number;
  endX: number;
  endY: number;
  rot: number;
  scale: number;
}

// Deterministic scattered layout of 34 plain gray cards across the wooden tabletop
const CARDS: GrayCard[] = Array.from({ length: 34 }, (_, i) => {
  const seed = (i * 73 + 19) % 100;
  const seed2 = (i * 41 + 37) % 100;
  const col = i % 9;
  const row = Math.floor(i / 9);
  return {
    id: i,
    delay: Math.floor(i * 1.9),
    endX: 110 + col * 195 + (seed - 50) * 1.6,
    endY: 460 + row * 125 + (seed2 - 50) * 1.2,
    rot: ((seed * 3) % 70) - 35,
    scale: 0.78 + (seed2 % 25) * 0.01,
  };
});

interface GrayCardFloodProps {
  /** Frame when the flood starts (Scene 10: frame 915) */
  startFrame: number;
}

export const GrayCardFlood: React.FC<GrayCardFloodProps> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 18,
      }}
    >
      {CARDS.map((card) => {
        const local = frame - startFrame - card.delay;
        if (local < 0) return null;

        const prog = spring({
          frame: local,
          fps,
          config: { damping: 16, stiffness: 95, mass: 0.9 },
        });

        // Cards fly out of the left LEGACY box (around x=320, y=540)
        const x = interpolate(prog, [0, 1], [310, card.endX]);
        const y =
          interpolate(prog, [0, 1], [540, card.endY]) -
          Math.sin(Math.min(1, prog) * Math.PI) * 150;
        const rot = interpolate(prog, [0, 1], [-18, card.rot]);
        const opacity = interpolate(local, [0, 6], [0, 0.96], {
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 158,
              height: 112,
              background: '#d9d3c5',
              border: '1.5px solid #b5ae9d',
              boxShadow: '0 8px 18px rgba(0,0,0,0.42)',
              transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${card.scale})`,
              opacity,
              padding: 10,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '62%',
                background: '#c5bfb2',
                marginBottom: 8,
                padding: 8,
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ width: '65%', height: 6, background: '#a49e91' }} />
              <div style={{ width: '90%', height: 5, background: '#b1aba0' }} />
              <div style={{ width: '75%', height: 5, background: '#b1aba0' }} />
            </div>
            <div style={{ width: '48%', height: 6, background: '#aea89b' }} />
          </div>
        );
      })}
    </div>
  );
};
