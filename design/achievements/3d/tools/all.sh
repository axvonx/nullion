#!/bin/zsh
# build, shoot the menus, the seven tiers and the films, then the sheets
set -e; cd /Users/axvon/nullion/.lavish/achievements/3d; S=/Users/axvon/nullion/.lavish/fidelity/tools/props/slot.sh
node build.mjs; zsh $S node tools/shots.mjs; zsh $S node tools/peek.mjs abc seven
python3 -I -c "
from PIL import Image
for d in 'abc':
    a,b=[Image.open(f'out/p-{d}-seven{k}.png').convert('RGB') for k in ('','-off')]
    s=Image.new('RGB',(a.width,a.height*2+6),'#14121b');s.paste(a,(0,0));s.paste(b,(0,a.height+6));s.save(f'out/seven-{d}.png')"
for d in a b c; do zsh $S node tools/film.mjs $d; ffmpeg -y -loglevel error -i ../earned-$d.mp4 -vf "select='not(mod(n-12,13))*lt(mod(n,117),110)',crop=420:456,scale=210:-1:flags=neighbor,tile=8x3" -frames:v 1 out/film-$d.png; done
zsh $S node tools/sheets.mjs
