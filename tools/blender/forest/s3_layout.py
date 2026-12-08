# Stage 3: lay the scene out by depth layer. Path starts at the world origin and runs along +Y (glTF: -Z).
# clear previous layout (keep layer roots + camera)
for L in LAYERS:
    col, root = layer(L)
    for ob in list(col.objects):
        if ob is not root and ob.type != 'CAMERA':
            bpy.data.objects.remove(ob, do_unlink=True)
for c in list(bpy.data.curves):
    if c.users == 0:
        bpy.data.curves.remove(c)

R = random.Random(2026)
M = {n: get_mat(n) for n in ("M_Forest", "M_ForestGlow", "M_Pond", "M_Sky", "M_FXCards", "M_LightBeam", "M_Moon", "M_Firefly", "M_Sparkle")}

def setmat(me, mat):
    if len(me.materials) == 0:
        me.materials.append(mat)
    else:
        me.materials[0] = mat

for k, me in LIB.items():
    if k.startswith("Stone"):
        setmat(me, M["M_ForestGlow"])
    elif k.startswith(("Bg", "Mist")):
        setmat(me, M["M_FXCards"])
    elif k == "Beam":
        setmat(me, M["M_LightBeam"])
    elif k == "Firefly":
        setmat(me, M["M_Firefly"])
    elif k == "Sparkle":
        setmat(me, M["M_Sparkle"])
    else:
        setmat(me, M["M_Forest"])

counter = {}
def nm(base):
    counter[base] = counter.get(base, 0) + 1
    return f"{base}_{counter[base]:02d}"

GLOW_TARGET = (2.0, 45.0)
def put_trunk(key, layer_name, x, y, s=1.0, extra_rot=0.0):
    rz = math.atan2(GLOW_TARGET[1] - y, GLOW_TARGET[0] - x) - math.radians(108) + extra_rot
    return place(nm("Trunk"), LIB[key], layer_name, (x, y, gh(x, y)), (0, 0, rz), (s, s, s))

def put_root(key, layer_name, x, y, ang, s=1.0):
    return place(nm("Root"), LIB[key], layer_name, (x, y, gh(x, y)), (0, 0, ang), (s, s, s))

def put(key, base, layer_name, x, y, s=1.0, rz=None, sz=None, dz=0.0):
    rz = R.uniform(0, 6.283) if rz is None else rz
    sc = (s, s, s if sz is None else sz)
    return place(nm(base), LIB[key], layer_name, (x, y, gh(x, y) + dz), (0, 0, rz), sc)

# ------------------------------------------------------------------ ground + pond
place("Ground", ground("Ground_Mesh"), "Midground", mat=None).data.materials.append(M["M_Forest"])
pm = pond_mesh("Pond_Mesh"); pm.materials.append(M["M_Pond"])
place("Pond_Surface", pm, "Midground", (POND[0], POND[1], 0.03))

# ------------------------------------------------------------------ FOREGROUND (dark silhouettes)
F = "Foreground"
put_trunk("TrunkD_Dark", F, -7.6, 7.0, 1.0)
put_trunk("TrunkB_Dark", F, 8.8, 8.5, 0.95, 0.8)
put_trunk("TrunkC_Dark", F, -11.5, 12.0, 1.1)
for x, y, a, k in ((-6.9, 6.6, 0.4, "RootB_Dark"), (-8.2, 6.2, 3.6, "RootA_Dark"), (-7.2, 7.8, 1.9, "RootA_Dark"),
                   (8.0, 8.2, 3.0, "RootA_Dark"), (9.4, 8.0, -0.6, "RootB_Dark")):
    put_root(k, F, x, y, a)
put("Mound_Blue", "Mound", F, -3.6, 3.4, 1.0, 0.3, None, dz=-0.1).scale = (2.6, 1.6, 0.9)
put("Mound_Lilac", "Mound", F, 4.6, 4.2, 1.0, 0.0).scale = (2.0, 1.4, 0.8)
for x, y in ((-2.4, 4.4), (-1.9, 5.6), (-4.2, 2.6), (3.2, 3.0)):
    put("Reeds", "Reeds", F, x, y, R.uniform(0.9, 1.2))
for x, y in ((-3.0, 2.0), (2.2, 2.2), (-1.4, 3.2), (3.9, 5.2), (-5.5, 4.5), (1.6, 6.0)):
    put("Grass", "Grass", F, x, y, R.uniform(0.8, 1.3))
put("StoneTall_Pink", "Stone", F, 3.4, 6.4, 0.9, 0.2)
put("StoneSquat_Pink", "Stone", F, 4.3, 5.7, 0.8)
put("StoneLean_Lilac", "Stone", F, 2.9, 7.2, 0.6, 2.6)
cf = canopy("Canopy_Front_Mesh", 40, 5, drip_len=(1.5, 5.5), gap=(2.5, 10), top=12); cf.materials.append(M["M_Forest"])
place("Canopy_Front", cf, F, (0.5, 8.0, 10.0))

# ------------------------------------------------------------------ MIDGROUND (purple / indigo)
Mg = "Midground"
for key, x, y, s in (("TrunkB_Purple", -4.2, 18.5, 1.0), ("TrunkA_Purple", -1.0, 21.5, 0.85), ("TrunkC_Purple", 8.5, 14.0, 1.1),
                     ("TrunkA_Purple", -10.0, 14.0, 1.0), ("TrunkC_Purple", 10.5, 19.5, 1.0), ("TrunkB_Purple", -8.5, 20.5, 0.9),
                     ("TrunkD_Purple", 12.5, 11.0, 0.8)):
    put_trunk(key, Mg, x, y, s)
for x, y, a, k in ((-3.6, 18.2, 2.9, "RootB"), (-4.6, 19.2, 0.6, "RootA"), (-1.2, 21.0, -0.4, "RootA"), (8.0, 13.6, 3.3, "RootA"),
                   (-9.6, 13.7, 0.4, "RootB"), (10.0, 19.3, 3.6, "RootA"), (12.0, 10.8, 3.1, "RootB")):
    put_root(k, Mg, x, y, a, 0.9)
pond_stones = (("StoneTall_Pink", -7.4, 11.6, 1.0), ("StoneSquat_Pink", -6.4, 10.6, 0.9), ("StoneLean_Pink", -8.0, 13.2, 0.8),
               ("StoneTall_Pink", 0.6, 16.5, 0.8), ("StoneSquat_Lilac", 1.5, 15.9, 0.7), ("StoneTall_Ice", 6.6, 12.6, 0.9),
               ("StoneSquat_Ice", -4.4, 16.9, 0.7), ("StoneLean_Lilac", 7.8, 16.8, 1.0), ("StoneSquat_Pink", 6.0, 17.6, 0.6))
for key, x, y, s in pond_stones:
    put(key, "Stone", Mg, x, y, s)
for key, x, y, sx, sy, sz in (("Mound_Lilac", 7.8, 14.5, 3.2, 2.2, 1.3), ("Mound_Blue", 10.5, 18.0, 3.0, 2.5, 1.5),
                              ("Mound_Blue", -9.5, 9.5, 2.8, 2.0, 1.1), ("Mound_Lilac", -6.0, 19.0, 2.6, 1.8, 1.0),
                              ("Mound_Lilac", 2.5, 19.5, 1.6, 1.2, 0.7)):
    put(key, "Mound", Mg, x, y, 1.0, R.uniform(-0.4, 0.4)).scale = (sx, sy, sz)
for x, y in ((-6.6, 10.0), (1.8, 11.4), (-4.8, 15.8), (-0.2, 9.9), (5.6, 11.0)):
    put("Reeds", "Reeds", Mg, x, y, R.uniform(0.9, 1.3))
for x, y in ((-7.5, 8.5), (6.5, 9.5), (-2.8, 17.0), (5.2, 16.0), (-6.0, 15.5), (2.0, 18.0), (8.8, 11.5), (-1.0, 8.6)):
    put("Grass", "Grass", Mg, x, y, R.uniform(0.7, 1.2))
lc = 0
while lc < 13:
    a, rr = R.uniform(0, 6.283), math.sqrt(R.uniform(0.05, 0.75))
    x = POND[0] + math.cos(a) * rr * POND[2] * 0.85; y = POND[1] + math.sin(a) * rr * POND[3] * 0.85
    place(nm("LilyPad"), LIB["Lily"], Mg, (x, y, 0.035), (0, 0, R.uniform(0, 6.283)), R.uniform(0.28, 0.6))
    lc += 1
cm = canopy("Canopy_Mid_Mesh", 56, 9, drip_len=(1.5, 5.0), gap=(4.0, 12), top=14); cm.materials.append(M["M_Forest"])
place("Canopy_Mid", cm, Mg, (0.0, 19.0, 14.0))

# ------------------------------------------------------------------ BACKGROUND (misty teal)
B = "Background"
for key, x, y, s in (("TrunkA_Teal", -7.0, 28.0, 0.9), ("TrunkC_Teal", -3.2, 31.0, 1.0), ("TrunkB_Teal", 13.0, 30.0, 0.9),
                     ("TrunkC_Teal", 12.0, 25.0, 1.0), ("TrunkA_Teal", -13.0, 26.0, 1.0), ("TrunkC_Teal", 15.0, 33.0, 1.0),
                     ("TrunkC_Teal", -11.0, 34.0, 0.9)):
    put_trunk(key, B, x, y, s)
for key, x, y, sx, sy, sz in (("Mound_Blue", 3.5, 27.0, 2.6, 2.0, 1.0), ("Mound_Blue", -6.0, 25.5, 2.4, 1.8, 0.9), ("Mound_Lilac", 9.5, 27.5, 2.2, 1.6, 0.9)):
    put(key, "Mound", B, x, y, 1.0, 0.0).scale = (sx, sy, sz)
for key, x, y, s in (("StoneSquat_Ice", 4.2, 25.6, 0.6), ("StoneTall_Ice", -2.4, 27.0, 0.7), ("StoneTall_Lilac", 6.5, 24.5, 0.6)):
    put(key, "Stone", B, x, y, s)
cb = canopy("Canopy_Back_Mesh", 80, 13, drip_len=(1.0, 3.5), gap=(5.0, 14), top=18); cb.materials.append(M["M_Forest"])
place("Canopy_Back", cb, B, (0.0, 30.0, 18.5))
for i, x in enumerate(range(-42, 43, 12)):
    if -6 < x < 12:
        continue  # keep the sky gap open
    key = "BgNear" if i % 2 == 0 else "BgNearFlip"
    place(nm("BG_TreesNear"), LIB[key], B, (x, 36.0, -1.0 + gh(x, 36)), (0, 0, 0), (12, 1, 24))
for i, x in enumerate(range(-49, 50, 10)):
    key = "BgFar" if i % 2 == 0 else "BgFarFlip"
    place(nm("BG_TreesFar"), LIB[key], B, (x, 44.0, -9.0 + gh(x, 44)), (0, 0, 0), (10, 1, 20))

# ------------------------------------------------------------------ SKY
sk = sky_arc("Sky_Backdrop_Mesh"); sk.materials.append(M["M_Sky"])
place("Sky_Backdrop", sk, "Sky", (0, 0, 0))
mo = crescent("Moon_Mesh"); mo.materials.append(M["M_Moon"])
place("Moon", mo, "Sky", (6.5, 56.0, 25.0), (0, math.radians(-25), 0), (2.4, 2.4, 2.4))

# ------------------------------------------------------------------ FX (animated in code)
X = "FX"
for x, y, w, tilt in ((-6.0, 22.0, 2.6, 10), (-1.8, 24.0, 2.0, 12), (6.0, 23.0, 2.4, 14), (10.5, 26.0, 2.0, 9)):
    place(nm("LightBeam"), LIB["Beam"], X, (x, y, 19.0), (0, math.radians(tilt), 0), (w, 1, 20))
for x, y, w, h in ((0.0, 23.0, 18, 4.0), (-9.0, 30.0, 16, 5.0), (9.0, 32.0, 16, 5.0), (-2.0, 16.5, 12, 2.2), (3.0, 38.0, 26, 7.0)):
    place(nm("Mist"), LIB["Mist"], X, (x, y, gh(x, y) - 0.3), (0, 0, 0), (w, 1, h))
for i in range(70):
    y = R.uniform(2.5, 30.0); x = R.uniform(-9, 9) + path_x(y) * 0.3
    o = place(f"Firefly_{i:03d}", LIB["Firefly"], X, (x, y, gh(x, y) + R.uniform(0.4, 4.5)))
    sv = R.uniform(0.6, 1.4); o.scale = (sv, sv, sv)
for i in range(40):
    y = R.uniform(6, 24); x = R.uniform(-10, 10)
    place(f"Sparkle_{i:03d}", LIB["Sparkle"], X, (x, y, gh(x, y) + R.uniform(0.8, 7.0)), (0, 0, R.uniform(0, 3)))
vine_spots = [(-3.2, 7.6, 9.8, 4.5), (-2.6, 7.9, 10.0, 2.8), (-6.8, 8.4, 9.5, 5.5), (3.8, 8.2, 9.6, 3.6), (4.6, 7.9, 9.9, 5.8),
              (7.6, 8.6, 9.4, 4.2), (-0.4, 18.6, 12.5, 3.2), (-5.2, 19.0, 12.0, 4.6), (6.5, 19.2, 12.8, 3.8), (9.5, 18.8, 11.5, 6.0),
              (-9.5, 18.5, 11.0, 5.2), (1.2, 8.3, 9.0, 2.0)]
for i, (x, y, z, L) in enumerate(vine_spots):
    key = "VineA" if i % 2 else "VineB"
    place(nm("Vine"), LIB[key], X, (x, y, z), (0, 0, R.uniform(-0.4, 0.4)), (1.0, 1.0, L))

# ------------------------------------------------------------------ camera path + main camera
C = "CameraPath"
ys = [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5]
for i, y in enumerate(ys):
    x = path_x(y)
    e = bpy.data.objects.new(f"CameraPath_{i:02d}", None)
    e.empty_display_type = 'SPHERE'; e.empty_display_size = 0.25
    col, root = layer(C); col.objects.link(e); e.parent = root
    e.location = (x, y, gh(x, y) + 1.6)
cu = bpy.data.curves.new("CameraPath_Curve", 'CURVE'); cu.dimensions = '3D'
sp = cu.splines.new('POLY'); sp.points.add(len(ys) - 1)
for i, y in enumerate(ys):
    x = path_x(y); sp.points[i].co = (x, y, gh(x, y) + 1.6, 1)
co = bpy.data.objects.new("CameraPath_Curve", cu); layer(C)[0].objects.link(co); co.parent = layer(C)[1]
co.hide_render = True

cam = bpy.data.objects.get("Camera_Main") or bpy.data.objects.get("Camera")
cam.name = "Camera_Main"; cam.data.name = "Camera_Main"
for c in list(cam.users_collection):
    c.objects.unlink(cam)
layer(C)[0].objects.link(cam); cam.parent = layer(C)[1]
cam.location = (0.6, -4.5, 4.0)
cam.rotation_euler = (math.radians(87), 0, math.radians(-2))
cam.data.lens = 24; cam.data.clip_end = 200
bpy.context.scene.camera = cam

tris = 0
for ob in bpy.context.scene.objects:
    if ob.type == 'MESH':
        ob.data.calc_loop_triangles(); tris += len(ob.data.loop_triangles)
print("objects", len(bpy.context.scene.objects), "triangles", tris)
