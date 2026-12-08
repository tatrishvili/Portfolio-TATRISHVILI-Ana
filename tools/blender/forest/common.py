# Shared helpers, prepended to every stage script.
import bpy, bmesh, math, os, random
import numpy as np
from mathutils import Vector, Matrix, Euler

OUT = r"C:\Users\etudiant\Documents\PortfolioAna_forest"
os.makedirs(os.path.join(OUT, "textures"), exist_ok=True)

def hexc(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)])

P = {k: hexc(v) for k, v in dict(
    bg0="#020D29", bg1="#061D52", bg2="#0F3075", a1="#1265C5", a2="#42B8FF", a3="#00D4FF",
    purple="#A855F7", pink="#EC4899", emerald="#35D978", amber="#FFB52E", orange="#FF7043",
    l1="#AFC3E0", l2="#F4F8FF").items()}

def mix(a, b, t):
    return a * (1 - t) + b * t

LAYERS = ["Foreground", "Midground", "Background", "Sky", "FX", "CameraPath"]

def layer(name):
    """Collection + root empty for a depth layer (empty is exported so glTF keeps the grouping)."""
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(col)
    root = bpy.data.objects.get(name)
    if root is None:
        root = bpy.data.objects.new(name, None)
        root.empty_display_size = 0.5
        col.objects.link(root)
    return col, root

def place(name, mesh, layer_name, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), mat=None):
    col, root = layer(layer_name)
    ob = bpy.data.objects.new(name, mesh)
    col.objects.link(ob)
    ob.parent = root
    ob.location = loc
    ob.rotation_euler = rot
    ob.scale = scale if hasattr(scale, "__len__") else (scale, scale, scale)
    if mat is not None:
        ob.material_slots[0].link = 'OBJECT'
        ob.material_slots[0].material = mat
    return ob

# ---- atlas tiles (UV space, 0..1). Atlas_Forest is 2048 px, tiles are 512 px (0.25) ----
TILES = {
    "ground": (0.0, 0.5, 0.5),
    "trunk_dark": (0.5, 0.75, 0.25), "trunk_purple": (0.75, 0.75, 0.25),
    "trunk_teal": (0.5, 0.5, 0.25), "root": (0.75, 0.5, 0.25),
    "mound_lilac": (0.0, 0.25, 0.25), "mound_blue": (0.25, 0.25, 0.25),
    "canopy": (0.5, 0.25, 0.25), "pond": (0.75, 0.25, 0.25),
    "stone_pink": (0.0, 0.0, 0.25), "stone_lilac": (0.25, 0.0, 0.25), "stone_ice": (0.5, 0.0, 0.25),
    # plants tile (0.75,0,0.25) split in 4 sub-tiles of 256 px
    "blade": (0.75, 0.0, 0.125), "lily": (0.875, 0.0, 0.125),
    "cattail": (0.75, 0.125, 0.125), "vine": (0.875, 0.125, 0.125),
}
# FX atlas (RGBA, 2048 px)
FX_TILES = {
    "sky": (0.0, 0.5, 1.0, 0.5),      # u0, v0, w, h
    "bgtrees": (0.0, 0.0, 0.25, 0.5),       # far tree silhouettes (512x1024)
    "bgtrees_near": (0.25, 0.0, 0.25, 0.5),  # nearer, darker silhouettes
    "beam": (0.5, 0.0, 0.25, 0.5),
    "mist": (0.75, 0.25, 0.25, 0.25),
}

def tile_uv(tile, u, v, pad=0.03):
    if tile in TILES:
        u0, v0, s = TILES[tile]
        w = h = s
    else:
        u0, v0, w, h = FX_TILES[tile]
    u = min(max(u, 0.0), 1.0)
    v = min(max(v, 0.0), 1.0)
    return (u0 + (pad + u * (1 - 2 * pad)) * w, v0 + (pad + v * (1 - 2 * pad)) * h)

def build_mesh(name, verts, faces, uvs, tile):
    """verts: list of xyz; faces: list of vertex-index tuples; uvs: per-vertex local (u,v) in 0..1."""
    old = bpy.data.meshes.get(name)
    if old is not None:
        bpy.data.meshes.remove(old)
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], [tuple(f) for f in faces])
    uvl = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        for li in poly.loop_indices:
            vi = me.loops[li].vertex_index
            uvl.data[li].uv = tile_uv(tile, *uvs[vi])
    me.validate()
    me.update()
    for p in me.polygons:
        p.use_smooth = True
    return me

def get_mat(name):
    return bpy.data.materials.get(name)
