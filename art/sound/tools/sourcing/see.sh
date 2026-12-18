#!/bin/bash
# see.sh out.png id... : full-file spectrograms stacked (960 wide), file name drawn
B=/private/tmp/claude-501/s/501662196619/scratchpad/p5-app-rt; args=(); n=0
for i in "${@:2}"; do ffmpeg -v error -y -i $B/raw/$i.mp3 -lavfi "showspectrumpic=s=960x150:legend=1:scale=log,scale=1240:-2" $B/png/raw-$i.png; args+=(-i $B/png/raw-$i.png); n=$((n+1)); done
if [ $n -gt 1 ]; then ffmpeg -v error -y "${args[@]}" -filter_complex vstack=$n $B/png/$1; else cp $B/png/raw-$2.png $B/png/$1; fi
