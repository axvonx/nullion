# Scope: Name a hypervisor
id: hypervisor · by: claude (draft: the owner may veto any line)
source kinds: papers

A hypervisor is software that runs virtual machines by sharing a physical machine among guest operating systems. This covers every named hypervisor and virtual machine monitor (VMM), current or historical, open or proprietary, whether it runs bare on the hardware, under a host OS as an application, or inside a host kernel. The prompt asks for the name of a system, not of a role, a CPU feature, a container, or a single guest.

## Sub-kinds
- type 1 (bare metal): runs directly on hardware with no host OS: Xen, VMware ESXi, Microsoft Hyper-V, ACRN, PikeOS.
- type 2 (hosted): runs as an application on a desktop OS: Oracle VirtualBox, VMware Workstation, Parallels Desktop, Windows Virtual PC.
- kernel-integrated: turns a Unix kernel into a hypervisor: KVM, bhyve, NetBSD's NVMM, OpenBSD's vmm, pKVM (Android).
- separation kernels and microhypervisors: small, verified kernels that isolate partitions: Jailhouse, Muen, the NOVA microhypervisor, Bareflank, Hafnium (the Arm secure-world partition manager).
- microVM and device monitors: minimal VMMs built on KVM for cloud functions and sandboxes: Firecracker, Cloud Hypervisor, crosvm.
- emulator-hypervisors: QEMU, which emulates machines and runs as the VMM under KVM, Xen or bhyve.
- cloud-vendor hypervisors: AWS Nitro hypervisor, Google's internal systems named in their papers.
- historical: IBM CP-67 and VM/370 (CP/CMS), lguest (Linux's teaching hypervisor), Denali (an early paravirtualising VMM from a 2002 paper).

## In
- Any named hypervisor, VMM or virtualisation kernel, current or historical, whatever its licence or host.
- A kernel module or subsystem that is itself the hypervisor, named by its project name (KVM, bhyve, NVMM, vmm(4)).
- A hypervisor by product or project name when that is how people say it (VMware ESXi, Xen, Firecracker, VirtualBox).

## Out
- Classes and labels rather than names: "type 1", "type 2", "bare-metal", "hosted", "hypervisor" alone. A player who says "bare-metal hypervisor" does not earn an answer.
- Containers and OS-level isolation: Docker, LXC, runc, Kubernetes, FreeBSD jails, Solaris zones. These share the host kernel and are not hypervisors.
- CPU and firmware virtualisation features: VT-x, AMD-V, VMX root mode, EPT, SLAT, the hypercall mechanism.
- Interfaces and APIs: libvirt, virtio, the Windows Hypervisor Platform, the Hyper-V Integration Services, /dev/kvm.
- Client tools and binaries: VBoxManage, virsh, qemu-system-x86_64, vmrun.
- Emulators with no virtualisation: Bochs, DOSBox, MAME, PCem.
- Individual VMs, guests and appliances: a VM called web01, a lab's ESXi host, a guest Linux image.
- Configuration names and module parameters: kvm_intel, xen.cfg, the vmx flag.

## Examples
- off-by-one: Xen, KVM, VirtualBox, VMware ESXi, Hyper-V
- npe: QEMU, Parallels Desktop, bhyve, Firecracker, Windows Virtual PC
- leak: Jailhouse, NVMM, Hafnium, Cloud Hypervisor, Xvisor
- race: pKVM, ACRN, Bareflank, VM/370, crosvm
- heisenbug: lguest, Denali, NOVA, Muen, CP-67
