# Stage 0: back up the file, clear the default scene, create layer groups.
import shutil
src = bpy.data.filepath
bk = os.path.join(os.path.dirname(src), "PortfolioAna_backup_before_forest.blend")
if not os.path.exists(bk):
    shutil.copy2(src, bk)
    print("backup", bk)

for n in ("Cube", "Light"):
    ob = bpy.data.objects.get(n)
    if ob:
        bpy.data.objects.remove(ob, do_unlink=True)
for m in list(bpy.data.meshes):
    if m.users == 0:
        bpy.data.meshes.remove(m)

for L in LAYERS:
    layer(L)

sc = bpy.context.scene
sc.unit_settings.system = 'METRIC'
sc.unit_settings.scale_length = 1.0
sc.render.engine = 'BLENDER_EEVEE'
sc.render.resolution_x, sc.render.resolution_y = 1920, 1088
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'None'

# World: flat white ambient for shading (painted lighting lives in the textures),
# dark navy for what the camera sees directly.
w = sc.world or bpy.data.worlds.new("World")
sc.world = w
w.use_nodes = True
nt = w.node_tree
nt.nodes.clear()
out = nt.nodes.new("ShaderNodeOutputWorld")
lp = nt.nodes.new("ShaderNodeLightPath")
amb = nt.nodes.new("ShaderNodeBackground"); amb.inputs[0].default_value = (1, 1, 1, 1); amb.inputs[1].default_value = 1.0
cam = nt.nodes.new("ShaderNodeBackground"); cam.inputs[0].default_value = (*[c ** 2.2 for c in P["bg0"]], 1)
mx = nt.nodes.new("ShaderNodeMixShader")
nt.links.new(lp.outputs["Is Camera Ray"], mx.inputs[0])
nt.links.new(amb.outputs[0], mx.inputs[1])
nt.links.new(cam.outputs[0], mx.inputs[2])
nt.links.new(mx.outputs[0], out.inputs[0])
print("layers", [c.name for c in sc.collection.children])
