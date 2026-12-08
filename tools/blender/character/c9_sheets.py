# Combine preview renders into two contact sheets.
def sheet(names, out_name):
    imgs = [bpy.data.images.load(os.path.join(OUT, "previews", n + ".png"), check_existing=False) for n in names]
    w, h = imgs[0].size
    big = np.zeros((h, w * len(imgs), 4), np.float32)
    for k, im in enumerate(imgs):
        px = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(px)
        big[:, k * w:(k + 1) * w] = px.reshape(h, w, 4)
        bpy.data.images.remove(im)
    out = bpy.data.images.new(out_name, w * len(names), h, alpha=True)
    out.pixels.foreach_set(big.ravel())
    out.filepath_raw = os.path.join(OUT, out_name + ".png"); out.file_format = 'PNG'; out.save()
    bpy.data.images.remove(out)
    return out_name
print(json.dumps([sheet(["x_neutral", "x_blink", "x_smile", "x_open", "x_surprised"], "render_expressions"),
                  sheet(["y_idle", "y_wave", "y_walk", "y_sit", "y_celebrate", "y_look"], "render_animations")]))
