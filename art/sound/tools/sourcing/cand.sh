#!/bin/bash
# cand.sh id start dur name -> ../cand/name.mp3 + ../png/name.png ; prints dur and analyze
set -e
B=/private/tmp/claude-501/s/501662196619/scratchpad/p5-app-rt; mkdir -p $B/cand
$B/tools/prep.sh $B/raw/$1.mp3 $2 $3 $B/cand/$4.mp3 "$5"
ffmpeg -v error -y -i $B/cand/$4.mp3 -lavfi "showspectrumpic=s=480x200:legend=0:scale=log" $B/png/$4.png
python3 /Users/axvon/nullion/.lavish/sfx-lab/r11/tools/analyze.py $B/cand/$4.mp3 | python3 -c "import json,sys;d=json.load(sys.stdin);print('$4',{k:d[k] for k in ('dur_s','attack_ms','decay_ms','centroid_hz','flatness','f0_hz','f0_note','onsets_ms')},[p for p in d['partials'][:3]])"
