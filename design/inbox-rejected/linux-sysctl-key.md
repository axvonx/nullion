# Rejected from the linux-sysctl-key Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- pty (suggested: race) — kernel.pty is a directory of keys, not itself a tunable.
- random (suggested: leak) — kernel.random is a directory of keys, and the bare word is not a key.

## 2026-12-07

- fs.aio-max-nr & fs.aio-nr | aio-nr & aio-max-nr (suggested: leak) — Two keys joined with ampersand; not a single typeable key.
- fs.file-max & fs.file-nr | file-max & file-nr (suggested: leak) — Two keys joined with ampersand; not a single typeable key.
- fs.inode-nr & fs.inode-state | inode-nr & inode-state (suggested: leak) — Two keys joined with ampersand; not a single typeable key.
- kernel.overflowuid & kernel.overflowgid | overflowgid & overflowuid (suggested: leak) — Two keys joined with ampersand; not a single typeable key.
- softlockup_sys_info & hardlockup_sys_info (suggested: heisenbug) — Two keys joined with ampersand, no subtree prefix; not a single key.

## 2026-12-23, taken out of play by accepted-audit.py

- net.netfilter.nf_conntrack_helper — Removed in Linux 6.0 with automatic helper assignment; no current kernel defines it
