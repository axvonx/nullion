# Missed-guess triage: 2026-12-21-syscall-tables.md (2026-12-21)

## linux-system-call · Name a Linux system call

- fchmodat2 (×1): **to the Inbox** as fchmodat2 (leak): Linux 6.6 added this syscall for fchmodat with flags.
- fchroot (×1): **to the Inbox** (judge unsure) as fchroot (heisenbug): Not recognised as a Linux syscall; may be a man-pages or BSD name, so it needs review.
- ftime (×1): not an answer: A libc function (ftime(3)), not a Linux syscall.
- futex_requeue (×1): **to the Inbox** as futex_requeue (heisenbug): Linux 6.7 futex2 syscall (number 456 on x86_64).
- futex_wait (×1): **to the Inbox** as futex_wait (race): Linux 6.7 futex2 syscall (number 455 on x86_64).
- futex_wake (×1): **to the Inbox** as futex_wake (race): Linux 6.7 futex2 syscall (number 454 on x86_64).
- getxattrat (×1): **to the Inbox** as getxattrat (heisenbug): Part of the *xattrat syscall family added in Linux 6.13.
- listns (×1): **to the Inbox** as listns (heisenbug): Namespace-listing syscall added in recent Linux kernels.
- listxattrat (×1): **to the Inbox** as listxattrat (heisenbug): Part of the *xattrat syscall family added in Linux 6.13.
- lock (×1): not an answer: No such Linux syscall; it is not a real named instance.
- lsm_get_self_attr (×1): **to the Inbox** as lsm_get_self_attr (race): Linux 6.8 LSM syscall.
- lsm_list_modules (×1): **to the Inbox** as lsm_list_modules (race): Linux 6.8 LSM syscall.
- lsm_set_self_attr (×1): **to the Inbox** as lsm_set_self_attr (race): Linux 6.8 LSM syscall.
- map_shadow_stack (×1): **to the Inbox** as map_shadow_stack (heisenbug): Linux 6.6 syscall for x86 shadow stacks (number 453).
- mseal (×1): **to the Inbox** as mseal (race): Linux 6.10 syscall that seals memory mappings.
- process_mrelease (×1): **to the Inbox** as process_mrelease (heisenbug): Linux 5.15 syscall for releasing memory of a dying process.
- profil (×1): **to the Inbox** (judge unsure) as profil (heisenbug): Probably a libc profiling function rather than a syscall; not certain it is in section 2.
- removexattrat (×1): **to the Inbox** as removexattrat (heisenbug): Part of the *xattrat syscall family added in Linux 6.13.
- rseq_slice_yield (×1): **to the Inbox** (judge unsure) as rseq_slice_yield (heisenbug): Not recognised as a merged Linux syscall; may be a recent proposal, so it needs review.
- set_mempolicy_home_node (×1): **to the Inbox** as set_mempolicy_home_node (heisenbug): Linux 5.17 NUMA syscall (number 450).
- setxattrat (×1): **to the Inbox** as setxattrat (heisenbug): Part of the *xattrat syscall family added in Linux 6.13.
- ulimit (×1): not an answer: A shell builtin and libc function, not a Linux syscall.
- uprobe (×1): not an answer: A kernel probe mechanism, not a syscall.
