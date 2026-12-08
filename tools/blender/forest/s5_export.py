# Stage 5: export GLB (Draco + WebP), save the .blend.
vl = bpy.context.view_layer
for ob in bpy.context.scene.objects:
    ob.select_set(False)
sel = []
for L in LAYERS:
    col, root = layer(L)
    for ob in col.objects:
        if ob.name == "CameraPath_Curve":
            continue
        ob.select_set(True); sel.append(ob)
vl.objects.active = sel[0]

glb = os.path.join(OUT, "forest_scene.glb")
kw = dict(filepath=glb, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
          export_cameras=True, export_lights=False, export_extras=True,
          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
          export_image_format='WEBP', export_image_quality=88)
try:
    res = bpy.ops.export_scene.gltf(**kw)
except TypeError as e:
    print("retry without quality:", e)
    kw.pop("export_image_quality")
    res = bpy.ops.export_scene.gltf(**kw)
print("export", res, round(os.path.getsize(glb) / 1e6, 2), "MB")

per = {}
for L in LAYERS:
    t = 0
    for ob in layer(L)[0].objects:
        if ob.type == 'MESH':
            ob.data.calc_loop_triangles(); t += len(ob.data.loop_triangles)
    per[L] = t
print("triangles per layer", per, "total", sum(per.values()))
bpy.ops.wm.save_mainfile()
print("saved", bpy.data.filepath)
