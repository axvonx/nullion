#!/bin/zsh
# Run one headless Blender at a time across all agents: blender1.sh <args to Blender...>
L=/private/tmp/claude-501/s/565673579107/scratchpad/locks/blender.lock
until mkdir $L 2>/dev/null; do
  if [[ -f $L/pid ]] && ! kill -0 $(cat $L/pid) 2>/dev/null; then rm -rf $L; continue; fi
  sleep 5
done
echo $$ > $L/pid
trap 'rm -rf $L' EXIT INT TERM
/Applications/Blender.app/Contents/MacOS/Blender "$@"
