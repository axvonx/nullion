#!/bin/zsh
# usage: slot.sh <command...>  — runs the command holding one of 4 shared headless-Chrome slots (RAM: 16 GB Mac).
# Waits (polling every 5 s) until a slot is free. A slot whose holder PID is dead is reclaimed.
# The command gets its own temp folder ($TMPDIR), so the Chrome it starts keeps its profile there. A watcher in its own
# session waits for this script to end, however it ends (a stopped agent is killed without a trap), then closes whatever
# Chrome still runs on that folder and removes it (owner, 2026-12-22: leftover hidden Chromes ran for up to 40 hours).
# Chrome also leaves a crash helper running each time, even when closed politely (165 of them on 2026-12-24): the watcher stops those of this command's process group.
S=/Users/axvon/nullion/.lavish/fidelity/tools/props/slots  # the 4 shared headless-Chrome slots
mkdir -p $S
while true; do
  for k in 1 2 3 4; do
    if mkdir $S/s$k 2>/dev/null; then
      echo $$ > $S/s$k/pid; trap "rm -rf $S/s$k" EXIT INT TERM
      D=$(mktemp -d /private/tmp/nslot.XXXXXX) || exit 1
      perl -MPOSIX -e '
        my ($p, $d, $g) = @ARGV; exit 0 if fork; POSIX::setsid(); exit 0 if fork;
        open STDIN, "</dev/null"; open STDOUT, ">/dev/null"; open STDERR, ">/dev/null";
        sleep 2 while kill 0, $p;
        for my $sig ("TERM", "KILL") { system "pkill", "-$sig", "-f", "--", "--user-data-dir=$d/"; sleep 3; }
        system "pkill", "-KILL", "-g", $g, "-f", "--", "^/Applications/Google Chrome.app/Contents/Frameworks/.*/chrome_crashpad_handler" if $g =~ m{^[1-9]\d+$};
        system "rm", "-rf", $d if $d =~ m{^/private/tmp/nslot\.\w+$};' $$ $D $(ps -o pgid= -p $$ | tr -d ' ') || exit 1
      TMPDIR=$D "$@"; exit $?
    fi
    p=$(cat $S/s$k/pid 2>/dev/null); if [ -n "$p" ] && ! kill -0 $p 2>/dev/null; then rm -rf $S/s$k; fi
  done
  sleep 5
done
