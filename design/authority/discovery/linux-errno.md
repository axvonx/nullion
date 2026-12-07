# Authority discovery: linux-errno (Name a Linux errno value)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- ★ candidate https://man7.org/linux/man-pages/man3/errno.3.html: head 81/81, bank 124/152, 1097 list items. The canonical errno(3) man page. It lists every symbolic E* error name on Linux with a description and the standard that defines it. It gives no numeric values.
- ★ candidate https://android.googlesource.com/kernel/common/+/19bb609b45fb/include/uapi/asm-generic/errno-base.h: head 47/81, bank 34/152, 13 list items. Kernel source copy of errno-base.h. It has #define lines for the base error codes 1 to 34, EPERM through ERANGE.
- ★ candidate https://android.googlesource.com/platform/bionic/+/master/libc/kernel/uapi/asm-generic/errno-base.h: head 47/81, bank 34/152, 14 list items. Android bionic libc's auto-generated copy of the kernel errno-base.h. It holds the same E* definitions that userspace programs see.
- · https://android.googlesource.com/kernel/common/+/19bb609b45fb/include/uapi/asm-generic/errno.h: head 36/81, bank 98/152, 13 list items. Kernel source copy of asm-generic/errno.h. It has #define lines for the higher error codes from 35 on, such as EDEADLK and ENOSYS.
- · https://android.googlesource.com/platform/bionic/+/nougat-release/libc/kernel/uapi/asm-generic/errno.h: head 36/81, bank 98/152, 14 list items. Bionic's auto-generated copy of asm-generic/errno.h. It holds the full set of extended E* constants from 35 on, but comes from an older (Nougat) branch.
- ✗ https://sources.debian.org/src/linux/6.17.9-1/include/uapi/asm-generic/errno-base.h: HTTPError: HTTP Error 404: Not Found
