# Side-by-side sheet: reference drawing + given renders, all scaled to the same height.
REF = r"C:\Users\etudiant\AppData\Local\Temp\claude\4c2e311b6431924c\cf0e44bf-59df-4c1b-b41f-9e0bd4ac38b6\images\3.png"
H = 540


def load_scaled(path):
    im = bpy.data.images.load(path, check_existing=False)
    w, h = im.size
    px = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(px)
    bpy.data.images.remove(im)
    a = px.reshape(h, w, 4)
    nw = int(round(w * H / h))
    ys = (np.arange(H) * h / H).astype(int); xs = (np.arange(nw) * w / nw).astype(int)
    return a[ys][:, xs]


parts = [load_scaled(REF)] + [load_scaled(os.path.join(OUT, "previews", n + ".png")) for n in COMPARE]
big = np.concatenate(parts, axis=1)
out = bpy.data.images.new(COMPARE_OUT, big.shape[1], H, alpha=True)
out.pixels.foreach_set(big.ravel())
out.filepath_raw = os.path.join(OUT, "previews", COMPARE_OUT + ".png"); out.file_format = 'PNG'; out.save()
bpy.data.images.remove(out)
print(COMPARE_OUT)
