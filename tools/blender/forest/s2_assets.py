# Stage 2: reusable low-poly meshes (instanced by linked duplicates). Blender Z-up, metres.
TAU = 2 * math.pi

def sst(a, b, x):
    t = min(max((x - a) / (b - a), 0.0), 1.0)
    return t * t * (3 - 2 * t)

PATH = [(0, 0), (0.5, 4), (2.4, 8), (4.2, 12.5), (3.2, 17), (0.5, 21), (-0.8, 26), (0, 32), (0, 40)]

def path_x(y):
    if y <= PATH[0][1]:
        return PATH[0][0]
    for (x0, y0), (x1, y1) in zip(PATH, PATH[1:]):
        if y <= y1:
            t = (y - y0) / (y1 - y0)
            return x0 + (x1 - x0) * t
    return PATH[-1][0]

POND = (-2.0, 13.0, 4.6, 3.1)

def pond_d(x, y):
    return math.sqrt(((x - POND[0]) / POND[2]) ** 2 + ((y - POND[1]) / POND[3]) ** 2)

def gh(x, y):
    h = 0.25 * math.sin(x * 0.35 + 1) * math.sin(y * 0.27) + 0.15 * math.sin(x * 0.9 + y * 0.5)
    h += 1.8 * sst(9, 24, abs(x)) + 2.0 * sst(32, 60, y) + 0.8 * sst(-2, -10, y)
    d = pond_d(x, y)
    h *= sst(0.95, 1.8, d)
    if d < 1:
        h -= 0.45 * (1 - d * d)
    if -3 < y < 42:
        h *= sst(0.6, 2.8, abs(x - path_x(y)))
    return h

# ---------------------------------------------------------------- trunks / roots
def trunk(name, tile, H, r0, r1, bendx, bendy, seed, sides=12, rings=16, flare=1.4):
    r = random.Random(seed)
    ph1, ph2 = r.uniform(0, 6), r.uniform(0, 6)
    verts, uvs, faces = [], [], []
    for i in range(rings + 1):
        t = i / rings
        z = -0.6 + H * t
        cx = bendx * (math.sin(t * math.pi * 0.9 + ph1) - math.sin(ph1))
        cy = bendy * (math.sin(t * math.pi * 1.3 + ph2) - math.sin(ph2))
        rad = r0 + (r1 - r0) * t ** 0.7
        for j in range(sides + 1):
            th = TAU * j / sides
            lob = 1 + flare * (1 - t) ** 7 * (0.75 + 0.35 * math.sin(4 * th + seed))
            rr = rad * lob * (1 + 0.04 * math.sin(3 * th + t * 9))
            verts.append((cx + rr * math.cos(th), cy + rr * math.sin(th), z))
            uvs.append((j / sides, t))
    w = sides + 1
    for i in range(rings):
        for j in range(sides):
            a = i * w + j
            faces.append((a, a + 1, a + w + 1, a + w))
    return build_mesh(name, verts, faces, uvs, tile)

def frame(tan):
    up = Vector((0, 0, 1)) if abs(tan.z) < 0.9 else Vector((1, 0, 0))
    n = tan.cross(up).normalized()
    b = tan.cross(n).normalized()
    return n, b

def tube(name, tile, pts, radii, sides=8):
    verts, uvs, faces = [], [], []
    m = len(pts)
    for i, (p, rad) in enumerate(zip(pts, radii)):
        p = Vector(p)
        tan = (Vector(pts[min(i + 1, m - 1)]) - Vector(pts[max(i - 1, 0)])).normalized()
        n, b = frame(tan)
        for j in range(sides + 1):
            th = TAU * j / sides
            verts.append(tuple(p + rad * (math.cos(th) * n + math.sin(th) * b)))
            uvs.append((j / sides, i / (m - 1)))
    w = sides + 1
    for i in range(m - 1):
        for j in range(sides):
            a = i * w + j
            faces.append((a, a + w, a + w + 1, a + 1))
    return build_mesh(name, verts, faces, uvs, tile)

def root(name, tile, L, r0, curl, seed):
    pts, radii = [], []
    for i in range(13):
        t = i / 12
        x = L * t
        y = curl * math.sin(t * math.pi * 1.2) * L * 0.25
        z = 1.3 * (1 - t) ** 1.6 + 0.35 * math.sin(t * math.pi) - 0.35 * t
        pts.append((x, y, z)); radii.append(r0 * (1 - t) ** 0.9 + 0.04)
    return tube(name, tile, pts, radii)

# ---------------------------------------------------------------- stones / mounds
def gumdrop(name, tile, h, w, lean, seed, sides=16, rings=10, pointy=2.2):
    r = random.Random(seed)
    ph = r.uniform(0, 6)
    verts, uvs, faces = [], [], []
    for i in range(rings):
        t = i / rings
        z = -0.15 + (h + 0.15) * t
        rad = w * math.sqrt(max(1 - t ** pointy, 0)) * (1 + 0.1 * (1 - t))
        ox = lean * t * t
        for j in range(sides + 1):
            th = TAU * j / sides
            rr = rad * (1 + 0.06 * math.sin(3 * th + ph) * math.sin(math.pi * t))
            verts.append((ox + rr * math.cos(th), rr * math.sin(th), z))
            uvs.append((j / sides, t))
    top = len(verts)
    verts.append((lean, 0, h)); uvs.append((0.5, 1.0))
    wv = sides + 1
    for i in range(rings - 1):
        for j in range(sides):
            a = i * wv + j
            faces.append((a, a + 1, a + wv + 1, a + wv))
    base = (rings - 1) * wv
    for j in range(sides):
        faces.append((base + j, base + j + 1, top))
    return build_mesh(name, verts, faces, uvs, tile)

def mound(name, tile, rx, ry, h, seed):
    return gumdrop(name, tile, h, 1.0, 0.0, seed, sides=20, rings=7, pointy=2.0)

# ---------------------------------------------------------------- canopy curtain
def canopy(name, W, seed, drip_len=(1.5, 5.5), gap=None, rows=5, step=0.25, top=14.0):
    r = random.Random(seed)
    drips = []
    x = -W / 2
    while x < W / 2:
        wdt = r.uniform(0.35, 1.3)
        L = r.uniform(*drip_len)
        if gap is not None:
            L *= 0.45 + 0.55 * sst(gap[1] * 0.3, gap[1], abs(x - gap[0]))
        drips.append((x, wdt, L))
        x += wdt * r.uniform(0.9, 1.6)
    cols = int(W / step)
    verts, uvs, faces = [], [], []
    for c in range(cols + 1):
        x = -W / 2 + c * step
        D = 0.8
        for (dc, dw, dl) in drips:
            q = 1 - ((x - dc) / dw) ** 2
            if q > 0:
                D = max(D, 0.8 + dl * q ** 0.6)
        yw = 0.5 * math.sin(x * 0.35 + seed)
        # row 0 is the solid upper canopy, rows 1..rows go down to the drip tip
        verts.append((x, yw + 0.8, top)); uvs.append((c / cols, 1.0))
        for k in range(rows + 1):
            f = k / rows
            verts.append((x, yw - 0.6 * f * f, -D * f))
            uvs.append((c / cols, 0.82 * (1 - f)))
    per = rows + 2
    for c in range(cols):
        for k in range(rows + 1):
            a = c * per + k
            faces.append((a, a + per, a + per + 1, a + 1))
    return build_mesh(name, verts, faces, uvs, "canopy")

# ---------------------------------------------------------------- plants
def blade(verts, uvs, faces, base, height, width, lean_dir, lean, segs=4):
    bx, by, bz = base
    side = Vector((-lean_dir[1], lean_dir[0], 0))
    s0 = len(verts)
    for k in range(segs + 1):
        t = k / segs
        off = Vector((lean_dir[0], lean_dir[1], 0)) * lean * t * t
        c = Vector((bx, by, bz + height * t)) + off
        wv = width * (1 - t) + 0.004
        verts += [tuple(c - side * wv), tuple(c + side * wv)]
        uvs += [(0.0, t), (1.0, t)]
    for k in range(segs):
        a = s0 + 2 * k
        faces.append((a, a + 1, a + 3, a + 2))

def clump(name, n_blades, hmin, hmax, spread, seed, cattails=0, tile="blade"):
    r = random.Random(seed)
    verts, uvs, faces = [], [], []
    for i in range(n_blades):
        a = r.uniform(0, TAU)
        d = (math.cos(a), math.sin(a))
        rr = r.uniform(0, spread)
        blade(verts, uvs, faces, (d[0] * rr, d[1] * rr, -0.05), r.uniform(hmin, hmax), r.uniform(0.03, 0.06), d, r.uniform(0.15, 0.6))
    me = build_mesh(name, verts, faces, uvs, tile)
    if cattails:
        # cattail heads: separate small mesh in the cattail sub-tile, merged via bmesh
        cv, cu, cf = [], [], []
        for i in range(cattails):
            a = r.uniform(0, TAU); rr = r.uniform(0, spread * 0.6)
            x, y = math.cos(a) * rr, math.sin(a) * rr
            H = r.uniform(hmax * 0.95, hmax * 1.25)
            blade(cv, cu, cf, (x, y, -0.05), H, 0.012, (math.cos(a), math.sin(a)), 0.05, segs=2)
            s0 = len(cv)
            for k, (zz, rad) in enumerate(((H - 0.05, 0.0), (H, 0.055), (H + 0.28, 0.055), (H + 0.33, 0.0), (H + 0.48, 0.0))):
                for j in range(7):
                    th = TAU * j / 6
                    cv.append((x + rad * math.cos(th), y + rad * math.sin(th), zz)); cu.append((j / 6, min(k / 3, 1)))
            for k in range(3):
                for j in range(6):
                    q = s0 + k * 7 + j
                    cf.append((q, q + 1, q + 8, q + 7))
        cm = build_mesh(name + "_tmp", cv, cf, cu, "cattail")
        bm = bmesh.new(); bm.from_mesh(me); bm.from_mesh(cm); bm.to_mesh(me); bm.free()
        bpy.data.meshes.remove(cm)
    return me

def vine(name, L_segs, curl, seed):
    r = random.Random(seed)
    verts, uvs, faces = [], [], []
    w = 0.035
    for k in range(L_segs + 1):
        t = k / L_segs
        x = curl * math.sin(t * 7 + seed) * t
        z = -t
        verts += [(x - w, 0, z), (x + w, 0, z)]
        uvs += [(0, 1 - t), (1, 1 - t)]
    for k in range(L_segs):
        a = 2 * k
        faces.append((a, a + 1, a + 3, a + 2))
    for k in range(1, L_segs, 2):  # little diamond leaves
        t = k / L_segs
        x = curl * math.sin(t * 7 + seed) * t
        sgn = 1 if k % 4 == 1 else -1
        s0 = len(verts)
        verts += [(x, 0, -t), (x + sgn * 0.09, -0.01, -t + 0.03), (x + sgn * 0.18, 0, -t - 0.01), (x + sgn * 0.09, 0.01, -t - 0.05)]
        uvs += [(0.2, 0.2), (0.5, 0.9), (0.8, 0.5), (0.5, 0.1)]
        faces.append((s0, s0 + 1, s0 + 2, s0 + 3))
    return build_mesh(name, verts, faces, uvs, "vine")

def lily(name):
    verts, uvs, faces = [(0, 0, 0.01)], [(0.5, 0.5)], []
    seg = 16
    a0 = 0.45
    for j in range(seg + 1):
        th = a0 + (TAU - 2 * a0) * j / seg
        verts.append((math.cos(th), math.sin(th), 0.04)); uvs.append((0.5 + 0.5 * math.cos(th), 0.5 + 0.5 * math.sin(th)))
    for j in range(seg):
        faces.append((0, j + 1, j + 2))
    return build_mesh(name, verts, faces, uvs, "lily")

# ---------------------------------------------------------------- flat cards / FX
def card(name, tile, w=1.0, h=1.0, flip=False, origin="bottom"):
    z0 = 0 if origin == "bottom" else -h
    verts = [(-w / 2, 0, z0), (w / 2, 0, z0), (w / 2, 0, z0 + h), (-w / 2, 0, z0 + h)]
    uvs = [(1, 0), (0, 0), (0, 1), (1, 1)] if flip else [(0, 0), (1, 0), (1, 1), (0, 1)]
    return build_mesh(name, verts, [(0, 1, 2, 3)], uvs, tile)

def octa(name, r=1.0, stretch=1.0):
    v = [(r, 0, 0), (-r, 0, 0), (0, r, 0), (0, -r, 0), (0, 0, r * stretch), (0, 0, -r * stretch)]
    f = [(0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5)]
    return build_mesh(name, v, f, [(0.5, 0.5)] * 6, "pond")

def crescent(name, M=20):
    verts, uvs, faces = [], [], []
    cx, ri = 0.4, math.sqrt(0.1 ** 2 + 0.75)
    b0 = math.atan2(0.866, 0.1)
    for k in range(M + 1):
        f = k / M
        a = math.radians(60) + f * math.radians(240)
        b = b0 + f * (TAU - 2 * b0)
        verts += [(math.cos(a), 0, math.sin(a)), (cx + ri * math.cos(b), 0, ri * math.sin(b))]
        uvs += [(0.5, 0.5), (0.5, 0.5)]
    for k in range(M):
        a = 2 * k
        faces.append((a, a + 2, a + 3, a + 1))
    return build_mesh(name, verts, faces, uvs, "pond")

def sky_arc(name, R=60, a0=-75, a1=75, z0=-8, z1=48, seg=24):
    verts, uvs, faces = [], [], []
    for k in range(seg + 1):
        f = k / seg
        a = math.radians(a0 + (a1 - a0) * f)
        x, y = R * math.sin(a), R * math.cos(a)
        verts += [(x, y, z0), (x, y, z1)]
        uvs += [(f, 0), (f, 1)]
    for k in range(seg):
        a = 2 * k
        faces.append((a, a + 2, a + 3, a + 1))
    return build_mesh(name, verts, faces, uvs, "sky")

def ground(name, X=60, Y=80, nx=48, ny=64):
    verts, uvs, faces = [], [], []
    for j in range(ny + 1):
        for i in range(nx + 1):
            x = -X / 2 + X * i / nx; y = -10 + Y * j / ny
            verts.append((x, y, gh(x, y))); uvs.append((i / nx, j / ny))
    w = nx + 1
    for j in range(ny):
        for i in range(nx):
            a = j * w + i
            faces.append((a, a + 1, a + w + 1, a + w))
    return build_mesh(name, verts, faces, uvs, "ground")

def pond_mesh(name, seg=32, rings=3):
    verts, uvs, faces = [(0, 0, 0)], [(0.5, 0.5)], []
    for k in range(1, rings + 1):
        f = k / rings
        for j in range(seg):
            th = TAU * j / seg
            verts.append((POND[2] * f * math.cos(th), POND[3] * f * math.sin(th), 0))
            uvs.append((0.5 + 0.5 * f * math.cos(th), 0.5 + 0.5 * f * math.sin(th)))
    for j in range(seg):
        faces.append((0, 1 + j, 1 + (j + 1) % seg))
    for k in range(rings - 1):
        o0, o1 = 1 + k * seg, 1 + (k + 1) * seg
        for j in range(seg):
            j1 = (j + 1) % seg
            faces.append((o0 + j, o1 + j, o1 + j1, o0 + j1))
    return build_mesh(name, verts, faces, uvs, "pond")

# ---------------------------------------------------------------- build library
LIB = {}
for tile, tag in (("trunk_dark", "Dark"), ("trunk_purple", "Purple"), ("trunk_teal", "Teal")):
    LIB["TrunkA_" + tag] = trunk("TrunkA_Straight_" + tag, tile, 26, 0.9, 0.5, 0.6, 0.4, 1)
    LIB["TrunkB_" + tag] = trunk("TrunkB_Twisted_" + tag, tile, 26, 1.0, 0.55, 2.2, 1.2, 2, flare=1.7)
    LIB["TrunkC_" + tag] = trunk("TrunkC_Slender_" + tag, tile, 24, 0.55, 0.3, 1.2, 0.6, 3)
    LIB["TrunkD_" + tag] = trunk("TrunkD_Giant_" + tag, tile, 30, 1.7, 0.9, 1.5, 0.8, 4, flare=1.8)
LIB["RootA"] = root("RootA_Arch", "root", 4.0, 0.45, 0.6, 1)
LIB["RootB"] = root("RootB_Curl", "root", 6.0, 0.6, -1.2, 2)
LIB["RootA_Dark"] = root("RootA_Arch_Dark", "trunk_dark", 4.5, 0.55, 0.6, 3)
LIB["RootB_Dark"] = root("RootB_Curl_Dark", "trunk_dark", 6.5, 0.7, -1.2, 4)
for tile, tag in (("stone_pink", "Pink"), ("stone_lilac", "Lilac"), ("stone_ice", "Ice")):
    LIB["StoneTall_" + tag] = gumdrop("StoneA_Tall_" + tag, tile, 2.3, 0.85, 0.0, 11)
    LIB["StoneSquat_" + tag] = gumdrop("StoneB_Squat_" + tag, tile, 1.25, 0.8, 0.0, 12, pointy=1.8)
    LIB["StoneLean_" + tag] = gumdrop("StoneC_Lean_" + tag, tile, 1.8, 0.65, 0.35, 13)
LIB["Mound_Lilac"] = mound("Mound_Lilac", "mound_lilac", 1, 1, 1, 21)
LIB["Mound_Blue"] = mound("Mound_Blue", "mound_blue", 1, 1, 1, 22)
LIB["Reeds"] = clump("ReedClump_A", 9, 0.9, 1.8, 0.35, 31, cattails=3)
LIB["Grass"] = clump("GrassClump_A", 12, 0.3, 0.75, 0.45, 32)
LIB["VineA"] = vine("Vine_Straight", 12, 0.05, 1)
LIB["VineB"] = vine("Vine_Curl", 12, 0.25, 2)
LIB["Lily"] = lily("LilyPad")
LIB["BgFar"] = card("Card_BgTreesFar", "bgtrees")
LIB["BgFarFlip"] = card("Card_BgTreesFar_Flip", "bgtrees", flip=True)
LIB["BgNear"] = card("Card_BgTreesNear", "bgtrees_near")
LIB["BgNearFlip"] = card("Card_BgTreesNear_Flip", "bgtrees_near", flip=True)
LIB["Beam"] = card("Card_LightBeam", "beam", origin="top")
LIB["Mist"] = card("Card_Mist", "mist")
LIB["Firefly"] = octa("Firefly_Mesh", 0.05)
LIB["Sparkle"] = octa("Sparkle_Mesh", 0.03, stretch=2.5)
print("library meshes:", len(LIB))
