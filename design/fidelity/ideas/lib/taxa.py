# creature id -> (group, animal, real habitat); by eye from the recommended pictures
A={}
def a(g,rows):
    for r in rows.strip().split('\n'):
        i,n,h=[x.strip() for x in r.split('|')]; A[i]=(g,n,h)
a('Mammals','''
rabbit|Rabbit|Grassland and farm
possum|Opossum|Forest
marmot|Marmot|Mountain and cold
fetch-dog|Dog|Home and town
giraffe|Giraffe|Savanna and desert
hound|Hound|Home and town
sloth|Sloth|Forest
pack-rat|Pack rat|Savanna and desert
walrus|Walrus|Mountain and cold
kangaroo|Kangaroo|Grassland and farm
mole|Mole|Underground
cat|Cat|Home and town
beaver|Beaver|River and pond
raccoon|Raccoon|Forest
cow|Cow|Grassland and farm
hedgehog|Hedgehog|Forest
sheep|Sheep|Grassland and farm
hamster|Hamster|Home and town
bat|Bat|Underground
anteater|Anteater|Grassland and farm
meerkats|Meerkat|Savanna and desert
dolphin|Dolphin|Coast and sea
goat|Goat|Mountain and cold
elephant|Elephant|Savanna and desert
dormouse|Dormouse|Forest
monkeys|Monkey|Forest
echo-hare|Snow hare|Mountain and cold
cookie-mouse|Mouse|Home and town
private-fox|Fox|Forest
watch-pup|Puppy, as a robot|Home and town
tin-comeback-mouse|Mouse, as a tin toy|Home and town
''')
a('Birds','''
peacock|Peacock|Forest
flamingo|Flamingo|River and pond
cuckoo|Cuckoo|Forest
duck|Duck|River and pond
owl|Owl|Forest
heron|Heron|River and pond
ostrich|Ostrich|Savanna and desert
penguin|Emperor penguin|Mountain and cold
magpie|Magpie|Home and town
rooster|Rooster|Grassland and farm
pelican|Pelican|Coast and sea
shuffle-buntings|Bunting|Mountain and cold
dark-mode-pigeon|Pigeon|Home and town
refresh-finch|Finch|Forest
bell-bird|Small songbird|Home and town
loading-hen|Hen|Grassland and farm
whistle-bird|Small songbird|Home and town
two-trip-pigeon|Pigeon|Home and town
panic-hen|Hen|Grassland and farm
mirror-ducks|Duck|River and pond
round-robin|Robin|Home and town
bell-finch|Finch|Forest
posted-swift|Swift|Home and town
beep-wren|Wren|Forest
tagged-stork|Stork|River and pond
own-line-gull|Gull|Coast and sea
paper-dart-swift|Swift, folded from paper|Home and town
stubborn-puffin|Puffin|Coast and sea
hover-gate|Hummingbird|Forest
dipping-bird|Drinking-bird toy|Home and town
''')
a('Reptiles and amphibians','''
gecko|Gecko|Home and town
hoop-snake|Snake|Forest
chameleon|Chameleon|Forest
ring-lizard|Armadillo lizard|Savanna and desert
moulting-snake|Snake|Forest
tortoise|Tortoise and turtle|Savanna and desert
newt|Newt|River and pond
salamander|Fire salamander|Forest
frog|Frog|River and pond
axolotl|Axolotl|River and pond
hat-toad|Toad|River and pond
picky-toad|Toad|River and pond
''')
a('Fish','''
angler|Anglerfish|Deep sea
mudskipper|Mudskipper|Coast and sea
puffer|Pufferfish|Coast and sea
eels|Eel|Coast and sea
coelacanth|Coelacanth|Deep sea
blobfish|Blobfish|Deep sea
barreleye|Barreleye|Deep sea
lamp-ray|Ray|Coast and sea
stage-fish|Small shoaling fish|Coast and sea
fin-swimmer|Big-finned fish|Coast and sea
''')
a('Insects and spiders','''
looper|Looper caterpillar|Forest
mayfly|Mayfly|River and pond
bee|Honeybee|Grassland and farm
silverfish|Silverfish|Home and town
ant|Ant|Forest
firefly|Firefly|Grassland and farm
cricket|Cricket, made of matches|Grassland and farm
coffee-beetle|Beetle, as a coffee bean|Forest
warmup-moth|Moth|Forest
two-step-beetle|Beetle|Forest
relay-moth|Moth|Home and town
sun-beetle|Beetle|Grassland and farm
bead-roller|Beetle|Savanna and desert
held-moth|Moth|Forest
tick-striders|Water strider|River and pond
hole-queue|Small beetles|Forest
jumping-spider|Jumping spider|Home and town
trapdoor-spider|Trapdoor spider|Underground
centipede|Centipede and millipede|Underground
''')
a('Crabs, shells and other small sea life','''
glass-sponge|Glass sponge and shrimp|Deep sea
siphonophore|Siphonophore|Deep sea
iron-snail|Scaly-foot snail|Deep sea
hallucigenia|Hallucigenia, extinct|Deep sea
hermit|Hermit crab|Coast and sea
lobster|Lobster|Coast and sea
barnacle|Barnacle|Coast and sea
woodlouse|Woodlouse|Underground
retrace-crab|Crab|Coast and sea
octopus|Octopus|Coast and sea
nautilus|Nautilus|Deep sea
clam|Giant clam|Coast and sea
snail|Snail|Grassland and farm
coin-snail|Snail|Grassland and farm
jellyfish|Jellyfish|Coast and sea
water-bear|Water bear (tardigrade)|River and pond
''')
a('Plants and fungi','''
slime-mould|Slime mould (not quite a fungus)|Forest
fern|Fern|Forest
mushroom|Mushroom|Forest
mount-pot|Potted tree|Home and town
''')
B={}
def b(g,s):
    for i in s.split(): B[i]=(g,'','')
b('Robots and gadgets','bin-bot skate-bot card-bot idle-bot mode-hat gauge-crab errand-smith shim-bot three-dial-porter standby-bot big-slippers furthest-behind patch-walker backstep-tower replay-reel ghost-tray b6-vmm-costume b6-vmm-jack b6-r1-disguise quick-shadow all-ones blk-flush night-sweeper sch-tongs unbuilder arch-sign stuck-bell')
b('Tools and machines','boot tick-clock squeezebox full-windsock teapot-418 endless-roll comment-mangle sum-nutcracker loop-unroller stencil-walker one-key self-ladder runaway-quill tear-calendar section-needle sweep-shears hangup-umbrella mm-squeeze blk-retry arch-shutter folding-stair b6-vmm-cuckoo b6-r1-knocker b6-r2-padlock b6-r2-stride b6-r2-press shutting-tap obliging-stamp pretend-typewriter quiet-snuffer barrel-organ sandglass-runner pantograph finish-first-door cm-antenna la-ratchet metronome-toddler bottomless-bin rising-periscope li-opc bg-sidestep bg-wide li-etcher pipe-inchworm arch-tumble')
b('Furniture, boxes and buildings','late-frame unsaved-door drag-trunk peephole-frame lazy-parcel book-gap book-flapper stand-in made-on-look sch-livelock sch-sofa slip-mouth two-face-post stone-sleeper missing-minute half-hour-house other-window rebuilding-house glove-box fine-work-cabinet b6-ept-drawers b6-ept-screen b6-ept-chalk peek-chest cm-darkblock cm-leak lost-found-sack')
b('Toys and people-shaped things','coil signal-jack horse core-cast missing-piece b6-r1-key shortcut-tube blk-parity card-swapper bunny-suit three-bead-tumbler two-part-porter')
b('Pure shapes, light and spirits','silicon-crystal dotted-route bouncing-slab dangling-shadow long-shadow mm-tiles mm-wire arch-mosaic waiting-rings bolt-press hollow-bubble fever-haze glitch-spike three-no-wheel unknown-stain li-droplet bg-bloch bg-dots la-hide la-tweezer rut-roller moss-back dust-sleeper buddy-pair place-keeper dust-sheet wafer-roller seed-spider wall-ghost spare-bead slate-puff')
