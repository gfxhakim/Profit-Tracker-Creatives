# /// script
# requires-python = ">=3.10"
# dependencies = ["librosa>=0.10", "numpy", "scipy", "soundfile"]
# ///
"""GooPub logo animation: the tonal bed under the sound effects, and the beat grid.

    MOTION_REEL_SKILL=<skill> uv run goopub-logo/audio/score.py

The sound effects themselves come from the film's hit list (scripts/sfx.mjs). This is only what sits
under them: a low D drone that opens while the pieces are collected, and a D major chord that blooms
under the "ching" at beat 6 and rings out over the hold. 120 bpm, 12 beats = 6.0 s.

Writes <film>/audio/music.wav and <film>/beats.json. There are no drums to measure a grid from, and
every sound is placed by sample count, so the grid is exact by construction.
"""
import json
import os
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(os.environ["MOTION_REEL_SKILL"]) / "scripts"))
from dsp import SR, Bus, filt, pad_chord, reverb, seed  # noqa: E402

FILM = Path(__file__).resolve().parent.parent
BPM, DUR = 120, 6.0
BEAT = 60 / BPM
N = int(SR * DUR)
seed(20261204)

bed = Bus(DUR, BPM)
# under the build: barely there at first, opening as the logo comes together
bed.add(pad_chord(["D2", "A2", "D3"], 3.25, (160, 1300), attack=2.2, release=0.3), 0, 0.55)
# the resolve: D major with the ninth on top, bright on the hit and closing as it rings
bed.add(pad_chord(["D3", "A3", "D4", "F#4", "E5"], 3.3, (4600, 650), attack=0.006, release=2.0), 6, 0.7)

mix = reverb(bed.x, 0.45, length=2.2, decay=0.6)[:, :N]
mix = np.stack([filt(ch, "highpass", 45) for ch in mix])
fade = int(0.4 * SR)
mix[:, -fade:] *= np.linspace(1, 0, fade) ** 2
mix *= 10 ** (-16 / 20) / (np.abs(mix).max() + 1e-9)     # a bed: the effects ride well above it

n_beats = int(round(DUR / BEAT))
grid = {
    "bpm": BPM, "period": BEAT, "offset": 0.0,
    "beats": [round(i * BEAT, 5) for i in range(n_beats + 1)],
    "downbeats": [round(i * BEAT, 5) for i in range(0, n_beats + 1, 4)],
    "sections": [{"name": "mark", "beat": 0}, {"name": "wordmark", "beat": 3}, {"name": "lockup", "beat": 6}],
    "duration": DUR,
    "source": "goopub-logo/audio/score.py: computed grid, sounds placed by sample count",
}
(FILM / "audio").mkdir(exist_ok=True)
sf.write(FILM / "audio" / "music.wav", mix.T, SR, subtype="PCM_24")
(FILM / "beats.json").write_text(json.dumps(grid, indent=1))
print(f"bed peak {20 * np.log10(np.abs(mix).max()):.1f} dBFS -> {FILM.name}/audio/music.wav, {FILM.name}/beats.json")
