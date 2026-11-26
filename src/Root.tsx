import React from 'react';
import { Composition } from 'remotion';
import { NeonPopupBook } from './NeonPopupBook';
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NeonPopupBook"
      component={NeonPopupBook}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
