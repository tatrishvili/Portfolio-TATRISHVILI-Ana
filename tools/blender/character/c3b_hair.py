# Stage 3b: hair = one long curtain shell + a blunt bangs cap + 3 thin pointed strands.
body = bpy.data.objects.get("tmp_body") or bpy.data.objects["Girl_Body"]
_bv = mesh_arrays(body.data)   # raw mesh data: ignores render-only outline shells
bvh_body = BVHTree.FromPolygons([tuple(v) for v in _bv], [tuple(p.vertices) for p in body.data.polygons])


def hair_pt(th, ph, off):
    u = Vector((math.sin(D(th)) * math.sin(D(ph)), math.sin(D(th)) * math.cos(D(ph)), math.cos(D(th))))
    a = 0.30 * (1 - sst(35, 95, th))          # rounder crown than the squarish skull
    return HC + u * (head_radius(u) * (1 - a) + 0.184 * a + off)


def off_main(th):
    return 0.026 - 0.008 * sst(20, 100, th)


# ---------------- main shell (back + sides, open at the face) ----------------
J = 22
TH = [0, 9, 20, 33, 47, 61, 75, 89, 101]
PH_HEAD = 116.0
KC = 11


def phi_span(z):
    return 116.0 - 18.0 * sst(1.30, 1.16, z) - 2.0 * sst(1.10, 1.0, z)


def z_bot(ph):
    return 0.985 + 0.04 * (abs(ph) / 98.0) ** 2


rows = []
for th in TH:
    rows.append([hair_pt(th, PH_HEAD * (2 * j / J - 1), off_main(th)) for j in range(J + 1)])
ztop = [p.z for p in rows[-1]]
for k in range(1, KC + 1):
    row = []
    for j in range(J + 1):
        f = k / KC
        # columns keep their relative position; the span narrows below the jaw
        zz0 = ztop[j]
        # estimate this column's angle from the span at the provisional height
        zg = zz0 + (z_bot(PH_HEAD * (2 * j / J - 1)) - zz0) * f
        ph = phi_span(zg) * (2 * j / J - 1)
        zg = zz0 + (z_bot(ph) - zz0) * f
        ring = hair_pt(TH[-1], ph, off_main(TH[-1]))
        t = sst(1.36, 1.17, zg)
        A = 0.200 - 0.024 * sst(1.12, 0.99, zg)
        yc, B = 0.078, 0.088
        xe, ye = A * math.sin(D(ph)), yc + B * math.cos(D(ph))
        row.append(Vector((ring.x * (1 - t) + xe * t, ring.y * (1 - t) + ye * t, zg)))
    rows.append(row)

R = len(rows); C = J + 1


def push_out(P, clear=0.016, zmax=1.34):
    for i, p in enumerate(P):
        if p.z > zmax:
            continue
        loc, nrm, idx, dist = bvh_body.find_nearest(p)
        if loc is None:
            continue
        d = (p - loc).dot(nrm)
        if d < clear:
            P[i] = loc + nrm * clear


flat = [p for r in rows for p in r]
push_out(flat)
for it in range(4):   # relax the pushed curtain a little, then push again
    new = list(flat)
    for r in range(TH.__len__(), R - 1):
        for j in range(1, C - 1):
            i = r * C + j
            nb = (flat[i - 1] + flat[i + 1] + flat[i - C] + flat[i + C]) / 4
            new[i] = flat[i] * 0.5 + nb * 0.5
    flat = new
    push_out(flat)
mainV = [tuple(p) for p in flat]
mainF = [(r * C + j, r * C + j + 1, (r + 1) * C + j + 1, (r + 1) * C + j) for r in range(R - 1) for j in range(J)]

# ---------------- bangs cap ----------------
JB = 34
PB = 66.0
BV = [0.0, 0.18, 0.36, 0.54, 0.70, 0.84, 0.94, 1.0]
# skin-coloured gaps that split the bangs into thin pointed strands, as in the drawing
_step = 2 * 66.0 / 34
NOTCH = [(round((c + 66.0) / _step) * _step - 66.0, h) for c, h in ((-30.0, 0.024), (-21.0, 0.030), (-3.0, 0.062), (13.0, 0.070))]


def bang_edge_z(pb):
    z = 1.470 - 0.040 * sst(44, 66, abs(pb))
    for c, h in NOTCH:
        z += h * max(0.0, 1 - abs(pb - c) / 4.2)
    return z


def off_bang(v):
    return 0.031 - 0.007 * v


bangV = []
for v in BV:
    for j in range(JB + 1):
        pb = PB * (2 * j / JB - 1)
        ph = 180.0 + pb
        ze = bang_edge_z(pb)
        lo, hi = 0.0, 115.0
        for _ in range(30):
            m = (lo + hi) / 2
            if hair_pt(m, ph, off_bang(1.0)).z > ze:
                lo = m
            else:
                hi = m
        bangV.append(tuple(hair_pt(v * lo, ph, off_bang(v))))
CB = JB + 1
bangF = [(r * CB + j, r * CB + j + 1, (r + 1) * CB + j + 1, (r + 1) * CB + j) for r in range(len(BV) - 1) for j in range(JB)]


# ---------------- build shell, orient outward, merge crown, solidify ----------------
def shell_obj(name, V, F):
    bm = bmesh.new()
    vs = [bm.verts.new(v) for v in V]
    for f in F:
        try:
            bm.faces.new([vs[i] for i in f])
        except ValueError:
            pass
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bm.normal_update()
    for f in bm.faces:
        c = f.calc_center_median()
        ax = Vector((0, 0.02, min(max(c.z, 1.0), 1.40)))
        if f.normal.dot(c - ax) < 0:
            f.normal_flip()
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    so = ob.modifiers.new("Thick", 'SOLIDIFY')
    so.thickness = 0.011; so.offset = -1.0; so.use_even_offset = True; so.use_rim = True
    dg2 = bpy.context.evaluated_depsgraph_get()
    m2 = bpy.data.meshes.new_from_object(ob.evaluated_get(dg2))
    n0 = len(me.vertices)
    bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
    V2 = mesh_arrays(m2)
    F2 = [tuple(p.vertices) for p in m2.polygons]
    bpy.data.meshes.remove(m2)
    inner = np.zeros(len(V2), bool); inner[n0:] = True
    return V2, F2, inner


V1, F1, I1 = shell_obj("tmp_hm", mainV, mainF)
V2, F2, I2 = shell_obj("tmp_hb", bangV, bangF)


# ---------------- pointed strands ----------------
def strand(ph, th, length, sway, curl):
    base = hair_pt(th, ph, off_bang(0.0) - 0.006)
    u = (base - HC).normalized()
    side = Vector((math.cos(D(ph)), -math.sin(D(ph)), 0)).normalized()   # tangent around the head
    up = Vector((0, 0, 1))
    d0 = (u * 1.0 + up * 0.38).normalized()
    P0 = base
    P1 = base + d0 * length * 0.55 + side * sway * 0.3
    P2 = base + d0 * length * 0.80 + u * curl + side * sway
    pts = []
    for k in range(7):
        t = k / 6
        pts.append(P0 * (1 - t) ** 2 + P1 * 2 * t * (1 - t) + P2 * t * t)
    V, F = [], []
    for k, p in enumerate(pts[:-1]):
        tng = (pts[k + 1] - p).normalized()
        a = tng.cross(u).normalized(); b = tng.cross(a).normalized()
        r = 0.0068 * (1 - k / 6) ** 0.9
        for m in range(3):
            ang = 2 * math.pi * m / 3
            V.append(tuple(p + (a * math.cos(ang) + b * math.sin(ang) * 0.55) * r))
    V.append(tuple(pts[-1]))
    tip = len(V) - 1
    for k in range(5):
        for m in range(3):
            m2 = (m + 1) % 3
            F.append((k * 3 + m, k * 3 + m2, (k + 1) * 3 + m2, (k + 1) * 3 + m))
    for m in range(3):
        F.append((15 + m, 15 + (m + 1) % 3, tip))
    out = []
    for f in F:   # outward from the strand axis
        p = [Vector(V[i]) for i in f]
        nrm = (p[1] - p[0]).cross(p[-1] - p[0])
        c = sum(p, Vector()) / len(p)
        k = min(range(7), key=lambda q: (pts[q] - c).length)
        out.append(f if nrm.dot(c - pts[k]) > 0 else f[::-1])
    return V, out


S1 = strand(180 - 34, 30, 0.036, -0.022, 0.012)
S2 = strand(180 + 4, 22, 0.040, 0.016, 0.014)
S3 = strand(180 + 30, 31, 0.032, 0.022, 0.010)

# ---------------- combine + vertex colours ----------------
V, F, INNER = [], [], []
for (vv, ff, ii) in ((V1, F1, I1), (V2, F2, I2)):
    b = len(V)
    V.extend([tuple(map(float, p)) for p in vv])
    F.extend([tuple(i + b for i in f) for f in ff])
    INNER.extend(list(ii))
ob = mesh_obj("Girl_Hair", V, F, HAIR_MATS, [0] * len(F))
me = ob.data
top_c, bot_c, in_c = np.array(lin4("#2A2156")), np.array(lin4("#1E1A45")), np.array(lin4("#16152E"))
ca = me.color_attributes.new("Color", 'FLOAT_COLOR', 'POINT')
cols = np.empty((len(V), 4))
for i, (p, inn) in enumerate(zip(V, INNER)):
    if inn:
        cols[i] = in_c
    else:
        t = sst(1.45, 1.0, p[2])
        cols[i] = top_c * (1 - t) + bot_c * t
ca.data.foreach_set("color", cols.astype(np.float32).ravel())
me.color_attributes.active_color = ca
me.color_attributes.render_color_index = 0
print(json.dumps({"hair_verts": len(V), "hair_tris": int(sum(len(f) - 2 for f in F)),
                  "bottom_z": round(min(p[2] for p in V), 3)}))
