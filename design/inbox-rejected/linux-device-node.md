# Rejected from the linux-device-node Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-05 (REVIEW-inbox.md, owner's yes)

- /dev/network_latency (suggested: heisenbug) — /dev/network_latency is a legacy PM QoS node, long removed from kernel; not in devices.txt.
- /dev/network_throughput (suggested: heisenbug) — /dev/network_throughput is a legacy PM QoS node, long removed from kernel; not in devices.txt.

## 2026-12-07

- /dev/bttv0 (suggested: race) — Numbered per-instance node (bttv0), excluded by scope.
- /dev/cdrom (suggested: off-by-one) — Symlink, explicitly out of scope.
- /dev/ftape (suggested: race) — Recommended symlink, not a kernel-created node.
- /dev/modem (suggested: npe) — Recommended symlink, not a device node.
- /dev/mouse (suggested: npe) — Recommended symlink, not a device node.
- /dev/radio (suggested: race) — Recommended symlink, not a device node.
- /dev/ramdisk (suggested: heisenbug) — Symlink to ram0, not a node itself.
- /dev/root (suggested: race) — Symlink/alias for the root device, not a created node.
- /dev/scanner (suggested: leak) — Recommended symlink, not a device node.
- /dev/tape (suggested: leak) — Recommended symlink, not a device node.
- Media (suggested: race) — Disambiguation page title, not a device node.
