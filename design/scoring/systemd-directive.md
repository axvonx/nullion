# Scoring: systemd-directive (Name a systemd unit directive)

311 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 47 (15%) | 48 | 0 |
| leak | 4 (1%) | 4 | 0 |
| race | 1 (0%) | 1 | 0 |
| heisenbug | 257 (83%) | 256 | 0 |

Same tier as today: 310/311 (100%).

## Off-by-one (2)

Restart 3.6 [0c 0q 0f 0s], ExecStart 3.5 [0c 0q 0f 0s]

## Null pointer exception (47)

Description 3.5 [0c 0q 0f 0s], User 3.3 [0c 0q 0f 0s], After 3.3 [0c 0q 0f 0s], Type 3.2 [0c 0q 0f 0s], Environment 3.2 [0c 0q 0f 0s], Requires 3.1 [0c 3182q 0f 0s], Wants 3.1 [0c 0q 0f 0s], Before 3.0 [0c 0q 0f 0s], StandardOutput 2.9 [0c 0q 0f 0s], Service 2.9 [0c 0q 1f 0s], WorkingDirectory 2.9 [0c 618q 0f 0s], WantedBy 2.8 [0c 0q 0f 0s], TimeoutSec 2.8 [0c 0q 0f 0s], RestartSec 2.7 [0c 0q 0f 0s], ExecReload 2.7 [0c 0q 0f 0s], ExecStartPre 2.7 [0c 0q 0f 0s], Unit 2.6 [0c 0q 10f 0s], OnCalendar 2.6 [0c 0q 0f 0s], MemoryMax 2.6 [0c 359q 0f 0s], EnvironmentFile 2.6 [0c 0q 0f 0s], RequiredBy 2.5 [0c 0q 0f 0s], TimeoutStartSec 2.5 [0c 0q 0f 0s], ExecStop 2.5 [0c 0q 0f 0s], Group 2.4 [0c 0q 0f 0s], PrivateTmp 2.4 [0c 0q 0f 0s], ExecStartPost 2.4 [0c 0q 0f 0s], NoNewPrivileges 2.4 [0c 0q 0f 0s], ProtectSystem 2.4 [0c 0q 0f 0s], KillMode 2.4 [0c 0q 0f 0s], PIDFile 2.4 [0c 26q 0f 0s], ListenStream 2.4 [0c 0q 0f 0s], OnFailure 2.4 [0c 0q 0f 0s], ConditionPathExists 2.3 [0c 0q 0f 0s], Alias 2.3 [0c 0q 0f 0s], Conflicts 2.3 [0c 1656q 0f 0s], Sockets 2.3 [0c 66795q 1f 0s], Accept 2.2 [0c 0q 0f 0s], TimeoutStopSec 2.2 [0c 0q 0f 0s], BindsTo 2.2 [0c 0q 0f 0s], ProtectHome 2.2 [0c 0q 0f 0s], Documentation 2.2 [0c 0q 0f 0s], RemainAfterExit 2.2 [0c 0q 0f 0s], PathExists 2.1 [0c 0q 0f 0s], FailureAction 2.1 [0c 0q 0f 0s], OnSuccess 2.0 [0c 0q 0f 0s], OnBootSec 2.0 [0c 0q 0f 0s], DynamicUser 2.0 [0c 0q 0f 0s]

## Memory leak (4)

Options 1.5 [0c 393q 7f 0s], KeepAlive 1.5 [0c 1038q 1f 109s], Tags 1.5 [0c 11836q 3f 0s], Timestamping 0.7 [0c 68q 0f 0s]

## Race condition (1)

Symlinks 1.5 [0c 0q 20f 0s]

## Heisenbug (257)

BindTo 2.0 [0c 0q 0f 0s], OnActiveSec 2.0 [0c 0q 0f 0s], ReloadSignal 1.9 [0c 0q 0f 0s], ConditionPathIsDirectory 1.9 [0c 0q 0f 0s], ReadWritePaths 1.9 [0c 0q 0f 0s], RestartMode 1.9 [0c 0q 0f 0s], LogLevelMax 1.9 [0c 0q 0f 0s], Persistent 1.9 [0c 0q 0f 0s], StartLimitBurst 1.9 [0c 0q 0f 0s], ConditionMemory 1.9 [0c 0q 0f 0s], ConditionUser 1.9 [0c 0q 0f 0s], JobTimeoutSec 1.9 [0c 0q 0f 0s], RuntimeMaxSec 1.8 [0c 0q 0f 0s], TimeoutIdleSec 1.8 [0c 0q 0f 0s], Priority 1.8 [0c 0q 0f 0s], Delegate 1.8 [0c 0q 6f 0s], DirectoryMode 1.8 [0c 0q 0f 0s], SyslogIdentifier 1.7 [0c 0q 0f 0s], StartLimitAction 1.7 [0c 0q 0f 0s], ConditionVersion 1.7 [0c 0q 0f 0s], CPUQuota 1.7 [0c 0q 0f 0s], MakeDirectory 1.7 [0c 0q 0f 0s], ConditionEnvironment 1.7 [0c 0q 0f 0s], CapabilityBoundingSet 1.7 [0c 0q 0f 0s], ExecStopPost 1.7 [0c 0q 0f 0s], StartLimitIntervalSec 1.7 [0c 0q 0f 0s], SuccessExitStatus 1.7 [0c 0q 0f 0s], ConditionKernelVersion 1.6 [0c 0q 0f 0s], OnUnitInactiveSec 1.6 [0c 0q 0f 0s], ProtectProc 1.6 [0c 0q 0f 0s], DefaultDependencies 1.6 [0c 0q 0f 0s], RandomizedDelaySec 1.6 [0c 0q 0f 0s], SocketUser 1.6 [0c 0q 0f 0s], ConditionDirectoryNotEmpty 1.6 [0c 0q 0f 0s], SocketGroup 1.6 [0c 0q 0f 0s], BindPaths 1.6 [0c 0q 0f 0s], ListenDatagram 1.6 [0c 0q 0f 0s], OOMScoreAdjust 1.6 [0c 0q 0f 0s], ConditionPathIsReadWrite 1.6 [0c 0q 0f 0s], ConditionFileNotEmpty 1.6 [0c 0q 0f 0s], Also 1.5 [0c 0q 0f 0s], PartOf 1.5 [0c 0q 0f 0s], TasksMax 1.5 [0c 0q 0f 0s], CPUWeight 1.5 [0c 0q 0f 0s], PathModified 1.5 [0c 0q 0f 0s], SocketMode 1.5 [0c 0q 0f 0s], ConditionHost 1.5 [0c 0q 0f 0s], RestrictNamespaces 1.5 [0c 0q 0f 0s], SourcePath 1.5 [0c 0q 0f 0s], Requisite 1.5 [0c 0q 0f 0s], BindToDevice 1.5 [0c 0q 0f 0s], RemainAfterElapse 1.5 [0c 0q 0f 0s], JobTimeoutAction 1.5 [0c 0q 0f 0s], OnUnitActiveSec 1.5 [0c 0q 0f 0s], ReadWriteOnly 1.5 [0c 0q 0f 0s], JobRunningTimeoutSec 1.4 [0c 0q 0f 0s], ExitType 1.4 [0c 0q 0f 0s], ConditionVirtualization 1.4 [0c 0q 0f 0s], KeepAliveIntervalSec 1.4 [0c 0q 0f 0s], ConditionArchitecture 1.4 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
