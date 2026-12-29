import type { LayerId } from '#src/core/layers';
import { text } from '#src/text';
import type { LayerMeta } from './types';

/**
 * What each layer is and how it looks on screen, top of the stack first (one that lends another its theme stands before it).
 * How they sound is in sound.ts, their rooms in src/render/world/, their order and depths in src/core/layers.ts.
 */

/** Autonomous systems, BGP routes and undersea fiber above your machine. */
const internet: LayerMeta = {
  family: 'application',
  wiki: 'https://en.wikipedia.org/wiki/Border_Gateway_Protocol',
  blurb: text('layers.internet.blurb'),
  palette: 'full',
  form: 'gui',
  cursor: 'arrow',
  stackTheme: {
    accent: '#7cd4ff',
    hi: '#ffffff',
    tint: 'rgba(124, 212, 255, 0.14)',
    border: 'rgba(124, 212, 255, 0.36)',
    anim: 'pulse',
    icon: [
      '  #####  ',
      ' # + # # ',
      '#  # #  #',
      '#########',
      '#  # #  #',
      '#########',
      '#  # #  #',
      ' # # + # ',
      '  #####  ',
    ],
  },
};

/** The DOM tree, CSS layout engine and GPU compositor framing your apps. */
const browser: LayerMeta = {
  family: 'application',
  wiki: 'https://en.wikipedia.org/wiki/Web_browser',
  blurb: text('layers.browser.blurb'),
  palette: 'full',
  form: 'gui',
  cursor: 'arrow',
  stackTheme: {
    accent: '#68a8f0',
    hi: '#d8ecff',
    tint: 'rgba(104, 168, 240, 0.14)',
    border: 'rgba(104, 168, 240, 0.36)',
    anim: 'scan',
    icon: [
      '#########',
      '#+++....#',
      '#########',
      '#   #   #',
      '# + # . #',
      '#   #   #',
      '# + # . #',
      '#   #   #',
      '#########',
    ],
  },
};

/** The apps you click, tap and type into. */
const application: LayerMeta = {
  family: 'application',
  wiki: 'https://en.wikipedia.org/wiki/Application_software',
  blurb: text('layers.application.blurb'),
  palette: 'full',
  form: 'gui',
  cursor: 'arrow',
  stackTheme: {
    accent: '#7ab8f5',
    hi: '#e8f4ff',
    tint: 'rgba(122, 184, 245, 0.14)',
    border: 'rgba(122, 184, 245, 0.36)',
    anim: 'blink',
    icon: [
      '#########',
      '#+.+....#',
      '#########',
      '#       #',
      '#  +++  #',
      '#  + +  #',
      '#  +++  #',
      '#       #',
      '#########',
    ],
  },
};

/** Parsed syntax trees and virtual instructions before execution. */
const bytecode: LayerMeta = {
  family: 'runtime',
  wiki: 'https://en.wikipedia.org/wiki/Bytecode',
  blurb: text('layers.bytecode.blurb'),
  palette: 'rgb6',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#a98cff',
    hi: '#ffd56b',
    tint: 'rgba(169, 140, 255, 0.14)',
    border: 'rgba(169, 140, 255, 0.36)',
    anim: 'pulse',
    icon: [
      '   +++   ',
      '    #    ',
      '  #####  ',
      '  #   #  ',
      ' ##   ## ',
      '  #   #  ',
      ' + # # + ',
      '   # #   ',
      '  +   +  ',
    ],
  },
};

/** Just-in-time compilers forging hot loops into native machine code. */
const jit: LayerMeta = {
  family: 'runtime',
  wiki: 'https://en.wikipedia.org/wiki/Just-in-time_compilation',
  blurb: text('layers.jit.blurb'),
  palette: 'rgb6',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#ff8a4c',
    hi: '#fff078',
    tint: 'rgba(255, 138, 76, 0.15)',
    border: 'rgba(255, 138, 76, 0.4)',
    anim: 'beat',
    icon: [
      '    ###  ',
      '   ###   ',
      '  ###    ',
      ' +++++++ ',
      '    ###  ',
      '   ###   ',
      '  ##     ',
      ' #       ',
      '         ',
    ],
  },
};

/** The engine that runs your code and tidies up its memory. */
const runtime: LayerMeta = {
  family: 'runtime',
  wiki: 'https://en.wikipedia.org/wiki/Runtime_system',
  blurb: text('layers.runtime.blurb'),
  palette: 'rgb6',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#8a8aff',
    hi: '#d0d0ff',
    tint: 'rgba(138, 138, 255, 0.14)',
    border: 'rgba(138, 138, 255, 0.36)',
    anim: 'pulse',
    icon: [
      '  #####  ',
      ' #     # ',
      '#  +#+  #',
      '# +   + #',
      '#  +#+  #',
      '#       #',
      ' # +++ # ',
      '  #####  ',
      '   # #   ',
    ],
  },
};

/** Shared code every program leans on. */
const libraries: LayerMeta = {
  family: 'libraries',
  wiki: 'https://en.wikipedia.org/wiki/Library_(computing)',
  blurb: text('layers.libraries.blurb'),
  palette: 'rgb4',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#e08b3e',
    hi: '#ffe082',
    tint: 'rgba(224, 139, 62, 0.14)',
    border: 'rgba(224, 139, 62, 0.38)',
    anim: 'none',
    icon: [
      ' ##  ##  ',
      ' #+##+# #',
      ' ##  ##+#',
      ' ##  ## #',
      ' #+##+# #',
      ' ##  ##+#',
      ' ##  ## #',
      '#########',
      '.........',
    ],
  },
};

/** The dynamic linker resolving symbols and wiring shared objects together. */
const linker: LayerMeta = {
  family: 'libraries',
  wiki: 'https://en.wikipedia.org/wiki/Linker_(computing)',
  blurb: text('layers.linker.blurb'),
  palette: 'rgb4',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#d4a656',
    hi: '#fff0a6',
    tint: 'rgba(212, 166, 86, 0.14)',
    border: 'rgba(212, 166, 86, 0.36)',
    anim: 'blink',
    icon: [
      '###   ###',
      '# #   # #',
      '###+++###',
      '    +    ',
      '   +++   ',
      '    +    ',
      '###+++###',
      '# #   # #',
      '###   ###',
    ],
  },
};

/** The operating system’s own programs and services. */
const userspace: LayerMeta = {
  family: 'userspace',
  wiki: 'https://en.wikipedia.org/wiki/User_space_and_kernel_space',
  blurb: text('layers.userspace.blurb'),
  palette: 'cga16',
  form: 'shell',
  cursor: 'block',
  stackTheme: {
    accent: '#5c85ff',
    hi: '#99d6ff',
    tint: 'rgba(92, 133, 255, 0.14)',
    border: 'rgba(92, 133, 255, 0.38)',
    anim: 'blink',
    icon: [
      '#########',
      '#       #',
      '# +     #',
      '#  +    #',
      '#   +   #',
      '#  +    #',
      '# + +++ #',
      '#       #',
      '#########',
    ],
  },
};

/** The core of the operating system, in charge of everything above. */
const kernel: LayerMeta = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Kernel_(operating_system)',
  blurb: text('layers.kernel.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: {
    accent: '#ff5f56',
    hi: '#ffcf5c',
    tint: 'rgba(255, 95, 86, 0.15)',
    border: 'rgba(255, 95, 86, 0.42)',
    anim: 'tick',
    icon: [
      '   # #   ',
      ' # ### # ',
      ' ####### ',
      '###+++###',
      ' ##+ +## ',
      '###+++###',
      ' ####### ',
      ' # ### # ',
      '   # #   ',
    ],
  },
};

/** The syscall gate, seccomp checks and VFS facade into Ring 0. */
const kernelEntry: LayerMeta = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/System_call',
  blurb: text('layers.kernel-entry.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
};

/** One read() meets the virtual file system, which finds the file and hands it to its filesystem. */
const kernelVfs: LayerMeta = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Virtual_file_system',
  blurb: text('layers.kernel-vfs.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
};

/** Memory management, where the read finds (or misses) the page cache. Endless's successor to Daily's Kernel, whose looks and sounds it shares. */
const kernelMm: LayerMeta = {
  ...kernel,
  wiki: 'https://en.wikipedia.org/wiki/Memory_management_(operating_systems)',
  blurb: text('layers.kernel-mm.blurb'),
};

/** The block layer, where a page-cache miss becomes bios queued for the disk. */
const kernelBlock: LayerMeta = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/I/O_scheduling',
  blurb: text('layers.kernel-block.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
};

/** The scheduler, where the reader sleeps until the disk answers and another task runs. */
const kernelSched: LayerMeta = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Scheduling_(computing)',
  blurb: text('layers.kernel-sched.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
};

/** Interrupt controllers, spinlocks, RCU and raw hardware bridges. */
const kernelArch: LayerMeta = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Interrupt_descriptor_table',
  blurb: text('layers.kernel-arch.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
};

/** The translators between the operating system and the hardware. */
const drivers: LayerMeta = {
  family: 'drivers',
  wiki: 'https://en.wikipedia.org/wiki/Device_driver',
  blurb: text('layers.drivers.blurb'),
  palette: 'cga4',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: {
    accent: '#55ffff',
    hi: '#ff66ff',
    tint: 'rgba(85, 255, 255, 0.13)',
    border: 'rgba(85, 255, 255, 0.38)',
    anim: 'scan',
    icon: [
      '  # # #  ',
      ' ####### ',
      '##     ##',
      ' # +++ # ',
      '## + + ##',
      ' # +++ # ',
      '##     ##',
      ' ####### ',
      '  # # #  ',
    ],
  },
};

/** PCIe lanes, DMA rings and memory-mapped I/O crisscrossing the board. */
const busFabric: LayerMeta = {
  family: 'drivers',
  wiki: 'https://en.wikipedia.org/wiki/PCI_Express',
  blurb: text('layers.bus-fabric.blurb'),
  palette: 'cga4',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: drivers.stackTheme,
};

/** Code built into the hardware that starts the machine. */
const firmware: LayerMeta = {
  family: 'firmware',
  wiki: 'https://en.wikipedia.org/wiki/Firmware',
  blurb: text('layers.firmware.blurb'),
  palette: 'green',
  form: 'bios',
  cursor: 'bioscell',
  stackTheme: {
    accent: '#4cd97b',
    hi: '#b8ffcf',
    tint: 'rgba(76, 217, 123, 0.13)',
    border: 'rgba(76, 217, 123, 0.38)',
    anim: 'blink',
    icon: [
      '#########',
      '#.......#',
      '#.#####.#',
      '#.# + #.#',
      '#.#+++#.#',
      '#.# + #.#',
      '#.#####.#',
      '#.......#',
      '#########',
    ],
  },
};

/** The hypervisor, running whole operating systems as guests. */
const ringMinus1: LayerMeta = {
  family: 'ring-1',
  wiki: 'https://en.wikipedia.org/wiki/Hypervisor',
  blurb: text('layers.ring-1.blurb'),
  palette: 'ice',
  form: 'hyper',
  cursor: 'bit',
  stackTheme: {
    accent: '#3c82c8',
    hi: '#bae6ff',
    tint: 'rgba(60, 130, 200, 0.13)',
    border: 'rgba(60, 130, 200, 0.36)',
    anim: 'pulse',
    icon: [
      '#### ####',
      '#  # #  #',
      '# +# #+ #',
      '#  # #  #',
      '#### ####',
      '  .   .  ',
      '#########',
      '# +   + #',
      '#########',
    ],
  },
};

/** Virtual device models pretending to be disks, NICs and consoles. */
const vmm: LayerMeta = {
  family: 'ring-1',
  wiki: 'https://en.wikipedia.org/wiki/Virtual_machine',
  blurb: text('layers.vmm.blurb'),
  palette: 'sodium',
  form: 'hyper',
  cursor: 'bit',
  stackTheme: { ...ringMinus1.stackTheme, accent: '#c4a020', hi: '#fff096', tint: 'rgba(196, 160, 32, 0.13)', border: 'rgba(196, 160, 32, 0.36)' },
};

/** Two-dimensional nested page tables and IOMMU quarantine gates. */
const ept: LayerMeta = {
  family: 'ring-1',
  wiki: 'https://en.wikipedia.org/wiki/Second_Level_Address_Translation',
  blurb: text('layers.ept.blurb'),
  palette: 'teal',
  form: 'hyper',
  cursor: 'bit',
  stackTheme: { ...ringMinus1.stackTheme, accent: '#1c9c8e', hi: '#a0fcec', tint: 'rgba(28, 156, 142, 0.13)', border: 'rgba(28, 156, 142, 0.36)' },
};

/** System Management Mode, which can pause everything above it. */
const ringMinus2: LayerMeta = {
  family: 'ring-2',
  wiki: 'https://en.wikipedia.org/wiki/System_Management_Mode',
  blurb: text('layers.ring-2.blurb'),
  palette: 'gray',
  form: 'smm',
  cursor: 'bit',
  stackTheme: {
    accent: '#b8b8c0',
    hi: '#f0f0f5',
    tint: 'rgba(184, 184, 192, 0.12)',
    border: 'rgba(184, 184, 192, 0.36)',
    // Ring −2 freezes time: intentionally static.
    anim: 'none',
    icon: [
      '  #####  ',
      ' #     # ',
      '#   +   #',
      '#   +   #',
      '#   +++ #',
      '#       #',
      '#       #',
      ' #     # ',
      '  #####  ',
    ],
  },
  frozenTime: true,
};

/** Locked hardware-shielded memory invisible to the OS and hypervisor. */
const smram: LayerMeta = {
  family: 'ring-2',
  wiki: 'https://en.wikipedia.org/wiki/System_Management_Mode',
  blurb: text('layers.smram.blurb'),
  palette: 'sepia',
  form: 'smm',
  cursor: 'bit',
  stackTheme: { ...ringMinus2.stackTheme, accent: '#b49c78', hi: '#f0e6d2', tint: 'rgba(180, 156, 120, 0.12)', border: 'rgba(180, 156, 120, 0.36)' },
};

/** The Intel Management Engine, a hidden computer inside your computer. */
const ringMinus3: LayerMeta = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Intel_Management_Engine',
  blurb: text('layers.ring-3.blurb'),
  palette: 'onebit',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#e8eeff',
    hi: '#ffffff',
    tint: 'rgba(232, 238, 255, 0.12)',
    border: 'rgba(232, 238, 255, 0.42)',
    anim: 'beat',
    icon: [
      '    #    ',
      '  #####  ',
      ' #     # ',
      ' # +++ # ',
      '## + + ##',
      ' # +++ # ',
      ' #     # ',
      '  #####  ',
      '    #    ',
    ],
  },
};

/** A tiny hidden MINIX 3 userspace running even when your PC is off. */
const meMinixUser: LayerMeta = {
  family: 'userspace',
  wiki: 'https://en.wikipedia.org/wiki/Minix_3',
  blurb: text('layers.me-minix-user.blurb'),
  palette: 'amber',
  form: 'shell',
  cursor: 'block',
  stackTheme: {
    accent: '#f0a830',
    hi: '#ffe090',
    tint: 'rgba(240, 168, 48, 0.14)',
    border: 'rgba(240, 168, 48, 0.38)',
    anim: 'blink',
    icon: userspace.stackTheme.icon,
  },
};

/** The message-passing microkernel deep inside the management core. */
const meMinixKern: LayerMeta = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Minix',
  blurb: text('layers.me-minix-kern.blurb'),
  palette: 'amber',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: {
    accent: '#e08820',
    hi: '#ffd878',
    tint: 'rgba(224, 136, 32, 0.14)',
    border: 'rgba(224, 136, 32, 0.38)',
    anim: 'tick',
    icon: kernel.stackTheme.icon,
  },
};

/** The core's own firmware, the ROM sequences behind complex instructions and the patches to them. */
const microcode: LayerMeta = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Microcode',
  blurb: text('layers.microcode.blurb'),
  palette: 'rose',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#d65cb4',
    hi: '#fac4ec',
    tint: 'rgba(214, 92, 180, 0.14)',
    border: 'rgba(214, 92, 180, 0.38)',
    anim: 'scan',
    icon: drivers.stackTheme.icon,
  },
};

/** Out-of-order μops, branch predictors and L1/L2/L3 cache banks. */
const uarch: LayerMeta = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Microarchitecture',
  blurb: text('layers.uarch.blurb'),
  palette: 'blueprint',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#58c4f0',
    hi: '#dff6ff',
    tint: 'rgba(88, 196, 240, 0.14)',
    border: 'rgba(88, 196, 240, 0.38)',
    anim: 'scan',
    icon: drivers.stackTheme.icon,
  },
};

/** NAND gates, flip-flops and the clock tree pulsing in lockstep. */
const rtl: LayerMeta = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Register-transfer_level',
  blurb: text('layers.rtl.blurb'),
  palette: 'blueprint',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#48b4e6',
    hi: '#d8f4ff',
    tint: 'rgba(72, 180, 230, 0.14)',
    border: 'rgba(72, 180, 230, 0.38)',
    anim: 'tick',
    icon: [
      '##       ',
      '  #####  ',
      '  #    # ',
      '  # ++  #',
      '  # + + #',
      '  # ++  #',
      '  #    # ',
      '  #####  ',
      '##       ',
    ],
  },
};

/** FinFET transistors, doped wells and stacked copper metal interconnects. */
const cmos: LayerMeta = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/CMOS',
  blurb: text('layers.cmos.blurb'),
  palette: 'wafer',
  form: 'raw',
  cursor: 'underscore',
  stackTheme: {
    accent: '#b478f0',
    hi: '#52d6da',
    tint: 'rgba(180, 120, 240, 0.14)',
    border: 'rgba(180, 120, 240, 0.38)',
    anim: 'pulse',
    icon: firmware.stackTheme.icon,
  },
};

/** 13.5nm EUV interference fringes etched into crystalline silicon. */
const litho: LayerMeta = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Photolithography',
  blurb: text('layers.litho.blurb'),
  palette: 'euv',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#9a68f0',
    hi: '#f4ecff',
    tint: 'rgba(154, 104, 240, 0.14)',
    border: 'rgba(154, 104, 240, 0.38)',
    anim: 'scan',
    icon: ringMinus3.stackTheme.icon,
  },
};

/** Valence and conduction bands where electrons tunnel through barriers. */
const bandgap: LayerMeta = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Band_gap',
  blurb: text('layers.bandgap.blurb'),
  palette: 'abyss',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#64bce6',
    hi: '#e6f8ff',
    tint: 'rgba(100, 188, 230, 0.14)',
    border: 'rgba(100, 188, 230, 0.38)',
    anim: 'pulse',
    icon: ringMinus3.stackTheme.icon,
  },
};

/** The thermodynamic floor of computation: kT ln 2 per erased bit. */
const landauer: LayerMeta = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Landauer%27s_principle',
  blurb: text('layers.landauer.blurb'),
  palette: 'abyss',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#9ce0ff',
    hi: '#ffffff',
    tint: 'rgba(156, 224, 255, 0.14)',
    border: 'rgba(156, 224, 255, 0.42)',
    anim: 'beat',
    icon: ringMinus3.stackTheme.icon,
  },
};

/** Typed over every LayerId: a layer without an entry is a compile error. */
export const LAYER_META: Record<LayerId, LayerMeta> = {
  internet,
  browser,
  application,
  bytecode,
  jit,
  runtime,
  libraries,
  linker,
  userspace,
  'kernel-entry': kernelEntry,
  'kernel-vfs': kernelVfs,
  'kernel-mm': kernelMm,
  'kernel-block': kernelBlock,
  'kernel-sched': kernelSched,
  kernel,
  'kernel-arch': kernelArch,
  drivers,
  'bus-fabric': busFabric,
  firmware,
  vmm,
  'ring-1': ringMinus1,
  ept,
  'ring-2': ringMinus2,
  smram,
  'ring-3': ringMinus3,
  'me-minix-user': meMinixUser,
  'me-minix-kern': meMinixKern,
  microcode,
  uarch,
  rtl,
  cmos,
  litho,
  bandgap,
  landauer,
};
