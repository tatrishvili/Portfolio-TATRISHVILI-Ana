# Stage 0: leave the forest file untouched on disk and start a separate character .blend.
info = {}
fp = bpy.data.filepath
if fp and os.path.normcase(fp) != os.path.normcase(BLEND):
    if bpy.data.is_dirty:
        # keep any unsaved edits of the forest file in a side copy (never overwrite the original)
        cp = os.path.join(DOCS, "PortfolioAna_unsaved_copy_before_character.blend")
        bpy.ops.wm.save_as_mainfile(filepath=cp, copy=True)
        info["unsaved_copy"] = cp
    bpy.ops.wm.save_as_mainfile(filepath=BLEND)   # the session now points to the new file

# wipe everything that came from the forest scene
for coll in (bpy.data.objects, bpy.data.meshes, bpy.data.materials, bpy.data.images, bpy.data.textures,
             bpy.data.node_groups, bpy.data.actions, bpy.data.cameras, bpy.data.lights, bpy.data.curves,
             bpy.data.armatures, bpy.data.collections, bpy.data.worlds):
    items = list(coll)
    if items:
        bpy.data.batch_remove(items)
bpy.data.orphans_purge(do_recursive=True)

sc = bpy.context.scene
sc.name = "Character"
sc.render.engine = 'BLENDER_EEVEE'
sc.render.fps = 30
sc.frame_start, sc.frame_end = 0, 120
sc.render.resolution_x, sc.render.resolution_y = 1080, 1350
sc.render.resolution_percentage = 100
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'None'
sc.unit_settings.system = 'METRIC'
sc.unit_settings.scale_length = 1.0
for nm in ("Girl", "Render"):
    c = bpy.data.collections.new(nm)
    sc.collection.children.link(c)

w = bpy.data.worlds.new("World_Character")
sc.world = w
bpy.ops.wm.save_mainfile()
info.update(file=bpy.data.filepath, objects=len(bpy.data.objects), materials=len(bpy.data.materials))
print(json.dumps(info))
