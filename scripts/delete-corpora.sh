#!/bin/sh
# Delete the local ~/nullion-corpora to free disk space, once its backup on the Development SSD holds all of it.
#
#   scripts/delete-corpora.sh [--dry-run] [--force]
#
# Refuses unless the latest `corpora` snapshot is current: a restic dry-run backup must find no new or changed file
# (it compares size, mtime and inode with the snapshot, so it is exact, unlike the stamp's age). Also refuses on
# unfinished downloads (*.part, which backups skip), when a process has a file open in the corpora, or when the
# repository fails `restic check`. --force skips the snapshot and *.part checks (not the open files or the check).
# Bring it back with scripts/restore-corpora.sh.
set -eu
SRC="${NULLION_CORPORA:-$HOME/nullion-corpora}"
REPO="${NULLION_CORPORA_BACKUP:-/Volumes/Development/backups/nullion-corpora.restic}"
DRY= FORCE=
for a in "$@"; do
  case "$a" in
    --dry-run) DRY=1 ;;
    --force) FORCE=1 ;;
    *) echo "delete-corpora: unknown argument $a" >&2; exit 2 ;;
  esac
done
R="restic -r $REPO --insecure-no-password"
die() { echo "delete-corpora: $*" >&2; exit 1; }

[ -d "$SRC" ] || die "$SRC does not exist"
[ -f "$REPO/config" ] || die "no restic repository at $REPO (is the Development volume mounted?)"
OPEN=$(lsof -Fn 2>/dev/null | grep -F "n$SRC/" | head -5 || true)
[ -z "$OPEN" ] || die "files in $SRC are open (a bank run?):
$OPEN"
$R check -q || die "restic check failed on $REPO"

PROBLEMS=
if find "$SRC" -name '*.part' | grep -q .; then
  PROBLEMS="unfinished downloads (*.part) in $SRC, which backups skip"
fi
SUMMARY=$($R backup "$SRC" --tag corpora --exclude '*.part' --dry-run --json | grep '"message_type":"summary"' | python3 -c '
import json, sys
s = json.loads(sys.stdin.read())
print(s["files_new"], s["files_changed"], s["files_unmodified"])')
set -- $SUMMARY
NEW=$1 CHANGED=$2 SAME=$3
echo "against the latest snapshot: $NEW new, $CHANGED changed, $SAME unchanged files"
if [ "$NEW" -ne 0 ] || [ "$CHANGED" -ne 0 ]; then
  PROBLEMS="${PROBLEMS:+$PROBLEMS; }the backup is outdated ($NEW new, $CHANGED changed files): run scripts/backup-corpora.sh"
fi
if [ -n "$PROBLEMS" ]; then
  [ -n "$FORCE" ] || die "refusing: $PROBLEMS (--force deletes anyway, losing them)"
  echo "delete-corpora: --force: deleting despite: $PROBLEMS" >&2
fi

echo "$(du -sh "$SRC" | cut -f1) in $SRC"
if [ -n "$DRY" ]; then
  echo "delete-corpora: dry run, nothing deleted"
  exit 0
fi
rm -rf "$SRC"
echo "delete-corpora: deleted $SRC (restore with scripts/restore-corpora.sh)"
