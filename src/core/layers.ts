import { enforce } from './enforce';
import { MAX_TIER_FRAMES } from './tiers';

export const PROMPTS_PER_DAY = 7;
/** A perfect day (every answer a Bit Flip) reaches exactly the bottom layer. */
export const MAX_DEPTH = PROMPTS_PER_DAY * MAX_TIER_FRAMES; // 91
/** The true physical bottom of Endless Mode (Landauer Limit: kT ln 2). */
export const ENDLESS_MAX_DEPTH = 2500;
/** Debug preview depth for the True Endless realms beyond the Landauer Limit. */
export const TRUE_ENDLESS_MAX_DEPTH = 120;

export type StackMode = 'daily' | 'endless' | 'true-endless';

export type DailyLayerId =
  | 'application'
  | 'runtime'
  | 'libraries'
  | 'userspace'
  | 'kernel'
  | 'drivers'
  | 'firmware'
  | 'ring-1'
  | 'ring-2'
  | 'ring-3';

export type EndlessOnlyLayerId =
  | 'internet'
  | 'browser'
  | 'bytecode'
  | 'jit'
  | 'linker'
  | 'kernel-entry'
  | 'kernel-vfs'
  | 'kernel-mm'
  | 'kernel-block'
  | 'kernel-sched'
  | 'kernel-arch'
  | 'bus-fabric'
  | 'vmm'
  | 'ept'
  | 'smram'
  | 'me-minix-user'
  | 'me-minix-kern'
  | 'microcode'
  | 'uarch'
  | 'rtl'
  | 'cmos'
  | 'litho'
  | 'bandgap'
  | 'landauer';

export type TrueEndlessLayerId = 'slab-spa' | 'kthread-kabin';

export type LayerId = DailyLayerId | EndlessOnlyLayerId | TrueEndlessLayerId;

export interface Layer {
  id: LayerId;
  name: string;
  /** Depth in frames at which this layer begins. */
  from: number;
  /** Label drawn on the boundary line above this layer, if it's a notable crossing. */
  boundary?: string;
}

/** The classic 10-layer Daily stack (0 → 91 frames). */
export const DAILY_LAYERS: readonly Layer[] = [
  { id: 'application', name: 'Application', from: 0 },
  { id: 'runtime', name: 'Runtime', from: 3 },
  { id: 'libraries', name: 'Libraries', from: 6 },
  { id: 'userspace', name: 'OS userspace', from: 10 },
  // A typical day (median ~15 frames in a 2026-11-26 player-profile simulation) just crosses the syscall boundary.
  { id: 'kernel', name: 'Kernel', from: 15, boundary: 'syscall' },
  { id: 'drivers', name: 'Drivers', from: 22 },
  { id: 'firmware', name: 'Firmware', from: 31 },
  // A day of mostly deep cuts reaches the hypervisor.
  { id: 'ring-1', name: 'Ring −1', from: 42, boundary: 'VM exit' },
  // 58 > 7 × Heisenbug (56): Ring −2 needs at least one Bit Flip.
  { id: 'ring-2', name: 'Ring −2', from: 58, boundary: 'SMI' },
  { id: 'ring-3', name: 'Ring −3', from: MAX_DEPTH, boundary: 'ME' },
];

/** Backwards-compatible alias for the classic 10-layer Daily stack. */
export const LAYERS: readonly Layer[] = DAILY_LAYERS;

/**
 * The expanded 33-layer Endless stack (0 → 2,500 frames). Daily's Kernel is the one Daily layer it leaves out: Endless
 * splits it into six (System call entry to Interrupts), and `kernel` stays their family.
 * Above Application → Expanded Runtime & Libraries → Vertical OS Kernel (Entry · VFS · MM · Block · Scheduler · Interrupts)
 * → Drivers & Bus → Firmware → Expanded Rings −1/−2/−3 (including ME MINIX 3!) → Silicon & Physics Abyss.
 */
export const ENDLESS_LAYERS: readonly Layer[] = [
  // Zone A — Above Application
  { id: 'internet', name: 'Internet', from: 0 },
  { id: 'browser', name: 'Browser', from: 55, boundary: 'render' },
  { id: 'application', name: 'Application', from: 120 },
  // Zone B — Expanded Runtime & Libraries
  { id: 'bytecode', name: 'Bytecode', from: 190, boundary: 'parse' },
  { id: 'jit', name: 'JIT compiler', from: 265, boundary: 'compile' },
  { id: 'runtime', name: 'Garbage collector', from: 345 },
  { id: 'libraries', name: 'Libraries', from: 430 },
  { id: 'linker', name: 'Dynamic linker', from: 515, boundary: 'dlopen' },
  // Zone C — Expanded Userspace & OS Kernel
  { id: 'userspace', name: 'OS userspace', from: 605 },
  // One read() that waits for the disk, in the order it meets the kernel (backtrace captured 2026-12-06,
  // design/layers/review-2026-12-03.md): bands of 55 frames, so a Bit Flip here jumps about three layers.
  { id: 'kernel-entry', name: 'System call entry', from: 705, boundary: 'syscall' },
  { id: 'kernel-vfs', name: 'Virtual file system', from: 760, boundary: 'vfs_read' },
  { id: 'kernel-mm', name: 'Memory management', from: 815, boundary: 'filemap_read' },
  { id: 'kernel-block', name: 'Block layer', from: 870, boundary: 'submit_bio' },
  { id: 'kernel-sched', name: 'Scheduler', from: 925, boundary: 'schedule()' },
  { id: 'kernel-arch', name: 'Interrupts', from: 980, boundary: 'IRQ' },
  // Zone D — Drivers, Bus & Firmware
  { id: 'drivers', name: 'Device drivers', from: 1035 },
  { id: 'bus-fabric', name: 'PCI Express', from: 1130, boundary: 'DMA' },
  { id: 'firmware', name: 'UEFI', from: 1225, boundary: 'ACPI' },
  // Zone E — Expanded Hidden Rings & MINIX-Inside-ME
  { id: 'vmm', name: 'Virtual devices', from: 1325, boundary: 'virtio' },
  { id: 'ring-1', name: 'Hypervisor', from: 1425, boundary: 'VM exit' },
  { id: 'ept', name: 'Extended page tables', from: 1525, boundary: 'EPT' },
  { id: 'ring-2', name: 'System Management Mode', from: 1625, boundary: 'SMI' },
  { id: 'smram', name: 'SMRAM', from: 1710, boundary: 'TSEG' },
  { id: 'ring-3', name: 'Management Engine', from: 1790, boundary: 'HECI' },
  { id: 'me-minix-user', name: 'MINIX 3 userspace', from: 1865, boundary: 'AMT' },
  { id: 'me-minix-kern', name: 'MINIX 3 microkernel', from: 1945, boundary: 'IPC' },
  // Zone F — Deep Silicon, Lithography & Fundamental Physics
  { id: 'microcode', name: 'Microcode', from: 2030, boundary: 'MSROM' },
  { id: 'uarch', name: 'Microarchitecture', from: 2110, boundary: 'μop' },
  { id: 'rtl', name: 'Logic gates', from: 2190, boundary: 'posedge' },
  { id: 'cmos', name: 'Transistors', from: 2270, boundary: 'M1' },
  { id: 'litho', name: 'Silicon lattice', from: 2350, boundary: '13.5nm' },
  { id: 'bandgap', name: 'Band gap', from: 2425, boundary: '1.1eV' },
  { id: 'landauer', name: 'Landauer limit', from: ENDLESS_MAX_DEPTH, boundary: 'kT ln 2' },
];

/** True Endless realms (worldbuilt pocket-universes beyond the Landauer Limit). */
export const TRUE_ENDLESS_LAYERS: readonly Layer[] = [
  { id: 'slab-spa', name: '1994 · The Slab Spa', from: 0, boundary: '1994' },
  { id: 'kthread-kabin', name: '1978 · The Kthread Kabin', from: 60, boundary: '1978' },
];

/** Daily layers Endless replaces with a run of its own, and the first layer of that run (Kernel: System call entry to
 * Interrupts, design/layers/review-2026-12-03.md A1). */
export const SPLIT_IN_ENDLESS: Readonly<Partial<Record<LayerId, LayerId>>> = { kernel: 'kernel-entry' };

/** Every Daily and Endless layer top to bottom: Endless's order, each split Daily layer filed just before its run. */
export const STACK_ORDER: readonly LayerId[] = ENDLESS_LAYERS.flatMap((l) => [
  ...LAYERS.filter((d) => SPLIT_IN_ENDLESS[d.id] === l.id).map((d) => d.id),
  l.id,
]);
for (const d of LAYERS) enforce(STACK_ORDER.includes(d.id), `layers: Daily layer ${d.id} is neither in Endless nor split in it`);

/** All unique layer IDs across Daily, Endless, and True Endless modes. */
export const ALL_LAYER_IDS: readonly LayerId[] = [...STACK_ORDER, ...TRUE_ENDLESS_LAYERS.map((l) => l.id)];

/** A record with one value per layer, built from `fn`: complete by construction (the only cast to one). */
export function byLayer<T>(fn: (id: LayerId) => T): Record<LayerId, T> {
  return Object.fromEntries(ALL_LAYER_IDS.map((id) => [id, fn(id)])) as Record<LayerId, T>;
}

for (const stack of [DAILY_LAYERS, ENDLESS_LAYERS, TRUE_ENDLESS_LAYERS]) {
  for (let i = 1; i < stack.length; i++) {
    enforce(stack[i]!.from > stack[i - 1]!.from, 'layer thresholds must strictly increase');
  }
}
