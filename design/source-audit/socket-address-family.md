# Source audit: socket-address-family (Name a socket address family)

Status draft, 61 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## legacy protocol suites · ~26 in bank · 6 verified missing

Missing: AF_ISO, AF_COIP, AF_DATAKIT, AF_CNT, AF_SIP, AF_E164

- ~ github `freebsd/freebsd-src sys/sys`: 383 entries, 0 already in the bank, 383 new (shares almost nothing with the bank: probably not a list of this category). New: align, atomic64e, atomic subword, bitset, blockcount, bus dma, callout, clock id, cpuset, decls
- ~ github `apple-oss-distributions/xnu bsd/sys`: 249 entries, 1 already in the bank, 248 new (shares almost nothing with the bank: probably not a list of this category). New: endian, endian, select, structs, types, types, acct, aio, aio kern, appleapiopts
- ~ wiki `Category:Network socket`: 9 entries, 2 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: Berkeley sockets, Circuit level gateway, Network socket, RSocket, Trumpet Winsock, WebSocket, Winsock

## internet · ~2 in bank · 0 verified missing

- ✓ local `kernel/linux-src/include/uapi/linux`: 599 entries, 16 already in the bank, 583 new. New: v4l2 mediabus, idxd, dlm device, time, rio mport cdev, vdpa, batman adv, nfs idmap, kdev t, rtnetlink
- ~ github `freebsd/freebsd-src sys/sys`: 383 entries, 0 already in the bank, 383 new (shares almost nothing with the bank: probably not a list of this category). New: align, atomic64e, atomic subword, bitset, blockcount, bus dma, callout, clock id, cpuset, decls

## local · ~1 in bank · 0 verified missing

- ✓ local `kernel/linux-src/include/uapi/linux`: 599 entries, 16 already in the bank, 583 new. New: v4l2 mediabus, idxd, dlm device, time, rio mport cdev, vdpa, batman adv, nfs idmap, kdev t, rtnetlink
- ~ github `apple-oss-distributions/xnu bsd/sys`: 249 entries, 1 already in the bank, 248 new (shares almost nothing with the bank: probably not a list of this category). New: endian, endian, select, structs, types, types, acct, aio, aio kern, appleapiopts

## link-layer · ~5 in bank · 0 verified missing

- ✓ local `kernel/linux-src/include/uapi/linux`: 599 entries, 16 already in the bank, 583 new. New: v4l2 mediabus, idxd, dlm device, time, rio mport cdev, vdpa, batman adv, nfs idmap, kdev t, rtnetlink
- ~ github `freebsd/freebsd-src sys/net`: 122 entries, 1 already in the bank, 121 new (shares almost nothing with the bank: probably not a list of this category). New: altq, bpf, bpf, bpf buffer, bpf buffer, bpf filter, bpf ifnet, bpf jitter, bpf jitter, bpf zerocopy

## kernel-to-user · ~4 in bank · 0 verified missing

- ✓ local `kernel/linux-src/include/uapi/linux`: 599 entries, 16 already in the bank, 583 new. New: v4l2 mediabus, idxd, dlm device, time, rio mport cdev, vdpa, batman adv, nfs idmap, kdev t, rtnetlink
- ~ github `torvalds/linux net/netlink`: 7 entries, 2 already in the bank, 5 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, diag, genetlink, genetlink, policy

## radio and hardware · ~12 in bank · 0 verified missing

- ~ github `torvalds/linux net/bluetooth`: 43 entries, 1 already in the bank, 42 new (shares almost nothing with the bank: probably not a list of this category). New: 6lowpan, Kconfig, aosp, aosp, bnep, coredump, ecdh helper, ecdh helper, eir, eir
- ~ github `torvalds/linux net/ieee802154`: 19 entries, 2 already in the bank, 17 new (shares almost nothing with the bank: probably not a list of this category). New: 6lowpan, Kconfig, core, core, header ops, nl mac, nl phy, nl802154, nl802154, nl policy
- ✗ github `torvalds/linux net/ax25`: gh api: gh: Not Found (HTTP 404)

## virtualization and cluster · ~6 in bank · 0 verified missing

- ~ github `torvalds/linux net/vmw_vsock`: 15 entries, 1 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, af vsock tap, diag, hyperv transport, virtio transport, virtio transport common, vmci transport, vmci transport, vmci transport notify, vmci transport notify
- ~ github `torvalds/linux net/tipc`: 46 entries, 2 already in the bank, 44 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, addr, addr, bcast, bcast, bearer, bearer, core, core, crypto
- ~ github `torvalds/linux net/rds`: 40 entries, 2 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, bind, cong, connection, ib, ib, ib cm, ib frmr, ib mr, ib rdma

## kernel services · ~5 in bank · 0 verified missing

- ✓ github `torvalds/linux crypto/af_alg.c`: a file (29162 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ local `kernel/linux-src/net/netlink`: 5 entries, 1 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: diag, Kconfig, genetlink, policy
