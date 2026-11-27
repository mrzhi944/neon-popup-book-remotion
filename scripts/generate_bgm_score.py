from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt
import soundfile as sf

OUT_PATH = str(Path(__file__).resolve().parent.parent / "public" / "sfx" / "bgm_score.wav")
SR = 48000
DUR = 38.5
BPM = 108.0
BEAT = 60.0 / BPM  # 0.5556s per quarter note
STEP = BEAT / 2.0  # eighth note

# MIDI note -> Hz
def m2f(midi: float) -> float:
    return 440.0 * (2.0 ** ((midi - 69.0) / 12.0))


def synth_marimba(freq: float, dur: float, vel: float = 1.0) -> np.ndarray:
    """Warm wooden marimba tone (fundamental + tuned 4th harmonic + soft mallet click)."""
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env1 = np.exp(-t * 5.8) * (1.0 - np.exp(-t * 320.0))
    env2 = np.exp(-t * 16.0) * (1.0 - np.exp(-t * 400.0))
    env_click = np.exp(-t * 95.0)
    tone = (
        0.78 * env1 * np.sin(2 * np.pi * freq * t)
        + 0.19 * env2 * np.sin(2 * np.pi * (freq * 3.98) * t)
        + 0.04 * env_click * np.sin(2 * np.pi * (freq * 7.2) * t)
    )
    return (tone * vel).astype(np.float32)


def synth_rhodes(freq: float, dur: float, vel: float = 1.0) -> np.ndarray:
    """Warm electric piano / Rhodes chord voice with gentle tremolo."""
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    attack = 1.0 - np.exp(-t * 55.0)
    decay = np.exp(-t * 1.15)
    bell = np.exp(-t * 10.5)
    trem = 1.0 + 0.06 * np.sin(2 * np.pi * 4.2 * t)
    tone = (
        0.74 * np.sin(2 * np.pi * freq * t)
        + 0.16 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 2.5)
        + 0.07 * bell * np.sin(2 * np.pi * freq * 3.0 * t)
    )
    return (tone * attack * decay * trem * vel).astype(np.float32)


def synth_bass(freq: float, dur: float, vel: float = 1.0) -> np.ndarray:
    """Warm upright/acoustic plucked bass."""
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.exp(-t * 3.2) * (1.0 - np.exp(-t * 120.0))
    tone = (
        0.82 * np.sin(2 * np.pi * freq * t)
        + 0.18 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 7.0)
    )
    return (tone * env * vel).astype(np.float32)


def synth_kick(vel: float = 1.0) -> np.ndarray:
    """Soft felt thump kick (gentle studio percussion, never harsh)."""
    n = int(SR * 0.18)
    t = np.arange(n, dtype=np.float32) / SR
    pitch = 48.0 + 62.0 * np.exp(-t * 36.0)
    phase = 2.0 * np.pi * np.cumsum(pitch) / SR
    env = np.exp(-t * 20.0) * (1.0 - np.exp(-t * 350.0))
    return (np.sin(phase) * env * vel).astype(np.float32)


def synth_shaker(rng: np.random.Generator, vel: float = 1.0) -> np.ndarray:
    """Crisp soft brush shaker."""
    n = int(SR * 0.07)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    bp = butter(2, [4200.0, 9500.0], btype="bandpass", fs=SR, output="sos")
    sh = sosfilt(bp, noise)
    env = np.exp(-t * 52.0) * (1.0 - np.exp(-t * 280.0))
    return (sh * env * vel).astype(np.float32)


def add_stereo(buf_l: np.ndarray, buf_r: np.ndarray, sig: np.ndarray, start_sec: float, pan: float = 0.0):
    i0 = int(start_sec * SR)
    if i0 < 0 or i0 >= len(buf_l):
        return
    i1 = min(len(buf_l), i0 + len(sig))
    seg = sig[: i1 - i0]
    g_l = np.sqrt(0.5 * (1.0 - pan))
    g_r = np.sqrt(0.5 * (1.0 + pan))
    buf_l[i0:i1] += seg * g_l
    buf_r[i0:i1] += seg * g_r


def add_warm_reverb(l: np.ndarray, r: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Subtle studio room warmth using multi-tap stereo delays."""
    out_l = l.copy()
    out_r = r.copy()
    taps = [
        (0.029, 0.14, 0.06),
        (0.053, 0.08, 0.13),
        (0.089, 0.10, 0.07),
        (0.137, 0.05, 0.09),
    ]
    lp = butter(2, 3200.0, btype="lowpass", fs=SR, output="sos")
    wet_l = sosfilt(lp, l)
    wet_r = sosfilt(lp, r)
    for delay_s, gl, gr in taps:
        d = int(delay_s * SR)
        out_l[d:] += wet_r[:-d] * gl
        out_r[d:] += wet_l[:-d] * gr
    return out_l, out_r


def main():
    rng = np.random.default_rng(2026)
    total_n = int(SR * DUR)
    buf_l = np.zeros(total_n, dtype=np.float32)
    buf_r = np.zeros(total_n, dtype=np.float32)

    # Warm uplifting progression in D Major:
    # | Dmaj7 | Aadd9 | Bm7 | Gmaj7 |
    chords = [
        (50, [62, 66, 69, 73], [74, 78, 81, 78, 85, 81, 78, 74]),  # Dmaj7
        (45, [61, 64, 69, 71], [73, 76, 81, 76, 83, 81, 76, 73]),  # Aadd9
        (47, [62, 66, 69, 71], [74, 78, 81, 78, 83, 81, 78, 74]),  # Bm7
        (43, [62, 66, 67, 71], [74, 79, 83, 79, 86, 83, 79, 74]),  # Gmaj7
    ]

    bar_dur = BEAT * 4.0  # ~2.222s per bar
    num_bars = int(DUR / bar_dur) + 1

    for bar in range(num_bars):
        bar_t = bar * bar_dur
        if bar_t >= DUR - 0.3:
            break
        bass_midi, chord_midis, arp_midis = chords[bar % len(chords)]

        # Narrative dynamics matching the 38s video arcs:
        # 0..3.6s (bars 0-1): sparse playful opening (minimal pizzicato + soft chord)
        # 3.6..26s (bars 2-11): full cozy pop-up book groove (warm Rhodes + bouncy marimba + soft pulse)
        # 26..34s (bars 12-14): comparison & gray card tension (lighter, pulled back)
        # 34..38.5s (bars 15-17): grand finale warm bloom & final resolved Dmaj9 chord!
        is_intro = bar_t < 3.6
        is_flood = 29.8 <= bar_t < 33.8
        is_finale = bar_t >= 33.8

        # 1. Warm Rhodes Pad Chords (every bar)
        chord_vel = 0.14 if is_intro else (0.16 if is_flood else (0.28 if is_finale else 0.21))
        for idx, m in enumerate(chord_midis):
            pan = -0.35 + idx * 0.23
            tone = synth_rhodes(m2f(m), bar_dur * 1.05, vel=chord_vel)
            add_stereo(buf_l, buf_r, tone, bar_t + idx * 0.018, pan=pan)

        # 2. Warm Plucked Upright Bass
        if not is_intro:
            bass_vel = 0.20 if is_flood else (0.30 if is_finale else 0.25)
            add_stereo(buf_l, buf_r, synth_bass(m2f(bass_midi), BEAT * 2.2, bass_vel), bar_t, pan=-0.08)
            add_stereo(buf_l, buf_r, synth_bass(m2f(bass_midi + 7), BEAT * 1.5, bass_vel * 0.8), bar_t + BEAT * 2.5, pan=-0.08)

        # 3. Bouncy Stop-Motion Wooden Marimba Motif
        if not is_flood:
            marimba_vel = 0.15 if is_intro else (0.26 if is_finale else 0.21)
            pattern_steps = [0, 2, 3, 5, 6] if not is_intro else [0, 3, 6]
            for s in pattern_steps:
                t_note = bar_t + s * STEP
                if t_note >= DUR - 0.5:
                    continue
                m = arp_midis[s % len(arp_midis)]
                pan = -0.38 if (s % 2 == 0) else 0.38
                accent = 1.12 if s in (0, 3) else 0.86
                note = synth_marimba(m2f(m), 0.55, vel=marimba_vel * accent)
                add_stereo(buf_l, buf_r, note, t_note, pan=pan)

        # 4. Gentle Studio Groove (Soft Felt Kick + Brush Shaker)
        if not is_intro and not is_flood:
            groove_mul = 1.15 if is_finale else 0.9
            add_stereo(buf_l, buf_r, synth_kick(0.24 * groove_mul), bar_t, pan=0.0)
            add_stereo(buf_l, buf_r, synth_kick(0.18 * groove_mul), bar_t + BEAT * 2.0, pan=0.0)
            for s in range(8):
                sh_vel = 0.055 if s % 2 == 1 else 0.032
                add_stereo(buf_l, buf_r, synth_shaker(rng, sh_vel * groove_mul), bar_t + s * STEP, pan=0.22)

    # Final triumphant sustained Dmaj9 chord at 34.4s (when book bursts open!)
    for idx, m in enumerate([50, 62, 66, 69, 73, 76]):
        pan = -0.4 + idx * 0.16
        add_stereo(buf_l, buf_r, synth_rhodes(m2f(m), 4.0, vel=0.24), 34.45 + idx * 0.03, pan=pan)

    # Subtle room reverb + gentle overall fade in/out
    buf_l, buf_r = add_warm_reverb(buf_l, buf_r)
    stereo = np.stack([buf_l, buf_r], axis=1)

    fade_in = int(SR * 0.6)
    fade_out = int(SR * 1.4)
    stereo[:fade_in] *= np.linspace(0.0, 1.0, fade_in, dtype=np.float32)[:, None]
    stereo[-fade_out:] *= np.linspace(1.0, 0.0, fade_out, dtype=np.float32)[:, None]

    # Normalize to rich, clearly audible studio music level (RMS ~ 0.11 -> ~ -19 LUFS)
    rms = float(np.sqrt(np.mean(stereo ** 2)) + 1e-8)
    stereo = stereo * (0.11 / rms)
    peak = float(np.max(np.abs(stereo)))
    if peak > 0.85:
        stereo = stereo * (0.85 / peak)

    Path(OUT_PATH).parent.mkdir(parents=True, exist_ok=True)
    sf.write(OUT_PATH, stereo, SR, subtype="PCM_16")
    print(f"Saved {OUT_PATH}: {DUR}s, peak={float(np.max(np.abs(stereo))):.3f}, rms={float(np.sqrt(np.mean(stereo**2))):.3f}")


if __name__ == "__main__":
    main()
