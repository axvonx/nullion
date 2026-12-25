#!/bin/zsh
# mk.sh <looks>: build, then the rows for looking at
set -e; cd /Users/axvon/nullion/.lavish/achievements/3d; node build.mjs; zsh tools/run.sh tools/peek.mjs $1 ${2:-seven,large,six,earn}
python3 -I -c "
from PIL import Image
for d in '$1'.split(','):
    for n,ks,o in (('seven',('on','off'),'x'),('large','ab','xl')):
        a,b=[Image.open(f'out/{n}-{d}-{k}.png') for k in ks]; s=Image.new('RGB',(a.width,a.height*2)); s.paste(a,(0,0)); s.paste(b,(0,a.height)); s.save(f'out/{o}-{d}.png')"
