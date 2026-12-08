# Stage 4: join body + face into Girl_Body (keeps shape keys), build Girl_Rig, skin weights, parenting.
sc = bpy.context.scene
vl = bpy.context.view_layer
col = bpy.data.collections["Girl"]

# ---------------- Girl_Body ----------------
tb, tf = bpy.data.objects["tmp_body"], bpy.data.objects["tmp_face"]
Vb = mesh_arrays(tb.data); Fb = [tuple(p.vertices) for p in tb.data.polygons]
Mb = [p.material_index for p in tb.data.polygons]
kbs = tf.data.shape_keys.key_blocks
Vf = np.array([k.co[:] for k in kbs["Basis"].data])
Ff = [tuple(i + len(Vb) for i in p.vertices) for p in tf.data.polygons]
Mf = [p.material_index for p in tf.data.polygons]
nb = len(Vb)
V = np.vstack([Vb, Vf])
body = mesh_obj("Girl_Body", V, Fb + Ff, BODY_MATS, Mb + Mf)
body.shape_key_add(name="Basis", from_mix=False)
for kb in kbs[1:]:
    Vk = np.vstack([Vb, np.array([d.co[:] for d in kb.data])])
    k = body.shape_key_add(name=kb.name, from_mix=False)
    k.data.foreach_set("co", Vk.astype(np.float32).ravel())
    k.value = 0.0
    k.slider_min, k.slider_max = 0.0, 1.0

# ---------------- armature ----------------
old = bpy.data.objects.get("Girl_Rig")
if old is not None:
    bpy.data.objects.remove(old)
for a_ in list(bpy.data.armatures):
    if a_.users == 0:
        bpy.data.armatures.remove(a_)
arm = bpy.data.armatures.new("Girl_Rig")
rig = bpy.data.objects.new("Girl_Rig", arm)
col.objects.link(rig)
arm.display_type = 'STICK'
rig.show_in_front = True
vl.update()
for o in sc.objects:
    try:
        o.select_set(False)
    except Exception:
        pass
vl.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
SK = skeleton()
for name, h, t, p in SK:
    eb = arm.edit_bones.new(name)
    eb.head, eb.tail = h, t
    d = (t - h).normalized()
    eb.align_roll(Vector((0, 0, 1)) if abs(d.y) > 0.7 else Vector((0, -1, 0)))
for name, h, t, p in SK:
    eb = arm.edit_bones[name]
    if p:
        eb.parent = arm.edit_bones[p]
        eb.use_connect = (eb.parent.tail - eb.head).length < 1e-5
    eb.use_deform = name not in ("HeadTop_End", "LeftEye", "RightEye")
bpy.ops.object.mode_set(mode='OBJECT')
rig.data.pose_position = 'POSE'

# ---------------- weights ----------------
def set_weights(ob, W):
    """W: dict bone -> np.array weights per vertex"""
    for nm, w in W.items():
        vg = ob.vertex_groups.get(nm) or ob.vertex_groups.new(name=nm)
        idx = np.nonzero(w > 1e-3)[0]
        for i in idx:
            vg.add([int(i)], float(w[i]), 'REPLACE')


names, Dm = bone_dists(Vb)
s = 0.010
Wm = np.exp(-(Dm - Dm.min(axis=1, keepdims=True)) / s)
order = np.argsort(-Wm, axis=1)
mask = np.zeros_like(Wm, bool)
np.put_along_axis(mask, order[:, :3], True, axis=1)
Wm = np.where(mask, Wm, 0)
Wm /= Wm.sum(axis=1, keepdims=True)
# neck top blends into the head
hz = np.array([sst(1.215, 1.29, z) for z in Vb[:, 2]])
Wm *= (1 - hz)[:, None]
W = {nm: np.concatenate([Wm[:, j], np.zeros(len(Vf))]) for j, nm in enumerate(names)}
W["Head"] = np.concatenate([hz, np.ones(len(Vf))])
set_weights(body, W)
og = body.vertex_groups.new(name="Outline")    # 1 = gets an inverted-hull outline (body + head), 0 = face details
og.add(list(range(nb + len(tf.data.vertices))), 1.0, 'REPLACE')
# face detail verts = everything in tmp_face that is not the head shell
head_nv = int(tf["head_nv"])
feat = [nb + i for i in range(len(Vf)) if not (i < head_nv)]
og.add(feat, 0.0, 'REPLACE')

for ob in (body,):
    ob.parent = rig
    m = ob.modifiers.new("Armature", 'ARMATURE')
    m.object = rig
    if ob.modifiers[0] != m:
        ob.modifiers.move(len(ob.modifiers) - 1, 0)

vl.update()
for obn, bone in (("Girl_Eye_L", "LeftEye"), ("Girl_Eye_R", "RightEye"), ("Girl_Tablet", "LeftHand")):
    o = bpy.data.objects[obn]
    mw = o.matrix_world.copy()
    o.parent = rig
    o.parent_type = 'BONE'
    o.parent_bone = bone
    vl.update()
    o.matrix_world = mw

for n in ("tmp_body", "tmp_face"):
    o = bpy.data.objects.get(n)
    if o is not None:
        me = o.data
        bpy.data.objects.remove(o)
        bpy.data.meshes.remove(me)
vl.update()


def tris(o):
    o.data.calc_loop_triangles()
    return len(o.data.loop_triangles)


stats = {o.name: tris(o) for o in col.objects if o.type == 'MESH'}
stats["total"] = sum(stats.values())
stats["bones"] = len(arm.bones)
stats["head_nv"] = head_nv
print(json.dumps(stats))
