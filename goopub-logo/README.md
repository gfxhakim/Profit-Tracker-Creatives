# GooPub logo animation

A 6-second animation that assembles the GooPub logo from its own pieces, with sound effects and a
cash-register "cha-ching" on the finished lockup. It comes in two formats, both 60 fps: 16:9
(1920x1080) and 9:16 (1080x1920). The two are the same film with the same sound; in each the finished
logo rests in the centre of the frame.

- `deliver/goopub-logo-16x9.mp4`: the finished 16:9 film (H.264 + AAC, -14 LUFS)
- `deliver/goopub-logo-poster.png`: its final frame as a still
- `deliver/goopub-logo-9x16.mp4`: the finished 9:16 film (H.264 + AAC, -14 LUFS)
- `deliver/goopub-logo-9x16-poster.png`: its frame at 5.0 s as a still
- `film.js`: the film, a pure function of time (`window.seek(t)` paints frame t). The numbers that
  depend on the shape of the frame are in `LAYOUT`, one entry per format
- `film.json`: the title, the duration, the list of formats and the time of the poster frame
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
node $S/scripts/render.mjs --film goopub-logo --format 9x16 --video-only
```

```bash
node $S/scripts/sfx.mjs goopub-logo
```

```bash
node $S/scripts/mix.mjs goopub-logo
```

The results are `out/goopub-logo/final.mp4` (16:9) and `out/goopub-logo/final_9x16.mp4` (9:16). The mix
step adds the sound to every format that has been rendered, so to rebuild one format run only its
render command and then the last two. To change a sound, edit its line in `HITS` and re-run the last
two commands: the picture does not need rendering again.

The 9:16 still:

```bash
node $S/scripts/render.mjs --film goopub-logo --format 9x16 --poster 5.0
```

It is written to `out/goopub-logo/poster_9x16.png`.

To retrace the logo from a new source image:

```bash
uv run --with numpy --with pillow --with scipy --with potracer python goopub-logo/tools/trace.py goopub-logo/assets/logo-source.webp goopub-logo/assets/logo.json
```
