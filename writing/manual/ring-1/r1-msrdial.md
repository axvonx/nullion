# Exit Poll

id: r1-msrdial · tag: VM-EXIT-MSR(8) · kind: prop · rarity: common · status: preliminary

also: VM-Exit MSR Dial · term: exit reason

<!-- preliminary: an agent wrote these words (from the naming desk's draft); rewrite them, then set status: approved -->
A dial on a squat pedestal that points at the reason a guest stopped.

> Intel gives every reason for leaving a virtual machine a number: 10 is a CPUID question, and 12 is having nothing to do.
[vmx.h, Linux source](https://github.com/torvalds/linux/blob/master/arch/x86/include/uapi/asm/vmx.h)

## Sightings
- ring-1 · cast:r1-msrdial

## Bugs
Nobody has ever answered “other”.

## Rumour
the pointer shows why it stopped
