# GooPub logo animation

A 6-second, 16:9 (1920x1080, 60 fps) animation that assembles the GooPub logo from its own pieces,
with sound effects and a cash-register "cha-ching" on the finished lockup.

- `deliver/goopub-logo-16x9.mp4`: the finished film (H.264 + AAC, -14 LUFS)
- `deliver/goopub-logo-poster.png`: the final frame as a still
- `film.js`: the film, a pure function of time (`window.seek(t)` paints frame t)
- `assets/logo.json`: one vector outline per piece of the logo, traced from `assets/logo-source.webp`
  by `tools/trace.py`
- `audio/score.py`: the tonal bed and the beat grid; the effects come from the `HITS` list in `film.js`
- `docs/shotlist.md`, `docs/critique.md`: the plan and the review log

## Rebuild

Made with the motion-reel skill; `$S` is the skill's folder. Run from the repository root.
Needs node with Playwright, ffmpeg and uv.

```bash
MOTION_REEL_SKILL=$S uv run goopub-logo/audio/score.py
```

```bash
node $S/scripts/render.mjs --film goopub-logo --format 16x9 --video-only
```

```bash
node $S/scripts/sfx.mjs goopub-logo
```

```bash
node $S/scripts/mix.mjs goopub-logo
```

The result is `out/goopub-logo/final.mp4`. To change a sound, edit its line in `HITS` and re-run the
last two commands: the picture does not need rendering again.

To retrace the logo from a new source image:

```bash
uv run --with numpy --with pillow --with scipy --with potracer python goopub-logo/tools/trace.py goopub-logo/assets/logo-source.webp goopub-logo/assets/logo.json
```
