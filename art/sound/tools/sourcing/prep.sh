#!/bin/bash
# prep.sh src.mp3 start dur out.mp3
set -e
tmp=$(mktemp /private/tmp/claude-501/s/501662196619/scratchpad/p5-app-rt/raw/tXXXX).wav
fo=$(python3 -c "print(max(0,$3-0.02))")
ffmpeg -v error -y -ss $2 -t $3 -i "$1" -ac 1 -ar 44100 -af "${5:+$5,}afade=t=out:st=$fo:d=0.02" $tmp
mx=$(ffmpeg -v info -i $tmp -af volumedetect -f null - 2>&1 | grep max_volume | sed 's/.*max_volume: \(-*[0-9.]*\) dB/\1/')
g=$(python3 -c "print(-1-($mx))")
ffmpeg -v error -y -i $tmp -af "volume=${g}dB" -codec:a libmp3lame -q:a 2 "$4"
rm $tmp
