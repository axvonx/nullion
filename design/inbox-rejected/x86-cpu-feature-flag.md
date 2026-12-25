# Rejected from the x86-cpu-feature-flag Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Long mode (suggested: leak) — Long mode is a mode name, explicitly out of scope

## 2026-12-07

- EL2S4 (suggested: heisenbug) — Looks like a hypervisor or vendor ID string, not a feature flag.
- MBE1C-PC (suggested: heisenbug) — Looks like a hypervisor or vendor ID string, not a feature flag.

## 2026-12-18

- AMD64 Technology Indirect Branch Control Extension (suggested: heisenbug) — AMD whitepaper title describing IBRS/IBPB/STIBP, not a flag name
- IFS | 31. In-Field Scan (suggested: heisenbug) — In-Field Scan is enumerated via MSR, no CPUID or cpuinfo flag

## 2026-12-23

- FCMOV (suggested: race) — Instruction covered by the cmov/fpu bits; it has no CPUID bit of its own.

## 2026-12-25

- CQM MBM total (suggested: heisenbug) — the precision check: A descriptive phrase for cqm_mbm_total (kernel flag), not the flag's own name; written as a prose fragment with spaces, so it is a variant of cqm_mbm_total.
- Intel Turbo Boost (suggested: npe) — the precision check: Turbo Boost is a marketing name for dynamic frequency scaling, not a CPUID feature flag or /proc/cpuinfo flag. The CPUID Wikipedia page mentions it (the related CPUID bit is IDA, Intel Dynamic Acceleration, or 'turbo'/'ida' in cpuinfo), but the brand name itself is not the flag. Out as a brand/marketing name.
