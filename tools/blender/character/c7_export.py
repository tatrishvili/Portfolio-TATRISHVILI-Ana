# Stage 7: export Girl.glb (Draco, skinned, morphs, 6 actions), verify it, save the .blend.
import struct
sc = bpy.context.scene
vl = bpy.context.view_layer
rig = bpy.data.objects["Girl_Rig"]
rig.animation_data.action = None
for pb in rig.pose.bones:
    pb.location = (0, 0, 0); pb.rotation_quaternion = (1, 0, 0, 0)
gb = bpy.data.objects["Girl_Body"]
for kb in gb.data.shape_keys.key_blocks[1:]:
    kb.value = 0.0
sc.frame_set(0)
set_shading("pbr")

for o in sc.objects:
    try:
        o.select_set(False)
    except Exception:
        pass
export_objs = [rig] + [o for o in bpy.data.collections["Girl"].objects if o.parent == rig]
for o in export_objs:
    o.select_set(True)
vl.objects.active = rig

glb = os.path.join(OUT, "Girl.glb")
props = set(bpy.ops.export_scene.gltf.get_rna_type().properties.keys())
kw = dict(filepath=glb, export_format='GLB', use_selection=True, export_yup=True, export_apply=False,
          export_animations=True, export_animation_mode='ACTIONS', export_skins=True, export_def_bones=False,
          export_morph=True, export_morph_normal=False, export_morph_animation=False,
          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
          export_cameras=False, export_lights=False, export_extras=False,
          export_optimize_animation_size=True, export_force_sampling=True, export_frame_step=1,
          export_vertex_color='MATERIAL', export_reset_pose_bones=True)
kw = {k: v for k, v in kw.items() if k in props or k in ("filepath",)}
res = bpy.ops.export_scene.gltf(**kw)
set_shading("toon")

# ---- verify by reading the GLB JSON chunk
with open(glb, "rb") as fh:
    data = fh.read()
jlen = struct.unpack("<I", data[12:16])[0]
J = json.loads(data[20:20 + jlen].decode("utf-8"))
info = {"result": list(res), "size_MB": round(len(data) / 1e6, 3),
        "extensions": J.get("extensionsUsed"), "required": J.get("extensionsRequired"),
        "animations": [(a["name"], len(a["channels"])) for a in J.get("animations", [])],
        "skins": [len(s["joints"]) for s in J.get("skins", [])],
        "materials": [m["name"] for m in J.get("materials", [])]}
meshes = {}
for nd in J["nodes"]:
    if "mesh" in nd:
        m = J["meshes"][nd["mesh"]]
        meshes[nd["name"]] = dict(prims=len(m["primitives"]),
                                  targets=(m.get("extras") or {}).get("targetNames"),
                                  attrs=sorted(m["primitives"][0]["attributes"].keys()),
                                  skinned="skin" in nd)
info["meshes"] = meshes
# animation durations
dur = {}
for a in J.get("animations", []):
    mx = 0
    for smp in a["samplers"]:
        acc = J["accessors"][smp["input"]]
        mx = max(mx, acc.get("max", [0])[0])
    dur[a["name"]] = round(mx, 3)
info["durations_s"] = dur
bpy.ops.wm.save_mainfile()
info["blend"] = bpy.data.filepath
print(json.dumps(info))
