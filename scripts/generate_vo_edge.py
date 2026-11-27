import asyncio
import json
import os
import shutil
import subprocess
from pathlib import Path
import edge_tts
import numpy as np
from scipy.signal import butter, sosfilt
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "vo"
FFMPEG = (
    shutil.which("ffmpeg")
    or str(ROOT / "node_modules" / "@remotion" / "compositor-win32-x64-msvc" / "ffmpeg.exe")
)

VOICE = "zh-CN-YunxiNeural"
PITCH = "-5Hz"
RATE = "+12%"
FPS = 30

# Crisp, punchy cinematic narration matching the 38s pop-up book cadence
CUES = [
    {"id": "vo_01", "start": 4,    "end": 114,  "text": "面对复杂任务，普通模型只给泛泛答案"},
    {"id": "vo_02", "start": 120,  "end": 186,  "text": "而 Neon 把能力拆解协同"},
    {"id": "vo_03", "start": 188,  "end": 256,  "text": "凝聚成多维智能立体引擎"},
    {"id": "vo_04", "start": 258,  "end": 342,  "text": "它会从五个维度同步展开"},
    {"id": "vo_05", "start": 338,  "end": 420,  "text": "首先是深度推理，构建全局逻辑"},
    {"id": "vo_06", "start": 422,  "end": 493,  "text": "毫秒级极速响应，拆解推进"},
    {"id": "vo_07", "start": 495,  "end": 578,  "text": "原生多模态融合，视听代码一体理解"},
    {"id": "vo_08", "start": 580,  "end": 682,  "text": "自主工程能力，规划编码部署一气呵成"},
    {"id": "vo_09", "start": 684,  "end": 780,  "text": "超长上下文记忆，让全局信息始终一致"},
    {"id": "vo_10", "start": 782,  "end": 850,  "text": "多维协同往往能让 AI"},
    {"id": "vo_11", "start": 852,  "end": 912,  "text": "产出远超平均的作品"},
    {"id": "vo_12", "start": 914,  "end": 972,  "text": "在算力不再稀缺的今天"},
    {"id": "vo_13", "start": 974,  "end": 1037, "text": "全栈架构意味着独特性"},
    {"id": "vo_14", "start": 1040, "end": 1138, "text": "也让 Gemini 4 Neon 脱颖而出"},
]


def polish_voice(wav: np.ndarray, sr: int) -> np.ndarray:
    wav = np.asarray(wav, dtype=np.float32)
    if wav.ndim > 1:
        wav = wav.mean(axis=1)

    abs_w = np.abs(wav)
    thresh = max(0.008, float(np.max(abs_w)) * 0.015)
    nz = np.where(abs_w > thresh)[0]
    if len(nz) > 0:
        pad_l = int(sr * 0.025)
        pad_r = int(sr * 0.045)
        wav = wav[max(0, int(nz[0]) - pad_l) : min(len(wav), int(nz[-1]) + pad_r)]

    # Subtle broadcast chest warmth (95-260Hz) + clean low-cut
    hp = butter(2, 70.0, btype="highpass", fs=sr, output="sos")
    wav = sosfilt(hp, wav)
    warm_bp = butter(2, [95.0, 260.0], btype="bandpass", fs=sr, output="sos")
    wav = wav + 0.28 * sosfilt(warm_bp, wav)

    fade = min(int(sr * 0.008), len(wav) // 4)
    if fade > 0:
        ramp = np.linspace(0.0, 1.0, fade, dtype=np.float32)
        wav[:fade] *= ramp
        wav[-fade:] *= ramp[::-1]

    rms = float(np.sqrt(np.mean(wav ** 2)) + 1e-8)
    wav = wav * (0.17 / rms)
    peak = float(np.max(np.abs(wav)))
    if peak > 0.88:
        wav = wav * (0.88 / peak)
    return wav.astype(np.float32)


async def synth_one(cue):
    raw_mp3 = OUT_DIR / f"{cue['id']}_raw.mp3"
    raw_wav = OUT_DIR / f"{cue['id']}_raw.wav"
    out_wav = OUT_DIR / f"{cue['id']}.wav"

    comm = edge_tts.Communicate(cue["text"], voice=VOICE, pitch=PITCH, rate=RATE)
    await comm.save(str(raw_mp3))

    subprocess.run(
        [FFMPEG, "-y", "-loglevel", "error", "-i", str(raw_mp3), "-ar", "48000", "-ac", "1", str(raw_wav)],
        check=True,
    )
    wav, sr = sf.read(str(raw_wav), dtype="float32")
    wav = polish_voice(wav, sr)
    sf.write(str(out_wav), wav, sr, subtype="PCM_16")

    raw_mp3.unlink(missing_ok=True)
    raw_wav.unlink(missing_ok=True)

    dur_sec = round(len(wav) / sr, 3)
    window_sec = round((cue["end"] - cue["start"]) / FPS, 3)
    return {
        "id": cue["id"],
        "file": f"vo/{cue['id']}.wav",
        "from": cue["start"],
        "end": cue["end"],
        "durSec": dur_sec,
        "windowSec": window_sec,
        "text": cue["text"],
    }


async def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest = []
    for i, cue in enumerate(CUES):
        entry = await synth_one(cue)
        manifest.append(entry)
        print(f"[{i+1:02d}/14] {entry['id']}.wav: {entry['durSec']:.2f}s / {entry['windowSec']:.2f}s")

    (OUT_DIR / "vo_manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )


if __name__ == "__main__":
    asyncio.run(main())
