# Scoring: systemd-directive (Name a systemd unit directive)

504 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (0%) | 2 | 0 |
| npe | 58 (12%) | 53 | 0 |
| leak | 4 (1%) | 16 | 0 |
| race | 1 (0%) | 105 | 0 |
| heisenbug | 439 (87%) | 328 | 0 |

Same tier as today: 385/504 (76%).

## Off-by-one (2)

Restart 3.6 [0c 0q 0f 0s], ExecStart 3.5 [0c 0q 0f 0s]

## Null pointer exception (58)

Description 3.5 [0c 0q 0f 0s], User 3.3 [0c 0q 0f 0s], After 3.3 [0c 0q 0f 0s], Type 3.2 [0c 0q 0f 0s], Environment 3.2 [0c 0q 0f 0s], Requires 3.1 [0c 3182q 0f 0s], Wants 3.1 [0c 0q 0f 0s], StandardError 3.0* [0c 302q 0f 0s], Before 3.0 [0c 0q 0f 0s], StandardOutput 2.9 [0c 0q 0f 0s], Service 2.9 [0c 0q 1f 0s], WorkingDirectory 2.9 [0c 618q 0f 0s], WantedBy 2.8 [0c 0q 0f 0s], TimeoutSec 2.8 [0c 0q 0f 0s], RestartSec 2.7 [0c 0q 0f 0s], ExecReload 2.7 [0c 0q 0f 0s], ExecStartPre 2.7 [0c 0q 0f 0s], Unit 2.6 [0c 0q 10f 0s], OnCalendar 2.6 [0c 0q 0f 0s], StandardInput 2.6 [0c 0q 0f 0s], MemoryMax 2.6 [0c 359q 0f 0s], EnvironmentFile 2.6 [0c 0q 0f 0s], LimitNOFILE 2.5 [0c 0q 0f 0s], RequiredBy 2.5 [0c 0q 0f 0s], TimeoutStartSec 2.5 [0c 0q 0f 0s], ExecStop 2.5 [0c 0q 0f 0s], Group 2.4 [0c 0q 0f 0s], PrivateTmp 2.4 [0c 0q 0f 0s], Nice 2.4 [0c 0q 0f 0s], ExecStartPost 2.4 [0c 0q 0f 0s], NoNewPrivileges 2.4 [0c 0q 0f 0s], ProtectSystem 2.4 [0c 0q 0f 0s], KillMode 2.4 [0c 0q 0f 0s], PIDFile 2.4 [0c 26q 0f 0s], ListenStream 2.4 [0c 0q 0f 0s], OnFailure 2.4 [0c 0q 0f 0s], ConditionPathExists 2.3 [0c 0q 0f 0s], Alias 2.3 [0c 0q 0f 0s], Conflicts 2.3 [0c 1656q 0f 0s], Sockets 2.3 [0c 66795q 1f 0s], Accept 2.2 [0c 0q 0f 0s], TimeoutStopSec 2.2 [0c 0q 0f 0s], BindsTo 2.2 [0c 0q 0f 0s], ProtectHome 2.2 [0c 0q 0f 0s], Documentation 2.2 [0c 0q 0f 0s], LimitNPROC 2.2 [0c 0q 0f 0s], RemainAfterExit 2.2 [0c 0q 0f 0s], KillSignal 2.2 [0c 0q 0f 0s], PathExists 2.1 [0c 0q 0f 0s], UMask 2.1 [0c 465q 0f 0s], PrivateNetwork 2.1 [0c 145q 0f 0s], RuntimeDirectory 2.1 [0c 0q 0f 0s], FailureAction 2.1 [0c 0q 0f 0s], OnSuccess 2.0 [0c 0q 0f 0s], OnBootSec 2.0 [0c 0q 0f 0s], CPUAccounting 2.0 [0c 0q 0f 0s], StateDirectory 2.0 [0c 0q 0f 0s], DynamicUser 2.0 [0c 0q 0f 0s]

## Memory leak (4)

Options 1.5 [0c 393q 7f 0s], KeepAlive 1.5 [0c 1038q 1f 109s], Tags 1.5 [0c 11836q 3f 0s], Timestamping 0.7 [0c 68q 0f 0s]

## Race condition (1)

Symlinks 1.5 [0c 0q 20f 0s]

## Heisenbug (439)

BindTo 2.0 [0c 0q 0f 0s], OnActiveSec 2.0 [0c 0q 0f 0s], LimitCPU 1.9 [0c 0q 14f 0s], ReloadSignal 1.9 [0c 0q 0f 0s], ConditionPathIsDirectory 1.9 [0c 0q 0f 0s], LogsDirectory 1.9 [0c 0q 0f 0s], RemoveIPC 1.9 [0c 0q 0f 0s], PassEnvironment 1.9 [0c 0q 0f 0s], ReadWritePaths 1.9 [0c 0q 0f 0s], RestartMode 1.9 [0c 0q 0f 0s], Slice 1.9 [0c 0q 0f 0s], SupplementaryGroups 1.9 [0c 0q 0f 0s], LogLevelMax 1.9 [0c 0q 0f 0s], PrivateMounts 1.9 [0c 0q 0f 0s], Persistent 1.9 [0c 0q 0f 0s], PrivateDevices 1.9 [0c 0q 0f 0s], StartLimitBurst 1.9 [0c 0q 0f 0s], ConditionMemory 1.9 [0c 0q 0f 0s], ConditionUser 1.9 [0c 0q 0f 0s], JobTimeoutSec 1.9 [0c 0q 0f 0s], MemoryHigh 1.8 [0c 0q 0f 0s], SendSIGHUP 1.8 [0c 0q 0f 0s], ReadOnlyPaths 1.8 [0c 0q 0f 0s], RuntimeMaxSec 1.8 [0c 0q 0f 0s], TimeoutIdleSec 1.8 [0c 0q 0f 0s], LimitMEMLOCK 1.8 [0c 0q 0f 0s], SyslogFacility 1.8 [0c 0q 0f 0s], LimitRSS 1.8 [0c 0q 0f 0s], Priority 1.8 [0c 0q 0f 0s], ConfigurationDirectory 1.8 [0c 0q 0f 0s], Delegate 1.8 [0c 0q 6f 0s], DirectoryMode 1.8 [0c 0q 0f 0s], TemporaryFileSystem 1.7 [0c 0q 0f 0s], LimitSTACK 1.7 [0c 0q 0f 0s], PrivateIPC 1.7 [0c 0q 0f 0s], CacheDirectory 1.7 [0c 4q 0f 0s], MemoryAccounting 1.7 [0c 0q 0f 0s], SyslogIdentifier 1.7 [0c 0q 0f 0s], StartLimitAction 1.7 [0c 0q 0f 0s], MemoryMin 1.7 [0c 0q 0f 0s], ConditionVersion 1.7 [0c 0q 0f 0s], CPUQuota 1.7 [0c 0q 0f 0s], MakeDirectory 1.7 [0c 0q 0f 0s], SyslogLevel 1.7 [0c 0q 0f 0s], ConditionEnvironment 1.7 [0c 0q 0f 0s], CapabilityBoundingSet 1.7 [0c 0q 0f 0s], CoredumpFilter 1.7 [0c 0q 0f 0s], ExecStopPost 1.7 [0c 0q 0f 0s], StartLimitIntervalSec 1.7 [0c 0q 0f 0s], SuccessExitStatus 1.7 [0c 0q 0f 0s], PrivateUsers 1.6 [0c 0q 0f 0s], ConditionKernelVersion 1.6 [0c 0q 0f 0s], OnUnitInactiveSec 1.6 [0c 0q 0f 0s], LimitDATA 1.6 [0c 0q 0f 0s], ProtectProc 1.6 [0c 0q 0f 0s], DefaultDependencies 1.6 [0c 0q 0f 0s], RandomizedDelaySec 1.6 [0c 0q 0f 0s], BlockIOAccounting 1.6 [0c 0q 0f 0s], LimitNICE 1.6 [0c 0q 0f 0s], SocketUser 1.6 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
