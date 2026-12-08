# Render helper: toon materials, outlines, light, camera presets. Globals: SHOTS=[(cam, name, res, frame_action)]
sc = bpy.context.scene
set_shading("toon")
for m in bpy.data.materials:
    if m.name.startswith("M_Girl_") and m.node_tree:
        for nd in m.node_tree.nodes:
            if nd.type == 'VALTORGB':
                nd.color_ramp.elements[0].position = 0.20
                nd.color_ramp.elements[1].position = 0.28
rcol = bpy.data.collections.get("Render")

# world: light lilac backdrop for the camera, neutral ambient for shading
w = sc.world
try:
    w.use_nodes = True
except Exception:
    pass
nt = w.node_tree; nt.nodes.clear()
o = nt.nodes.new("ShaderNodeOutputWorld")
lp = nt.nodes.new("ShaderNodeLightPath")
bg_cam = nt.nodes.new("ShaderNodeBackground"); bg_cam.inputs[0].default_value = lin4("#ECE6F6")
bg_amb = nt.nodes.new("ShaderNodeBackground"); bg_amb.inputs[0].default_value = (0.2, 0.2, 0.2, 1)
mx = nt.nodes.new("ShaderNodeMixShader")
nt.links.new(lp.outputs["Is Camera Ray"], mx.inputs[0])
nt.links.new(bg_amb.outputs[0], mx.inputs[1]); nt.links.new(bg_cam.outputs[0], mx.inputs[2])
nt.links.new(mx.outputs[0], o.inputs[0])

sun = bpy.data.objects.get("Key_Sun")
if sun is None:
    ld = bpy.data.lights.new("Key_Sun", 'SUN')
    sun = bpy.data.objects.new("Key_Sun", ld)
    rcol.objects.link(sun)
sun.data.energy = 2.5
sun.data.angle = D(3)
sun.data.use_shadow = False   # inverted-hull shells would otherwise shadow the whole body
sun.rotation_euler = Euler((D(58), D(0), D(-20)), 'XYZ')   # light from front-left-top

# inverted-hull outlines (render only, never exported)
for ob in bpy.data.objects:
    if ob.type != 'MESH' or "M_Girl_Outline" not in [s.material.name for s in ob.material_slots if s.material]:
        continue
    mod = ob.modifiers.get("Outline")
    if mod is None:
        mod = ob.modifiers.new("Outline", 'SOLIDIFY')
    mod.thickness = 0.0045 if ob.name != "Girl_Hair" else 0.005
    mod.offset = 1.0
    mod.use_flip_normals = True
    mod.use_rim = False
    mod.material_offset = 999
    if ob.vertex_groups.get("Outline"):
        mod.vertex_group = "Outline"
        mod.thickness_vertex_group = 0.0
    mod.show_viewport = True
    mod.show_render = True

CAMS = {
    "threequarter": ((1.55, -3.35, 1.10), (0.0, 0.0, 0.82), 50),
    "front": ((0.0, -3.9, 0.85), (0.0, 0.0, 0.82), 50),
    "hero": ((1.20, -2.60, 1.05), (0.0, 0.0, 0.86), 50),
    "herofront": ((0.0, -2.9, 0.95), (0.0, 0.0, 0.84), 50),
    "side": ((3.9, 0.0, 0.85), (0.0, 0.0, 0.82), 50),
    "back": ((0.0, 3.9, 0.95), (0.0, 0.0, 0.82), 50),
    "face": ((0.32, -1.05, 1.42), (0.0, 0.0, 1.39), 70),
    "facefront": ((0.0, -1.1, 1.40), (0.0, 0.0, 1.39), 70),
    "eyes": ((0.0, -0.75, 1.40), (0.0, 0.0, 1.395), 85),
    "eyes34": ((0.30, -0.68, 1.41), (0.0, 0.0, 1.395), 85),
    "hand": ((0.95, -0.75, 0.95), (0.50, 0.0, 0.78), 70),
    "wavehand": ((-0.2, -1.6, 1.45), (-0.30, 0.0, 1.35), 50),
    "low": ((0.9, -2.4, 0.45), (0.0, 0.0, 0.40), 50),
}
cam = bpy.data.objects.get("Camera_Main")
if cam is None:
    cd = bpy.data.cameras.new("Camera_Main")
    cam = bpy.data.objects.new("Camera_Main", cd)
    rcol.objects.link(cam)
sc.camera = cam
sc.eevee.taa_render_samples = globals().get("SAMPLES", 24)
sc.render.film_transparent = False
os.makedirs(os.path.join(OUT, "previews"), exist_ok=True)
done = []
for shot in globals().get("SHOTS", [("threequarter", "preview_body", (540, 675), None)]):
    cname, name, res, pose = shot[:4]
    skv = shot[4] if len(shot) > 4 else {}
    gb = bpy.data.objects.get("Girl_Body")
    if gb is not None and gb.data.shape_keys:
        for kb in gb.data.shape_keys.key_blocks[1:]:
            kb.value = skv.get(kb.name, 0.0)
    pos, tgt, lens = CAMS[cname]
    cam.location = pos
    cam.rotation_euler = (Vector(tgt) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    cam.data.lens = lens
    cam.data.clip_start = 0.02
    rig = bpy.data.objects.get("Girl_Rig")
    if rig is not None:
        if pose:
            rig.animation_data.action = bpy.data.actions[pose[0]]
            sc.frame_set(pose[1])
        elif rig.animation_data:
            rig.animation_data.action = None
            for pb in rig.pose.bones:
                pb.location = (0, 0, 0); pb.rotation_quaternion = (1, 0, 0, 0); pb.rotation_euler = (0, 0, 0)
            sc.frame_set(0)
    sc.render.resolution_x, sc.render.resolution_y = res
    folder = OUT if name.startswith("render_") else os.path.join(OUT, "previews")
    sc.render.filepath = os.path.join(folder, name + ".png")
    bpy.ops.render.render(write_still=True)
    done.append(sc.render.filepath)
if gb is not None and gb.data.shape_keys:
    for kb in gb.data.shape_keys.key_blocks[1:]:
        kb.value = 0.0
print(json.dumps(done))
