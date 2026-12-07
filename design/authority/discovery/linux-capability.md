# Authority discovery: linux-capability (Name a Linux capability)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- ★ candidate https://man7.org/linux/man-pages/man7/capabilities.7.html: head 27/27, bank 41/41, 232 list items. The official capabilities(7) man page. Its 'Capabilities list' section lists every CAP_ name with what it allows and the kernel version that added it, e.g. CAP_
  - new to the bank (examples): epoll, bpf, clone3, linkat, chmod, utime, open, fcntl, mlock, mmap, shmctl, ioctl, prctl, mount, umount, swapon, swapoff, xattr, accept, execve
- ★ candidate https://man.archlinux.org/man/capabilities.7.en.txt: head 27/27, bank 41/41, 0 list items. The same capabilities(7) page as plain text, which makes it easy to pull out every CAP_ name with a regex.
- ★ candidate https://manpages.debian.org/unstable/manpages/capabilities.7.en.html: head 27/27, bank 41/41, 210 list items. Debian unstable's copy of capabilities(7) from a recent man-pages release. It has the full 'Capabilities list' section and can be used to check the man7.org cop
  - new to the bank (examples): NAME, DESCRIPTION, STANDARDS, NOTES, español, polski, română, MANPAGES, trixie, testing, epoll, bpf, clone3, linkat, chmod, utime, open, fcntl, mlock, mmap
- ★ candidate https://github.com/torvalds/linux/blob/master/include/uapi/linux/capability.h: head 27/27, bank 41/41, 79 list items. The upstream kernel header. It defines each CAP_ constant as a #define with its number and sets CAP_LAST_CAP, so it shows the full set for the current kernel.
- ★ candidate https://tangled.org/tjh.dev/kernel/blob/v6.17/include/uapi/linux/capability.h: head 27/27, bank 41/41, 31 list items. A mirror of the kernel's include/uapi/linux/capability.h at v6.17, with all CAP_ #defines from 0 to CAP_LAST_CAP.
- ✗ https://sources.debian.org/src/manpages/6.16-1/man/man7/capabilities.7: HTTPError: HTTP Error 404: Not Found
