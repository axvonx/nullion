# Scoring: linux-device-node (Name a Linux device node)

110 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 27 (25%) | 27 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 81 (74%) | 81 | 0 |

Same tier as today: 110/110 (100%).

## Off-by-one (1)

/dev/null 5.3 [1037c 69q 2f 0s 0p]

## Null pointer exception (27)

/dev/sda 4.1 [0c 0q 0f 0s 35p], /dev/zero 4.1 [66c 0q 3f 0s 0p], /dev/random 3.9 [0c 0q 1f 0s 0p], /dev/urandom 3.9 [0c 0q 0f 0s 146p], /dev/console 3.5 [0c 0q 0f 0s 0p], /dev/hda 3.4 [0c 0q 0f 0s 4p], /dev/tty 3.3 [0c 0q 0f 0s 13p], /dev/vda 3.0 [0c 0q 0f 0s 0p], /dev/video0 3.0 [962c 0q 0f 0s 4p], /dev/pts/0 2.8 [0c 0q 0f 0s 8p], /dev/ttyS0 2.8 [0c 0q 0f 0s 6p], /dev/tty0 2.8 [902c 0q 0f 0s 2p], /dev/input/event0 2.8 [0c 0q 0f 0s 0p], /dev/mem 2.6 [0c 0q 1f 0s 0p], /dev/sr0 2.6 [0c 0q 0f 0s 2p], /dev/nvme0n1 2.6 [0c 0q 0f 0s 10p], /dev/input/mice 2.5 [0c 0q 0f 0s 0p], /dev/loop0 2.4 [839c 0q 0f 0s 1p], /dev/xvda 2.4 [0c 0q 0f 0s 0p], /dev/input/mouse0 2.4 [0c 0q 0f 0s 1p], /dev/ram0 2.3 [0c 0q 0f 0s 2p], /dev/ttyUSB0 2.3 [0c 0q 0f 0s 9p], /dev/mmcblk0 2.3 [0c 0q 0f 0s 1p], /dev/kvm 2.2 [0c 0q 0f 0s 24p], /dev/fuse 2.1 [0c 0q 0f 0s 0p], /dev/dsp 2.1 [0c 0q 0f 0s 10p], /dev/md0 2.0 [0c 0q 0f 0s 1p]

## Memory leak (1)

/dev/uinput 1.4 [0c 54q 0f 0s 10p]

## Race condition (0)



## Heisenbug (81)

/dev/fb0 2.0 [612c 0q 0f 0s 11p], /dev/fd0 2.0 [0c 0q 0f 0s 1p], /dev/net/tun 1.9 [0c 0q 0f 0s 0p], /dev/kmsg 1.9 [0c 0q 0f 0s 0p], /dev/nvidia0 1.8 [0c 0q 0f 0s 2p], /dev/dri/card0 1.8 [0c 0q 0f 0s 1p], /dev/ttyACM0 1.8 [0c 0q 0f 0s 5p], /dev/lp0 1.8 [0c 0q 0f 0s 4p], /dev/ptmx 1.6 [1277c 0q 0f 0s 1p], /dev/audio 1.6 [0c 0q 0f 0s 0p], /dev/nvidiactl 1.6 [0c 0q 0f 0s 1p], /dev/ppp 1.6 [0c 0q 0f 0s 1p], /dev/rfkill 1.5 [0c 0q 0f 0s 0p], /dev/rtc0 1.4 [0c 0q 0f 0s 1p], /dev/tap0 1.4 [0c 0q 0f 0s 0p], /dev/watchdog 1.4 [0c 0q 0f 0s 0p], /dev/mixer 1.4 [0c 0q 0f 0s 0p], /dev/kmem 1.4 [0c 0q 0f 0s 7p], /dev/tpm 1.4 [0c 0q 0f 0s 1p], /dev/port 1.4 [0c 0q 0f 0s 0p], /dev/vcs 1.3 [0c 0q 0f 0s 0p], /dev/dasda 1.3 [869c 0q 0f 0s 0p], /dev/parport0 1.3 [0c 0q 0f 0s 0p], /dev/nvram 1.3 [1446c 0q 0f 0s 0p], /dev/psaux 1.3 [0c 0q 0f 0s 0p], /dev/i2c-0 1.2 [0c 0q 0f 0s 0p], /dev/hwrng 1.2 [0c 0q 0f 0s 8p], /dev/input/js0 1.2 [0c 0q 0f 0s 1p], /dev/spi0 1.2 [0c 0q 0f 0s 0p], /dev/can0 1.1 [540c 0q 0f 0s 0p], /dev/hvc0 1.1 [0c 0q 0f 0s 0p], /dev/mergemem 1.0 [0c 0q 0f 0s 0p], /dev/sg0 1.0 [0c 0q 0f 0s 0p], /dev/mapper/control 1.0 [679c 0q 0f 0s 0p], /dev/nb0 1.0 [581c 0q 0f 0s 0p], /dev/rfcomm0 1.0 [0c 0q 0f 0s 0p], /dev/cuse 1.0 [0c 0q 0f 0s 2p], /dev/autofs 1.0 [0c 0q 0f 0s 0p], /dev/vcsa 1.0 [0c 0q 0f 0s 0p], /dev/agpgart 1.0 [0c 0q 0f 0s 0p], /dev/vhost-net 0.9 [0c 0q 0f 0s 1p], /dev/mtd0 0.9 [210c 0q 0f 0s 0p], /dev/hpet 0.9 [685c 0q 0f 0s 0p], /dev/apm_bios 0.9 [314c 0q 0f 0s 1p], /dev/loop-control 0.9 [0c 0q 0f 0s 0p], /dev/crash 0.9 [0c 0q 0f 0s 0p], /dev/vmmon 0.9 [0c 0q 0f 0s 0p], /dev/nnpfs0 0.8 [0c 0q 0f 0s 0p], /dev/st0 0.8 [0c 0q 0f 0s 1p], /dev/cpu/microcode 0.8 [0c 0q 0f 0s 0p], /dev/uhid 0.8 [0c 0q 0f 0s 0p], /dev/nst0 0.8 [0c 0q 0f 0s 0p], /dev/mcelog 0.8 [616c 0q 0f 0s 0p], /dev/sexec 0.7 [0c 0q 0f 0s 0p], /dev/vfio/vfio 0.7 [0c 0q 0f 0s 0p], /dev/cpu/0/cpuid 0.7 [0c 0q 0f 0s 0p], /dev/systrace 0.7 [75c 0q 0f 0s 0p], /dev/ttyprintk 0.6 [0c 0q 0f 0s 1p], /dev/snapshot 0.6 [0c 0q 0f 0s 0p], /dev/ussp_ctl 0.6 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
