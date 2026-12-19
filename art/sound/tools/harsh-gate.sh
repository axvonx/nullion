#!/bin/bash
# The harsh gate's measuring loop (owner, round 11): render every option the page holds that r11/harsh.json does not
# score yet, score it (harsh11.py), rebuild the page, and repeat, since scoring a harsh option makes the page offer its
# toned-down tiers, which need rendering and scoring in turn. Ends when a pass renders nothing new.
#   PY=<python with mosqito> bash harsh-gate.sh      (uv venv -p 3.12 <dir>; VIRTUAL_ENV=<dir> uv pip install mosqito matplotlib)
set -euo pipefail
: "${PY:?set PY to a python with mosqito}"
cd "$(dirname "$0")/../../../.."
R11=.lavish/sfx-lab/r11
[ -f $R11/harsh.json ] || echo '{}' > $R11/harsh.json
for pass in 1 2 3 4; do
  npx vite build -c .lavish/sfx-lab/vite.r11.config.ts >/dev/null
  out=$(mktemp -d "${TMPDIR:-/tmp}/harsh-gate.XXXXXX")
  SKIP=$R11/harsh.json NO_ANSWERS=1 node $R11/tools/render11.mjs "$out"
  n=$(find "$out" -name '*.wav' | wc -l | tr -d ' ')
  "$PY" $R11/tools/harsh11.py "$out" $R11/harsh.json 2> >(grep -v -e RuntimeWarning -e 'S = 0.11' >&2)
  rm -rf "$out"
  if [ "$n" = 0 ]; then echo "harsh-gate: done after pass $pass"; exit 0; fi
done
echo "harsh-gate: still rendering new options after 4 passes" >&2
exit 1
