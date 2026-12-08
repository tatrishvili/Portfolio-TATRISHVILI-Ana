# Shared helpers for the character build, prepended to every stage script.
import bpy, bmesh, math, os, json
import numpy as np
from mathutils import Vector, Matrix, Quaternion, Euler
from mathutils.bvhtree import BVHTree

DOCS = r"C:\Users\etudiant\Documents"
OUT = os.path.join(DOCS, "PortfolioAna_character")
BLEND = os.path.join(DOCS, "PortfolioAna_character.blend")
os.makedirs(OUT, exist_ok=True)
D = math.radians


def sst(a, b, x):
    t = min(max((x - a) / (b - a), 0.0), 1.0)
    return t * t * (3 - 2 * t)


def hexc(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)])


def srgb2lin(c):
    c = np.asarray(c, float)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def lin4(h):
    c = srgb2lin(hexc(h))
    return (float(c[0]), float(c[1]), float(c[2]), 1.0)


# ---------------------------------------------------------------- materials
# key: (base, toon shade)
MAT_DEF = {
    "Skin": ("#F0A096", "#E07B72"), "SkinNeck": ("#E07B72", "#CC6A63"),
    "Top": ("#FFE66D", "#E0D46A"), "Pants": ("#0F3075", "#0A2257"),
    "Shoes": ("#F4F8FF", "#C9D3E6"), "Lips": ("#EC7A80", "#D2606B"),
    "Mouth": ("#5A1F33", "#4A1828"), "Brow": ("#1E1B4B", "#1E1B4B"),
    "Lash": ("#0B0A14", "#0B0A14"), "SkinLine": ("#D07A70", "#D07A70"),
    "Hair": ("#2A2156", "#16152E"),
    "EyeWhite": ("#F5F5F5", "#DAD6E8"), "Pupil": ("#060608", "#060608"),
    "IrisA": ("#6B3FA0", "#5A3388"), "IrisB": ("#8E5BC8", "#7546A8"),
    "Highlight": ("#FFFFFF", "#FFFFFF"),
    "Tablet": ("#C08CC0", "#A070A6"), "TabletScreen": ("#E6CDEE", "#CDB0DA"),
    "Outline": ("#17132F", "#17132F"),
}
BODY_MATS = ["Skin", "SkinNeck", "Top", "Pants", "Shoes", "Lips", "Mouth", "Brow", "Lash", "SkinLine", "Outline"]
HAIR_MATS = ["Hair", "Outline"]
EYE_MATS = ["EyeWhite", "Pupil", "IrisA", "IrisB", "Highlight"]
TABLET_MATS = ["Tablet", "TabletScreen", "Outline"]


def get_mat(key):
    name = "M_Girl_" + key
    m = bpy.data.materials.get(name)
    if m is not None:
        return m
    base, shade = MAT_DEF[key]
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    nt = m.node_tree
    nt.nodes.clear()
    N, L = nt.nodes, nt.links
    out = N.new("ShaderNodeOutputMaterial"); out.location = (600, 0)
    bsdf = N.new("ShaderNodeBsdfPrincipled"); bsdf.name = "PBR"; bsdf.location = (200, 250)
    bsdf.inputs["Base Color"].default_value = lin4(base)
    bsdf.inputs["Roughness"].default_value = 1.0
    bsdf.inputs["Metallic"].default_value = 0.0
    for nm in ("Specular IOR Level", "Specular"):
        if nm in bsdf.inputs:
            bsdf.inputs[nm].default_value = 0.0
    # toon branch (render only): diffuse -> shader to rgb -> ramp -> mix(shade, base) -> emission
    em = N.new("ShaderNodeEmission"); em.name = "TOON"; em.location = (400, -200)
    if key in ("Outline", "Lash", "Pupil", "Highlight", "Brow"):
        em.inputs["Color"].default_value = lin4(base)
        if key == "Highlight":
            bsdf.inputs["Emission Color"].default_value = lin4(base)
            bsdf.inputs["Emission Strength"].default_value = 1.0
    else:
        dif = N.new("ShaderNodeBsdfDiffuse"); dif.location = (-400, -200)
        s2r = N.new("ShaderNodeShaderToRGB"); s2r.location = (-220, -200)
        ramp = N.new("ShaderNodeValToRGB"); ramp.location = (-60, -200)
        ramp.color_ramp.elements[0].position = 0.20
        ramp.color_ramp.elements[1].position = 0.28
        mix = N.new("ShaderNodeMix"); mix.data_type = 'RGBA'; mix.location = (220, -200)
        L.new(dif.outputs[0], s2r.inputs[0])
        L.new(s2r.outputs["Color"], ramp.inputs["Fac"])
        L.new(ramp.outputs["Color"], mix.inputs["Factor"])
        mix.inputs[6].default_value = lin4(shade)   # A
        mix.inputs[7].default_value = lin4(base)    # B
        L.new(mix.outputs[2], em.inputs["Color"])
        if key == "Hair":
            vc = N.new("ShaderNodeVertexColor"); vc.layer_name = "Color"; vc.location = (-400, 250)
            L.new(vc.outputs["Color"], bsdf.inputs["Base Color"])
            mul = N.new("ShaderNodeMix"); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'
            mul.location = (0, -420); mul.inputs[0].default_value = 1.0
            mul.inputs[7].default_value = (0.62, 0.6, 0.7, 1)
            L.new(vc.outputs["Color"], mul.inputs[6])
            L.new(mul.outputs[2], mix.inputs[6])
            L.new(vc.outputs["Color"], mix.inputs[7])
    if key == "Outline":
        m.use_backface_culling = True
        L.new(em.outputs[0], out.inputs["Surface"])
    else:
        L.new(bsdf.outputs[0], out.inputs["Surface"])
    m.diffuse_color = lin4(base)
    m["toon"] = 1
    return m


def set_shading(mode):
    """mode 'toon' (Blender renders) or 'pbr' (glTF export)."""
    for m in bpy.data.materials:
        if not m.name.startswith("M_Girl_") or m.name == "M_Girl_Outline":
            continue
        nt = m.node_tree
        out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
        src = nt.nodes["TOON" if mode == "toon" else "PBR"]
        nt.links.new(src.outputs[0], out.inputs["Surface"])


def mesh_obj(name, verts, faces, mats, mat_idx=None, coll="Girl", smooth=True):
    old = bpy.data.objects.get(name)
    if old is not None:
        bpy.data.objects.remove(old)
    oldm = bpy.data.meshes.get(name)
    if oldm is not None:
        bpy.data.meshes.remove(oldm)
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(map(float, v)) for v in verts], [], [tuple(int(i) for i in f) for f in faces])
    me.validate()
    for k in mats:
        me.materials.append(get_mat(k))
    if mat_idx is not None:
        me.polygons.foreach_set("material_index", np.asarray(mat_idx, dtype=np.int32))
    me.polygons.foreach_set("use_smooth", np.full(len(me.polygons), smooth, dtype=bool))
    me.update()
    ob = bpy.data.objects.new(name, me)
    col = bpy.data.collections.get(coll)
    if col is None:
        col = bpy.data.collections.new(coll)
        bpy.context.scene.collection.children.link(col)
    col.objects.link(ob)
    return ob


def mesh_arrays(me):
    V = np.empty(len(me.vertices) * 3); me.vertices.foreach_get("co", V)
    return V.reshape(-1, 3)


# ---------------------------------------------------------------- head (analytic superellipsoid)
HC = Vector((0.0, 0.0, 1.40))
HA, HB, HZ, HN = 0.154, 0.150, 0.180, 2.9


def jaw_s(z):
    return sst(1.28, 1.215, z)


def head_F(x, y, z):
    s = jaw_s(z)
    ax = HA * (1 - 0.09 * s)
    by = HB * (1 - 0.04 * s)
    return abs(x / ax) ** HN + abs((y - HC.y) / by) ** HN + abs((z - HC.z) / HZ) ** HN - 1


def head_radius(u):
    lo, hi = 0.0, 0.45
    for _ in range(36):
        m = (lo + hi) / 2
        p = HC + u * m
        if head_F(p.x, p.y, p.z) < 0:
            lo = m
        else:
            hi = m
    return lo


def nose_bump(x, z):
    return 0.010 * math.exp(-(x / 0.018) ** 2 - ((z - 1.365) / 0.024) ** 2)


def head_front_y(x, z):
    """y of the front face surface at (x, z) (the face looks toward -Y)."""
    lo, hi = 0.0, 0.45
    for _ in range(36):
        m = (lo + hi) / 2
        if head_F(x, HC.y - m, z) < 0:
            lo = m
        else:
            hi = m
    return HC.y - lo - nose_bump(x, z)


EYE_R = 0.047      # big drawing-style eyes ...
EYE_K = 0.60       # ... flattened front-to-back so they don't bulge out of the face
EYE_X = 0.067
EYE_Z = 1.384
EYE_YAW = 8.0      # each eye turned slightly outward to follow the face curve
EYE_DEPTH = 0.45   # centre sits this fraction of the (flattened) depth radius behind the face


def eye_rot(side):
    return Matrix.Rotation(D(side * EYE_YAW), 3, 'Z')


def eye_fwd(side):
    return eye_rot(side) @ Vector((0, -1, 0))


def eye_center(side):
    x = EYE_X * side
    surf = Vector((x, head_front_y(x, EYE_Z), EYE_Z))
    return surf - eye_fwd(side) * (EYE_DEPTH * EYE_R * EYE_K)


def eye_map(side, local):
    """eye-local point (unit-sphere style, -Y forward) -> world, with flattening and outward yaw"""
    l = Vector(local); l.y *= EYE_K
    return eye_center(side) + eye_rot(side) @ l


# ---------------------------------------------------------------- skeleton (Mixamo names, A-pose)
ARM_A = D(45)


def arm_pts(side):
    d = Vector((math.sin(ARM_A) * side, 0, -math.cos(ARM_A)))
    S = Vector((0.16 * side, 0.0, 1.13))
    E = S + 0.25 * d + Vector((0, 0.012, 0))
    W = E + 0.22 * d + Vector((0, -0.016, 0))
    dh = (W - E).normalized()
    n = Vector((-math.cos(ARM_A) * side, 0, -math.sin(ARM_A)))   # palm normal (toward body)
    n = (n - dh * n.dot(dh)).normalized()
    return S, E, W, dh, n


FINGERS = [("Index", -0.027, (0.031, 0.023, 0.019)), ("Middle", -0.009, (0.035, 0.025, 0.020)),
           ("Ring", 0.009, (0.032, 0.023, 0.019)), ("Pinky", 0.026, (0.025, 0.019, 0.016))]


def hand_pts(side):
    S, E, W, dh, n = arm_pts(side)
    Y = Vector((0, 1, 0))
    out = {}
    for nm, yo, lens in FINGERS:
        K = W + 0.082 * dh + Y * yo - n * 0.002
        pts = [K]
        spread = Y * (yo * 2.2)
        for k, (ln, curl) in enumerate(zip(lens, (D(6), D(20), D(32)))):
            dk = (dh * math.cos(curl) + n * math.sin(curl) + spread).normalized()
            pts.append(pts[-1] + dk * ln)
        out[nm] = pts
    T0 = W + 0.022 * dh + Y * (-0.020) + n * 0.012
    dt = (dh * 0.55 + Vector((0, -0.75, 0)) + n * 0.30).normalized()
    pts = [T0]
    for ln, curl in zip((0.028, 0.022, 0.018), (D(0), D(14), D(26))):
        dk = (dt * math.cos(curl) + n * math.sin(curl)).normalized()
        pts.append(pts[-1] + dk * ln)
    out["Thumb"] = pts
    return out


def leg_pts(side):
    Hj = Vector((0.085 * side, 0.0, 0.74))
    K = Vector((0.083 * side, -0.008, 0.40))
    An = Vector((0.080 * side, 0.010, 0.085))
    Ball = Vector((0.080 * side, -0.075, 0.030))
    Toe = Vector((0.080 * side, -0.125, 0.030))
    return Hj, K, An, Ball, Toe


def skeleton():
    """list of (name, head, tail, parent)"""
    B = []

    def add(n, h, t, p):
        B.append((n, Vector(h), Vector(t), p))
    add("Hips", (0, 0, 0.80), (0, 0, 0.88), None)
    add("Spine", (0, 0, 0.88), (0, 0, 0.97), "Hips")
    add("Spine1", (0, 0, 0.97), (0, 0, 1.06), "Spine")
    add("Spine2", (0, 0, 1.06), (0, 0, 1.16), "Spine1")
    add("Neck", (0, 0, 1.16), (0, 0, 1.26), "Spine2")
    add("Head", (0, 0, 1.26), (0, 0, 1.50), "Neck")
    add("HeadTop_End", (0, 0, 1.50), (0, 0, 1.60), "Head")
    for side, P in ((1, "Left"), (-1, "Right")):
        c = eye_center(side)
        add(P + "Eye", c, c + eye_fwd(side) * 0.03, "Head")
        S, E, W, dh, n = arm_pts(side)
        add(P + "Shoulder", (0.03 * side, 0.0, 1.12), S, "Spine2")
        add(P + "Arm", S, E, P + "Shoulder")
        add(P + "ForeArm", E, W, P + "Arm")
        hp = hand_pts(side)
        add(P + "Hand", W, hp["Middle"][0], P + "ForeArm")
        for nm in ("Thumb", "Index", "Middle", "Ring", "Pinky"):
            pts = hp[nm]
            for k in range(3):
                add(P + "Hand" + nm + str(k + 1), pts[k], pts[k + 1],
                    P + "Hand" if k == 0 else P + "Hand" + nm + str(k))
        Hj, K, An, Ball, Toe = leg_pts(side)
        add(P + "UpLeg", Hj, K, "Hips")
        add(P + "Leg", K, An, P + "UpLeg")
        add(P + "Foot", An, Ball, P + "Leg")
        add(P + "ToeBase", Ball, Toe, P + "Foot")
    return B


NON_BODY_BONES = {"Head", "HeadTop_End", "LeftEye", "RightEye"}


def seg_dist(P, A, B):
    A = np.asarray(A, float); B = np.asarray(B, float)
    AB = B - A
    t = np.clip(((P - A) @ AB) / max(AB @ AB, 1e-12), 0, 1)
    Q = A + t[:, None] * AB
    return np.linalg.norm(P - Q, axis=1), t


def bone_dists(P, bones=None):
    """distance of every point to every body bone segment (side-masked). returns names, (N, nb)"""
    sk = [b for b in skeleton() if b[0] not in NON_BODY_BONES] if bones is None else bones
    names = [b[0] for b in sk]
    Dm = np.empty((len(P), len(sk)))
    for j, (nm, h, t, p) in enumerate(sk):
        d, _ = seg_dist(P, h, t)
        if nm.startswith("Left"):
            d = np.where(P[:, 0] < -0.015, 1e3, d)
        elif nm.startswith("Right"):
            d = np.where(P[:, 0] > 0.015, 1e3, d)
        Dm[:, j] = d
    return names, Dm
