# Same-answer audit: linux-device-node

"Name a Linux device node": 120 pairs scored.

## Suspect aliases (score, line, alias; * = confirmed line)

- none

## Possible duplicates (score, a / b, tiers; * = a confirmed line)

- 1.56 /dev/uinput / /dev/input/uinput (Memory leak / Heisenbug)
- 1.44 /dev/rtc0 / /dev/rtc (Heisenbug / Heisenbug)
- 1.22 /dev/userio / /dev/cuse (Heisenbug / Heisenbug)
- 1.12 /dev/st0 / /dev/nst0 (Heisenbug / Heisenbug)
- 1.09 /dev/kmem / /dev/oldmem (Works on my machine / Heisenbug) *
- 1.04 /dev/vda / /dev/xvda (Null pointer exception / Null pointer exception)
- 1.03 /dev/tty0 / /dev/tty (Null pointer exception / Null pointer exception)
- 1.02 /dev/input/mice / /dev/input/mouse0 (Null pointer exception / Null pointer exception)
- 1.01 /dev/sda / /dev/vda (Null pointer exception / Null pointer exception)
- 1.01 /dev/sda / /dev/hda (Null pointer exception / Null pointer exception)
- 1.01 /dev/mem / /dev/oldmem (Null pointer exception / Heisenbug)
- 1.00 /dev/vcs / /dev/vcsa (Heisenbug / Heisenbug)
- 1.00 /dev/sda / /dev/dasda (Null pointer exception / Heisenbug)
