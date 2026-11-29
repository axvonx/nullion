# Source audit: linux-errno (Name a Linux errno value)

Status draft, 152 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## POSIX base · ~33 in bank · 0 verified missing

- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 0 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64
- ✓ local `src/linux/include/uapi/asm-generic/errno-base.h`: a file (1612 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://man7.org/linux/man-pages/man3/errno.3.html`: HTTP 200, 111238 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Filesystem and storage · ~24 in bank · 0 verified missing

- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 0 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64
- ~ github `torvalds/linux fs`: 154 entries, 1 already in the bank, 153 new (shares almost nothing with the bank: probably not a list of this category). New: 9p, Kconfig, Kconfig.binfmt, adfs, affs, afs, aio, anon inodes, attr, autofs
- ✓ url `https://man7.org/linux/man-pages/man3/errno.3.html`: HTTP 200, 111238 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Networking · ~30 in bank · 0 verified missing

- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 0 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64
- ~ github `torvalds/linux net`: 72 entries, 0 already in the bank, 72 new (shares almost nothing with the bank: probably not a list of this category). New: 6lowpan, 802, 8021q, 9p, Kconfig, Kconfig, atm, batman adv, bluetooth, bpf
- ✓ url `https://man7.org/linux/man-pages/man3/errno.3.html`: HTTP 200, 111238 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Processes and signals · ~12 in bank · 0 verified missing

- ~ github `torvalds/linux include/linux`: 1000 entries, 0 already in the bank, 1000 new (shares almost nothing with the bank: probably not a list of this category). New: 8250 pci, acct, acpi, acpi amd wbrf, acpi dma, acpi iort, acpi iovt, acpi mdio, acpi pmtmr, acpi rimt
- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 0 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64
- ✓ url `https://man7.org/linux/man-pages/man3/errno.3.html`: HTTP 200, 111238 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Keys and security · ~6 in bank · 0 verified missing

- ~ github `torvalds/linux security/keys`: 21 entries, 0 already in the bank, 21 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, big key, compat, compat dh, dh, encrypted keys, gc, internal, key, keyctl
- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 0 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64

## Hardware and memory · ~20 in bank · 0 verified missing

- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 0 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64
- ~ github `torvalds/linux mm`: 159 entries, 0 already in the bank, 159 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, Kconfig, alloc tag, arch numa, backing dev, balloon, bpf memcontrol, char mem, cma, cma
- ✓ url `https://man7.org/linux/man-pages/man3/errno.3.html`: HTTP 200, 111238 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Driver and kernel-internal · ~28 in bank · 0 verified missing

- ~ github `torvalds/linux include/linux`: 1000 entries, 0 already in the bank, 1000 new (shares almost nothing with the bank: probably not a list of this category). New: 8250 pci, acct, acpi, acpi amd wbrf, acpi dma, acpi iort, acpi iovt, acpi mdio, acpi pmtmr, acpi rimt
- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 0 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64
- ✓ local `src/linux/include/linux/errno.h`: a file (1481 bytes) naming 0 of the missing: needs an extract regex to harvest

## NFS and protocol-internal · ~12 in bank · 0 verified missing

- ~ github `torvalds/linux fs/nfs`: 81 entries, 0 already in the bank, 81 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, blocklayout, cache lib, cache lib, callback, callback, callback proc, callback xdr, client, delegation
- ~ github `torvalds/linux include/uapi/asm-generic`: 38 entries, 0 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, auxvec, bitsperlong, bpf perf event, errno base, errno, fcntl, hugetlb encode, int l64, int ll64
- ✓ url `https://man7.org/linux/man-pages/man3/errno.3.html`: HTTP 200, 111238 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
