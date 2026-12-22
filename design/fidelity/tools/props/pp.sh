#!/bin/zsh
# pp.sh <layer> [day] [solo id] [outdir]: build the props page for one layer and shoot its card (and view) to
# <outdir>/<layer>/card[-d<day>][-<solo>].png (outdir default: /Users/axvon/nullion/.lavish/fidelity/tools/props/out). Prints the page's errors and boxes.
set -e
T=/Users/axvon/nullion/.lavish/fidelity/tools/props; F=/Users/axvon/nullion/.lavish/fidelity; l=$1; O=${4:-$T/out}
mkdir -p $O/$l; cd $F && python3 -I build.py --props3t --only $l --out $O/$l/p.html >/dev/null
$T/slot.sh node $T/ppeek.mjs $O/$l/p.html $O/$l/card${2:+-d$2}${3:+-$3}.png $l ${2:-1} ${3:-}
