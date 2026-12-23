#!/bin/zsh
# touching-bodies check for one set, headless and slot-limited; from F run: ideas/lib/touch-m.sh <set> [id,id]
cd ${0:A:h}/../.. && exec tools/props/slot.sh node ideas/lib/touch-run.mjs "$@"
