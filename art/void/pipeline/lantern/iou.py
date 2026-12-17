"""Master study check: the study render's silhouette against img/15's (lantern pixels: red over blue by 20)."""
import sys
import numpy as np
from PIL import Image
def norm(mask, n=96):
    ys, xs = np.nonzero(mask); m = mask[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    return np.asarray(Image.fromarray((m * 255).astype('uint8')).resize((n, n), Image.BILINEAR)) > 127, (xs.max() - xs.min() + 1) / (ys.max() - ys.min() + 1)
a = np.asarray(Image.open('../refs/lantern/img/15.jpg').convert('RGB')).astype(int)
photo = a[:, :, 0] > a[:, :, 2] + 20
# the flame is white, not red: fill each row between the lantern's outermost pixels
for y in np.nonzero(photo.any(1))[0]:
    xs = np.nonzero(photo[y])[0]; photo[y, xs.min():xs.max() + 1] = True
r = np.asarray(Image.open(sys.argv[1]).convert('RGBA'))[:, :, 3] > 127
pm, pa = norm(photo); rm, ra = norm(r)
iou = (pm & rm).sum() / (pm | rm).sum()
print(f'IoU {iou:.3f}  aspect photo {pa:.2f} render {ra:.2f}')
o = np.zeros((96, 96, 3), 'uint8'); o[pm & rm] = (230, 230, 230); o[pm & ~rm] = (240, 120, 90); o[rm & ~pm] = (90, 150, 240)
Image.fromarray(o).resize((288, 288), Image.NEAREST).save(sys.argv[2])
