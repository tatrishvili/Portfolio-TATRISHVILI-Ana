# Stage 1: paint the two atlases (hand-painted look: gradients + brush grain + stipple), create materials.
rng = np.random.default_rng(7)

def smooth(t):
    return t * t * (3 - 2 * t)

def sstep(a, b, x):
    return smooth(np.clip((x - a) / (b - a), 0, 1))

def vnoise(h, w, cy, cx, seed):
    r = np.random.default_rng(seed).random((cy + 2, cx + 2))
    ys = np.linspace(0, cy, h, endpoint=False); xs = np.linspace(0, cx, w, endpoint=False)
    y0 = ys.astype(int); x0 = xs.astype(int)
    fy = smooth(ys - y0)[:, None]; fx = smooth(xs - x0)[None, :]
    a = r[y0][:, x0]; b = r[y0][:, x0 + 1]; c = r[y0 + 1][:, x0]; d = r[y0 + 1][:, x0 + 1]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy

def fbm(h, w, cy, cx, seed, octaves=4):
    out = np.zeros((h, w)); amp = 1; tot = 0
    for o in range(octaves):
        out += amp * vnoise(h, w, cy * 2 ** o, cx * 2 ** o, seed + o * 31)
        tot += amp; amp *= 0.5
    return out / tot

def grid(h, w):
    v, u = np.mgrid[0:h, 0:w]
    return (u + 0.5) / w, (v + 0.5) / h

def grain(h, w, seed, strength=0.12, sx=96, sy=12):
    """brush grain: stretched strokes + fine paper noise"""
    s = vnoise(h, w, sy, sx, seed)
    f = np.random.default_rng(seed).random((h, w))
    return 1 + strength * (s - 0.5) * 2 + 0.05 * (f - 0.5)

def stipple(img, n, rad, col, seed, weight=None, alpha=1.0):
    h, w, _ = img.shape
    r = np.random.default_rng(seed)
    ys = r.integers(0, h, n * 3); xs = r.integers(0, w, n * 3)
    if weight is not None:
        keep = r.random(n * 3) < weight[ys, xs]
        ys, xs = ys[keep][:n], xs[keep][:n]
    else:
        ys, xs = ys[:n], xs[:n]
    m = np.zeros((h, w))
    for dy in range(-rad, rad + 1):
        for dx in range(-rad, rad + 1):
            if dx * dx + dy * dy <= rad * rad + 0.5:
                np.add.at(m, (np.clip(ys + dy, 0, h - 1), np.clip(xs + dx, 0, w - 1)), 1)
    m = np.clip(m, 0, 1) * alpha
    img[..., :3] = img[..., :3] * (1 - m[..., None]) + col * m[..., None]
    return m

def lerp3(a, b, t):
    t = np.asarray(t)[..., None]
    return a * (1 - t) + b * t

# =============================== Atlas_Forest =================================
N = 2048
A = np.zeros((N, N, 4)); A[..., 3] = 1

def put(tile, rgb):
    u0, v0, s = TILES[tile]
    x0, y0, n = int(u0 * N), int(v0 * N), int(s * N)
    A[y0:y0 + n, x0:x0 + n, :3] = np.clip(rgb, 0, 1)

def trunk_tile(seed, base, line, rim, light):
    n = 512; u, v = grid(n, n)
    warp = fbm(n, n, 6, 3, seed)
    g = np.sin(2 * np.pi * (u * 9 + 0.6 * warp + 0.12 * np.sin(v * 5 * np.pi + u * 6)))
    lines = sstep(0.86, 0.97, g)              # carved light grain lines
    groove = sstep(0.80, 0.97, -g)            # dark grooves
    shade = 0.45 + 0.55 * sstep(0.0, 0.55, v)  # baked AO toward the roots
    col = lerp3(base * 0.75, base * 1.15, fbm(n, n, 3, 2, seed + 5))
    col = col * shade[..., None]
    col = lerp3(col, rim, 0.75 * np.exp(-((u - 0.30) / 0.07) ** 2) * light * (0.4 + 0.6 * v))
    col = lerp3(col, line, lines * 0.55)
    col = col * (1 - 0.35 * groove)[..., None]
    col *= grain(n, n, seed + 9, 0.10, sx=64, sy=6)[..., None]
    return col

pal_dark = mix(P["bg0"], P["purple"], 0.12)
put("trunk_dark", trunk_tile(11, pal_dark, mix(pal_dark, P["purple"], 0.25), mix(P["bg2"], P["a3"], 0.3), 0.35))
pal_purple = mix(P["bg1"], P["purple"], 0.42)
put("trunk_purple", trunk_tile(23, pal_purple, mix(pal_purple, P["l1"], 0.35), mix(P["a3"], P["emerald"], 0.35), 0.7))
pal_teal = mix(P["a1"], P["l1"], 0.25)
put("trunk_teal", trunk_tile(37, pal_teal, mix(pal_teal, P["l2"], 0.45), mix(P["a3"], P["l2"], 0.5), 0.8))
pal_root = mix(P["bg1"], P["purple"], 0.3)
put("root", trunk_tile(41, pal_root, mix(pal_root, P["l1"], 0.3), mix(P["a3"], P["emerald"], 0.4), 0.6))

# ground: painted map of the whole floor (x -30..30, y -10..70 in Blender metres)
def path_x(y):
    pts = np.array([(0, 0), (0.5, 4), (2.4, 8), (4.2, 12.5), (3.2, 17), (0.5, 21), (-0.8, 26), (0, 32), (0, 40)])
    return np.interp(y, pts[:, 1], pts[:, 0])

def ground_tile():
    n = 1024; u, v = grid(n, n)
    x = u * 60 - 30; y = v * 80 - 10
    nz = fbm(n, n, 8, 6, 3)
    depth = np.clip(y / 45, 0, 1)
    base = lerp3(mix(P["bg1"], P["purple"], 0.30), mix(P["a1"], P["purple"], 0.35), depth ** 0.8)
    base = lerp3(base, mix(P["a1"], P["l1"], 0.45), sstep(0.55, 1.0, depth) * 0.7)
    base *= (0.85 + 0.3 * nz)[..., None]
    d = np.sqrt(((x + 2) / 4.6) ** 2 + ((y - 13) / 3.1) ** 2)
    glow = np.exp(-((d - 1.0) / 0.55) ** 2)
    base = lerp3(base, mix(P["a2"], P["l2"], 0.45), glow * 0.75)
    base = lerp3(base, mix(P["purple"], P["l1"], 0.4), np.exp(-((d - 1.6) / 0.6) ** 2) * 0.35)
    # contour hatching around the pond
    hatch = sstep(0.82, 0.95, np.sin(d * 26 + nz * 4)) * sstep(3.5, 1.1, d) * sstep(0.95, 1.15, d)
    base = lerp3(base, mix(P["l1"], P["a2"], 0.3), hatch * 0.35)
    # walkable path: lighter lilac strip
    pd = np.abs(x - path_x(y))
    path = sstep(1.6, 0.6, pd) * (y > -2) * (y < 40)
    base = lerp3(base, mix(P["purple"], P["l1"], 0.55), path * 0.45 * (0.7 + 0.3 * nz))
    # front edge falls off into dark silhouettes
    base *= (0.45 + 0.55 * sstep(-10, 6, y))[..., None]
    base *= (0.6 + 0.4 * sstep(28, 12, np.abs(x)))[..., None]
    img = np.concatenate([base, np.ones((n, n, 1))], -1)
    stipple(img, 26000, 1, mix(P["purple"], P["l1"], 0.5), 5, weight=0.6 * (1 - glow), alpha=0.5)
    stipple(img, 14000, 1, P["bg0"], 6, alpha=0.35)
    stipple(img, 3000, 1, P["l2"], 8, weight=glow, alpha=0.6)
    img[..., :3] *= grain(n, n, 12, 0.08)[..., None]
    return img[..., :3]

g = ground_tile()
A[1024:2048, 0:1024, :3] = np.clip(g, 0, 1)

def pond_tile():
    n = 512; u, v = grid(n, n)
    d = np.sqrt((u - 0.5) ** 2 + (v - 0.5) ** 2) * 2
    nz = fbm(n, n, 4, 4, 77)
    col = lerp3(mix(P["l1"], P["l2"], 0.5), mix(P["a2"], P["l1"], 0.35), sstep(0.0, 0.75, d))
    col = lerp3(col, mix(P["a3"], P["emerald"], 0.35), sstep(0.7, 1.0, d))
    rip = sstep(0.88, 0.98, np.sin(d * 38 + nz * 7))
    col = lerp3(col, P["l2"], rip * 0.45 * (1 - sstep(0.85, 1, d)))
    col *= grain(n, n, 78, 0.05)[..., None]
    return col

put("pond", pond_tile())

def canopy_tile():
    n = 512; u, v = grid(n, n)
    nz = fbm(n, n, 4, 8, 91)
    col = lerp3(mix(P["a1"], P["a3"], 0.35), mix(P["bg1"], P["purple"], 0.35), sstep(0.0, 0.22, v))
    col = lerp3(col, P["bg0"], sstep(0.2, 0.85, v + 0.15 * (nz - 0.5)))
    streak = sstep(0.7, 0.95, vnoise(n, n, 4, 40, 92))
    col = lerp3(col, mix(P["purple"], P["a1"], 0.5), streak * 0.25 * (1 - v))
    col *= grain(n, n, 93, 0.12, sx=90, sy=5)[..., None]
    return col

put("canopy", canopy_tile())

def mound_tile(seed, top, bottom, dot):
    n = 512; u, v = grid(n, n)
    col = lerp3(bottom, top, sstep(0.0, 1.0, v) ** 0.8)
    col *= (0.9 + 0.2 * fbm(n, n, 4, 6, seed))[..., None]
    img = np.concatenate([col, np.ones((n, n, 1))], -1)
    stipple(img, 9000, 1, dot, seed + 1, alpha=0.55)
    stipple(img, 5000, 1, bottom * 0.6, seed + 2, alpha=0.4)
    img[..., :3] *= grain(n, n, seed + 3, 0.06)[..., None]
    return img[..., :3]

put("mound_lilac", mound_tile(101, mix(P["purple"], P["l1"], 0.5), mix(P["bg1"], P["purple"], 0.45), mix(P["l1"], P["l2"], 0.5)))
put("mound_blue", mound_tile(111, mix(P["a1"], P["l1"], 0.45), mix(P["bg1"], P["a1"], 0.4), mix(P["a2"], P["l2"], 0.4)))

def stone_tile(seed, top, bottom):
    n = 512; u, v = grid(n, n)
    col = lerp3(bottom, top, sstep(0.05, 0.95, v))
    col *= (0.85 + 0.15 * (0.5 + 0.5 * np.cos(2 * np.pi * (u - 0.3))))[..., None]
    col = lerp3(col, mix(top, P["l2"], 0.6), np.exp(-((v - 0.82) / 0.1) ** 2) * np.exp(-((u - 0.3) / 0.12) ** 2) * 0.6)
    col *= grain(n, n, seed, 0.06, sx=40, sy=40)[..., None]
    return col

put("stone_pink", stone_tile(201, mix(P["pink"], P["l2"], 0.55), mix(P["pink"], P["purple"], 0.35)))
put("stone_lilac", stone_tile(202, mix(P["purple"], P["l2"], 0.6), mix(P["purple"], P["bg2"], 0.25)))
put("stone_ice", stone_tile(203, mix(P["a2"], P["l2"], 0.7), mix(P["a2"], P["a1"], 0.4)))

def sub(tile, rgb):
    u0, v0, s = TILES[tile]
    x0, y0, n = int(u0 * N), int(v0 * N), int(s * N)
    A[y0:y0 + n, x0:x0 + n, :3] = np.clip(rgb, 0, 1)

n = 256; u, v = grid(n, n)
sub("blade", lerp3(mix(P["bg2"], P["emerald"], 0.25), mix(P["emerald"], P["l1"], 0.35), v) * grain(n, n, 301, 0.1, 12, 30)[..., None])
d = np.sqrt((u - .5) ** 2 + (v - .5) ** 2) * 2
ang = np.arctan2(v - .5, u - .5)
lily = lerp3(mix(P["emerald"], P["bg2"], 0.45), mix(P["emerald"], P["l1"], 0.3), sstep(0.2, 1.0, d))
lily = lerp3(lily, mix(P["emerald"], P["l2"], 0.4), sstep(0.9, 0.98, np.cos(ang * 9)) * 0.4)
sub("lily", lily)
sub("cattail", lerp3(mix(P["orange"], P["bg0"], 0.7), mix(P["orange"], P["bg1"], 0.35), v) * grain(n, n, 302, 0.15, 30, 30)[..., None])
sub("vine", lerp3(mix(P["bg0"], P["a1"], 0.25), mix(P["bg2"], P["emerald"], 0.3), v) * grain(n, n, 303, 0.1, 8, 40)[..., None])

# ================================= Atlas_FX ===================================
F = np.zeros((N, N, 4))

def fx_put(tile, rgba):
    u0, v0, w, h = FX_TILES[tile]
    x0, y0 = int(u0 * N), int(v0 * N)
    hh, ww = rgba.shape[:2]
    F[y0:y0 + hh, x0:x0 + ww] = np.clip(rgba, 0, 1)

def sky_tile():
    h, w = 1024, 2048; u, v = grid(h, w)
    col = lerp3(P["bg1"], P["bg0"], sstep(0.45, 1.0, v))
    col = lerp3(col, P["bg2"], sstep(0.6, 0.15, v) * 0.8)
    glow = np.exp(-((u - 0.55) / 0.22) ** 2 - ((v - 0.02) / 0.32) ** 2)
    col = lerp3(col, mix(P["a1"], P["l1"], 0.55), glow * 0.9)
    col = lerp3(col, mix(P["l1"], P["l2"], 0.6), np.exp(-((u - 0.55) / 0.12) ** 2 - ((v - 0.0) / 0.14) ** 2) * 0.8)
    nz = fbm(h, w, 3, 10, 401)
    aur = np.exp(-((v - 0.55) / 0.22) ** 2) * sstep(0.45, 0.8, vnoise(h, w, 2, 26, 402)) * sstep(0.3, 0.7, nz)
    col = lerp3(col, mix(P["emerald"], P["a3"], 0.5), aur * 0.35)
    img = np.concatenate([col, np.ones((h, w, 1))], -1)
    wgt = 0.25 + 0.75 * np.exp(-((u - 0.55) / 0.3) ** 2)
    stipple(img, 5200, 0, P["l2"], 403, weight=wgt, alpha=0.85)
    stipple(img, 900, 1, mix(P["l2"], P["a2"], 0.3), 404, weight=wgt, alpha=0.8)
    r = np.random.default_rng(405)  # a few 4-point sparkles
    for _ in range(40):
        cx, cy = int(r.uniform(0.3, 0.8) * w), int(r.uniform(0.2, 0.95) * h); L = int(r.integers(4, 9))
        img[cy, max(cx - L, 0):cx + L + 1, :3] = P["l2"]; img[max(cy - L, 0):cy + L + 1, cx, :3] = P["l2"]
    img[..., :3] *= grain(h, w, 406, 0.05, 120, 40)[..., None]
    return img

fx_put("sky", sky_tile())

def bgtrees_tile(seed, col_bot, col_top, count):
    h, w = 1024, 512; u, v = grid(h, w)
    r = np.random.default_rng(seed)
    mask = np.zeros((h, w))
    for i in range(count):
        c = (i + 0.5) / count + r.uniform(-0.05, 0.05)
        w0 = r.uniform(0.05, 0.11); bend = r.uniform(-0.06, 0.06); ph = r.uniform(0, 6)
        cen = c + bend * np.sin(v * np.pi * 1.5 + ph)
        width = w0 * (1 + 2.2 * (1 - sstep(0.0, 0.35, v)) ** 3)
        mask = np.maximum(mask, sstep(0.006, -0.006, np.abs(u - cen) - width / 2))
    # drippy canopy band along the top
    drips = np.zeros(w)
    for i in range(18):
        c = r.uniform(0, 1); ww = r.uniform(0.02, 0.07); L = r.uniform(0.05, 0.25)
        drips = np.maximum(drips, L * np.sqrt(np.clip(1 - ((u[0] - c) / ww) ** 2, 0, 1)))
    mask = mask * sstep(1.0, 0.45, v + 0.15 * fbm(h, w, 3, 4, seed + 7))  # dissolve into the sky mist
    col = lerp3(col_bot, col_top, sstep(0.0, 1.0, v))
    g = np.sin(2 * np.pi * (u * 40 + 0.5 * fbm(h, w, 6, 3, seed + 1)))
    col = lerp3(col, col_bot * 1.15, sstep(0.9, 0.98, g) * 0.15)
    col *= grain(h, w, seed + 2, 0.06)[..., None]
    return np.concatenate([col, mask[..., None]], -1)

fx_put("bgtrees", bgtrees_tile(501, mix(P["a2"], P["l1"], 0.55), mix(P["a1"], P["bg2"], 0.4), 6))
near = bgtrees_tile(502, mix(P["a1"], P["purple"], 0.45), mix(P["bg1"], P["purple"], 0.3), 5)
F[0:1024, 512:1024] = np.clip(near, 0, 1)
FX_NEAR = (0.25, 0.0, 0.25, 0.5)

def beam_tile():
    h, w = 1024, 512; u, v = grid(h, w)
    nz = fbm(h, w, 3, 6, 601)
    a = np.exp(-((u - 0.5) / (0.2 + 0.06 * (nz - 0.5))) ** 2) * sstep(0.0, 0.35, v) * sstep(1.0, 0.85, v)
    a *= 0.75 + 0.25 * vnoise(h, w, 2, 24, 602)
    col = lerp3(mix(P["emerald"], P["a3"], 0.4), mix(P["a3"], P["l2"], 0.4), v)
    return np.concatenate([col, (a * 0.3)[..., None]], -1)

fx_put("beam", beam_tile())

def mist_tile():
    n = 512; u, v = grid(n, n)
    d = np.sqrt(((u - .5) / 0.5) ** 2 + ((v - .5) / 0.5) ** 2)
    a = np.clip(1 - d, 0, 1) ** 1.6 * (0.55 + 0.45 * fbm(n, n, 4, 4, 701)) * 0.7
    col = lerp3(mix(P["a2"], P["l1"], 0.5), P["l2"], np.clip(1 - d, 0, 1))
    return np.concatenate([col, a[..., None]], -1)

fx_put("mist", mist_tile())

def make_image(name, arr, alpha):
    img = bpy.data.images.get(name)
    if img is not None:
        bpy.data.images.remove(img)
    img = bpy.data.images.new(name, N, N, alpha=alpha)
    img.pixels.foreach_set(np.ascontiguousarray(arr, dtype=np.float32).ravel())
    path = os.path.join(OUT, "textures", name + ".png")
    img.filepath_raw = path
    img.file_format = 'PNG'
    img.save()
    img.source = 'FILE'
    img.reload()
    img.pack()
    return img

imgA = make_image("Atlas_Forest", A, False)
imgF = make_image("Atlas_FX", F, True)

# ================================ materials ===================================
def make_mat(name, img=None, emission=0.0, emis_rgb=None, alpha=False, base_rgb=None):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    b = nt.nodes.new("ShaderNodeBsdfPrincipled")
    nt.links.new(b.outputs[0], out.inputs[0])
    b.inputs["Roughness"].default_value = 1.0
    b.inputs["Specular IOR Level"].default_value = 0.0
    if img is not None:
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = img; t.extension = 'EXTEND'
        nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
        if emission > 0 and emis_rgb is None:
            nt.links.new(t.outputs["Color"], b.inputs["Emission Color"])
        if alpha:
            nt.links.new(t.outputs["Alpha"], b.inputs["Alpha"])
    if base_rgb is not None:
        b.inputs["Base Color"].default_value = (*[c ** 2.2 for c in base_rgb], 1)
    if emis_rgb is not None:
        b.inputs["Emission Color"].default_value = (*[c ** 2.2 for c in emis_rgb], 1)
    b.inputs["Emission Strength"].default_value = emission
    m.use_backface_culling = False
    if alpha:
        for attr, val in (("surface_render_method", 'BLENDED'), ("blend_method", 'BLEND')):
            try:
                setattr(m, attr, val)
            except Exception:
                pass
        try:
            m.use_transparency_overlap = False
        except Exception:
            pass
    return m

make_mat("M_Forest", imgA)
make_mat("M_ForestGlow", imgA, emission=0.6)          # gumdrop stones
make_mat("M_Pond", imgA, emission=1.2)                # pond surface
make_mat("M_Sky", imgF)                               # painted backdrop
make_mat("M_FXCards", imgF, alpha=True)               # background tree cards, mist
make_mat("M_LightBeam", imgF, emission=0.8, alpha=True)
make_mat("M_Moon", None, emission=5.0, emis_rgb=P["l2"], base_rgb=P["l2"])
make_mat("M_Firefly", None, emission=8.0, emis_rgb=P["amber"], base_rgb=P["amber"])
make_mat("M_Sparkle", None, emission=5.0, emis_rgb=mix(P["a2"], P["l2"], 0.5), base_rgb=P["l2"])
print("textures + materials ok", [m.name for m in bpy.data.materials])
