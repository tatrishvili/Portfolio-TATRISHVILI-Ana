# Stage 1: body (torso, arms, hands, legs, shoes) from a skin-modifier skeleton + subdivision.
K = globals().get("KRAD", 1.0)
nodes, rad, edges = [], [], []
hands = []


def add(p, r, parent=None):
    i = len(nodes)
    nodes.append(Vector(p))
    r = r if isinstance(r, tuple) else (r, r)
    rad.append((r[0] * K, r[1] * K))
    if parent is not None:
        edges.append((parent, i))
    return i


hip = add((0, 0.006, 0.80), (0.128, 0.095))
wst = add((0, 0.0, 0.905), (0.097, 0.071), hip)
che = add((0, -0.004, 1.00), (0.108, 0.080), wst)
upc = add((0, 0.0, 1.095), (0.116, 0.075), che)
nkb = add((0, 0.004, 1.15), (0.060, 0.054), upc)
nk0 = add((0, 0.006, 1.19), (0.046, 0.045), nkb)
nk1 = add((0, 0.008, 1.31), (0.043, 0.041), nk0)
for side in (1, -1):
    S, E, W, dh, n = arm_pts(side)
    a0 = add(S, 0.050, upc)
    a1 = add(S.lerp(E, 0.48), 0.042, a0)
    a2 = add(E, 0.034, a1)
    a3 = add(E.lerp(W, 0.45), 0.035, a2)
    a4 = add(W, 0.025, a3)
    palm = add(W + 0.040 * dh, 0.029, a4)
    hp = hand_pts(side)
    knuck = add(hp["Middle"][0] - dh * 0.006, (0.020, 0.020), palm)
    hands.append((side, hp))
    Hj, Kn, An, Ball, Toe = leg_pts(side)
    l0 = add((0.085 * side, 0.0, 0.725), 0.084, hip)
    l1 = add((0.084 * side, -0.003, 0.57), 0.069, l0)
    l2 = add(Kn, 0.051, l1)
    l4 = add((0.081 * side, 0.006, 0.17), 0.043, l2)
    l4b = add((0.0805 * side, 0.009, 0.118), 0.042, l4)
    l5 = add((0.080 * side, 0.010, 0.075), 0.044, l4b)
    l6 = add((0.080 * side, -0.065, 0.042), 0.047, l5)
    l7 = add((0.080 * side, -0.110, 0.042), 0.041, l6)

me = bpy.data.meshes.new("tmp_skin")
me.from_pydata([tuple(v) for v in nodes], edges, [])
ob = bpy.data.objects.new("tmp_skin", me)
bpy.context.scene.collection.objects.link(ob)
sk = ob.modifiers.new("Skin", 'SKIN')
sk.use_smooth_shade = True
sk.branch_smoothing = 0.4
for i, r in enumerate(rad):
    me.skin_vertices[0].data[i].radius = r
me.skin_vertices[0].data[hip].use_root = True
ss = ob.modifiers.new("Sub", 'SUBSURF'); ss.levels = 2; ss.render_levels = 2
dg = bpy.context.evaluated_depsgraph_get()
body = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)

# fingers: separate skin chains at subdivision level 1, tucked into the palm
fn, fr, fe = [], [], []
roots = []
for side, hp in hands:
    S, E, W, dh, n = arm_pts(side)
    for nm, r0 in (("Thumb", 0.0115), ("Index", 0.0090), ("Middle", 0.0094), ("Ring", 0.0089), ("Pinky", 0.0082)):
        pts = hp[nm]
        start = pts[0] - (pts[1] - pts[0]).normalized() * 0.008
        chain = [start] + pts[1:]
        base = len(fn); roots.append(base)
        for k, p in enumerate(chain):
            fn.append(p); rr = r0 * (1 - 0.09 * k) * K; fr.append((rr, rr))
            if k:
                fe.append((base + k - 1, base + k))
fme = bpy.data.meshes.new("tmp_fing")
fme.from_pydata([tuple(v) for v in fn], fe, [])
fob = bpy.data.objects.new("tmp_fing", fme)
bpy.context.scene.collection.objects.link(fob)
fsk = fob.modifiers.new("Skin", 'SKIN'); fsk.use_smooth_shade = True
for i, r in enumerate(fr):
    fme.skin_vertices[0].data[i].radius = r
for i in roots:
    fme.skin_vertices[0].data[i].use_root = True
fss = fob.modifiers.new("Sub", 'SUBSURF'); fss.levels = 1; fss.render_levels = 1
dg = bpy.context.evaluated_depsgraph_get()
fmesh = bpy.data.meshes.new_from_object(fob.evaluated_get(dg))
bpy.data.objects.remove(fob); bpy.data.meshes.remove(fme)
V0 = mesh_arrays(body); F0 = [tuple(p.vertices) for p in body.polygons]
V1 = mesh_arrays(fmesh); F1 = [tuple(i + len(V0) for i in p.vertices) for p in fmesh.polygons]
bpy.data.meshes.remove(fmesh)
V = np.vstack([V0, V1]); F = F0 + F1
names, Dm = bone_dists(V)
lab = np.array(names, dtype=object)[np.argmin(Dm, axis=1)]

# --- shaping -------------------------------------------------------------
sk_list = {b[0]: b for b in skeleton()}
for side, P in ((1, "Left"), (-1, "Right")):
    S, E, W, dh, n = arm_pts(side)
    nn = np.array(n)
    for i in np.where([l.startswith(P + "Hand") for l in lab])[0]:
        nm, h, t, _ = sk_list[lab[i]]
        d, tt = seg_dist(V[i:i + 1], h, t)
        Q = np.array(h) + tt[0] * (np.array(t) - np.array(h))
        off = V[i] - Q
        k = 0.5 if lab[i] == P + "Hand" else 0.85
        V[i] = Q + off - nn * (off @ nn) * (1 - k)
# bust / seat
x, y, z = V[:, 0], V[:, 1], V[:, 2]
torso = np.isin(lab, ["Hips", "Spine", "Spine1", "Spine2"])
bust = 0.016 * np.exp(-((np.abs(x) - 0.052) / 0.042) ** 2 - ((z - 1.03) / 0.045) ** 2) * (y < 0) * torso
V[:, 1] -= bust
seat = 0.012 * np.exp(-((np.abs(x) - 0.05) / 0.05) ** 2 - ((z - 0.77) / 0.05) ** 2) * (y > 0)
V[:, 1] += seat
# flat shoe soles
V[:, 2] = np.where(V[:, 2] < 0.004, 0.0, V[:, 2])

# --- materials per face --------------------------------------------------
C = np.array([V[list(f)].mean(axis=0) for f in F])
names_f, Dmf = bone_dists(C)
labf = np.array(names_f, dtype=object)[np.argmin(Dmf, axis=1)]
mi = np.zeros(len(F), dtype=np.int32)
MI = {k: i for i, k in enumerate(BODY_MATS)}
for i, (c, l) in enumerate(zip(C, labf)):
    m = "Skin"
    if l.endswith("Foot") or l.endswith("ToeBase") or (l.endswith("Leg") and c[2] < 0.118):
        m = "Shoes"
    elif l.endswith("UpLeg") or l.endswith("Leg") or (l in ("Hips", "Spine") and c[2] < 0.905):
        m = "Pants"
    elif l in ("Hips", "Spine", "Spine1", "Spine2") or l.endswith("Shoulder"):
        m = "Top" if c[2] < 1.15 else "SkinNeck"
    elif l == "Neck":
        m = "SkinNeck"
    elif l.endswith("Arm") and not l.endswith("ForeArm"):
        side = 1 if c[0] > 0 else -1
        S, E, W, dh, n = arm_pts(side)
        m = "Top" if (Vector(c) - S).dot((E - S).normalized()) < 0.48 * (E - S).length else "Skin"
    mi[i] = MI[m]

ob = mesh_obj("tmp_body", V, F, BODY_MATS, mi)
bm = bmesh.new(); bm.from_mesh(ob.data)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(ob.data); bm.free(); ob.data.update()
bpy.data.meshes.remove(body)


def ext(sel, axis):
    a = V[sel][:, axis]
    return round(float(a.max() - a.min()), 4) if len(a) else None


print(json.dumps(dict(
    verts=len(V), faces=len(F), tris=int(sum(len(f) - 2 for f in F)),
    waist_w=ext((np.abs(z - 0.905) < 0.02) & (np.abs(y) < 0.03) & (np.abs(x) < 0.2), 0), waist_target=0.194 * K,
    waist_d=ext((np.abs(z - 0.905) < 0.02) & (np.abs(x) < 0.03), 1), waist_d_target=0.142 * K,
    finger_tris=int(sum(len(f) - 2 for f in F1)),
    thigh_w=ext((np.abs(z - 0.57) < 0.02) & (np.abs(y) < 0.02) & (x > 0), 0), thigh_target=0.138 * K,
    height=round(float(V[:, 2].max()), 3), zmin=round(float(V[:, 2].min()), 3),
    mats={k: int((mi == i).sum()) for i, k in enumerate(BODY_MATS)})))
