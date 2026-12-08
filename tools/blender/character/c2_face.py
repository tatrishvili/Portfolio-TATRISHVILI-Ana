_old = bpy.data.materials.get("M_Girl_SkinLine")
if _old is not None:
    bpy.data.materials.remove(_old)
# Stage 2: head + face features (lids, lash wings, brows, nose line, lips) with shape keys.
MI = {k: i for i, k in enumerate(BODY_MATS)}


def orient(faces, verts, ref):
    """flip faces whose normal points against ref(center)."""
    out = []
    for f in faces:
        p = [Vector(verts[i]) for i in f]
        nrm = (p[1] - p[0]).cross(p[-1] - p[0])
        c = sum(p, Vector()) / len(p)
        out.append(tuple(f) if nrm.dot(ref(c)) >= 0 else tuple(f[::-1]))
    return out


# ---------------- head (cube-sphere fitted to the superellipsoid) ----------------
def head_part(Nc=11):
    bm = bmesh.new()
    g = np.linspace(-1, 1, Nc + 1)
    cache = {}

    def vid(p):
        k = tuple(np.round(p, 5))
        if k not in cache:
            x, y, z = p
            q = Vector((x * math.sqrt(max(0, 1 - y * y / 2 - z * z / 2 + y * y * z * z / 3)),
                        y * math.sqrt(max(0, 1 - z * z / 2 - x * x / 2 + z * z * x * x / 3)),
                        z * math.sqrt(max(0, 1 - x * x / 2 - y * y / 2 + x * x * y * y / 3)))).normalized()
            pos = HC + q * head_radius(q)
            w = sst(-0.10, -0.14, pos.y)
            pos.y -= nose_bump(pos.x, pos.z) * w
            cache[k] = bm.verts.new(pos)
        return cache[k]
    for axis in range(3):
        i, j = [a for a in range(3) if a != axis]
        for sgn in (-1, 1):
            for a in range(Nc):
                for b in range(Nc):
                    quad = []
                    for (aa, bb) in ((a, b), (a + 1, b), (a + 1, b + 1), (a, b + 1)):
                        p = [0.0, 0.0, 0.0]; p[axis] = sgn; p[i] = g[aa]; p[j] = g[bb]
                        quad.append(vid(p))
                    bm.faces.new(quad)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.verts.index_update()
    V = [tuple(v.co) for v in bm.verts]
    F = [tuple(v.index for v in f.verts) for f in bm.faces]
    bm.free()
    return V, F, ["Skin"] * len(F)


HEAD = head_part(10)

# ---------------- eyelids ----------------
RL = EYE_R * 1.18
RLO = EYE_R * 1.04   # lower lid hugs the eyeball so it never puffs out
TS = np.linspace(-80, 80, 21)   # 8 deg steps: smooth lash curve
WING_T = 56.0


def lash_off(tn):
    """lash thickness (deg of lid) along the eye: hairline-thin at the inner corner, bold at the outer corner"""
    return 1.2 + 12.5 * sst(-1.0, 0.85, tn) ** 1.3


UP_OPEN = 36.0


def sph(c, side, rad, t, s):
    X = Vector((side, 0, 0)); F = Vector((0, -1, 0)); Z = Vector((0, 0, 1))
    return eye_map(side, rad * (math.sin(t) * X + math.cos(t) * (math.cos(s) * F + math.sin(s) * Z)))


def local_len(side, q):
    l = eye_rot(side).inverted() @ (q - eye_center(side)); l.y /= EYE_K
    return l.length


def lid(side, s_edge, upper, k=1.0, shrink=0.0):
    c = eye_center(side)
    se = D(s_edge)
    offs = ["rim", "edge", "lash", 14, 28, 46, 70, 100, 130] if upper else ["rim", "edge", -10, -24, -42, -66]
    rows = []
    for o in offs:
        row = []
        for td in TS:
            t = D(td); tn = td / 80.0
            if o == "rim":
                row.append(sph(c, side, EYE_R * 1.01, t, se))
            elif o == "edge":
                row.append(sph(c, side, RL * k if upper else RLO, t, se))
            elif o == "lash":
                row.append(sph(c, side, RL * k * 1.004, t, se + D(lash_off(tn))))
            else:
                kr = 1 + (k - 1) * (1.0 if abs(o) <= 14 else 0.5 if abs(o) <= 28 else 0.0)   # only the lid edge pushes out
                # closed eye: the upper lid's top rows settle onto the eyeball so they don't cover the brows
                kr *= 1 - shrink * (1 - 1.04 / 1.18) * (1.0 if o >= 70 else 0.5 if o >= 46 else 0.0)
                row.append(sph(c, side, RL * kr if upper else RLO, t, se + D(o)))
        rows.append(row)
    V = [tuple(p) for r in rows for p in r]
    n = len(TS)
    F, M = [], []
    for r in range(len(rows) - 1):
        for k in range(n - 1):
            F.append((r * n + k, r * n + k + 1, (r + 1) * n + k + 1, (r + 1) * n + k))
            M.append("Lash" if (upper and r <= 1 and TS[k] < WING_T - 0.1) else "Skin")   # liner stops where the wing starts
    # outward normals
    ref_dir = Vector((0, -0.4, -0.9)) if upper else Vector((0, -0.4, 0.9))
    F = orient(F, V, lambda q, c=c, rd=ref_dir: (q - c) if local_len(side, q) > EYE_R * 1.1 else rd)
    return V, F, M


def wing(side, s_edge=UP_OPEN, k=1.0):
    """winged liner: a sharp triangle continuing the lash band from its outer end, hugging the face.
    Its base is the lash band's outer column, so it opens and closes with the lid."""
    se = D(s_edge)
    c = eye_center(side)
    t = D(WING_T)
    b_bot = sph(c, side, RL * k, t, se)
    b_top = sph(c, side, RL * k * 1.004, t, se + D(lash_off(WING_T / 80.0)))
    # tip: out to the side and up, like the drawing's flick
    tip = Vector((b_bot.x + side * 0.024, 0, b_bot.z + 0.012))
    tip.y = head_front_y(tip.x, tip.z) - 0.0022
    pts_top, pts_bot = [], []
    N = 5
    for i in range(1, N + 1):
        f = i / N
        bow = math.sin(math.pi * f) * 0.0012
        bot = b_bot.lerp(tip, f); bot.z -= bow          # lower edge sweeps up in a slight curve
        top = b_top.lerp(tip, f ** 0.8); top.z += bow * 0.5
        for lst, p in ((pts_top, top), (pts_bot, bot)):
            y = head_front_y(p.x, p.z) - 0.0022
            lst.append((p.x, min(y, p.y - 0.0012), p.z))        # stays in front of the lid bulge near its base
    pts_bot[-1] = pts_top[-1]                           # single sharp tip
    return pts_top, pts_bot


# ---------------- brows, nose line ----------------
# like the drawing: her right brow slants up toward the centre, her left one sits higher and flatter
BROW = {-1: (1.442, 1.426, 0.002), 1: (1.450, 1.448, 0.004)}   # inner z, outer z, arch


def brow(side, dz=0.0, inner=0.0):
    """a smooth painted stroke: rounded inner end, fullest a third of the way out, sharp tapered tail"""
    zi, zo, arch = BROW[side]
    x0, x1 = 0.032, 0.114
    fs = [-0.06, -0.045, -0.025, 0.0] + list(np.linspace(0.06, 1.0, 16))
    top, bot = [], []
    for f in fs:
        x = x0 + (x1 - x0) * max(f, 0.0) + (x1 - x0) * min(f, 0.0) * 0.9
        ff = max(f, 0.0)
        zc = zi + (zo - zi) * ff + arch * math.sin(math.pi * ff) + dz + inner * (1 - ff)
        body = 0.0072 * (1 - sst(0.35, 1.0, ff) ** 1.1) + 0.0004      # thick head, thin tail
        if f < 0:                                                      # rounded inner cap
            body = 0.0072 * math.sqrt(max(0.0, 1 - (f / 0.06) ** 2)) + 0.0002
        zc += 0.0012 * sst(0.3, 1.0, ff)                               # tail floats slightly up (upper edge stays smooth)
        for lst, zz in ((top, zc + body * 0.45), (bot, zc - body * 0.55)):
            lst.append((side * x, head_front_y(side * x, zz) - 0.0014, zz))
    V = top + bot
    n = len(fs)
    F = [(k, k + 1, n + k + 1, n + k) for k in range(n - 1)]
    return V, F


def nose_line():
    """small soft hook like the drawing: a short stroke down the side of the nose curling in at the tip"""
    ctrl = [Vector(p) for p in ((0.0040, 1.386), (0.0072, 1.374), (0.0080, 1.364), (0.0058, 1.3575), (0.0012, 1.3555), (-0.0030, 1.3575))]

    def cr(i, t):   # Catmull-Rom through ctrl
        p0, p1, p2, p3 = (ctrl[max(i - 1, 0)], ctrl[i], ctrl[min(i + 1, len(ctrl) - 1)], ctrl[min(i + 2, len(ctrl) - 1)])
        return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3)
    P2 = [cr(i, t) for i in range(len(ctrl) - 1) for t in (0.0, 0.34, 0.67)] + [ctrl[-1]]
    top, bot = [], []
    for k, p in enumerate(P2):
        u = k / (len(P2) - 1)
        th = 0.0017 * math.sin(math.pi * (0.08 + 0.84 * u)) ** 0.7     # tapered at both ends
        a = P2[min(k + 1, len(P2) - 1)] - P2[max(k - 1, 0)]
        nrm = Vector((-a.y, a.x)).normalized()
        for lst, s in ((top, 1), (bot, -1)):
            xx, zz = p.x + nrm.x * th * s / 2, p.y + nrm.y * th * s / 2
            lst.append((xx, head_front_y(xx, zz) - 0.0016, zz))
    V = top + bot
    n = len(P2)
    return V, [(k, k + 1, n + k + 1, n + k) for k in range(n - 1)]


# ---------------- lips + mouth ----------------
LU = np.linspace(-1, 1, 15) * 0.985
LV = [0.0, 0.35, 0.7, 1.0]


def lips(open_=0.0, smile=0.0, o=0.0):
    W = 0.033 * (1 - 0.30 * o) * (1 + 0.12 * smile)
    z0 = 1.302

    def line(u):
        return z0 + smile * 0.0075 * u * u
    up, lo, inn = [], [], []
    zin_u, zin_l = [], []
    for u in LU:
        rise = open_ * 0.0025 * (1 - u * u) + o * 0.0018 * (1 - u * u)
        drop = open_ * 0.016 * (1 - u * u) ** 0.7 + o * 0.011 * (1 - u * u) ** 0.5
        zin_u.append(line(u) + rise + 0.0003)
        zin_l.append(line(u) - drop - 0.0003)
    for v in LV:
        for k, u in enumerate(LU):
            hu = 0.0118 * (1 - abs(u) ** 2.2) ** 0.65 * (1 - 0.22 * math.exp(-(u / 0.16) ** 2)) * (1 - 0.2 * smile)
            z = zin_u[k] + v * hu
            x = W * u
            puff = 0.0060 * (1 - u * u) ** 0.8 * math.sin(math.pi * min(v * 0.85 + 0.1, 1.0))
            up.append((x, head_front_y(x, z) - 0.0011 - puff, z))
    for v in LV:
        for k, u in enumerate(LU):
            hl = 0.0175 * (1 - abs(u) ** 2) ** 0.6 * (1 - 0.15 * smile)
            z = zin_l[k] - v * hl
            x = W * u
            puff = 0.0078 * (1 - u * u) ** 0.8 * math.sin(math.pi * min(v * 0.85 + 0.1, 1.0))
            lo.append((x, head_front_y(x, z) - 0.0011 - puff, z))
    for f in (0.0, 0.5, 1.0):
        for k, u in enumerate(LU):
            z = zin_u[k] * (1 - f) + zin_l[k] * f
            x = W * u
            inn.append((x, head_front_y(x, z) - 0.0006, z))
    return up, lo, inn


def grid_faces(rows, cols, base=0):
    return [(base + r * cols + k, base + r * cols + k + 1, base + (r + 1) * cols + k + 1, base + (r + 1) * cols + k)
            for r in range(rows - 1) for k in range(cols - 1)]


# ---------------- assemble with shape keys ----------------
KEYS = {
    "Basis": dict(),
    "Blink": dict(up=-24, lo=-24, upr=1.24 / 1.18, shrink=1.0, brow=-0.0015),
    "Smile": dict(lo=-55, brow=0.002, smile=1.0),
    "MouthOpen": dict(open=1.0, brow=0.001),
    "Surprised": dict(up=48, brow=0.006, inner=0.004, o=1.0),
}


def build(params):
    up_s = params.get("up", UP_OPEN); lo_s = params.get("lo", -78)
    V, F, M = [], [], []

    def add(v, f, m):
        b = len(V)
        V.extend(v)
        F.extend([tuple(i + b for i in ff) for ff in f])
        M.extend(m if isinstance(m, list) else [m] * len(f))
        return b
    add(*HEAD)
    for side in (1, -1):
        v, f, m = lid(side, up_s, True, params.get("upr", 1.0), params.get("shrink", 0.0))
        b = add(v, f, m)
        # wing attaches to the 'edge' (row 1) and 'lash' (row 2) vertices at t = +62 deg
        n = len(TS)
        j = int(np.argmin(np.abs(TS - WING_T)))
        ia, ib = b + 1 * n + j, b + 2 * n + j
        top, bot = wing(side, up_s, params.get("upr", 1.0))
        wb = len(V)
        V.extend(top + bot)
        k4 = len(top)
        wf = [(ib, wb + 0, wb + k4 + 0, ia)]
        for k in range(k4 - 1):
            wf.append((wb + k, wb + k + 1, wb + k4 + k + 1, wb + k4 + k))
        wf = orient(wf, V, lambda q: Vector((0, -1, 0)))
        F.extend(wf); M.extend(["Lash"] * len(wf))
        v, f, m = lid(side, lo_s, False)
        add(v, f, m)
        bv, bf = brow(side, params.get("brow", 0.0), params.get("inner", 0.0))
        add(bv, orient(bf, bv, lambda q: Vector((0, -1, 0))), "Brow")
    nv, nf = nose_line()
    add(nv, orient(nf, nv, lambda q: Vector((0, -1, 0))), "SkinLine")
    up, lo, inn = lips(params.get("open", 0.0), params.get("smile", 0.0), params.get("o", 0.0))
    nc = len(LU)
    allv = up + lo + inn
    f_up = grid_faces(len(LV), nc, 0)
    f_lo = grid_faces(len(LV), nc, len(up))
    f_in = grid_faces(3, nc, len(up) + len(lo))
    fl = orient(f_up + f_lo + f_in, allv, lambda q: Vector((0, -1, 0)))
    add(allv, fl, ["Lips"] * (len(f_up) + len(f_lo)) + ["Mouth"] * len(f_in))
    return V, F, M


VB, FB, MB = build(KEYS["Basis"])
ob = mesh_obj("tmp_face", VB, FB, BODY_MATS, [MI[m] for m in MB])
ob["head_nv"] = len(HEAD[0])
ob.shape_key_add(name="Basis", from_mix=False)
stats = {"verts": len(VB), "tris": int(sum(len(f) - 2 for f in FB))}
for kname, prm in KEYS.items():
    if kname == "Basis":
        continue
    Vk, Fk, _ = build(prm)
    assert len(Vk) == len(VB), kname   # winding of the basis is reused for every key
    kb = ob.shape_key_add(name=kname, from_mix=False)
    kb.data.foreach_set("co", np.asarray(Vk, dtype=np.float32).ravel())
    kb.value = 0.0
    kb.slider_min, kb.slider_max = 0.0, 1.0
    stats[kname] = round(float(np.abs(np.asarray(Vk) - np.asarray(VB)).max()), 4)
stats["eye_L"] = list(map(lambda a: round(a, 4), eye_center(1)))
print(json.dumps(stats))
