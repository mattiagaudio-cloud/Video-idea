"""Sculpts every organic shape of the film as a signed distance field and meshes it (surface nets, smooth normals) → m3/modelli.bin + .json"""
import numpy as np, json, os, sys
from concurrent.futures import ProcessPoolExecutor
H = os.path.dirname(os.path.abspath(__file__)); L = np.linalg.norm
V = lambda *a: np.array(a, float)
def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ell(p, c, r):
    q = p - V(*c); r = V(*r); a = L(q / r, axis=-1); b = L(q / (r * r), axis=-1); return a * (a - 1) / np.maximum(b, 1e-9)
def cap(p, a, b, r1, r2=None):
    a, b = V(*a), V(*b); r2 = r1 if r2 is None else r2; ab = b - a; t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); return L(p - a - t[..., None] * ab, axis=-1) - (r1 + (r2 - r1) * t)
def box(p, c, s, r):
    q = np.abs(p - V(*c)) - V(*s) + r; return L(np.maximum(q, 0), axis=-1) + np.minimum(q.max(-1), 0) - r
def sym(p): q = p.copy(); q[..., 0] = np.abs(q[..., 0]); return q
def heart(p, s):  # 2D heart distance in xy, tip down, about 2s tall
    x = np.abs(p[..., 0]) / s; y = p[..., 1] / s + .55; a = np.sqrt((x - .25) ** 2 + (y - .75) ** 2) - .3535; q = .5 * np.maximum(x + y, 0); b = np.sign(x - y) * np.sqrt(np.minimum(x * x + (y - 1) ** 2, (x - q) ** 2 + (y - q) ** 2)); return np.where(x + y > 1, a, b) * s
def mesh(f, lo, hi, h):
    lo, hi = V(*lo), V(*hi); n = np.ceil((hi - lo) / h).astype(int) + 1; ax = [lo[i] + h * np.arange(n[i]) for i in range(3)]
    g = np.stack(np.meshgrid(*ax, indexing='ij'), -1); d = f(g); ins = d < 0
    P = np.zeros([*(n - 1), 3]); C = np.zeros(n - 1); cor = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
    sl = lambda c: tuple(slice(c[i], n[i] - 1 + c[i]) for i in range(3))
    for a in cor:
        for i in range(3):
            if a[i]: continue
            b = list(a); b[i] = 1; da, db = d[sl(a)], d[sl(b)]; m = (da < 0) != (db < 0); t = np.where(m, da / np.where(m, da - db, 1), 0)
            q = np.stack([np.full(t.shape, float(a[j])) for j in range(3)], -1); q[..., i] += t; P += q * m[..., None]; C += m
    act = C > 0; idx = -np.ones(C.shape, int); idx[act] = np.arange(act.sum()); cell = np.argwhere(act); v = lo + h * (cell + P[act] / C[act][:, None])
    e = h * .5; G = lambda q: np.stack([f(q + V(*(e * (i == j) for j in range(3)))) - f(q - V(*(e * (i == j) for j in range(3)))) for i in range(3)], -1)
    for _ in range(2): nn = G(v) / (2 * e); v = v - f(v)[:, None] * nn / np.maximum((nn * nn).sum(-1, keepdims=True), .2) * .9
    nn = G(v); nn /= np.maximum(L(nn, axis=-1, keepdims=True), 1e-9); F = []
    for i in range(3):
        j, k = (i + 1) % 3, (i + 2) % 3; s0 = [slice(None)] * 3; s1 = [slice(None)] * 3; s0[i] = slice(0, -1); s1[i] = slice(1, None); m = ins[tuple(s0)] != ins[tuple(s1)]; E = np.argwhere(m); E = E[(E[:, j] > 0) & (E[:, k] > 0) & (E[:, j] < n[j] - 1) & (E[:, k] < n[k] - 1)]; fl = ins[tuple(E.T)]
        def I(dj, dk): q = E.copy(); q[:, j] += dj; q[:, k] += dk; return idx[tuple(q.T)]
        a, b, c, e2 = I(-1, -1), I(0, -1), I(0, 0), I(-1, 0); q = np.stack([a, b, c, a, c, e2], 1); q[~fl] = q[~fl][:, [0, 2, 1, 3, 5, 4]]; F.append(q.reshape(-1, 3))
    return v.astype('f4'), nn.astype('f4'), np.concatenate(F).astype('u4')
# ---------- heads ----------
def testa(p, a=0):
    q = sym(p)
    if not a:
        d = ell(p, (0, .022, -.012), (.176, .168, .168)); d = smin(d, ell(p, (0, -.078, .034), (.098, .078, .108)), .07); d = smin(d, ell(q, (.072, -.056, .084), (.056, .050, .056)), .05)
        d = smin(d, ell(p, (0, -.036, .176), (.0125, .0105, .013)), .016); e = ell(q, (.176, -.018, -.012), (.02, .04, .03)); e = smax(e, -ell(q, (.196, -.016, .0), (.014, .026, .017)), .01); d = smin(d, e, .016)
        return smin(d, cap(p, (0, -.10, -.02), (0, -.24, -.025), .046, .05), .03)
    d = ell(p, (0, .03, -.012), (.142, .152, .148)); d = smin(d, ell(p, (0, -.07, .03), (.088, .088, .096)), .07); d = smin(d, ell(q, (.07, -.04, .075), (.045, .05, .05)), .045)
    d = smin(d, ell(p, (0, -.03, .145), (.0125, .018, .017)), .018); e = ell(q, (.142, -.012, -.012), (.016, .034, .025)); e = smax(e, -ell(q, (.159, -.01, -.0), (.011, .022, .014)), .008); d = smin(d, e, .014)
    return smin(d, cap(p, (0, -.10, -.02), (0, -.27, -.03), .04, .046), .03)
# ---------- hands: wrist at 0, fingers +x, palm faces -y, thumb +z ----------
def mano(p, curl=(.25, .3, .35, .4), th=(.5, .25), s=1., sp=1.):
    p = p / s; d = ell(p, (.031, 0, -.001), (.033, .0145, .0285)); d = smin(d, cap(p, (-.03, 0, 0), (.012, 0, 0), .0175, .0165), .012)
    for i, z in enumerate((.0195, .0068, -.0062, -.0185)):
        c = curl[i]; ln = (.019, .021, .0195, .016)[i]; a = V(.052 - abs(z) * .25, .001, z * 1.02); an = 0; r = .0088 - .0006 * i
        for k in range(3): an += c * (1, 1.15, .8)[k]; b = a + ln * (1, .8, .7)[k] * V(np.cos(an), -np.sin(an), z * 4.5 * sp * (k == 0)); d = smin(d, cap(p, a, b, r, r * .96), .0065); a = b; r *= .97
    a = V(.012, -.002, .02); b = a + .024 * V(np.cos(th[0]) * .8, -th[1], np.sin(th[0]) + .35); c = b + .02 * V(1, -th[1] * 1.6, .1 - th[1] * .8); d = smin(d, cap(p, a, b, .0125, .0102), .011); d = smin(d, cap(p, b, c, .0102, .0092), .005)
    return d * s
def presa(p, s=1.):  # pencil grip: index and thumb pinch at (.066,-.022,.018)
    p = p / s; d = ell(p, (.03, 0, -.001), (.032, .0155, .0275)); d = smin(d, cap(p, (-.03, 0, 0), (.012, 0, 0), .0175, .0165), .012)
    for z, c in ((.0068, 1.0), (-.0062, 1.12), (-.0185, 1.2)):
        a = V(.05 - abs(z) * .25, 0, z); an = .25
        for k in range(3): an += c * (.75, 1.1, .8)[k]; b = a + (.02, .016, .013)[k] * V(np.cos(an), -np.sin(an), .05); d = smin(d, cap(p, a, b, .0088), .006); a = b
    d = smin(d, cap(p, (.05, 0, .0185), (.069, -.004, .0215), .009), .007); d = smin(d, cap(p, (.069, -.004, .0215), (.070, -.0215, .0225), .0088, .0082), .005)
    d = smin(d, cap(p, (.014, -.004, .019), (.037, -.013, .033), .0122, .0102), .011); d = smin(d, cap(p, (.037, -.013, .033), (.058, -.0235, .0285), .0102, .009), .005); return d * s
# ---------- clothes ----------
def felpa(p):
    q = p * V(1, 1, 1.12); s = sym(q); d = cap(q, (0, .055, 0), (0, .235, 0), .128, .094); d = smin(d, cap(s, (0, .262, -.004), (.083, .258, -.004), .05, .047), .05)
    w = .0035 * np.sin(p[..., 1] * 95 + 2.2 * np.sin(p[..., 0] * 17) + p[..., 2] * 9) * np.exp(-((p[..., 1] - .085) / .06) ** 2); d = d + w * .9
    d = smax(d, .012 - p[..., 1], .02); pk = smax(smax(ell(p, (0, .085, .10), (.088, .05, .06)), -ell(sym(p), (.112, .102, .11), (.038, .034, .07)), .008), d - .0065, .006); d = np.minimum(d, pk); d = smax(d, -cap(p, (0, .30, .01), (0, .4, .015), .05, .07), .012); return d
def cappuccio(p):
    c, s = np.cos(.38), np.sin(.38); y, z = p[..., 1] - .303, p[..., 2] + .012; Y, Z = c * y + s * z, -s * y + c * z; r = np.sqrt(p[..., 0] ** 2 + (Z * 1.04) ** 2); an = np.arctan2(p[..., 0], -Z); fr = .5 + .5 * np.cos(an)
    d = np.sqrt((r - .073 - .012 * fr) ** 2 + (Y * .85) ** 2) - (.024 + .014 * fr) - .0022 * np.sin(an * 7 + Y * 60); b = ell(p, (0, .262, -.112), (.092, .074, .048)); b = b + .003 * np.sin(p[..., 0] * 60 + p[..., 1] * 30); return smin(d, b, .03)
def orlo(p): r = np.sqrt(p[..., 0] ** 2 + (p[..., 2] * 1.12) ** 2); an = np.arctan2(p[..., 2], p[..., 0]); return np.sqrt(np.maximum(np.abs(r - .122) - .006, 0) ** 2 + np.maximum(np.abs(p[..., 1] - .014) - .013, 0) ** 2) - .006 - .0011 * np.cos(an * 72)
def gambe(p):
    q = sym(p); d = smin(cap(p, (-.03, .01, -.01), (.03, .01, -.01), .098), cap(q, (.058, .0, .01), (.076, -.002, .2), .068, .058), .04); d = smin(d, cap(q, (.076, -.002, .2), (.076, -.245, .213), .056, .053), .025)
    f = .0032 * np.sin(p[..., 1] * 110 + 3 * np.sin(q[..., 0] * 40) + p[..., 2] * 25) * (np.exp(-((p[..., 1] + .22) / .045) ** 2) + np.exp(-((p[..., 1] + .03) / .05) ** 2) * np.exp(-((p[..., 2] - .17) / .05) ** 2)); d += f
    return smin(d, cap(q, (.076, -.27, .213), (.076, -.283, .213), .043), .008)
def scarpa(p): d = smin(ell(p, (0, .036, .045), (.046, .04, .062)), ell(p, (0, .05, -.012), (.041, .05, .045)), .03); d = smax(d, .016 - p[..., 1], .006); lg = ell(p, (0, .066, .038), (.021, .016, .05)); return smin(d, lg, .008)
def suola(p): r = np.where(p[..., 2] > .0, 1, .9); q = np.stack([p[..., 0] / r, p[..., 1], p[..., 2]], -1); o = cap(q * V(1, 0, 1), (0, 0, -.018), (0, 0, .055), .042, .05); return np.sqrt(np.maximum(o, 0) ** 2 + np.maximum(np.abs(p[..., 1] - .012) - .007, 0) ** 2) - .005
def punta(p): return smax(ell(p, (0, .03, .083), (.041, .03, .035)), np.maximum(.012 - p[..., 1], .062 + p[..., 1] * .5 - p[..., 2]), .005)
def fiocco(p):
    q = sym(p); x = np.clip(q[..., 0], 0, .2); u = np.clip(x / .135, 0, 1); hh = .016 + .078 * np.sin(np.clip(u * 1.12, 0, 1) ** .8 * np.pi * .62); dd = .012 + .034 * np.sin(np.clip(u, 0, 1) * np.pi * .8); y = q[..., 1] - .03 * u * u; z = q[..., 2] + .012 * u
    cr = .008 * np.exp(-u * 2.6) * np.cos(y / np.maximum(hh, .01) * 7) + .004 * np.cos(y / np.maximum(hh, .01) * 3.2 + .6)
    d = (np.sqrt((y / hh) ** 2 + (z / dd) ** 2) - 1) * np.minimum(hh, dd) * .8 - cr; d = smax(d, q[..., 0] - .128 - .018 * np.cos(np.clip(y / .09, -1, 1) * 1.5), .026); inn = (np.sqrt(((y) / (hh * .72)) ** 2 + ((z) / (dd * .5)) ** 2) - 1) * np.minimum(hh, dd) * .4; d = smax(d, -np.maximum(inn, .078 - q[..., 0]), .01)
    tx = q[..., 0] - .018 - (-p[..., 1]) * .42; w = .019 + np.clip(-p[..., 1], 0, .2) * .17; t = np.maximum(np.maximum(np.abs(tx) - w, np.abs(p[..., 2] + .01 - .008 * np.sin(p[..., 1] * 45)) - .0045), np.maximum(p[..., 1], -p[..., 1] - .14 + np.abs(tx) * .7)) - .003
    k = ell(p, (0, 0, .008), (.026, .029, .026)) + .0015 * np.cos(p[..., 0] * 260); return np.minimum(np.minimum(d, t), k) * .8
# ---------- teacher ----------
def golf(p):  # hips at 0, shoulders .40
    q = p * V(1, 1, 1.25); s = sym(q); d = cap(q, (0, .0, 0), (0, .12, 0), .128, .112); d = smin(d, cap(q, (0, .12, 0), (0, .31, .0), .11, .118), .06); d = smin(d, ell(s, (.05, .275, .075), (.055, .055, .05)), .05); d = smin(d, cap(s, (0, .385, -.01), (.112, .375, -.01), .05, .048), .05)
    op = np.abs(p[..., 0]) - .012 - .14 * np.clip(p[..., 1] - .2, 0, .25) * .9; f = smax(d, -np.maximum(op, .0 - p[..., 2]), .008); f = f + .002 * np.sin(p[..., 1] * 75 + 2 * np.sin(p[..., 0] * 20)); return smax(f, -.055 - p[..., 1], .012)
def camicia(p): q = p * V(1, 1, 1.25); s = sym(q); d = cap(q, (0, .0, 0), (0, .32, 0), .118, .108); d = smin(d, ell(s, (.05, .275, .07), (.05, .05, .048)), .05); d = smin(d, cap(s, (0, .385, -.01), (.10, .375, -.01), .044, .042), .05); c = np.sqrt((np.sqrt(p[..., 0] ** 2 + (p[..., 2] + .015) ** 2) - .052) ** 2 + ((p[..., 1] - .438 - p[..., 2] * -.3) * .6) ** 2) - .011; return np.minimum(d, c)
def gonna(p): y = np.clip(-p[..., 1] / .62, 0, 1); r0 = .122 + .075 * y ** .8; an = np.arctan2(p[..., 2], p[..., 0]); r = np.sqrt(p[..., 0] ** 2 + (p[..., 2] * 1.15) ** 2); d = (r - r0 - .009 * y * np.cos(an * 14)) * .85; d = np.maximum(np.abs(d) - .004, -p[..., 1] - .62); return np.maximum(d, p[..., 1] - .03) - .003
def gambem(p): q = sym(p); d = cap(q, (.06, -.55, 0), (.058, -.84, 0), .042, .03); s = smin(ell(q, (.058, -.868, .045), (.034, .026, .07)), ell(q, (.058, -.86, -.01), (.03, .032, .035)), .02); return np.minimum(d, s)
# ---------- set pieces ----------
def cuore(p): return np.sqrt(np.maximum(heart(p, .09) + .02, 0) ** 2 + (p[..., 2] * 1.05) ** 2) - .024
def colata(p):  # one metre of dripping chocolate, tiles along x
    x = p[..., 0]; d = box(p * V(0, 1, 1), (0, .05, 0), (1, .055, .026), .02)
    for c, l, r in ((-.43, .10, .04), (-.335, .035, .032), (-.24, .15, .042), (-.13, .055, .036), (-.03, .11, .038), (.07, .03, .03), (.165, .17, .043), (.275, .07, .037), (.38, .125, .04), (.47, .045, .032)):
        for o in (-1, 0, 1): d = smin(d, cap(p, (c + o, .03, .002), (c + o, -l, .008), r * .78, r), .035)
    return np.maximum(d, -.012 - p[..., 2])
def tavoletta(p):
    d = box(p, (0, 0, 0), (.062, .007, .105), .004)
    for i in range(3):
        for j in range(5):
            c = ((i - 1) * .04, .006, (j - 2) * .0405); b = box(p, c, (.0182, .0085, .0184), .004); q = p - V(*c); hh = np.sqrt(np.maximum(heart(np.stack([q[..., 0], -q[..., 2], q[..., 1]], -1), .011) + .002, 0) ** 2 + (q[..., 1] - .0085) ** 2) - .0028; d = np.minimum(d, np.minimum(b, hh))
    bite = np.minimum(L(p - V(.06, .005, -.10), axis=-1), L(p - V(.034, .005, -.118), axis=-1)) - .026; return smax(d, -bite, .003)
O = {'testa': (testa, (-.22, -.26, -.2), (.22, .21, .21), .0056), 'testam': (lambda p: testa(p, 1), (-.18, -.29, -.18), (.18, .2, .19), .0056),
 'mano': (mano, (-.05, -.06, -.05), (.13, .03, .07), .0023), 'piatta': (lambda p: mano(p, (.06, .05, .07, .1), (.55, .08), 1, 1.3), (-.05, -.05, -.06), (.13, .03, .07), .0023), 'presa': (presa, (-.05, -.07, -.05), (.1, .03, .06), .0022), 'pugno': (lambda p: mano(p, (.95, 1.0, 1.02, 1.05), (.35, .5)), (-.05, -.07, -.05), (.1, .03, .07), .0023), 'indice': (lambda p: mano(p, (.08, 1.0, 1.05, 1.1), (.3, .55)), (-.05, -.07, -.05), (.13, .03, .07), .0023),
 'felpa': (felpa, (-.17, -.01, -.16), (.17, .34, .19), .0056), 'cappuccio': (cappuccio, (-.14, .17, -.18), (.14, .4, .12), .0052), 'orlo': (orlo, (-.15, -.02, -.14), (.15, .045, .14), .0038), 'gambe': (gambe, (-.17, -.34, -.13), (.17, .13, .3), .0068), 'scarpa': (scarpa, (-.06, 0, -.07), (.06, .11, .12), .0036), 'suola': (suola, (-.065, -.005, -.075), (.065, .03, .12), .0032), 'punta': (punta, (-.05, 0, .03), (.05, .07, .125), .0032), 'fiocco': (fiocco, (-.17, -.17, -.07), (.17, .14, .07), .0036),
 'golf': (golf, (-.2, -.08, -.17), (.2, .46, .18), .0062), 'camicia': (camicia, (-.18, -.13, -.16), (.18, .47, .17), .0066), 'gonna': (gonna, (-.26, -.66, -.24), (.26, .05, .24), .0095), 'gambem': (gambem, (-.11, -.9, -.07), (.11, -.5, .13), .0060),
 'cuore': (cuore, (-.11, -.1, -.04), (.11, .1, .04), .0085), 'colata': (colata, (-.506, -.24, -.03), (.506, .12, .07), .0135), 'tavoletta': (tavoletta, (-.07, -.02, -.115), (.07, .03, .115), .0023)}
for k, v in dict(testa=.010, felpa=.0105, cappuccio=.0095, gambe=.0115, fiocco=.0075).items(): O[k + 'L'] = (*O[k][:3], v)
def one(k): f, a, b, h = O[k]; return k, *mesh(f, a, b, h)
if __name__ == '__main__':
    out = os.path.join(H, 'm3'); J = {}; B = bytearray()
    with ProcessPoolExecutor(3) as ex:
        for k, v, n, f in ex.map(one, O): J[k] = [len(B), len(v), len(f)]; B += v.tobytes() + n.tobytes() + f.tobytes(); print(k, len(v), len(f))
    # front surface z(x,y) of both heads: eyes, mouth and cheeks are laid on it
    for nm, a in (('zt', 0), ('zm', 1)):
        g = np.linspace(-.16, .16, 129); X, Y = np.meshgrid(g, g); z = np.full(X.shape, .24)
        for _ in range(70): z -= np.clip(testa(np.stack([X, Y, z], -1), a), .0, .05) * .8; 
        J[nm] = [round(float(q), 5) for q in np.where(z > -.1, z, -.1).ravel()]
    open(out + '/modelli.bin', 'wb').write(B); json.dump(J, open(out + '/modelli.json', 'w')); print(len(B) >> 10, 'KB')
