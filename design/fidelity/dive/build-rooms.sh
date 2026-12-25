#!/bin/zsh
# build-rooms.sh [layers...]: rebuild the layers' own pages, four at a time
cd ${0:A:h}/..; L=($@); [ ${#L} = 0 ] && L=(application runtime libraries userspace kernel drivers firmware ring-1 ring-2 ring-3)
print -l $L | xargs -P 4 -I{} sh -c 'python3 -I build.py --props3t --play --only {} --out layer-{}.html > /tmp/nbuild-{}.log 2>&1 || { echo "{} FAILED"; tail -5 /tmp/nbuild-{}.log; }'
