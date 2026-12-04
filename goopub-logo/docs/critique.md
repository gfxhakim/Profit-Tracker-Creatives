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

## 9:16 cut

The same film in 1080x1920. Timing, easing, the order of events and the sound are unchanged; only the
`LAYOUT` numbers in `film.js` differ per format (camera scales, how far out the letters and the fan
blades start, the background blades, the bloom, the size of the background). The 16:9 picture is
unchanged: 60 frames rendered from this version match the previous version's frames byte for byte.
Sheets and strips are in `out/goopub-logo/` as `p1_*_9x16.png` to `p4_*_9x16.png`: contact sheet, phone
sheet and strips a-f round beats 0-1, 1.6-2.6, 3-4, 4-5.4, 5.6-6.6 and 6.8-7.6.

### Round 1
| hook | read | motion | variety | brand | sync | min |
|  7   |  8   |   7    |    7    |   8   |  9   |  7  |

Worst three:
1. [beats 0-12] The background blades, first placed at 81 degrees, read as two horizontal bands with a
   blunt end beside the logo, not as the logo's blades. FIX: turned to 107 degrees at
   (-0.12 W, 0.375 H), 3.2x, so one blade arches over the lockup and one under it, with clear blue
   between.
2. [beats 0.5-0.6] At the 16:9 opening scale (2.6) the G's sweep came within 13 px of the right edge
   of the narrow frame on frame 16 (84 px in 16:9). FIX: `hero` 2.6 -> 2.3; the margin is 49 px.
3. [beats 1.6-2.5] The fan blades were started closer and with less turn (-40 and -30 degrees) to keep
   them near the narrow frame: the spiral was lost and the outer blade crept along the edge as a
   sliver. With the 16:9 values unchanged the outer blade would have started inside the tall frame.
   FIX: the 16:9 turn (-58 and -64 degrees) with new distances, 450 and 1000 logo px. Both blades
   start outside the frame and cross its left edge.

Checks failed: art too close to the frame edge (see 2).
Verdict: ANOTHER ROUND

### Round 2
| hook | read | motion | variety | brand | sync | min |
|  8   |  8   |   8    |    8    |   9   |  9   |  8  |

Worst three:
1. [beats 6-12] At 3.2x the upper background blade's rounded head sat wholly inside the frame and read
   as a lozenge. In 16:9 the blades run off the frame. FIX: 3.7x at (-0.16 W, 0.4 H). Both blades now
   run off the sides and stay about 90 px clear of the lockup.
2. [beats 2.2-2.5] The outer fan blade lands 89 px from the left edge of the frame, so it is in view
   for 9 frames before it lands (11 in 16:9) and half in view for only 3 (8 in 16:9). Starts of
   -45/800, -30/700 and -64/1200 were rendered and compared: none was better. NOT FIXED: kept at
   -64/1000, which keeps the 16:9 turn.
3. [beat 6] On the "ching" the lockup pops for two frames and its right edge passed the safe line at
   x = 930 by 6 px. Left in this round as a two-frame transient; fixed in round 3.

Checks failed: safe area on two frames (see 3).
Verdict: ANOTHER ROUND

### Round 3
| hook | read | motion | variety | brand | sync | min |
|  8   |  8   |   8    |    8    |   9   |  9   |  8  |

Worst three:
1. [beat 6] Measured on the first full render: the lockup's right edge was at x = 936 on frame 180 and
   932 on frame 181, and on or inside the line on every other frame (930 at the end of the push-in).
   The lockup has to stay clear of the platform UI on every frame. FIX: `lockup` 0.77 -> 0.756, the
   largest scale at which every sub-frame sample of the pop stays at or under 930. The lockup is 1.8%
   smaller: 760 px wide at 5.0 s, not 774.
2. [beats 2.2-2.5] The outer fan blade's short flight, unchanged since round 2. See "What is left".
3. [beats 6-12] CREATIVE AGENCY is not readable on the phone sheet. See "What is left".

Checks failed: safe area on two frames (see 1).
Verdict: ANOTHER ROUND

### Round 4
| hook | read | motion | variety | brand | sync | min |
|  8   |  8   |   8    |    8    |   9   |  9   |  8  |

Evidence, measured on `deliver/goopub-logo-9x16.mp4`: the lockup at 5.0 s is 760 px wide (x 160-920,
y 654-1266) and centred on (540, 960). From the frame the wordmark is complete to the last frame its
right edge is never past x = 929 (929 on the pop, 922 on the last frame). The mark alone fills 769 px
of the 1080 at 1.5 s. Nothing but the play button on frame 0 first appears inside the frame: the fan
blades first show on the left border at frames 50 and 68, the letters on alternating borders at
frames 107, 116, 126, 135, 144 and 152 (the 16:9 letters cross their borders at 108, 116, 125, 134,
143 and 151). Grain and background reach every edge and corner of the tall frame with no step. GooPub
is readable on the phone sheet from beat 5.25 to the end. The hit list and the mix are the 16:9 ones:
17/21 hits within 11 ms of an onset, master -14.1 LUFS, -1.3 dBTP.

What is left (not fixed):
1. [beats 2.2-2.5] The outer fan blade's entry is shorter than in 16:9: 9 frames in view before it
   lands instead of 11, and half in view for only the last 3 instead of 8. It lands 89 px from the
   frame edge, so any path spends its last frames crossing that edge.
2. [beats 6-12] CREATIVE AGENCY is 22 px tall and is not readable on the phone sheet. That is the
   logo's own proportion, and the lockup cannot grow: its width is set by the safe area. Because the
   pop sets the size, the lockup at the end of the hold stops 8 px short of the safe line.
3. [sound] As for 16:9, the mix has not been heard by a person.

Checks failed: none.
Verdict: READY
