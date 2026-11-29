# Source audit: linux-boot-parameter (Name a Linux kernel boot parameter)

Status draft, 148 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## memory · ~24 in bank · 6 verified missing

Missing: default_hugepagesz, cma, zswap.enabled, hugetlb_free_vmemmap, nohugevmap, mminit_loglevel

- ✓ local `kernel/linux-src/mm`: 136 entries, 8 already in the bank, 128 new; lists 1 of the missing (cma). New: gup test, filemap, shrinker debug, percpu km, page frag cache, slab common, pgtable generic, char mem, cma debug, bpf memcontrol
- ✓ url `https://www.kernel.org/doc/html/latest/admin-guide/kernel-parameters.html`: HTTP 200, 486099 bytes, naming 4 of the missing (default_hugepagesz, cma, hugetlb_free_vmemmap, mminit_loglevel): needs fetching (fetch-references.py) and an extract

## CPUs and scheduling · ~20 in bank · 6 verified missing

Missing: intel_pstate, amd_pstate, nr_cpus, nosoftlockup, cpufreq.off, skew_tick

- ✓ local `kernel/linux-src/kernel/sched`: 32 entries, 3 already in the bank, 29 new. New: rq offsets, cputime, core sched, stop task, deadline, cpudeadline, autogroup, topology, ext, syscalls
- ~ local `kernel/linux-src/drivers/cpufreq`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, Kconfig, Kconfig, Kconfig.powerpc
- ✓ url `https://www.kernel.org/doc/html/latest/admin-guide/kernel-parameters.html`: HTTP 200, 486099 bytes, naming 6 of the missing (intel_pstate, amd_pstate, nr_cpus, nosoftlockup, cpufreq.off, skew_tick): needs fetching (fetch-references.py) and an extract

## security mitigations and hardening · ~24 in bank · 6 verified missing

Missing: nospectre_v1, spec_rstack_overflow, nospectre_bhi, nospec_store_bypass_disable, indirect_target_selection, no_stf_barrier

- ✗ local `kernel/linux-src/arch/x86/kernel/cpu`: no such path under ~/nullion-corpora
- ✓ local `refs/wikipedia-lists/Transient_execution_CPU_vulnerability.json`: a file (90283 bytes) naming 1 of the missing (indirect_target_selection): needs an extract regex to harvest
- ✓ url `https://www.kernel.org/doc/html/latest/admin-guide/kernel-parameters.html`: HTTP 200, 486099 bytes, naming 4 of the missing (nospectre_v1, spec_rstack_overflow, nospec_store_bypass_disable, indirect_target_selection): needs fetching (fetch-references.py) and an extract

## console and early output · ~12 in bank · 5 verified missing

Missing: log_buf_len, no_console_suspend, boot_delay, printk.devkmsg, panic_print

- ~ local `kernel/linux-src/kernel/printk`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: braille, sysctl, printk, printk safe, index, printk ringbuffer kunit test, nbcon, printk ringbuffer
- ~ local `kernel/linux-src/drivers/tty/serial`: 2 entries, 0 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: 8250, Kconfig
- ✓ url `https://www.kernel.org/doc/html/latest/admin-guide/kernel-parameters.html`: HTTP 200, 486099 bytes, naming 5 of the missing (log_buf_len, no_console_suspend, boot_delay, printk.devkmsg, panic_print): needs fetching (fetch-references.py) and an extract

## devices and buses · ~15 in bank · 5 verified missing

Missing: usbcore.quirks, acpi_osi, i8042.nopnp, i8042.reset, pnp.debug

- ~ local `kernel/linux-src/drivers/pci`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, hotplug, controller, pwrctrl, endpoint, switch, pcie
- ~ local `kernel/linux-src/drivers/usb/core`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ~ local `kernel/linux-src/drivers/acpi`: 9 entries, 1 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, nfit, loongarch, apei, dptf, riscv, pmic, arm64

## root and init · ~13 in bank · 4 verified missing

Missing: initcall_debug, initcall_blacklist, noinitrd, ramdisk_start

- ~ local `kernel/linux-src/init`: 12 entries, 0 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: do mounts rd, do mounts, do mounts initrd, initramfs, initramfs test, version timestamp, Kconfig, init task, main, calibrate
- ✓ url `https://www.kernel.org/doc/html/latest/admin-guide/kernel-parameters.html`: HTTP 200, 486099 bytes, naming 4 of the missing (initcall_debug, initcall_blacklist, noinitrd, ramdisk_start): needs fetching (fetch-references.py) and an extract

## security modules and audit · ~11 in bank · 4 verified missing

Missing: ima_hash, ima_template, ima_appraise_tcb, audit_backlog_limit

- ✓ local `kernel/linux-src/security`: 14 entries, 3 already in the bank, 11 new. New: safesetid, landlock, yama, Kconfig, tomoyo, loadpin, ipe, Kconfig.hardening, integrity, keys
- ~ local `kernel/linux-src/security/integrity/ima`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig

## storage and filesystems · ~13 in bank · 4 verified missing

Missing: md, dm-mod.create, scsi_mod.use_blk_mq, nvme_core.multipath

- ~ local `kernel/linux-src/block`: 61 entries, 1 already in the bank, 60 new (shares almost nothing with the bank: probably not a list of this category). New: disk events, t10 pi, crypto fallback, merge, ioprio, crypto profile, map, wbt, error injection, ioprio
- ~ local `kernel/linux-src/drivers/md`: 5 entries, 0 already in the bank, 5 new (shares almost nothing with the bank: probably not a list of this category). New: vdo, persistent data, bcache, Kconfig, pcache
- ~ local `kernel/linux-src/drivers/scsi`: 25 entries, 0 already in the bank, 25 new (shares almost nothing with the bank: probably not a list of this category). New: mpt3sas, smartpqi, aic94xx, leapraid, csiostor, mpi3mr, Kconfig, elx, qla2xxx, bnx2i
