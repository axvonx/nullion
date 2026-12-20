#!/bin/sh
# Restore ~/nullion-corpora from its restic backup on the Development SSD (see backup-corpora.sh).
#
#   scripts/restore-corpora.sh [--dry-run] [--snapshot ID] [--target DIR]
#
# Restores the latest `corpora` snapshot (or --snapshot ID) into DIR.restoring, verifies every restored file against
# the repository, then renames it to DIR, so a failed restore never leaves a half-filled corpora directory.
# Refuses when DIR already exists (delete or move it first) or the disk lacks room for the snapshot.
set -eu
DEST="${NULLION_CORPORA:-$HOME/nullion-corpora}"
REPO="${NULLION_CORPORA_BACKUP:-/Volumes/Development/backups/nullion-corpora.restic}"
SNAP=latest
DRY=
while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run) DRY=1 ;;
    --snapshot) SNAP="$2"; shift ;;
    --target) DEST="$2"; shift ;;
    *) echo "restore-corpora: unknown argument $1" >&2; exit 2 ;;
  esac
  shift
done
R="restic -r $REPO --insecure-no-password"
die() { echo "restore-corpora: $*" >&2; exit 1; }

[ -f "$REPO/config" ] || die "no restic repository at $REPO (is the Development volume mounted?)"
[ -e "$DEST" ] && die "$DEST already exists: move or delete it first"
[ -e "$DEST.restoring" ] && die "$DEST.restoring exists (an earlier restore stopped): delete it first"

# The snapshot's one path is where the corpora lived at backup time; restore that subtree, not its parents.
INFO=$($R snapshots --tag corpora --json "$SNAP" | python3 -c '
import json, sys
s = json.load(sys.stdin)
assert len(s) == 1, f"expected one snapshot, got {len(s)}"
assert len(s[0]["paths"]) == 1, f"snapshot has paths {s[0]['paths']}"
print(s[0]["short_id"], s[0]["time"].split(".")[0], s[0]["summary"]["total_bytes_processed"], s[0]["paths"][0])')
set -- $INFO
ID=$1 TIME=$2 BYTES=$3 SRCPATH=$4
PARENT=$(dirname "$DEST")
[ -d "$PARENT" ] || die "$PARENT does not exist"
AVAIL=$(( $(df -k "$PARENT" | awk 'NR==2 {print $4}') * 1024 ))
echo "snapshot $ID ($TIME), $(( BYTES / 1073741824 )) GiB of $SRCPATH -> $DEST; $(( AVAIL / 1073741824 )) GiB free"
[ "$AVAIL" -gt $(( BYTES + 5 * 1073741824 )) ] || die "not enough free space: need the snapshot's size plus 5 GiB"

if [ -n "$DRY" ]; then
  $R restore "$ID:$SRCPATH" --target "$DEST.restoring" --dry-run
  echo "restore-corpora: dry run, nothing written"
  exit 0
fi
$R restore "$ID:$SRCPATH" --target "$DEST.restoring" --verify
mv "$DEST.restoring" "$DEST"
chmod 755 "$DEST"  # restic leaves the target directory 700
echo "restore-corpora: restored snapshot $ID into $DEST"
