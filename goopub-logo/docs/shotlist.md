# GooPub logo animation: shot list
6.0 s · 120 bpm · 12 beats · formats: 16x9 (1920x1080) and 9x16 (1080x1920), both 60 fps
Sound: effects from the hit list in `film.js` (`sfx.mjs`) over a low D drone and a D major chord (`audio/score.py`) · VO: none

Every shape is the supplied logo's own art (`assets/logo.json`, traced piece by piece from
`assets/logo-source.webp`). Nothing is redrawn or re-typeset; the film only moves the pieces.

| # | beats | time | shot | on screen (asset) | motion | out (transition) | sound (hits) |
|---|-------|------|------|-------------------|--------|------------------|--------------|
| 1 | 0-1 | 0.00-0.50 | Play, then the G | `play`, `G` | Opens close on the play button, which tumbles in and lands pointing right. The G is drawn on by a sweep that starts at its crossbar (where the play button points) and runs clockwise round the ring; the camera pulls back as it goes. The stop is the hit. | The G's ring is the rim the next pieces are pulled onto | rising pop @0.08, whoosh into thud @1 |
| 2 | 1-3 | 0.50-1.50 | The fan is collected | `petalIn`, `petalOut` | Each blade spirals in round the G from off frame, head first, accelerating like something caught by a magnet; stops dead on the beat and rings. The frame re-centres on what has been collected, so the mark recoils from each hit. | The finished mark lifts to make room | whoosh + pop @2 and @2.5 |
| 3 | 3-5.5 | 1.50-2.75 | The wordmark is collected | `w0`-`w5` (G o o P u b) | Mark lifts and scales to its lockup place. Goo arrives from the left and Pub from the right, meeting in the middle: o, P, o, u, G, b. Each letter accelerates in, stops against the stack, squashes and shoves the letters already there. | The last letter leaves a quarter-second rest before the "cha" | falling whoosh @3.3; six mallet notes climbing a D major arpeggio @4, 4.25 ... 5.25, panned to the side each letter comes from |
| 4 | 5.75-7.5 | 2.88-3.75 | Cha-ching | whole lockup, `t0`-`t13`, the two rules | "Cha": the play button is pressed in and the lockup tenses. "Ching": it is released, the lockup pops, a soft bloom lights the blue behind it. CREATIVE AGENCY pops on from the centre outwards with the coins; the rules draw out from the words. | Holds | ratchet + thud @5.75; bell on the high D + sub @6; coins @6.12; soft whoosh @6.85 |
| 5 | 8-12 | 4.00-6.00 | Hold | finished logo | A soft blue reflection crosses the art once; slow push-in; the background blades keep turning. Still enough to read the name twice. | Bell and chord ring out | airy whoosh @8 |

Background: the brand blue `#0150F8` (measured from the logo), lifted slightly at the centre, with the
logo's two fan blades huge and tone-on-tone at both sides of the 16:9 frame, and above and below the
logo in the 9:16 frame.

Longest gap without a new event: beats 9.1-12 (1.45 s), the end hold.

## 9:16 layout

The 9:16 cut is the same film: the same shots, timing, easing and sound. Only the `LAYOUT` numbers in
`film.js` differ.

- The finished lockup rests centred on the frame (540, 960), 760 px wide at 5.0 s. Its size is set by
  the platform UI on the right, where the safe area ends at x = 930: the lockup's widest moment, the
  pop on the "ching", reaches x = 929, and the end of the push-in x = 922.
- Camera: 2.3 on the play button, 1.1 on the mark alone (769 px of the 1080), 0.756 on the lockup
  (16:9: 2.6, 1.45, 1.04).
- The letters start 900 logo px out (16:9: 1180), which puts each one's crossing of the frame edge
  within a frame of its 16:9 crossing. The fan blades keep their 16:9 turn and start 450 and 1000 logo
  px out, outside the frame; both enter across the left edge.
- The background blades are turned 107 degrees, one arching over the lockup and one under it, and run
  off the sides. The bloom on the "ching" has a 580 px radius (16:9: 760). The background's lift and
  vignette are sized from the frame's height, as they are from its width in 16:9.
