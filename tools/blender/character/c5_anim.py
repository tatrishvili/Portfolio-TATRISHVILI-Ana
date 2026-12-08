# Stage 5: six actions (Idle, Wave, Walk, Sit, Celebrate, LookAround), authored as rotations in armature space.
rig = bpy.data.objects["Girl_Rig"]
arm = rig.data
BONES = [b.name for b in arm.bones]
PARENT = {b.name: (b.parent.name if b.parent else None) for b in arm.bones}
REST = {b.name: b.matrix_local.to_quaternion() for b in arm.bones}
DIR = {b.name: (b.tail_local - b.head_local).normalized() for b in arm.bones}
HIPS3 = arm.bones["Hips"].matrix_local.to_3x3().normalized()
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
PALM = {1: arm_pts(1)[4], -1: arm_pts(-1)[4]}
SIDES = ((1, "Left"), (-1, "Right"))


def Q(axis, deg):
    return Quaternion(Vector(axis).normalized(), D(deg))


def ease(t):
    t = min(max(t, 0.0), 1.0)
    return t * t * (3 - 2 * t)


def keys(f, pts):
    """piecewise smooth interpolation through [(frame, value), ...]"""
    if f <= pts[0][0]:
        return pts[0][1]
    for (f0, v0), (f1, v1) in zip(pts, pts[1:]):
        if f <= f1:
            return v0 + (v1 - v0) * ease((f - f0) / (f1 - f0))
    return pts[-1][1]


class Pose:
    def __init__(self):
        self.abs = {}
        self.loc = Vector()

    def get(self, n):
        if n in self.abs:
            return self.abs[n]
        p = PARENT[n]
        return self.get(p) if p else Quaternion()

    def rel(self, n, *qs):
        q = self.get(PARENT[n]) if PARENT[n] else Quaternion()
        for r in qs:
            q = q @ r
        self.abs[n] = q

    def set(self, n, q):
        self.abs[n] = q


def curl_hand(P, side, base, amt=1.0, thumb=1.0, spread=0.0):
    pre = "Left" if side > 0 else "Right"
    n = PALM[side]
    for fn in ("Index", "Middle", "Ring", "Pinky", "Thumb"):
        for k in (1, 2, 3):
            b = pre + "Hand" + fn + str(k)
            ax = DIR[b].cross(n)
            ang = (base[k - 1] * (thumb if fn == "Thumb" else 1.0)) * amt
            qs = [Q(ax, ang)]
            if k == 1 and spread and fn != "Thumb":
                sp = {"Index": -1, "Middle": -0.3, "Ring": 0.4, "Pinky": 1}[fn] * spread
                qs.append(Q(n, sp))
            P.rel(b, *qs)


def relaxed_arms(P, breath=0.0, down=22.0, fwd=-4.0, elbow=-12.0):
    for s, pre in SIDES:
        P.rel(pre + "Shoulder", Q(Y, -s * 1.5 * breath))
        P.rel(pre + "Arm", Q(Y, s * down), Q(X, fwd))
        P.rel(pre + "ForeArm", Q(X, elbow))
        P.rel(pre + "Hand", Q(X, -4))
        curl_hand(P, s, (10, 14, 10), thumb=0.6)


# ---------------------------------------------------------------- actions
def idle(f, T=120):
    P = Pose()
    ph = 2 * math.pi * f / T
    br, sw = math.sin(2 * ph), math.sin(ph)
    P.loc = Vector((0.008 * sw, 0, 0.002 * br))
    P.rel("Hips", Q(Y, 1.2 * sw))
    P.rel("Spine", Q(Y, -0.9 * sw))
    P.rel("Spine1", Q(X, -1.2 * br))
    P.rel("Spine2", Q(X, -1.0 * br))
    P.rel("Neck", Q(X, 0.8 * br))
    P.rel("Head", Q(Y, 3.0 - 1.2 * sw), Q(Z, 2.5 * math.sin(ph + 0.6)))
    relaxed_arms(P, br)
    return P


TW = {}


def wave_q(s, raise_deg, nm):
    return Q(Y, -s * raise_deg) @ Q(DIR[nm], TW[nm])


def wave(f, T=60):
    P = Pose()
    ph = 2 * math.pi * f / T
    br = math.sin(ph)
    P.loc = Vector((0.006, 0, 0.004 * math.sin(2 * ph)))
    P.rel("Hips", Q(Y, 1.5))
    P.rel("Spine", Q(Y, -1.0))
    P.rel("Spine1", Q(X, -1.0 * br), Q(Y, 2.0))
    P.rel("Spine2", Q(X, -1.0 * br), Q(Y, 1.5))
    P.rel("Head", Q(Y, -6.0), Q(Z, -4.0), Q(X, 2.0 * math.sin(2 * ph)))
    # left arm relaxed
    P.rel("LeftShoulder", Q(Y, -1.0 * br))
    P.rel("LeftArm", Q(Y, 20), Q(X, -6))
    P.rel("LeftForeArm", Q(X, -16))
    curl_hand(P, 1, (10, 14, 10), thumb=0.6)
    # right arm up, forearm waving side to side, palm toward the viewer
    w = math.sin(2 * ph * 2)
    P.rel("RightShoulder", Q(Y, -6))
    P.set("RightArm", wave_q(-1, 95, "RightArm"))
    P.set("RightForeArm", wave_q(-1, 140 + 22 * w, "RightForeArm"))
    P.set("RightHand", wave_q(-1, 140 + 22 * w + 10 * math.sin(2 * ph * 2 - 0.8), "RightHand"))
    curl_hand(P, -1, (-8, -18, -26), thumb=0.5, spread=7)
    return P


def walk(f, T=32):
    P = Pose()
    ph = 2 * math.pi * f / T
    P.loc = Vector((0.0, 0.0, -0.028 - 0.018 * math.cos(2 * ph)))
    P.rel("Hips", Q(Z, -5 * math.cos(ph)), Q(Y, 2.5 * math.sin(ph)))
    P.rel("Spine", Q(X, -4), Q(Z, 3 * math.cos(ph)))
    P.rel("Spine1", Q(Z, 2 * math.cos(ph)))
    P.rel("Spine2", Q(X, -1.5 * math.cos(2 * ph)))
    P.rel("Neck", Q(X, 2))
    P.rel("Head", Q(X, 2.5 * math.cos(2 * ph)), Q(Y, -2 * math.sin(ph)))
    for s, pre in SIDES:
        p = ph if s > 0 else ph + math.pi
        th = -22 * math.cos(p)
        swing = max(0.0, -math.sin(p))
        stance = max(0.0, math.sin(p))
        knee = 52 * swing ** 1.2 + 10 * stance
        P.rel(pre + "UpLeg", Q(X, th))
        P.rel(pre + "Leg", Q(X, knee))
        P.rel(pre + "Foot", Q(X, -(th + knee) + 18 * swing))
        P.rel(pre + "ToeBase", Q(X, -10 * swing))
        P.rel(pre + "Shoulder", Q(Y, -s * 1.5 * math.cos(2 * ph)))
        P.rel(pre + "Arm", Q(Y, s * 20), Q(X, 18 * math.cos(p)))
        P.rel(pre + "ForeArm", Q(X, -14 - 12 * max(0.0, -math.cos(p))))
        P.rel(pre + "Hand", Q(X, -6))
        curl_hand(P, s, (12, 16, 12), thumb=0.6)
    return P


def sit(f, T=48):
    P = Pose()
    t = ease(f / 26.0)
    settle = math.sin(math.pi * min(max((f - 18) / 14.0, 0), 1)) * 0.012
    P.loc = Vector((0, 0.015 * t, -0.338 * t + settle))
    P.rel("Hips", Q(X, 4 * t))
    P.rel("Spine", Q(X, -6 * t))
    P.rel("Spine1", Q(X, -3 * t))
    P.rel("Spine2", Q(X, 2 * t))
    P.rel("Head", Q(X, 4 * t), Q(Y, 5 * t))
    for s, pre in SIDES:
        P.rel(pre + "UpLeg", Q(X, -88 * t), Q(Z, -s * 4 * t))
        P.rel(pre + "Leg", Q(X, 90 * t))
        P.rel(pre + "Foot", Q(X, -2 * t))
        P.rel(pre + "Arm", Q(Y, s * 34 * t), Q(X, -28 * t))
        P.rel(pre + "ForeArm", Q(X, -32 * t), Q(Y, s * 8 * t))
        P.rel(pre + "Hand", Q(X, 12 * t))
        curl_hand(P, s, (12, 16, 12), thumb=0.6)
    return P


def celebrate(f, T=40):
    P = Pose()
    c = keys(f, [(0, 0), (7, 1), (11, 0), (21, 0), (24, 0.75), (32, 0), (40, 0)])
    h = keys(f, [(0, 0), (9, 0), (15, 0.22), (21, 0), (40, 0)])
    a = keys(f, [(0, 0), (7, -0.35), (12, 1), (31, 1), (40, 0)])
    tuck = h / 0.22
    wig = math.sin(2 * math.pi * f / 7) * min(1.0, max(a, 0)) * (1 if 12 <= f <= 31 else 0)
    P.loc = Vector((0, 0.01 * c, -0.10 * c + h))
    P.rel("Hips", Q(X, 6 * c))
    P.rel("Spine", Q(X, -14 * c + 3 * tuck))
    P.rel("Spine1", Q(X, -4 * c + 4 * tuck))
    P.rel("Spine2", Q(X, 4 * tuck))
    P.rel("Head", Q(X, 10 * c - 10 * tuck), Q(Y, 5 * wig))
    for s, pre in SIDES:
        P.rel(pre + "UpLeg", Q(X, -42 * c - 22 * tuck), Q(Z, -s * 3 * tuck))
        P.rel(pre + "Leg", Q(X, 78 * c + 40 * tuck))
        P.rel(pre + "Foot", Q(X, -36 * c - 10 * tuck))
        if a >= 0:
            P.rel(pre + "Arm", Q(Y, -s * 128 * a), Q(X, -8 * a))
            P.rel(pre + "ForeArm", Q(Y, -s * (10 + 12 * wig) * a))
        else:
            P.rel(pre + "Arm", Q(Y, s * 25 * (-a)), Q(X, 45 * (-a)))
            P.rel(pre + "ForeArm", Q(X, -10 * (-a)))
        P.rel(pre + "Hand", Q(Y, -s * 10 * wig))
        curl_hand(P, s, (12, 16, 12), amt=1 - max(a, 0), thumb=0.6, spread=8 * max(a, 0))
    return P


def look(f, T=120):
    P = Pose()
    yaw = keys(f, [(0, 0), (18, 32), (44, 32), (66, -30), (92, -30), (114, 0), (120, 0)])
    eye = keys(f + 7, [(0, 0), (18, 32), (44, 32), (66, -30), (92, -30), (114, 0), (127, 0)])
    tilt = keys(f, [(0, 0), (18, 5), (44, 3), (66, -4), (92, -5), (114, 0), (120, 0)])
    ph = 2 * math.pi * f / T
    br = math.sin(2 * ph)
    P.rel("Spine1", Q(X, -1.0 * br), Q(Z, 0.10 * yaw))
    P.rel("Spine2", Q(X, -1.0 * br), Q(Z, 0.12 * yaw))
    P.rel("Neck", Q(Z, 0.30 * yaw))
    P.set("Head", P.get("Spine2") @ Q(Z, 0.82 * yaw) @ Q(Y, tilt) @ Q(X, -3 + 2 * abs(yaw) / 32))
    er = max(-22.0, min(22.0, 0.9 * (eye - 0.82 * yaw - 0.22 * yaw) + 0.25 * yaw))
    for s, pre in SIDES:
        P.rel(pre + "Eye", Q(Z, er), Q(X, -3 * abs(yaw) / 32))
    relaxed_arms(P, br)
    return P


ACTIONS = [("Idle", idle, 120, True), ("Wave", wave, 60, True), ("Walk", walk, 32, True),
           ("Sit", sit, 48, False), ("Jump", celebrate, 40, False), ("LookAround", look, 120, True)]

# palm-forward twist for the wave (search the twist that turns the palm toward -Y)
for nm in ("RightArm", "RightForeArm", "RightHand"):
    TW[nm] = 0.0
best = min(range(-180, 181, 5), key=lambda tw: (Q(Y, 140) @ Q(DIR["RightHand"], tw) @ PALM[-1]).y)
for nm in ("RightArm", "RightForeArm", "RightHand"):
    TW[nm] = float(best)

rig.animation_data_create()
for pb in rig.pose.bones:
    pb.rotation_mode = 'QUATERNION'
for old in [a for a in bpy.data.actions if a.name in [n for n, *_ in ACTIONS]]:
    bpy.data.actions.remove(old)
info = {"twist": best}
for name, fn, T, loop in ACTIONS:
    act = bpy.data.actions.new(name)
    act.use_fake_user = True
    rig.animation_data.action = act
    prev = {}
    step = 1 if T <= 48 else 2
    for f in list(range(0, T, step)) + [T]:
        P = fn(f, T) if loop else fn(f)
        for n in BONES:
            p = PARENT[n]
            qp = P.get(p) if p else Quaternion()
            q = P.get(n)
            local = REST[n].inverted() @ qp.inverted() @ q @ REST[n]
            if n in prev and prev[n].dot(local) < 0:
                local.negate()
            prev[n] = local
            pb = rig.pose.bones[n]
            pb.rotation_quaternion = local
            pb.keyframe_insert("rotation_quaternion", frame=f, group=n)
        hb = rig.pose.bones["Hips"]
        hb.location = HIPS3.inverted() @ P.loc
        hb.keyframe_insert("location", frame=f, group="Hips")
    act.use_frame_range = True
    act.frame_start, act.frame_end = 0, T
    act.use_cyclic = loop
    info[name] = T
rig.animation_data.action = None
for pb in rig.pose.bones:
    pb.location = (0, 0, 0)
    pb.rotation_quaternion = (1, 0, 0, 0)
print(json.dumps(info))
