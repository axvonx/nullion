var e=`# Name a Mach-O load command
id: macho-load-command · domain: os-systems · status: retired
> Any LC_ constant defined in Apple's mach-o/loader.h for Mach-O binaries.

## Inbox
- LC_SEGMENT_64 (suggested: off-by-one)
- LC_UUID (suggested: off-by-one)
- LC_MAIN (suggested: off-by-one)
- LC_DYLD_CHAINED_FIXUPS (suggested: heisenbug)
- LC_FUNCTION_STARTS (suggested: heisenbug)
- LC_ATOM_INFO (suggested: heisenbug)
- LC_NOTE (suggested: heisenbug)
`;export{e as default};