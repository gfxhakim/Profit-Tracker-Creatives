"""Trace the logo raster into one vector path per piece (source pixel coords, 1254 space)."""
import sys, json, numpy as np
from PIL import Image
from scipy import ndimage as ndi
import potrace

src, out = sys.argv[1], sys.argv[2]
K = 4
im = Image.open(src).convert('RGB')
W0, H0 = im.size
r = im.split()[0].resize((W0 * K, H0 * K), Image.LANCZOS)
g = ndi.gaussian_filter(np.asarray(r).astype(np.float32), 1.2)
mask = g > 127
lab, n = ndi.label(mask)
objs = ndi.find_objects(lab)
comps = []
for i, sl in enumerate(objs, 1):
    m = lab[sl] == i
    area = int(m.sum())
    if area < 20 * K * K: continue
    y0, x0 = sl[0].start, sl[1].start
    comps.append(dict(i=i, x=x0, y=y0, w=m.shape[1], h=m.shape[0], area=area, m=m))

def f(v): return f"{v:.2f}".rstrip('0').rstrip('.')
def trace(c):
    pad = 4
    m = np.pad(c['m'], pad)
    # potracer inverts its input (False = ink), so hand it the inverted mask
    plist = potrace.Bitmap(~m).trace(turdsize=8, alphamax=1.0, opticurve=True, opttolerance=0.3)
    ox, oy = c['x'] - pad, c['y'] - pad
    P = lambda p: f"{f((p.x + ox) / K)} {f((p.y + oy) / K)}"
    d = []
    for curve in plist:
        d.append(f"M{P(curve.start_point)}")
        for s in curve.segments:
            if s.is_corner: d.append(f"L{P(s.c)}L{P(s.end_point)}")
            else: d.append(f"C{P(s.c1)} {P(s.c2)} {P(s.end_point)}")
        d.append('Z')
    return ''.join(d)

def info(c, pid, group):
    ys, xs = np.nonzero(c['m'])
    return dict(id=pid, group=group, d=trace(c),
                bbox=[round(c['x'] / K, 2), round(c['y'] / K, 2), round(c['w'] / K, 2), round(c['h'] / K, 2)],
                c=[round((xs.mean() + c['x']) / K, 2), round((ys.mean() + c['y']) / K, 2)], area=round(c['area'] / K / K))

cy = lambda c: (c['y'] + c['h'] / 2) / K
mark = sorted([c for c in comps if cy(c) < 770], key=lambda c: -c['area'])
word = sorted([c for c in comps if 770 <= cy(c) < 990], key=lambda c: c['x'])
tag = sorted([c for c in comps if cy(c) >= 990], key=lambda c: c['x'])
assert len(mark) == 4 and len(word) == 6 and len(tag) == 16, (len(mark), len(word), len(tag))
pieces = []
G, petalOut, petalIn, play = mark
if petalOut['x'] > petalIn['x']: petalOut, petalIn = petalIn, petalOut
pieces += [info(play, 'play', 'mark'), info(G, 'G', 'mark'), info(petalIn, 'petalIn', 'mark'), info(petalOut, 'petalOut', 'mark')]
pieces += [info(c, f'w{k}', 'word') for k, c in enumerate(word)]
dashL, *letters, dashR = tag
pieces += [info(c, f't{k}', 'tag') for k, c in enumerate(letters)]
pieces += [info(dashL, 'dashL', 'dash'), info(dashR, 'dashR', 'dash')]
json.dump(dict(size=[W0, H0], pieces=pieces), open(out, 'w'))
for p in pieces: print(p['id'].ljust(9), p['bbox'], p['c'], len(p['d']))
