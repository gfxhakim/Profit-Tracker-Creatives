# GooPub logo animation: critique log

Scores 1-10. Sheets and strips are in `out/goopub-logo/` (contact, phone, `r2_*`, `r3_*`, `sync.png`,
`spectrum.png`). Sound was judged by measurement only (onset sync, per-stem levels, spectrogram,
loudness): it was not auditioned by ear.

## Round 1
| hook | read | motion | variety | brand | sync | min |
|  6   |  7   |   7    |    7    |   9   |  8   |  6  |

Worst three:
1. [beats 0-1] The film opened on a 100 px play triangle in an empty frame, at the same scale as the
   rest of the mark: nothing to stop on. FIX: `camera()` opens at `S_HERO` 2.6 on the play button and
   pulls back (log-space spring) as the G sweeps round it.
2. [beats 6.5-6.9] The tagline letters started 0.8x wider than their tracking, beyond the rules, and
   the rules drew across C and Y while they were still gathering. FIX: spread 0.8 -> 0.3 and the rules
   start at beat 6.85, after the words have settled.
3. [beats 6-12] Both sides of the 16:9 frame were flat blue for the whole second half, and the hold
   was a still. FIX: `ghost()` puts the logo's two fan blades, huge and tone-on-tone, at both sides on
   a far plane (0.22 of the camera's zoom), turning 0.55 degrees a beat.

Also: lockup scale 1.08 -> 1.04 for air round the logo; glint narrowed and strengthened.
Checks failed: none of the banned defaults; hook (see 1).
Verdict: ANOTHER ROUND

## Round 2
| hook | read | motion | variety | brand | sync | min |
|  8   |  8   |   8    |    8    |   9   |  8   |  8  |

Worst three:
1. [beat 0] After the pop was moved off the file's first sample, frame 0 showed the triangle at about
   a quarter size. FIX: the spring starts at beat -0.12, so frame 0 is already 40% and tumbling.
2. [beat 9.8, sound] The bell's buffer ended 1.9 s after the hit, 27 dB down but cut dead: a tick at
   4.9 s in the quiet tail (visible in the spectrogram). FIX: both bell hits `len: 3`, so the cut sits
   under the final fade.
3. [beat 0, sound] The play pop began on sample 0, where some players swallow the attack, and
   `sync.py` could not see its onset (+40 ms). FIX: hit at beat 0.08 (40 ms in); now +0.0 ms.

Checks failed: none.
Verdict: ANOTHER ROUND (round 3 required)

## Round 3
| hook | read | motion | variety | brand | sync | min |
|  8   |  8   |   8    |    8    |   9   |  9   |  8  |

Evidence: frame 0 has the play button mid-tumble; GooPub is readable on the phone sheet from beat 5.25
to the end (3.4 s); every pictured hit with a transient sits within 11 ms of its onset (17/21; the
other four are soft whooshes and the coin scatter, which have no single onset by design); master
-14.1 LUFS, -1.3 dBTP; the lockup at rest is the traced source with identity transforms.

What is left (not fixed):
1. [beats 6-12] CREATIVE AGENCY is 30 px tall at 1080p and is not readable on the phone sheet. That is
   the logo's own proportion (2.3% of its height); the lockup already takes 77% of the frame height.
   Readability is scored on the name, which is large throughout.
2. [beat 0.45-0.55] The first two frames of the G's sweep are a thin sliver at the play button's tip.
   It reads as the stroke leaving the tip, but a rounded lead-in would be cleaner.
3. [sound] The mix has not been heard by a person. Levels and timing are measured; taste is not.

Checks failed: none.
Verdict: READY
