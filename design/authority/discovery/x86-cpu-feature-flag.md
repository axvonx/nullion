# Authority discovery: x86-cpu-feature-flag (Name an x86 CPU feature flag)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- ★ candidate https://en.wikipedia.org/wiki/CPUID: head 49/51, bank 79/85, 527 list items. Wikipedia's CPUID article, with tables of feature bits for leaves 1, 7, 0x80000001 and others, including the short flag names.
  - new to the bank (examples): "AuthenticAMD", "NexGenDriven", "RiseRiseRise", "SiS SiS SiS ", "Geode by NSC", "Vortex86 SoC", "Genuine RDC", "HygonGenuine", " Shanghai ", "GenuineAO486", "MiSTer AO486", "Elbrus-MCST ", "MBE8C-PC v.2", "GenuineIntel", E, L, IA32_HWP_STATUS, IA32_PM_CTL1, other, 0=RIP
- ★ candidate https://raw.githubusercontent.com/torvalds/linux/master/tools/arch/x86/kcpuid/cpuid.csv: head 48/51, bank 78/85, 0 list items. The kernel's kcpuid CSV. It lists every CPUID leaf, register, bit, short name and description (for example 'ECX, 19, sse4_1'). I built this link from the repo l
- ★ candidate https://raw.githubusercontent.com/torvalds/linux/master/arch/x86/include/asm/cpufeatures.h: head 47/51, bank 78/85, 0 list items. The Linux kernel's source table of every X86_FEATURE_* bit (CPUID words and kernel-defined flags). The quoted name in each line's comment is the flag shown in /
- ★ candidate https://sources.debian.org/src/linux/6.1.8-1/arch/x86/include/asm/cpufeatures.h: head 46/51, bank 77/85, 61 list items. A copy of cpufeatures.h from Linux 6.1.8 that my search found. Use it as a backup if the GitHub link fails, but it is older than the current kernel.
- ★ candidate https://www.felixcloutier.com/x86/CPUID: head 40/51, bank 64/85, 187 list items. Intel's CPUID instruction reference (from the SDM), with feature-information tables for ECX/EDX and other leaves.
- · https://docs.kernel.org/arch/x86/cpuinfo.html: head 10/51, bank 12/85, 85 list items. The kernel's guide to x86 /proc/cpuinfo flags. It explains how flag names come from cpufeatures.h but does not list every flag. Use it only to check naming rule
