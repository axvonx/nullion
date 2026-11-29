# Scope: Name a systemd unit directive
id: systemd-directive · by: claude (draft: the owner may veto any line)

A setting key written in a systemd unit file, named by its key and not its value, on any unit type documented in the systemd.* man pages: service, socket, timer, mount, path, target, slice, scope and the rest. The prompt covers current keys and legacy keys systemd still documents as accepted aliases. A directive is named by its key with or without the `=`, so `Restart` and `Restart=` are the same answer.

## Sub-kinds
- Unit and dependency keys: Description=, Documentation=, After=, Before=, Requires=, Wants=, Conflicts=, ConditionPathExists=, StartLimitBurst=
- Service execution: ExecStart=, ExecStartPre=, ExecReload=, Type=, User=, Group=, Environment=, EnvironmentFile=, WorkingDirectory=
- Restart and lifecycle: Restart=, RestartSec=, TimeoutStopSec=, KillMode=, RemainAfterExit=
- Install section: WantedBy=, RequiredBy=, Alias=, Also=
- Sandboxing (systemd.exec): ProtectSystem=, ProtectHome=, PrivateTmp=, NoNewPrivileges=, DynamicUser=, ReadWritePaths=, CapabilityBoundingSet=, SystemCallFilter=
- Resource control (systemd.resource-control): MemoryMax=, CPUQuota=, CPUWeight=, TasksMax=, IOWeight=, Slice=
- Socket, timer, path and mount units: ListenStream=, Accept=, OnCalendar=, Persistent=, PathChanged=, Where=, What=
- Logging and output: StandardOutput=, SyslogIdentifier=, LogLevelMax=

## In
- Every key in every unit-file section documented by systemd, from the current man pages or from documented legacy aliases (CPUShares= for CPUWeight=, StartLimitInterval= for StartLimitIntervalSec=).
- Keys in drop-in override files, which use the same names.
- Keys systemd documents for transient units created with systemd-run, when they are the same key names.

## Out
- Unit names and instances: sshd.service, getty@tty1.service, the .timer or .socket file itself.
- Values and option strings: on-failure in Restart=on-failure, notify in Type=notify, always, multi-user.target.
- Section headers: [Service], [Install], [Unit].
- Keys in systemd's own daemon config files (system.conf, journald.conf, logind.conf, resolved.conf): different files, not unit directives.
- systemctl, journalctl and systemd-analyze subcommands and flags, and systemd's C API and D-Bus property names (sd_notify, sd_bus_*).
- Environment variables systemd sets for services (INVOCATION_ID, NOTIFY_SOCKET, $MAINPID).

## Examples
- off-by-one: ExecStart, Restart, WantedBy, After, Description
- npe: ProtectHome, ListenStream, Persistent, KillMode, RemainAfterExit
- leak: ProtectKernelTunables, MemoryDenyWriteExecute, SystemCallFilter, ReadWritePaths, CapabilityBoundingSet
- race: OOMScoreAdjust, PathChanged, StartLimitIntervalSec, AmbientCapabilities, RestrictNamespaces
- heisenbug: KeyringMode, ProtectProc, BindPaths, IPAddressDeny, Delegate
