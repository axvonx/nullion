# Source audit: linux-device-node (Name a Linux device node)

Status approved, 114 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Hardware buses, timers, watchdogs and legacy ports · ~12 in bank · 8 verified missing

Missing: /dev/ptp0, /dev/tpmrm0, /dev/gpiochip0, /dev/lirc0, /dev/watchdog0, /dev/spidev0.0, /dev/rtc1, /dev/usb/lp0

- ~ local `kernel/linux-src/drivers/rtc`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ~ local `kernel/linux-src/drivers/watchdog`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ~ local `kernel/linux-src/drivers/ptp`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig

## Graphics, framebuffer, video and DVB · ~8 in bank · 7 verified missing

Missing: /dev/dri/renderD128, /dev/video1, /dev/dvb/adapter0/demux0, /dev/dvb/adapter0/dvr0, /dev/dvb/adapter0/net0, /dev/nvidia-uvm, /dev/nvidia-modeset

- ~ local `kernel/linux-src/drivers/gpu/drm`: 69 entries, 0 already in the bank, 69 new (shares almost nothing with the bank: probably not a list of this category). New: exynos, sun4i, logicvc, vc4, imx, lima, clients, xen, Kconfig, atmel hlcdc
- ~ local `kernel/linux-src/drivers/media/dvb-core`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig

## Audio, sound and MIDI · ~3 in bank · 7 verified missing

Missing: /dev/snd/controlC0, /dev/snd/pcmC0D0p, /dev/snd/seq, /dev/snd/timer, /dev/snd/midiC0D0, /dev/sequencer, /dev/midi0

- ~ local `kernel/linux-src/sound/core`: 2 entries, 0 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: seq, Kconfig

## Terminals, consoles and pseudo-terminals · ~12 in bank · 6 verified missing

Missing: /dev/ttyAMA0, /dev/ttyS1, /dev/ttyS2, /dev/ttyGS0, /dev/vcsu, /dev/xconsole

- ~ local `kernel/linux-src/drivers/tty`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, serdev, hvc, serial
- ✓ local `refs/git/man-pages/man4`: 40 entries, 5 already in the bank, 35 new. New: cciss, mouse, hpsa, tty ioctl, intro, sd, loop, rtc, mem, wavelan

## Block, SCSI, tape and optical storage · ~18 in bank · 6 verified missing

Missing: /dev/nvme1n1, /dev/vdb, /dev/dm-0, /dev/zram0, /dev/rbd0, /dev/osst0

- ~ local `kernel/linux-src/drivers/block`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: rnull, zram, null blk, Kconfig, rnbd, drbd, mtip32xx
- ~ local `kernel/linux-src/drivers/scsi`: 25 entries, 0 already in the bank, 25 new (shares almost nothing with the bank: probably not a list of this category). New: mpt3sas, smartpqi, aic94xx, leapraid, csiostor, mpi3mr, Kconfig, elx, qla2xxx, bnx2i

## Virtualization and hypervisor interfaces · ~5 in bank · 6 verified missing

Missing: /dev/vsock, /dev/vhost-scsi, /dev/xen/evtchn, /dev/xen/privcmd, /dev/xen/gntdev, /dev/vfio/1

- ~ local `kernel/linux-src/drivers/vhost`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ~ local `kernel/linux-src/drivers/xen`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ~ local `kernel/linux-src/virt/kvm`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig

## Memory, entropy and CPU-introspection pseudo-devices · ~16 in bank · 4 verified missing

Missing: /dev/cpu_dma_latency, /dev/network_latency, /dev/network_throughput, /dev/vga_arbiter

- ~ local `kernel/linux-src/drivers/char`: 6 entries, 0 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: hw random, tpm, Kconfig, agp, xillybus, ipmi
- ✓ local `refs/git/man-pages/man4`: 40 entries, 5 already in the bank, 35 new. New: cciss, mouse, hpsa, tty ioctl, intro, sd, loop, rtc, mem, wavelan

## Networking, tunnels and RDMA fabrics · ~8 in bank · 4 verified missing

Missing: /dev/rdma_cm, /dev/infiniband/rdma_cm, /dev/infiniband/umad0, /dev/tap1

- ✗ local `kernel/linux-src/drivers/infiniband/core`: no such path under ~/nullion-corpora
- ~ local `kernel/linux-src/drivers/net`: 23 entries, 0 already in the bank, 23 new (shares almost nothing with the bank: probably not a list of this category). New: ieee802154, pcs, mdio, can, fddi, ipa, plip, ppp, thunderbolt, Kconfig

## Storage control, device-mapper and filesystem helpers · ~6 in bank · 3 verified missing

Missing: /dev/nbd0, /dev/cachefiles, /dev/ublk-control

- ~ local `kernel/linux-src/drivers/md`: 5 entries, 0 already in the bank, 5 new (shares almost nothing with the bank: probably not a list of this category). New: vdo, persistent data, bcache, Kconfig, pcache
- ~ local `kernel/linux-src/fs/fuse`: 24 entries, 0 already in the bank, 24 new (shares almost nothing with the bank: probably not a list of this category). New: trace, xattr, req timeout, sysctl, cuse, poll, Kconfig, virtio fs, backing, dir

## Input, HID and legacy USB-misc devices · ~12 in bank · 2 verified missing

Missing: /dev/serio_raw0, /dev/usb/hiddev0

- ~ local `kernel/linux-src/drivers/input`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: misc, serio, tablet, touchscreen, rmi4, Kconfig, mouse, gameport, joystick, keyboard
- ~ local `kernel/linux-src/drivers/hid`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: usbhid, amd sfh hid, intel ish hid, intel thc hid, surface hid, Kconfig, bpf, i2c hid
