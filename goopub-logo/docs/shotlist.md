# GooPub logo animation: shot list
6.0 s · 120 bpm · 12 beats · format: 16x9 (1920x1080, 60 fps)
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
logo's two fan blades huge and tone-on-tone at both sides of the 16:9 frame.

Longest gap without a new event: beats 9.1-12 (1.45 s), the end hold.
