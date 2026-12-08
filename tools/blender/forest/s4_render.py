# Stage 4: render from Camera_Main, then add a soft bloom in numpy (no compositor dependency).
RES = globals().get("RES", (960, 544))
SAMPLES = globals().get("SAMPLES", 16)
NAME = globals().get("NAME", "preview")
sc = bpy.context.scene
sc.render.resolution_x, sc.render.resolution_y = RES
sc.render.resolution_percentage = 100
sc.eevee.taa_render_samples = SAMPLES
sc.render.film_transparent = False
sc.render.image_settings.file_format = 'PNG'
raw = os.path.join(OUT, NAME + "_raw.png")
sc.render.filepath = raw
bpy.ops.render.render(write_still=True)

img = bpy.data.images.load(raw, check_existing=False)
w, h = img.size
px = np.empty(w * h * 4, dtype=np.float32); img.pixels.foreach_get(px)
px = px.reshape(h, w, 4)
rgb = px[..., :3]
lum = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
bright = rgb * np.clip((lum - 0.62) / 0.3, 0, 1)[..., None]

def blur(a, r):
    for axis in (0, 1):
        c = np.cumsum(np.pad(a, [(r + 1, r) if i == axis else (0, 0) for i in range(3)], mode='edge'), axis=axis)
        hi = np.take(c, np.arange(2 * r + 1, c.shape[axis]), axis=axis)
        lo = np.take(c, np.arange(0, c.shape[axis] - 2 * r - 1), axis=axis)
        a = (hi - lo) / (2 * r + 1)
    return a

bloom = np.zeros_like(rgb)
for r, wgt in ((max(2, w // 320), 0.5), (max(4, w // 120), 0.45), (max(8, w // 48), 0.4)):
    b = bright
    for _ in range(2):
        b = blur(b, r)
    bloom += b * wgt
out = 1 - (1 - rgb) * (1 - np.clip(bloom, 0, 1))  # screen blend
px[..., :3] = out
img.pixels.foreach_set(px.ravel())
final = os.path.join(OUT, NAME + ".png")
img.filepath_raw = final; img.file_format = 'PNG'; img.save()
bpy.data.images.remove(img)
print("rendered", final, w, h)
