# Stage 3a: eyeballs (separate objects, origin at the eye centre) and the tablet prop.
EM = {k: i for i, k in enumerate(EYE_MATS)}
LAT = [0, 10, 19, 26, 28.5, 31, 42, 56, 72, 92, 120, 150, 180]
SEG = 24


def eye_mesh(side):
    r = EYE_R
    V = [(0.0, -r, 0.0)]
    for lat in LAT[1:-1]:
        for k in range(SEG):
            a = 2 * math.pi * k / SEG
            V.append((r * math.sin(D(lat)) * math.cos(a), -r * math.cos(D(lat)), r * math.sin(D(lat)) * math.sin(a)))
    V.append((0.0, r, 0.0))
    nr = len(LAT) - 2
    F, M = [], []

    def band(i):
        mid = (LAT[i] + LAT[i + 1]) / 2
        return "Pupil" if mid < 26 else "IrisA" if mid < 28.5 else "IrisB" if mid < 31 else "EyeWhite"
    for k in range(SEG):
        F.append((0, 1 + (k + 1) % SEG, 1 + k)); M.append(band(0))
    for ri in range(nr - 1):
        b0, b1 = 1 + ri * SEG, 1 + (ri + 1) * SEG
        for k in range(SEG):
            k2 = (k + 1) % SEG
            F.append((b0 + k, b0 + k2, b1 + k2, b1 + k)); M.append(band(ri + 1))
    last = len(V) - 1; bl = 1 + (nr - 1) * SEG
    for k in range(SEG):
        F.append((bl + k, bl + (k + 1) % SEG, last)); M.append("EyeWhite")
    # highlight disc (upper side toward the key light, same world direction for both eyes)
    fwd = Vector((0, -1, 0))
    hd = (Quaternion((0, 0, 1), D(-11)) @ Quaternion((1, 0, 0), D(-16))) @ fwd
    t1 = hd.cross(Vector((0, 0, 1))).normalized(); t2 = t1.cross(hd).normalized()
    hb = len(V)
    V.append(tuple(hd * r * 1.007))
    for k in range(10):
        a = 2 * math.pi * k / 10
        q = (hd + (t1 * math.cos(a) * 1.0 + t2 * math.sin(a) * 1.25) * (0.0062 / r)).normalized() * r * 1.007
        V.append(tuple(q))
    for k in range(10):
        F.append((hb, hb + 1 + k, hb + 1 + (k + 1) % 10)); M.append("Highlight")
    # flatten front-to-back (the object is turned outward by EYE_YAW)
    pitch = Matrix.Rotation(D(-3.5), 3, 'X')    # rest gaze a touch upward: pupils meet the lash line like the drawing
    V = [tuple(pitch @ Vector(v)) for v in V]
    V = [(x, y * EYE_K, z) for (x, y, z) in V]
    # outward winding
    out = []
    for f in F:
        p = [Vector(V[i]) for i in f]
        nrm = (p[1] - p[0]).cross(p[-1] - p[0])
        c = sum(p, Vector()) / len(p)
        out.append(f if nrm.dot(c) > 0 else f[::-1])
    return V, out, M


for side, P in ((1, "L"), (-1, "R")):
    V, F, M = eye_mesh(side)
    ob = mesh_obj("Girl_Eye_" + P, V, F, EYE_MATS, [EM[m] for m in M])
    ob.location = eye_center(side)
    ob.rotation_euler = (0, 0, D(side * EYE_YAW))

# ---------------- tablet ----------------
TM = {k: i for i, k in enumerate(TABLET_MATS)}


def rrect(w, h, rr, seg=4):
    pts = []
    for cx, cy, a0 in ((w / 2 - rr, h / 2 - rr, 0), (-w / 2 + rr, h / 2 - rr, 90), (-w / 2 + rr, -h / 2 + rr, 180), (w / 2 - rr, -h / 2 + rr, 270)):
        for k in range(seg + 1):
            a = D(a0 + 90 * k / seg)
            pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return pts


outer = rrect(0.150, 0.210, 0.016)
inner = rrect(0.130, 0.188, 0.008)
T = 0.009
n = len(outer)
V = [(x, y, T / 2) for x, y in outer] + [(x, y, -T / 2) for x, y in outer] + [(x, y, T / 2 + 0.0005) for x, y in inner]
F = [tuple(range(n))[::-1], tuple(range(n, 2 * n))]
M = ["Tablet", "Tablet"]
for k in range(n):
    k2 = (k + 1) % n
    F.append((k, k2, n + k2, n + k)); M.append("Tablet")
F.append(tuple(range(2 * n, 2 * n + len(inner)))[::-1]); M.append("TabletScreen")
# fix windings: +Z face up, -Z face down, sides outward
fixed = []
for f in F:
    p = [Vector(V[i]) for i in f]
    nrm = (p[1] - p[0]).cross(p[2] - p[0])
    c = sum(p, Vector()) / len(p)
    ref = Vector((c.x, c.y, 0)) if abs(c.z) < T / 2 - 1e-4 else Vector((0, 0, 1 if c.z > 0 else -1))
    fixed.append(f if nrm.dot(ref) > 0 else f[::-1])
tab = mesh_obj("Girl_Tablet", V, fixed, TABLET_MATS, [TM[m] for m in M], smooth=False)
# hold it against the left palm: width along Y, height along the hand, screen facing away from the palm
S, E, W, dh, nrm = arm_pts(1)
Xa = Vector((0, 1, 0)); Ya = dh.copy(); Za = -nrm
Xa = Ya.cross(Za).normalized()
c = W + dh * 0.085 + nrm * 0.030
mat = Matrix((Xa, Ya, Za)).transposed().to_4x4()
mat.translation = c
tab.matrix_world = mat
print(json.dumps({"eye_tris": sum(len(f) - 2 for f in F), "tablet": list(map(lambda a: round(a, 3), c))}))
