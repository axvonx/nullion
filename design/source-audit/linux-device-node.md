# Source audit: linux-device-node (Name a Linux device node)

Status approved, 112 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## hardware and platform nodes · ~19 in bank · 11 verified missing

Missing: /dev/vsock, /dev/gpiomem, /dev/zfs, /dev/vmci, /dev/vboxguest, /dev/cpu_dma_latency, /dev/sgx_enclave, /dev/kfd, /dev/vga_arbiter, /dev/nvidia-uvm, /dev/sequencer

- ~ local `kernel/linux-src/drivers/watchdog`: 1 entries, 0 already in the bank, 1 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Kconfig
- ~ github `torvalds/linux drivers/misc`: 49 entries, 0 already in the bank, 49 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Kconfig, ad525x dpot, ad525x dpot i2c, ad525x dpot spi, apds9802als, atmel ssc, bh1770glc, cs5535 mfgpt, ds1682, dummy irq

## subsystem and vendor subdirectories · ~5 in bank · 4 verified missing

Missing: /dev/snd/seq, /dev/dri/renderD128, /dev/snd/timer, /dev/xen/evtchn

- ~ github `torvalds/linux drivers/input`: 18 entries, 0 already in the bank, 18 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Kconfig, apm power, evdev, ff core, ff memless, input, input compat, input core private, input leds, input mt
- ~ github `torvalds/linux drivers/gpu/drm`: 105 entries, 0 already in the bank, 105 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Kconfig, atomic, atomic helper, atomic state helper, atomic uapi, auth, blend, bridge, bridge helper, buddy

## terminals and pseudo-terminals · ~6 in bank · 1 verified missing

Missing: /dev/vcsu

- ~ local `kernel/linux-src/drivers/tty`: 4 entries, 0 already in the bank, 4 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Kconfig, serdev, hvc, serial

## block and mapper control nodes · ~4 in bank · 1 verified missing

Missing: /dev/ublk-control

- ~ local `kernel/linux-src/drivers/md`: 5 entries, 0 already in the bank, 5 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: vdo, persistent data, bcache, Kconfig, pcache
- ~ local `kernel/linux-src/fs/btrfs`: 67 entries, 0 already in the bank, 67 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: super, space info, extent io tree, ulist, extent io, extent map, send, backref, root tree, sysfs

## memory and kernel pseudo-devices · ~9 in bank · 0 verified missing

- ~ local `kernel/linux-src/drivers/char`: 6 entries, 0 already in the bank, 6 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: hw random, tpm, Kconfig, agp, xillybus, ipmi
