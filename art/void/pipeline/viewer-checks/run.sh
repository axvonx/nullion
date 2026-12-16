#!/bin/zsh
# Shoots the r11 viewer in headless Chrome and runs probes. Usage: run.sh <out-dir> '<json steps>'
# steps: [["name", "<js expression returning a value>"], ...]; each step's value is printed and a PNG saved as r11-<name>.png.
# Starts a static server on 5301 and Chrome (muted, fresh profile) on 9341, and always stops both.
set -e
V=${VIEWER_DIR:-$HOME/nullion/.lavish/void-achievements}
OUT=${1:?out dir}; STEPS=${2:-'[]'}
cd $V; python3 -m http.server 5301 >/dev/null 2>&1 & SRV=$!
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --mute-audio --remote-debugging-port=9341 \
  --user-data-dir=$OUT/chrome-profile about:blank >/dev/null 2>&1 & CH=$!
trap 'kill $CH $SRV 2>/dev/null' EXIT
sleep 5
timeout 300 node ${0:A:h}/shoot.mjs $OUT "$STEPS"
