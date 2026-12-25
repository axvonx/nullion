# Scope: Name a register found inside a CPU
id: cpu-register · by: claude (draft: the owner may veto any line)

A named register, or a standard register role, in the programmer-visible or textbook model of a CPU on any instruction set, current or historical: x86, ARM, RISC-V, MIPS, PowerPC, SPARC, 68k, 6502, Z80, 8080, IBM mainframes, teaching machines and others. One name across instruction sets is one answer, and aliases and width views of one register are one answer.

## Sub-kinds
- general-purpose and data registers: RAX, RBX, RCX, RDX, RSI, RDI, D0, A0, HL, B, general-purpose register (numbered files such as R0, X0, $t0), accumulator
- addressing and stack roles: stack pointer, base/frame pointer, link register, index register (IX, IY, X, Y), global pointer, thread pointer, zero register
- execution and textbook datapath: program counter, instruction register, memory address register, memory data register
- status and flags: status register, FLAGS, CPSR, SPSR, PSW, condition register, carry-bearing flag registers
- segment registers: CS, DS, ES, FS, GS, SS
- control, system and debug: CR0, CR2, CR3, CR4, GDTR, IDTR, LDTR, task register, DR0, DR7, satp, mstatus, TTBR0_EL1, SCTLR_EL1
- floating-point and vector: ST0, XMM0, V0, F0, MXCSR, FPSCR, mask registers (k0)

## In
- Width and sub-register views are the same answer: RAX, EAX, AX, AH, AL; RBX, EBX, BX. Likewise XMM0, YMM0, ZMM0.
- Abbreviations and long forms are the same answer: PC, IP, EIP, RIP, instruction pointer and program counter; SP, ESP, RSP and stack pointer; BP, RBP and frame pointer; LR and link register.
- Textbook registers: instruction register (IR), memory address register (MAR), memory data or buffer register (MDR, MBR), accumulator.
- Accumulator is its own answer, including the 6502 or Z80 A register. RAX and EAX count as the RAX answer.
- Status register and flags register are one answer, including FLAGS, EFLAGS, RFLAGS, CCR, CPSR, PSW and NZCV. SPSR is separate, as it holds a saved copy.
- Numbered and ABI-named general-purpose registers (R0–R31, X0–X30, W0, $t0, a0, R8–R15) are all one answer: general-purpose register. A number with a named role (LR, SP, zero register) counts as that role.
- Other numbered banks are one answer per bank: vector registers, x87 stack registers (ST0–ST7), debug address registers (DR0–DR3), mask registers.
- Segment registers and x86 control registers count individually, since each has its own role: CS, DS, CR0, CR3.
- Architectural system registers and RISC-V CSRs, such as satp and TTBR0_EL1, even where an instruction called MSR or CSR access reads them.
- Same name on several instruction sets (SP, PC, HL, A) is one answer.

## Out
- Model-specific registers: EFER, IA32_APIC_BASE, LSTAR, the MSR class as a whole.
- Memory-mapped and peripheral registers: GPIO, UART, timer, APIC and PCI configuration registers.
- GPU, DSP-peripheral and other non-CPU device registers.
- Storage that is not a register: cache (L1, L2), TLB, stack, RAM, pipeline buffers.
- Hardware structures and techniques: register file, register window, register renaming, reorder buffer.
- CPU units: ALU, control unit, FPU.
- Individual flag bits: zero flag, carry flag, interrupt flag. The answer is the status register.
- Instructions, keywords and software namesakes: MOV, C's `register`, shift registers as circuits, the Windows Registry.

## Examples
- off-by-one: program counter, stack pointer, accumulator, EAX, instruction register
- npe: status register, link register, general-purpose register, base pointer, memory address register
- leak: RSI, CS, CR3, memory data register, zero register
- race: FS, XMM0, GDTR, DR7, CPSR
- heisenbug: MXCSR, SPSR, satp, TTBR0_EL1, task register
