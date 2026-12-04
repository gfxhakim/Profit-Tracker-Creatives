// GooPub logo animation: pure function of time. window.seek(t) paints frame t (see lib/motion.js).
// Timing is in beats (u) on the grid in beats.json (120 bpm, 0.5 s per beat); docs/shotlist.md is the plan.
//
// Every shape on screen is the brand's own art: assets/logo.json holds one vector outline per piece of
// the supplied logo (tools/trace.py), in the logo's own pixel space (1254 x 1254). Nothing is redrawn
// or re-typeset; the film only moves the pieces.
import * as M from './lib/motion.js';

const { W, H, FORMAT, E, TAU, prog, lerp, springU, SPRING, wobble, ring, mulberry32 } = M;

// Brand tokens, measured from the supplied logo: one blue, white art.
const C = { blue: '#0150F8', white: '#FFFFFF' };
const rad = (d) => (d * Math.PI) / 180;

// Every visual accent: [beat, label, sfx, opts]. scripts/sfx.mjs voices each one.
// The wordmark climbs a D major arpeggio and the "ching" resolves it on the high D.
const HITS = [
  [0.08, 'play pops in', 'pop', { pitch: 'A4', to: 'E5', len: 0.14, gain: 0.4 }],
  [1, 'G sweeps round', 'whoosh', { len: 0.5, from: 350, to: 2800, peak: 0.86, gain: 0.26 }],
  [1, 'G locks', 'thud', { pitch: 170, len: 0.32 }],
  [2, 'fan 1 pulled in', 'whoosh', { len: 0.34, from: 500, to: 3200, peak: 0.88, pan: -0.45, gain: 0.2 }],
  [2, 'fan 1 snaps on', 'pop', { pitch: 'D5', to: 'A4', pan: -0.25, gain: 0.42 }],
  [2.5, 'fan 2 pulled in', 'whoosh', { len: 0.34, from: 450, to: 2800, peak: 0.88, pan: -0.5, gain: 0.2 }],
  [2.5, 'fan 2 snaps on', 'pop', { pitch: 'F#5', to: 'D5', pan: -0.3, gain: 0.42 }],
  [3.3, 'mark lifts', 'whoosh', { len: 0.7, from: 2400, to: 420, peak: 0.45, gain: 0.16 }],
  [4, 'o', 'tok', { pitch: 'D5', pan: -0.3 }],
  [4.25, 'P', 'tok', { pitch: 'F#5', pan: 0.3 }],
  [4.5, 'o', 'tok', { pitch: 'A5', pan: -0.35 }],
  [4.75, 'u', 'tok', { pitch: 'D6', pan: 0.35 }],
  [5, 'G', 'tok', { pitch: 'F#6', pan: -0.4 }],
  [5.25, 'b', 'tok', { pitch: 'A6', pan: 0.4 }],
  [5.75, 'cha: play pressed', 'type+thud', { n: 3, len: 0.1, pitch: 230, to: 85 }],
  [6, 'ching: sale rings', 'bell', { pitch: 'D7', len: 3, verb: 0.4, gain: 0.42 }],   // rings to the last frame: no cut-off tick
  [6, 'ching: overtone', 'bell', { pitch: 'A7', len: 3, verb: 0.4, gain: 0.14 }],
  [6, 'ching: weight', 'sub', { len: 0.8, gain: 0.3 }],
  [6.12, 'coins: tagline', 'coins', { n: 10, spread: 0.3, verb: 0.3, gain: 0.26 }],
  [6.85, 'rules draw out', 'whoosh', { len: 0.3, from: 3000, to: 7000, peak: 0.3, gain: 0.07 }],
  [8, 'glint', 'whoosh', { len: 0.6, from: 2600, to: 9000, peak: 0.5, gain: 0.09 }],
];

// ---------------------------------------------------------------- geometry (logo pixel space)
const GC = [688.2, 507.3];        // centre of the G's ring (circle fitted to its outer edge)
const A_PLAY = [663.0, 498.0];    // optical centre of the play button
const A_G = [692.6, 500.0];       // G alone
const A_G1 = [675.8, 495.8];      // G + inner fan
const A_MARK = [614.0, 495.8];    // whole mark
const A_LOCKUP = [626.6, 629.9];  // mark + wordmark + tagline
const MOVE = { stiffness: 170, damping: 24 };

// ---------------------------------------------------------------- layout per format
// Everything that depends on the shape of the frame. Timing, easing and the order of events are the
// same in every format; only these numbers change. The lockup always comes to rest centred on the
// frame. In 9x16 its size is set by the platform UI on the right (FORMAT.safe ends at x = 930). Its
// widest moment is the pop on the "ching" (beat 6), when the b reaches x = 930; at the end of the
// push-in it is 765 px wide, 157 to 923.
const LAYOUT = FORMAT.pick({
  '16x9': {
    hero: 2.6, mark: 1.45, lockup: 1.04,   // camera, screen px per logo px: on the play button, the mark alone, the full lockup
    fly: 1180,                             // how far out each wordmark letter starts (logo px)
    fanIn: [-58, 700], fanOut: [-64, 720], // each fan blade's start: degrees round the G before its place, logo px further out
    ghost: { at: [-W * 0.4, H * 0.1], rot: -9, scale: 3.3 },   // background blades: offset from the frame centre (px), angle (deg), size
    bloom: 760,                            // radius of the light behind the logo on the "ching" (px)
    bg: W,                                 // the background lift and vignette are sized from the long side
  },
  '9x16': {
    hero: 2.3, mark: 1.1, lockup: 0.756,
    fly: 900,
    fanIn: [-58, 450], fanOut: [-64, 1000],
    ghost: { at: [-W * 0.16, H * 0.4], rot: 107, scale: 3.7 },
    bloom: 580,
    bg: H,
  },
});
const S_HERO = LAYOUT.hero, S_MARK = LAYOUT.mark, S_LOCKUP = LAYOUT.lockup;

let P = {};          // pieces by id: { path, bbox [x, y, w, h], c [cx, cy] }
let UNION = null;    // every piece in one path: the glint's mask
let TAG = [];        // tagline letters, ordered from the centre outwards
let BG = null, GRAIN = null;

// One piece of the logo, transformed about a pivot given in logo space.
function piece(ctx, id, { dx = 0, dy = 0, rot = 0, sx = 1, sy = 1, skew = 0, pivot } = {}) {
  if (Math.abs(sx) < 1e-3 || Math.abs(sy) < 1e-3) return;
  const [px, py] = pivot || P[id].c;
  ctx.save();
  ctx.translate(px + dx, py + dy);
  if (rot) ctx.rotate(rot);
  if (skew) ctx.transform(1, 0, skew, 1, 0, 0);
  ctx.scale(sx, sy);
  ctx.translate(-px, -py);
  ctx.fill(P[id].path, 'evenodd');
  ctx.restore();
}

// ---------------------------------------------------------------- camera
// Which point of the logo sits at the centre of the frame, and at what scale. Each arrival re-centres
// the frame on what has been collected so far, so the art recoils away from every hit.
function camera(u) {
  const k1 = springU(u, 0.3, SPRING.gentle), k2 = springU(u, 2, SPRING.snappy), k3 = springU(u, 2.5, SPRING.snappy);
  const kL = springU(u, 3, MOVE);
  const ax = A_PLAY[0] + (A_G[0] - A_PLAY[0]) * k1 + (A_G1[0] - A_G[0]) * k2 + (A_MARK[0] - A_G1[0]) * k3 + (A_LOCKUP[0] - A_MARK[0]) * kL;
  const ay = A_PLAY[1] + (A_G[1] - A_PLAY[1]) * k1 + (A_G1[1] - A_G[1]) * k2 + (A_MARK[1] - A_G1[1]) * k3 + (A_LOCKUP[1] - A_MARK[1]) * kL;
  // opens close on the play button and pulls back as the G sweeps round it; log-space zooms read as a
  // constant-rate dolly
  let s = S_HERO * (S_MARK / S_HERO) ** k1 * (S_LOCKUP / S_MARK) ** kL;
  s *= 1 + 0.03 * wobble(u - 1, 2, 5);                 // the G locks
  s *= 1 + 0.012 * wobble(u - 2, 2.2, 6) + 0.014 * wobble(u - 2.5, 2.2, 6);   // each fan lands
  if (u < 6) s *= 1 - 0.022 * E.outCubic(prog(u, 5.62, 5.78));   // "cha": the lockup tenses
  s *= 1 + 0.045 * wobble(u - 6, 1.7, 4.2);            // "ching": it pops
  s *= 1.022 ** prog(u, 6, 12);                        // slow push-in on the hold
  return { ax, ay, s };
}

// ---------------------------------------------------------------- pieces
function play(ctx, u) {
  const k = springU(u, -0.12, SPRING.bouncy);
  if (k <= 0) return;
  const spin = -2.2 * (1 - springU(u, -0.12, { stiffness: 190, damping: 21 }));   // tumbles in, lands pointing right
  let s = k * (1 + 0.1 * wobble(u - 1, 2.2, 5));       // nudged as the G locks around it
  s *= 1 - 0.26 * (E.outExpo(prog(u, 5.75, 5.86)) - springU(u, 6, SPRING.bouncy));   // pressed on "cha", released on "ching"
  piece(ctx, 'play', { rot: spin, sx: s, sy: s });
}

// The G is drawn on by a sweep that starts at its crossbar (where the play button points) and
// runs clockwise round the ring to the top terminal.
const G_EASE = E.bezier(0.5, 0, 0.72, 0.88);   // arrives with speed: the stop is the hit
function letterG(ctx, u) {
  const p = prog(u, 0.4, 1);
  if (p <= 0) return;
  ctx.save();
  if (p < 1) {
    const a0 = rad(-32.5);
    ctx.beginPath(); ctx.moveTo(GC[0], GC[1]); ctx.arc(GC[0], GC[1], 420, a0, a0 + rad(355) * G_EASE(p)); ctx.closePath();
    ctx.clip();
  }
  const s = 1 + 0.04 * wobble(u - 1, 2.2, 5);
  piece(ctx, 'G', { sx: s, sy: s, pivot: GC });
  ctx.restore();
}

// A fan blade is pulled in round the G: it spirals clockwise onto the rim, head first, accelerating
// like something caught by a magnet, stops dead on the beat and rings.
function fan(ctx, u, id, land, rot0, far) {
  const p = prog(u, land - 0.95, land);
  if (p <= 0) return;
  const f = p ** 1.9;
  const c = P[id].c, dx = c[0] - GC[0], dy = c[1] - GC[1], d = Math.hypot(dx, dy);
  const out = far * (1 - f) - 7 * wobble(u - land, 2.4, 5.5);      // presses into the G on impact
  const rot = rot0 * (1 - f) + 0.045 * ring(u - land, 2.1, 5);      // carries on round a touch, comes back
  ctx.save();
  ctx.translate(GC[0], GC[1]); ctx.rotate(rot); ctx.translate((dx / d) * out, (dy / d) * out); ctx.translate(-GC[0], -GC[1]);
  ctx.fill(P[id].path, 'evenodd');
  ctx.restore();
}

// The wordmark is collected from both sides: Goo from the left, Pub from the right, meeting in the
// middle. Each letter accelerates in, stops dead against the stack, squashes and shoves the rest.
const WORD = [   // id, landing beat, direction of travel
  ['w2', 4, 1], ['w3', 4.25, -1], ['w1', 4.5, 1], ['w4', 4.75, -1], ['w0', 5, 1], ['w5', 5.25, -1],
];
function wordmark(ctx, u) {
  for (const [id, land, dir] of WORD) {
    const p = prog(u, land - 0.8, land);
    if (p <= 0) continue;
    const f = p ** 2.2, b = P[id].bbox;
    let dx = -dir * LAYOUT.fly * (1 - f);
    for (const [, land2, dir2] of WORD) if (land2 > land) dx += dir2 * 7 * ring(u - land2, 1.6, 5);
    const hit = wobble(u - land, 2.3, 5.5);
    const lean = p < 1 ? 0.2 * p ** 1.2 : 0.17 * hit;   // leans into the run, whips back on the stop
    piece(ctx, id, {
      dx, sx: 1 - 0.13 * hit, sy: 1 + 0.07 * hit, skew: dir * lean,
      pivot: [dir > 0 ? b[0] + b[2] : b[0], b[1] + b[3]],   // squashes against its leading edge, on the baseline
    });
  }
}

// CREATIVE AGENCY pops on from the centre outwards, gathering in from slightly wide tracking; once
// the words have settled the two rules draw out from them.
const TAG_C = [625.6, 1014.8];
function tagline(ctx, u) {
  TAG.forEach((id, rank) => {
    const u0 = 6 + rank * 0.034;
    const k = springU(u, u0, SPRING.bouncy);
    if (k <= 0) return;
    const g = springU(u, u0, { stiffness: 150, damping: 22 });
    piece(ctx, id, { dx: (P[id].c[0] - TAG_C[0]) * 0.3 * (1 - g), sx: k, sy: k });
  });
  const k = E.outExpo(prog(u, 6.85, 7.5));
  if (k <= 0) return;
  // the source's two rules sit 1.75 px apart in height; both are drawn on their mean line
  for (const [inner, outer] of [[246.5, 154.25], [1007.25, 1099.5]]) {
    const x = lerp(inner, outer, k);
    ctx.beginPath(); ctx.roundRect(Math.min(inner, x), 1017.75 - 2.375, Math.abs(x - inner), 4.75, 2.375); ctx.fill();
  }
}

// A soft blue reflection crosses the finished lockup, clipped to the art.
function glint(ctx, u) {
  const p = prog(u, 8, 9.1);
  if (p <= 0 || p >= 1) return;
  ctx.save();
  ctx.clip(UNION, 'evenodd');
  ctx.transform(1, 0, -0.4, 1, 0.4 * 630, 0);
  const x = lerp(-120, 1380, E.inOutSine(p)), w = 80;
  const g = ctx.createLinearGradient(x - w, 0, x + w, 0);
  g.addColorStop(0, 'rgba(1,80,248,0)'); g.addColorStop(0.5, 'rgba(1,80,248,0.4)'); g.addColorStop(1, 'rgba(1,80,248,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - w, 150, 2 * w, 950);
  ctx.restore();
}

// Behind everything: the logo's own fan blades, huge and tone-on-tone, bleeding off both sides of the
// 16:9 frame; in the 9:16 frame they sit above and below the logo and bleed off its edges
// (LAYOUT.ghost). They sit on a far plane (a fraction of the camera's zoom) and turn very slowly, so
// the pull-backs have depth and the hold is never a still.
const GHOST = [390, 470];   // roughly the middle of the two blades, in logo space
function ghost(ctx, u, cam) {
  const { at, rot, scale } = LAYOUT.ghost;
  const z = (cam.s / S_LOCKUP) ** 0.22, turn = rad(rot + 0.55 * u);
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.scale(z, z);
  ctx.fillStyle = 'rgba(255,255,255,0.045)';
  for (const flip of [0, Math.PI]) {
    ctx.save();
    ctx.rotate(flip); ctx.translate(at[0], at[1]); ctx.rotate(turn); ctx.scale(scale, scale); ctx.translate(-GHOST[0], -GHOST[1]);
    ctx.fill(P.petalOut.path, 'evenodd'); ctx.fill(P.petalIn.path, 'evenodd');
    ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- frame
function draw(ctx, u) {
  ctx.drawImage(BG, 0, 0);
  const cam = camera(u);
  ghost(ctx, u, cam);
  // a soft bloom behind the logo on the "ching" (local light, not a full-frame flash)
  const bloom = u >= 6 ? 0.16 * Math.exp(-(u - 6) / 0.9) : 0;
  if (bloom > 0.004) {
    const y = H / 2 + (A_MARK[1] - cam.ay) * cam.s;
    const g = ctx.createRadialGradient(W / 2, y, 0, W / 2, y, LAYOUT.bloom);
    g.addColorStop(0, `rgba(255,255,255,${bloom})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  ctx.translate(W / 2, H / 2); ctx.scale(cam.s, cam.s); ctx.translate(-cam.ax, -cam.ay);
  ctx.fillStyle = C.white;
  fan(ctx, u, 'petalOut', 2.5, rad(LAYOUT.fanOut[0]), LAYOUT.fanOut[1]);
  fan(ctx, u, 'petalIn', 2, rad(LAYOUT.fanIn[0]), LAYOUT.fanIn[1]);
  letterG(ctx, u);
  play(ctx, u);
  wordmark(ctx, u);
  tagline(ctx, u);
  glint(ctx, u);
}

// Film grain after the motion-blur pass: keeps the blue from banding in the encode.
function post(ctx, u, t) {
  const f = Math.round(t * 60), r = mulberry32(f * 2654435761);
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = ctx.createPattern(GRAIN, 'repeat');
  ctx.translate(-Math.floor(r() * 256), -Math.floor(r() * 256));
  ctx.fillRect(0, 0, W + 256, H + 256);
}

async function init() {
  const logo = await fetch('assets/logo.json').then((r) => r.json());
  UNION = new Path2D();
  for (const pc of logo.pieces) {
    P[pc.id] = { path: new Path2D(pc.d), bbox: pc.bbox, c: pc.c };
    if (pc.group !== 'dash') UNION.addPath(P[pc.id].path);
  }
  UNION.rect(154.25, 1015.375, 92.25, 4.75); UNION.rect(1007.25, 1015.375, 92.25, 4.75);
  TAG = logo.pieces.filter((p) => p.group === 'tag').sort((a, b) => Math.abs(a.c[0] - TAG_C[0]) - Math.abs(b.c[0] - TAG_C[0])).map((p) => p.id);

  // background: the brand blue, lifted a touch at the centre and held down at the corners
  BG = document.createElement('canvas'); BG.width = W; BG.height = H;
  const b = BG.getContext('2d');
  b.fillStyle = C.blue; b.fillRect(0, 0, W, H);
  const R = LAYOUT.bg;
  let g = b.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, R * 0.5);
  g.addColorStop(0, 'rgba(255,255,255,0.07)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  b.fillStyle = g; b.fillRect(0, 0, W, H);
  g = b.createRadialGradient(W / 2, H / 2, R * 0.36, W / 2, H / 2, R * 0.62);
  g.addColorStop(0, 'rgba(0,10,60,0)'); g.addColorStop(1, 'rgba(0,10,60,0.22)');
  b.fillStyle = g; b.fillRect(0, 0, W, H);

  GRAIN = document.createElement('canvas'); GRAIN.width = GRAIN.height = 256;
  const n = GRAIN.getContext('2d'), im = n.createImageData(256, 256), r = mulberry32(7);
  for (let i = 0; i < 256 * 256; i++) {
    const v = r() * 2 - 1;
    im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v > 0 ? 255 : 0;
    im.data[i * 4 + 3] = Math.abs(v) * 14;
  }
  n.putImageData(im, 0, 0);
}

M.film({ init, draw, post, hits: HITS });
