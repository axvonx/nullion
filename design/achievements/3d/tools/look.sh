cd /Users/axvon/nullion/.lavish/achievements/3d; P=/private/tmp/claude-501/s/265638076916/scratchpad/ach2/st.py
zsh tools/mk.sh g2 && zsh tools/run.sh tools/shots.mjs g2 | tail -1; python3 -I -c "
from PIL import Image
a=Image.open('out/m-g2-tall-mix.png').crop((30,380,360,690)).resize((660,620),0);a.save('out/c.png')"; python3 -I $P v1.png seven-g2-on.png large-g2-a.png large-g2-b.png c.png
