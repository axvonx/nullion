# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: kernel parameter, command line.

## linux-boot-parameter

144 candidates; 68 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| debug | 30 | 0 | 12 | 0.60 | npe | counts | off-by-one | — |
| mitigations | 55 | 0 | 11 | 0.59 | npe | counts | npe | — |
| security | 13 | 2 | 41 | 0.56 | npe | counts | npe | — |
| enforcing | 11 | 0 | 10 | 0.53 | leak | counts | npe | — |
| root ⚠ counts said leak | 20 | 0 | 7 | 0.51 | off-by-one | judge (override) | off-by-one | — |
| audit | 1 | 0 | 18 | 0.44 | leak | counts | npe | — |
| console ⚠ counts said leak | 16 | 1 | 3 | 0.39 | off-by-one | judge (override) | off-by-one | — |
| ro | 2 | 0 | 3 | 0.28 | npe | judge | npe | — |
| initrd ⚠ counts said heisenbug | 25 | 0 | 0 | 0.20 | npe | judge (override) | npe | — |
| bootconfig | 22 | 0 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| init ⚠ counts said heisenbug | 21 | 0 | 0 | 0.19 | off-by-one | judge (override) | off-by-one | — |
| acpi ⚠ counts said heisenbug | 21 | 0 | 0 | 0.19 | npe | judge (override) | npe | — |
| mem ⚠ counts said heisenbug | 16 | 0 | 0 | 0.17 | leak | judge (override) | leak | — |
| panic ⚠ counts said heisenbug | 16 | 0 | 0 | 0.17 | npe | judge (override) | npe | — |
| pci ⚠ counts said heisenbug | 15 | 0 | 0 | 0.17 | leak | judge (override) | leak | — |
| idle ⚠ counts said heisenbug | 15 | 0 | 0 | 0.17 | leak | judge (override) | leak | — |
| efi ⚠ counts said heisenbug | 12 | 0 | 0 | 0.16 | leak | judge (override) | leak | — |
| resume ⚠ counts said heisenbug | 11 | 0 | 0 | 0.15 | leak | judge (override) | leak | — |
| pti | 1 | 0 | 1 | 0.15 | leak | judge | leak | — |
| numa | 9 | 0 | 0 | 0.14 | npe | judge | npe | — |
| hugepages | 9 | 0 | 0 | 0.14 | leak | judge | leak | — |
| mds | 9 | 0 | 0 | 0.14 | race | judge | race | — |
| lsm | 8 | 0 | 0 | 0.13 | leak | judge | leak | — |
| reserve_mem | 6 | 0 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| ftrace | 6 | 0 | 0 | 0.12 | leak | judge | leak | — |
| kgdboc | 6 | 0 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| transparent_hugepage | 5 | 0 | 0 | 0.11 | npe | judge | npe | — |
| earlycon | 5 | 0 | 0 | 0.11 | npe | judge | npe | — |
| mce | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| psi | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| l1tf | 4 | 0 | 0 | 0.10 | race | judge | race | — |
| tsx_async_abort | 4 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| hibernate | 4 | 0 | 0 | 0.10 | leak | judge | leak | — |
| softlockup_panic | 4 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| nmi_watchdog | 4 | 0 | 0 | 0.10 | race | judge | race | — |
| ima | 4 | 0 | 0 | 0.10 | leak | judge | leak | — |
| loglevel | 3 | 0 | 0 | 0.09 | npe | judge | npe | — |
| hugepagesz | 3 | 0 | 0 | 0.09 | npe | judge | npe | — |
| apparmor | 3 | 0 | 0 | 0.09 | npe | judge | npe | — |
| earlyprintk | 3 | 0 | 0 | 0.09 | npe | judge | npe | — |
| memmap | 3 | 0 | 0 | 0.09 | leak | judge | leak | — |
| nosmt | 3 | 0 | 0 | 0.09 | womm | pin | race | — |
| isolcpus | 3 | 0 | 0 | 0.09 | race | judge | race | — |
| nohz | 3 | 0 | 0 | 0.09 | leak | judge | leak | — |
| movable_node | 3 | 0 | 0 | 0.09 | race | judge | race | — |
| nfsroot | 3 | 0 | 0 | 0.09 | leak | judge | leak | — |
| crashkernel | 3 | 0 | 0 | 0.09 | leak | judge | leak | — |
| selinux | 2 | 0 | 0 | 0.07 | off-by-one | judge | off-by-one | — |
| nohz_full | 2 | 0 | 0 | 0.07 | npe | judge | npe | — |
| lockdown | 2 | 0 | 0 | 0.07 | npe | judge | npe | — |
| rw | 2 | 0 | 0 | 0.07 | npe | judge | npe | — |
| movablecore | 2 | 0 | 0 | 0.07 | leak | judge | leak | — |
| spectre_v2 | 2 | 0 | 0 | 0.07 | leak | judge | leak | — |
| srbds | 2 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| nokaslr | 2 | 0 | 0 | 0.07 | womm | pin | heisenbug | — |
| kernelcore | 2 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| cpuidle.off | 2 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| kgdbwait | 2 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| gather_data_sampling | 2 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| mmio_stale_data | 2 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| kmemleak | 2 | 0 | 0 | 0.07 | leak | judge | leak | — |
| rootfstype | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| ignore_loglevel | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| rdinit | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| oops | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| init_on_free | 1 | 0 | 0 | 0.04 | leak | judge | leak | — |
| iommu | 1 | 0 | 0 | 0.04 | leak | judge | leak | — |
| maxcpus | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| noapic | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| retbleed | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| nomodeset | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| cgroup_no_v1 | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| processor.max_cstate | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| intel_idle.max_cstate | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| nohlt | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| noxsave | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| ramdisk_size | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| nohibernate | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| evm | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| vmalloc | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| reg_file_data_sampling | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| vmscape | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| noxsaves | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| rcu_nocbs | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| kvm.nx_huge_pages | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| quiet ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| rootwait ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| init_on_alloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ima_policy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cgroup_disable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clocksource ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| threadirqs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rootdelay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nowatchdog ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| intel_iommu ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| memtest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| slab_nomerge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hpet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| randomize_kstack_offset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| noirqdebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| irqpoll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vsyscall | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| usbcore.autosuspend ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pcie_aspm ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dma_debug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rcupdate.rcu_expedited ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rcu_nocb_poll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rootflags ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| page_poison ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nfsrootdebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nox2apic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nopat | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| nopcid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nosmap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| noexec32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| swiotlb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| noresume ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| noefi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| keep_bootcon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hung_task_panic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tp_printk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pcie_ports ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ima_appraise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| integrity_audit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| percpu_alloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| page_alloc.shuffle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kfence.sample_interval ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| memblock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| slab_merge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| spec_store_bypass_disable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| spectre_bhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nopv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| amd_iommu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nvme.quirks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| libata.force ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| disable_ipv6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| workqueue.watchdog_thresh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hardlockup_all_cpu_backtrace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nospectre_v2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| printk.time ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| tsc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| debug_pagealloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| numa_balancing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lapic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): root (counts said leak, now off-by-one), init (counts said heisenbug, now off-by-one), console (counts said leak, now off-by-one), acpi (counts said heisenbug, now npe), pci (counts said heisenbug, now leak), mem (counts said heisenbug, now leak), idle (counts said heisenbug, now leak), initrd (counts said heisenbug, now npe), panic (counts said heisenbug, now npe), efi (counts said heisenbug, now leak), resume (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 02:51 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/linux-boot-parameter.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (nopat; nokaslr, vsyscall, nosmt): the owner vets them
- scripts/bank/obvious-draft/linux-boot-parameter.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 134, pass B kept 84 of 1176 harvested lines |
| obvious coverage | PASS | 47/47 obvious answers accepted |
| head recall | PASS | 58/60 real probe answers playable (97%); 0 Inbox-only, 2 added to the Inbox; misses: scsi_mod.scan, slub_debug (design/recall/linux-boot-parameter-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: 'noxsaves' duplicates 'noxsave' |
| link coverage | PASS | 145/148 answers have a verified link (98%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 148 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 29 | 29 |
| Memory leak | 30 | 30 |
| Race condition | 12 | 12 |
| Heisenbug | 68 | 68 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-boot-parameter
_Name a Linux kernel boot parameter_

Works on my machine:
- [ ] nokaslr
- [ ] earlyprintk
- [ ] vsyscall
- [ ] nosmt
- [ ] threadirqs
- [ ] slab_nomerge
- [ ] other: 

Bit Flip:
- [ ] nopat
- [ ] nox2apic
- [ ] noxsave
- [ ] memtest
- [ ] randomize_kstack_offset
- [ ] noapic
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 79 |
| harvest | done | 4 |
| filter | done | 128 |
| compare | done | 0 |
| escalate | done | 61 |
| merge | done | 8 |
| obvious | done | 48 |
| recall | done | 35 |
| dupes | done | 0 |
| links | done | 53 |
| precision | done | 23 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:15 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): scsi_mod.scan, slub_debug.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-boot-parameter.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-22 05:36 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (32): acpi_backlight, acpi_osi, audit_backlog_limit, blkdevparts, checkreqprot, cma, default_hugepagesz, dm-mod.create, i8042.nopnp, ima_hash, initcall_blacklist, initcall_debug, intel_pstate, irqaffinity, log_buf_len, loop.max_loop, md, memhp_default_state, module_blacklist, mtdparts, no_console_suspend, noinitrd, nolapic, nr_cpus, nvme_core.default_ps_max_latency_us, page_owner, printk.devkmsg, resume_offset, skew_tick, spec_rstack_overflow, ubi.mtd, zswap.enabled.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-boot-parameter.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): amdgpu.dc.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-boot-parameter.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:35 UTC (Sonnet; its 14 unsure to Opus, which answered 14; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (77): 53c7xx, BusLogic, ad1848, adlib, aha152x, aha1542, aic79xx, aic7xxx, amdgpu.aspm, amdgpu.audio, amdgpu.cik_support, amdgpu.dcdebugmask, amdgpu.dpm, amdgpu.gpu_recovery, amdgpu.ppfeaturemask, amdgpu.runpm, amdgpu.sg_display, amdgpu.si_support, ataflop, atamouse, atascsi, aztcd, cdu31a, cm206, disable_timer_pin_1, dm-mod.waitfor, dmasound, fd_def_df0, gbpages, gscd, gus, gvp11, ips, isp16, kasan.fault, kasan.mode, kasan.stacktrace, kasan.vmalloc, kfence.deferrable, load_ramdisk, mcd, mcdx, md_mod.start_dirty_degraded, md_mod.start_ro, mpu401, no387, noapictimer, nofxsr, nogbpages, nohpet, nomce, nompx, nordrand, nosmep, noxsaveopt, opl3, opl3sa2, optcd, pas2, prompt_ramdisk, pstore_blk.blkdev, raid, ramoops.ecc, ramoops.mem_address, ramoops.mem_size, ramoops.record_size, sb, sbpcd, sim710, sjcd, sonycd535, sscape, stram_pool, switches, wd33c93, zswap.compressor, zswap.max_pool_percent.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-boot-parameter.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
