#!/bin/zsh
# review.sh <agent work dir> <out.png> <layer...>: stack each layer's contact sheet and its day views into one picture for the coordinator.
set -e
W=$1; O=$2; shift 2; f=()
for l in $@; do s=$W/s-$l.png; [ -f $s ] || { echo "no sheet $s"; exit 1; }; f+=($s); v=($W/$l/card-d[123]-view.png(N)); [ ${#v} -gt 0 ] || { echo "no views for $l"; exit 1; }; magick $v -resize 530x +append /tmp/rv-$$-$l.png; f+=(/tmp/rv-$$-$l.png); done
magick $f -background '#222' -append $O; rm -f /tmp/rv-$$-*.png
