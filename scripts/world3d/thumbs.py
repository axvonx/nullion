"""Cuts each room's little picture for the layer stack out of its still (src/ui/layer-thumbs/<layer>.webp).

Run it again after scripts/world3d/stills.mjs has baked a room anew:  python3 scripts/world3d/thumbs.py [room...]
"""
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
W, H = 220, 90
# The middle of each cut in the wide still (480 across), chosen by eye: the room's most telling thing, and not its sign, whose words the badge under it has already.
AT = {
    'application': (370, 300), 'runtime': (350, 385), 'libraries': (327, 350), 'userspace': (345, 290), 'kernel': (385, 300),
    'drivers': (255, 285), 'firmware': (375, 275), 'ring-1': (255, 283), 'ring-2': (240, 285), 'ring-3': (370, 300),
    'internet': (300, 265), 'browser': (345, 250), 'bytecode': (360, 330), 'jit': (190, 305), 'linker': (130, 300),
    'kernel-entry': (120, 375), 'kernel-vfs': (240, 230), 'kernel-mm': (160, 300), 'kernel-block': (170, 378), 'kernel-sched': (150, 290),
    'kernel-arch': (215, 270), 'bus-fabric': (370, 290), 'vmm': (240, 320), 'ept': (235, 300), 'smram': (140, 330),
    'me-minix-user': (130, 310), 'me-minix-kern': (240, 330), 'microcode': (110, 270), 'uarch': (240, 290), 'rtl': (110, 310),
    'cmos': (250, 350), 'litho': (370, 335), 'bandgap': (120, 330), 'landauer': (240, 355),
}

stills = json.loads((ROOT / 'src/render/world3d/rooms.json').read_text())['stills']
if set(stills) != set(AT):
    sys.exit(f'thumbs: rooms and cuts differ: {sorted(set(stills) ^ set(AT))}')
out = ROOT / 'src/ui/layer-thumbs'
out.mkdir(exist_ok=True)
for room in sys.argv[1:] or AT:
    x, y = AT[room]
    im = Image.open(ROOT / 'public/world' / stills[room]['wide']).convert('RGB')
    left = max(0, min(im.width - W, x - W // 2))
    im.crop((left, y - H // 2, left + W, y + H // 2)).save(out / f'{room}.webp', 'WEBP', quality=82, method=6)
