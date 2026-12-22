#!/bin/zsh
# usage: slot.sh <command...>  — runs the command holding one of 4 shared headless-Chrome slots (RAM: 16 GB Mac).
# Waits (polling every 5 s) until a slot is free. A slot whose holder PID is dead is reclaimed.
S=/Users/axvon/nullion/.lavish/fidelity/tools/props/slots  # the 4 shared headless-Chrome slots
mkdir -p $S
while true; do
  for k in 1 2 3 4; do
    if mkdir $S/s$k 2>/dev/null; then echo $$ > $S/s$k/pid; trap "rm -rf $S/s$k" EXIT INT TERM; "$@"; exit $?; fi
    p=$(cat $S/s$k/pid 2>/dev/null); if [ -n "$p" ] && ! kill -0 $p 2>/dev/null; then rm -rf $S/s$k; fi
  done
  sleep 5
done
