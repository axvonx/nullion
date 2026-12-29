import type { FormId } from '#src/layers/types';

export const FORM_IDS: readonly FormId[] = ['gui', 'repl', 'shell', 'serial', 'bios', 'hyper', 'smm', 'raw'];

export const FORM_NAMES: Record<FormId, string> = {
  gui: 'GUI dialog',
  repl: 'REPL',
  shell: 'Shell',
  serial: 'Serial console',
  bios: 'BIOS setup',
  hyper: 'Hypervisor log',
  smm: 'SMM dump',
  raw: 'Raw entry',
};

export interface FormView {
  /** The input's caret label. */
  caret(): string;
}

export const FORMS: Record<FormId, FormView> = {
  gui: { caret: () => '' },
  repl: { caret: () => '...' },
  shell: { caret: () => '>' },
  serial: { caret: () => '>' },
  bios: { caret: () => 'Value: [' },
  hyper: { caret: () => 'guest>' },
  smm: { caret: () => 'smm>' },
  raw: { caret: () => '0x' },
};
