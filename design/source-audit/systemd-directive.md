# Source audit: systemd-directive (Name a systemd unit directive)

Status draft, 312 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Service execution · ~38 in bank · 10 verified missing

Missing: KillSignal, RestartKillSignal, SendSIGHUP, SendSIGKILL, StandardInput, StandardError, UMask, Nice, RuntimeDirectory, StateDirectory

- ✓ local `src/systemd/man/systemd.service.xml`: a file (123896 bytes) naming 4 of the missing (KillSignal, RestartKillSignal, StandardInput, RuntimeDirectory): needs an extract regex to harvest
- ✓ local `src/systemd/man/systemd.exec.xml`: a file (357883 bytes) naming 6 of the missing (StandardInput, StandardError, UMask, Nice, RuntimeDirectory, StateDirectory): needs an extract regex to harvest
- ✓ url `https://www.freedesktop.org/software/systemd/man/systemd.service.html`: HTTP 200, 130824 bytes, naming 3 of the missing (KillSignal, RestartKillSignal, RuntimeDirectory): needs fetching (fetch-references.py) and an extract

## Sandboxing (systemd.exec) · ~17 in bank · 10 verified missing

Missing: PrivateDevices, PrivateNetwork, PrivateUsers, ReadOnlyPaths, InaccessiblePaths, ProtectKernelModules, ProtectKernelLogs, ProtectControlGroups, RestrictAddressFamilies, RestrictRealtime

- ✓ local `src/systemd/man/systemd.exec.xml`: a file (357883 bytes) naming 10 of the missing (PrivateDevices, PrivateNetwork, PrivateUsers, ReadOnlyPaths, InaccessiblePaths, ProtectKernelModules): needs an extract regex to harvest
- ✓ url `https://www.freedesktop.org/software/systemd/man/systemd.exec.html`: HTTP 200, 386209 bytes, naming 10 of the missing (PrivateDevices, PrivateNetwork, PrivateUsers, ReadOnlyPaths, InaccessiblePaths, ProtectKernelModules): needs fetching (fetch-references.py) and an extract
- ✓ local `src/systemd/src/core/load-fragment-gperf.gperf.in`: a file (98242 bytes) naming 10 of the missing (PrivateDevices, PrivateNetwork, PrivateUsers, ReadOnlyPaths, InaccessiblePaths, ProtectKernelModules): needs an extract regex to harvest

## Resource control (systemd.resource-control) · ~7 in bank · 10 verified missing

Missing: MemoryHigh, MemoryLow, MemoryMin, MemorySwapMax, IOReadBandwidthMax, IOWriteBandwidthMax, AllowedCPUs, DevicePolicy, DeviceAllow, IPAccounting

- ✓ local `src/systemd/man/systemd.resource-control.xml`: a file (110625 bytes) naming 10 of the missing (MemoryHigh, MemoryLow, MemoryMin, MemorySwapMax, IOReadBandwidthMax, IOWriteBandwidthMax): needs an extract regex to harvest
- ✓ url `https://www.freedesktop.org/software/systemd/man/systemd.resource-control.html`: HTTP 200, 120684 bytes, naming 10 of the missing (MemoryHigh, MemoryLow, MemoryMin, MemorySwapMax, IOReadBandwidthMax, IOWriteBandwidthMax): needs fetching (fetch-references.py) and an extract
- ~ github `systemd/systemd man`: 550 entries, 0 already in the bank, 550 new (shares almost nothing with the bank: probably not a list of this category). New: .dir locals, 50 xdg data dirs, 90 rearrange path, SD ELF NOTE DLOPEN, SD JSON BUILD OBJECT, binfmt.d, bootctl, bootup, busctl, capsule@.service

## Logging and output · ~4 in bank · 10 verified missing

Missing: StandardError, StandardInput, SyslogFacility, SyslogLevel, SyslogLevelPrefix, LogRateLimitIntervalSec, LogRateLimitBurst, LogNamespace, LogExtraFields, TTYPath

- ✓ local `src/systemd/man/systemd.exec.xml`: a file (357883 bytes) naming 10 of the missing (StandardError, StandardInput, SyslogFacility, SyslogLevel, SyslogLevelPrefix, LogRateLimitIntervalSec): needs an extract regex to harvest
- ✓ url `https://www.freedesktop.org/software/systemd/man/systemd.exec.html`: HTTP 200, 386209 bytes, naming 10 of the missing (StandardError, StandardInput, SyslogFacility, SyslogLevel, SyslogLevelPrefix, LogRateLimitIntervalSec): needs fetching (fetch-references.py) and an extract
- ✓ local `src/systemd/man/systemd.service.xml`: a file (123896 bytes) naming 1 of the missing (StandardInput): needs an extract regex to harvest

## Restart and lifecycle · ~16 in bank · 2 verified missing

Missing: RestartKillSignal, SendSIGKILL

- ✓ local `src/systemd/man/systemd.service.xml`: a file (123896 bytes) naming 1 of the missing (RestartKillSignal): needs an extract regex to harvest
- ~ github `systemd/systemd man`: 550 entries, 0 already in the bank, 550 new (shares almost nothing with the bank: probably not a list of this category). New: .dir locals, 50 xdg data dirs, 90 rearrange path, SD ELF NOTE DLOPEN, SD JSON BUILD OBJECT, binfmt.d, bootctl, bootup, busctl, capsule@.service
- ✓ local `src/systemd/src/core/load-fragment-gperf.gperf.in`: a file (98242 bytes) naming 2 of the missing (RestartKillSignal, SendSIGKILL): needs an extract regex to harvest

## Unit and dependency keys · ~90 in bank · 0 verified missing

- ✓ local `src/systemd/man/systemd.unit.xml`: a file (168154 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://www.freedesktop.org/software/systemd/man/systemd.unit.html`: HTTP 200, 182297 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ github `systemd/systemd man`: 550 entries, 0 already in the bank, 550 new (shares almost nothing with the bank: probably not a list of this category). New: .dir locals, 50 xdg data dirs, 90 rearrange path, SD ELF NOTE DLOPEN, SD JSON BUILD OBJECT, binfmt.d, bootctl, bootup, busctl, capsule@.service

## Install section · ~5 in bank · 0 verified missing

- ✓ local `src/systemd/man/systemd.unit.xml`: a file (168154 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://www.freedesktop.org/software/systemd/man/systemd.unit.html`: HTTP 200, 182297 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Socket, timer, path and mount units · ~75 in bank · 0 verified missing

- ✓ local `src/systemd/man/systemd.socket.xml`: a file (62583 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `src/systemd/man/systemd.timer.xml`: a file (27394 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://www.freedesktop.org/software/systemd/man/systemd.mount.html`: HTTP 200, 42557 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
