# python3 phone/sheet.py: phone/<layer>-crop.png beside phone/<layer>.png, all six rooms, on phone/sheet.png
from PIL import Image, ImageDraw, ImageFont
import os
D = os.path.dirname(os.path.abspath(__file__)); L = ['application', 'runtime', 'libraries', 'userspace', 'kernel', 'drivers']
f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 22); W, H = 390, 625; cw = 2 * W + 12; o = Image.new('RGB', (3 * cw + 4 * 40, 2 * (H + 74) + 20), '#15151b'); d = ImageDraw.Draw(o)
for i, l in enumerate(L):
    x, y = 40 + (i % 3) * (cw + 40), 20 + (i // 3) * (H + 74); d.text((x, y), f'{l.capitalize()}: now', font=f, fill='#aaa'); d.text((x + W + 12, y), 'moved shot', font=f, fill='#fff')
    for k, n in enumerate(('-crop', '')): im = Image.open(f'{D}/{l}{n}.png').convert('RGB'); c = Image.new('RGB', (W, H), '#07070b'); c.paste(im, (0, 0)); c.save(f'{D}/{l}{n}.png'); o.paste(c, (x + k * (W + 12), y + 34))
o.save(f'{D}/sheet.png')
