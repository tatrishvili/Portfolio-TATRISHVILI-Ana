# Re-import the GLB, check what came back, then remove everything that was imported.
glb = os.path.join(OUT, "Girl.glb")
colls = ("objects", "meshes", "materials", "actions", "armatures", "images", "collections", "cameras", "lights")
before = {c: set(getattr(bpy.data, c)) for c in colls}
bpy.ops.import_scene.gltf(filepath=glb)
new = {c: [d for d in getattr(bpy.data, c) if d not in before[c]] for c in colls}
r = {"objects": sorted(o.name for o in new["objects"]), "actions": sorted(a.name for a in new["actions"])}
for o in new["objects"]:
    if o.type == 'MESH':
        sk = o.data.shape_keys
        r[o.name] = dict(verts=len(o.data.vertices), keys=[k.name for k in sk.key_blocks] if sk else [],
                         parent=o.parent.name if o.parent else None, ptype=o.parent_type, pbone=o.parent_bone,
                         z=[round(min((o.matrix_world @ v.co).z for v in o.data.vertices), 3), round(max((o.matrix_world @ v.co).z for v in o.data.vertices), 3)])
    if o.type == 'ARMATURE':
        r["bones"] = len(o.data.bones)
for c in colls:
    for d in new[c]:
        try:
            getattr(bpy.data, c).remove(d)
        except Exception as e:
            pass
bpy.data.orphans_purge(do_recursive=True)
r["left_over_objects"] = len(bpy.data.objects)
print(json.dumps(r))
