import React from 'react';
import { Audio, interpolate, Sequence, staticFile } from 'remotion';

interface SfxCue {
  id: string;
  file: string;
  from: number;
  volume?: number;
  durationInFrames?: number;
}

interface VoiceCue {
  id: string;
  file: string;
  from: number;
  durationInFrames: number;
  playbackRate?: number;
}

const VOICE_CUES: VoiceCue[] = [
  { id: 'vo_01', file: 'vo/vo_01.wav', from: 4,    durationInFrames: 92 },
  { id: 'vo_02', file: 'vo/vo_02.wav', from: 120,  durationInFrames: 64 },
  { id: 'vo_03', file: 'vo/vo_03.wav', from: 188,  durationInFrames: 58 },
  { id: 'vo_04', file: 'vo/vo_04.wav', from: 258,  durationInFrames: 58 },
  { id: 'vo_05', file: 'vo/vo_05.wav', from: 338,  durationInFrames: 82 },
  { id: 'vo_06', file: 'vo/vo_06.wav', from: 422,  durationInFrames: 72 },
  { id: 'vo_07', file: 'vo/vo_07.wav', from: 495,  durationInFrames: 84 },
  { id: 'vo_08', file: 'vo/vo_08.wav', from: 580,  durationInFrames: 103 },
  { id: 'vo_09', file: 'vo/vo_09.wav', from: 684,  durationInFrames: 96 },
  { id: 'vo_10', file: 'vo/vo_10.wav', from: 782,  durationInFrames: 66 },
  { id: 'vo_11', file: 'vo/vo_11.wav', from: 852,  durationInFrames: 48 },
  { id: 'vo_12', file: 'vo/vo_12.wav', from: 914,  durationInFrames: 46 },
  { id: 'vo_13', file: 'vo/vo_13.wav', from: 974,  durationInFrames: 62 },
  { id: 'vo_14', file: 'vo/vo_14.wav', from: 1040, durationInFrames: 70 },
];

/** Returns 0 when silent, 1 when narration is speaking (with 4-frame smooth ramp). */
const voiceActivityAt = (globalFrame: number): number => {
  let active = 0;
  for (const vo of VOICE_CUES) {
    const start = vo.from;
    const end = vo.from + vo.durationInFrames;
    if (globalFrame >= start - 4 && globalFrame <= end + 4) {
      const rampIn = interpolate(globalFrame, [start - 4, start + 2], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const rampOut = interpolate(globalFrame, [end - 2, end + 4], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      active = Math.max(active, Math.min(rampIn, rampOut));
    }
  }
  return active;
};

// Tasteful, restrained tactile Foley SFX levels — clearly supporting motion without masking narration
const SFX_MASTER = 0.36;

const SFX_CUES: SfxCue[] = [
  // Scene 1: Legacy Mechanical Box
  { id: 'card-in', file: 'sfx/card_slide_in.wav', from: 38, volume: 0.52 },
  { id: 'crank', file: 'sfx/crank_ratchet.wav', from: 52, volume: 0.44 },
  { id: 'card-out', file: 'sfx/card_slide_out.wav', from: 68, volume: 0.5 },
  { id: 'stamp-x', file: 'sfx/stamp_reject.wav', from: 87, volume: 0.62 },
  { id: 'box-exit', file: 'sfx/whoosh_exit.wav', from: 104, volume: 0.48 },

  // Scene 2: Dialogue bubbles + 5 colored sheets + closing navy hardcover
  { id: 'bubble-1', file: 'sfx/bubble_pop_1.wav', from: 126, volume: 0.46 },
  { id: 'bubble-2', file: 'sfx/bubble_pop_2.wav', from: 136, volume: 0.46 },
  { id: 'bubble-3', file: 'sfx/bubble_pop_3.wav', from: 146, volume: 0.46 },
  { id: 'bubble-4', file: 'sfx/bubble_pop_4.wav', from: 156, volume: 0.46 },
  { id: 'bubble-5', file: 'sfx/bubble_pop_5.wav', from: 166, volume: 0.48 },
  { id: 'sheet-1', file: 'sfx/sheet_stack_1.wav', from: 172, volume: 0.38 },
  { id: 'sheet-2', file: 'sfx/sheet_stack_2.wav', from: 177, volume: 0.38 },
  { id: 'sheet-3', file: 'sfx/sheet_stack_3.wav', from: 182, volume: 0.38 },
  { id: 'sheet-4', file: 'sfx/sheet_stack_4.wav', from: 187, volume: 0.38 },
  { id: 'sheet-5', file: 'sfx/sheet_stack_5.wav', from: 192, volume: 0.4 },
  { id: 'book-close-1', file: 'sfx/book_close.wav', from: 216, volume: 0.64 },

  // Scene 3: Hardcover opens upright + 5 pillar standee cards pop up
  { id: 'book-open-1', file: 'sfx/book_open.wav', from: 254, volume: 0.5 },
  { id: 'card-pop-1', file: 'sfx/card_pop_1.wav', from: 283, volume: 0.46 },
  { id: 'card-pop-2', file: 'sfx/card_pop_2.wav', from: 293, volume: 0.46 },
  { id: 'card-pop-3', file: 'sfx/card_pop_3.wav', from: 303, volume: 0.46 },
  { id: 'card-pop-4', file: 'sfx/card_pop_4.wav', from: 313, volume: 0.46 },
  { id: 'card-pop-5', file: 'sfx/card_pop_5.wav', from: 323, volume: 0.5 },

  // Scene 4: Coastal Neon Observatory backdrop + yellow agent figure
  { id: 'backdrop', file: 'sfx/backdrop_unfold.wav', from: 342, volume: 0.56 },
  { id: 'agent-pop', file: 'sfx/agent_pop.wav', from: 366, volume: 0.48 },

  // Scene 5: 4-panel zigzag accordion screen unfolds
  { id: 'accordion', file: 'sfx/accordion_unfold.wav', from: 419, volume: 0.52 },

  // Scene 6: 4 modality miniatures pop up
  { id: 'mini-1', file: 'sfx/mini_pop_1.wav', from: 496, volume: 0.46 },
  { id: 'mini-2', file: 'sfx/mini_pop_2.wav', from: 510, volume: 0.46 },
  { id: 'mini-3', file: 'sfx/mini_pop_3.wav', from: 524, volume: 0.46 },
  { id: 'mini-4', file: 'sfx/mini_pop_4.wav', from: 538, volume: 0.48 },

  // Scene 7: 4 colored engineering style overlays & banners flip in
  { id: 'style-1', file: 'sfx/style_flip_1.wav', from: 582, volume: 0.46 },
  { id: 'style-2', file: 'sfx/style_flip_2.wav', from: 596, volume: 0.46 },
  { id: 'style-3', file: 'sfx/style_flip_3.wav', from: 610, volume: 0.46 },
  { id: 'style-4', file: 'sfx/style_flip_4.wav', from: 624, volume: 0.48 },

  // Scene 8: Purple context gramophone + 5 red verification checkmarks
  { id: 'gramophone', file: 'sfx/gramophone_chime.wav', from: 674, volume: 0.5 },
  { id: 'check-1', file: 'sfx/check_1.wav', from: 705, volume: 0.46 },
  { id: 'check-2', file: 'sfx/check_2.wav', from: 715, volume: 0.46 },
  { id: 'check-3', file: 'sfx/check_3.wav', from: 725, volume: 0.46 },
  { id: 'check-4', file: 'sfx/check_4.wav', from: 735, volume: 0.48 },
  { id: 'check-5', file: 'sfx/check_5.wav', from: 745, volume: 0.52 },

  // Scene 9: Pull-back comparison (平均水平 ≠ NEON)
  { id: 'cam-pull', file: 'sfx/camera_whoosh.wav', from: 776, volume: 0.46 },
  { id: 'neq-slam', file: 'sfx/neq_impact.wav', from: 842, volume: 0.64 },

  // Scene 10: Flood of 34 gray cards + book closes + 5 checked cards march back
  { id: 'flutter-1', file: 'sfx/card_flutter_1.wav', from: 915, volume: 0.42 },
  { id: 'book-close-2', file: 'sfx/book_close.wav', from: 926, volume: 0.56 },
  { id: 'flutter-2', file: 'sfx/card_flutter_2.wav', from: 932, volume: 0.38 },
  { id: 'flutter-3', file: 'sfx/card_flutter_1.wav', from: 952, volume: 0.36 },
  { id: 'march-1', file: 'sfx/card_pop_1.wav', from: 976, volume: 0.44 },
  { id: 'march-2', file: 'sfx/card_pop_2.wav', from: 985, volume: 0.44 },
  { id: 'march-3', file: 'sfx/card_pop_3.wav', from: 994, volume: 0.44 },
  { id: 'march-4', file: 'sfx/card_pop_4.wav', from: 1003, volume: 0.44 },
  { id: 'march-5', file: 'sfx/card_pop_5.wav', from: 1012, volume: 0.48 },

  // Scene 11: Grand Finale Burst!
  { id: 'finale-open', file: 'sfx/book_open.wav', from: 1030, volume: 0.52 },
  { id: 'finale-bloom', file: 'sfx/finale_bloom.wav', from: 1034, volume: 0.66 },
  { id: 'finale-glint', file: 'sfx/finale_glint.wav', from: 1052, volume: 0.44 },
];

export const SoundTrack: React.FC = () => {
  return (
    <>
      {/* Track 1: Warm Stop-Motion Pop-Up Book BGM Score (with smooth speech ducking) */}
      <Sequence from={0} durationInFrames={1140}>
        <Audio
          src={staticFile('sfx/bgm_score.wav')}
          volume={(f) => {
            const base = interpolate(f, [0, 24, 110, 145], [0.22, 0.32, 0.32, 0.38], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const speechDuck = interpolate(voiceActivityAt(f), [0, 1], [1.0, 0.72]);
            const finaleLift = interpolate(f, [1020, 1065, 1108, 1140], [1.0, 1.35, 1.28, 0.0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return base * speechDuck * finaleLift;
          }}
        />
      </Sequence>

      {/* Track 2: Restrained Tactile Foley SFX (automatically ducks further during speech) */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={cue.from}
          durationInFrames={cue.durationInFrames ?? 95}
        >
          <Audio
            src={staticFile(cue.file)}
            volume={(localF) => {
              const duck = interpolate(
                voiceActivityAt(cue.from + localF),
                [0, 1],
                [1.0, 0.68]
              );
              return (cue.volume ?? 0.5) * SFX_MASTER * duck;
            }}
          />
        </Sequence>
      ))}

      {/* Track 3: Magnetic Yunxi Chinese Narration (front and center) */}
      {VOICE_CUES.map((vo) => (
        <Sequence
          key={vo.id}
          from={vo.from}
          durationInFrames={vo.durationInFrames}
        >
          <Audio
            src={staticFile(vo.file)}
            volume={1.0}
            playbackRate={vo.playbackRate ?? 1.0}
          />
        </Sequence>
      ))}
    </>
  );
};
