# Stage 4b: skin the hair to the rig (Head at the top, Spine2/Spine1 for the long back part).
rig = bpy.data.objects["Girl_Rig"]
hair = bpy.data.objects["Girl_Hair"]
for g in list(hair.vertex_groups):
    hair.vertex_groups.remove(g)
Vh = mesh_arrays(hair.data)
z = Vh[:, 2]
t1 = np.array([sst(1.30, 1.14, q) for q in z])
t2 = np.array([sst(1.10, 0.98, q) for q in z]) * 0.5
for nm, w in (("Head", 1 - t1), ("Spine2", t1 * (1 - t2)), ("Spine1", t1 * t2)):
    vg = hair.vertex_groups.new(name=nm)
    for i in np.nonzero(w > 1e-3)[0]:
        vg.add([int(i)], float(w[i]), 'REPLACE')
hair.parent = rig
m = hair.modifiers.get("Armature") or hair.modifiers.new("Armature", 'ARMATURE')
m.object = rig
while hair.modifiers[0] != m:
    hair.modifiers.move(hair.modifiers.find("Armature"), 0)
bpy.context.view_layer.update()
tot = 0
for o in bpy.data.collections["Girl"].objects:
    if o.type == 'MESH':
        o.data.calc_loop_triangles(); tot += len(o.data.loop_triangles)
print(json.dumps({"hair_groups": [g.name for g in hair.vertex_groups], "total_tris": tot}))
