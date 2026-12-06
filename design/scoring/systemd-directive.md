# Scoring: systemd-directive (Name a systemd unit directive)

504 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (0%) | 2 | 0 |
| npe | 58 (12%) | 58 | 0 |
| leak | 1 (0%) | 1 | 0 |
| race | 1 (0%) | 1 | 0 |
| heisenbug | 442 (88%) | 442 | 0 |

Same tier as today: 504/504 (100%).

## Off-by-one (2)

Restart 3.6 [0c 0q 0f 0s 0p], ExecStart 3.5 [0c 0q 0f 0s 38p]

## Null pointer exception (58)

Description 3.5 [0c 0q 0f 0s 0p], User 3.3 [0c 0q 0f 0s 0p], After 3.3 [0c 0q 0f 0s 0p], Type 3.2 [0c 0q 0f 0s 0p], Environment 3.2 [0c 0q 0f 0s 0p], Requires 3.1 [0c 3182q 0f 0s 0p], Wants 3.1 [0c 0q 0f 0s 0p], StandardError 3.0* [0c 302q 0f 0s 0p], Before 3.0 [0c 0q 0f 0s 0p], StandardOutput 2.9 [0c 0q 0f 0s 0p], Service 2.9 [0c 0q 1f 0s 0p], WorkingDirectory 2.9 [0c 618q 0f 0s 0p], WantedBy 2.8 [0c 0q 0f 0s 16p], TimeoutSec 2.8 [0c 0q 0f 0s 4p], RestartSec 2.7 [0c 0q 0f 0s 2p], ExecReload 2.7 [0c 0q 0f 0s 1p], ExecStartPre 2.7 [0c 0q 0f 0s 11p], Unit 2.6 [0c 0q 10f 0s 0p], OnCalendar 2.6 [0c 0q 0f 0s 12p], StandardInput 2.6 [0c 0q 0f 0s 0p], MemoryMax 2.6 [0c 359q 0f 0s 5p], EnvironmentFile 2.6 [0c 0q 0f 0s 1p], LimitNOFILE 2.5 [0c 0q 0f 0s 4p], RequiredBy 2.5 [0c 0q 0f 0s 1p], TimeoutStartSec 2.5 [0c 0q 0f 0s 0p], ExecStop 2.5 [0c 0q 0f 0s 11p], Group 2.4 [0c 0q 0f 0s 0p], PrivateTmp 2.4 [0c 0q 0f 0s 8p], Nice 2.4 [0c 0q 0f 0s 0p], ExecStartPost 2.4 [0c 0q 0f 0s 4p], NoNewPrivileges 2.4 [0c 0q 0f 0s 7p], ProtectSystem 2.4 [0c 0q 0f 0s 9p], KillMode 2.4 [0c 0q 0f 0s 3p], PIDFile 2.4 [0c 26q 0f 0s 0p], ListenStream 2.4 [0c 0q 0f 0s 1p], OnFailure 2.4 [0c 0q 0f 0s 0p], ConditionPathExists 2.3 [0c 0q 0f 0s 0p], Alias 2.3 [0c 0q 0f 0s 0p], Conflicts 2.3 [0c 1656q 0f 0s 0p], Sockets 2.3 [0c 66795q 1f 0s 0p], Accept 2.2 [0c 0q 0f 0s 0p], TimeoutStopSec 2.2 [0c 0q 0f 0s 2p], BindsTo 2.2 [0c 0q 0f 0s 4p], ProtectHome 2.2 [0c 0q 0f 0s 7p], Documentation 2.2 [0c 0q 0f 0s 0p], LimitNPROC 2.2 [0c 0q 0f 0s 1p], RemainAfterExit 2.2 [0c 0q 0f 0s 6p], KillSignal 2.2 [0c 0q 0f 0s 0p], PathExists 2.1 [0c 0q 0f 0s 0p], UMask 2.1 [0c 465q 0f 0s 0p], PrivateNetwork 2.1 [0c 145q 0f 0s 2p], RuntimeDirectory 2.1 [0c 0q 0f 0s 1p], FailureAction 2.1 [0c 0q 0f 0s 0p], OnSuccess 2.0 [0c 0q 0f 0s 0p], OnBootSec 2.0 [0c 0q 0f 0s 0p], CPUAccounting 2.0 [0c 0q 0f 0s 0p], StateDirectory 2.0 [0c 0q 0f 0s 3p], DynamicUser 2.0 [0c 0q 0f 0s 9p]

## Memory leak (1)

Timestamping 0.7 [0c 68q 0f 0s 0p]

## Race condition (1)

Symlinks 1.5 [0c 0q 20f 0s 0p]

## Heisenbug (442)

BindTo 2.0 [0c 0q 0f 0s 0p], OnActiveSec 2.0 [0c 0q 0f 0s 1p], ReloadSignal 1.9 [0c 0q 0f 0s 0p], LimitCPU 1.9 [0c 0q 14f 0s 0p], ConditionPathIsDirectory 1.9 [0c 0q 0f 0s 0p], LogsDirectory 1.9 [0c 0q 0f 0s 0p], ReadWritePaths 1.9 [0c 0q 0f 0s 3p], RestartMode 1.9 [0c 0q 0f 0s 0p], PassEnvironment 1.9 [0c 0q 0f 0s 0p], LogLevelMax 1.9 [0c 0q 0f 0s 0p], Slice 1.9 [0c 0q 0f 0s 0p], SupplementaryGroups 1.9 [0c 0q 0f 0s 0p], Persistent 1.9 [0c 0q 0f 0s 0p], PrivateMounts 1.9 [0c 0q 0f 0s 0p], StartLimitBurst 1.9 [0c 0q 0f 0s 0p], PrivateDevices 1.9 [0c 0q 0f 0s 4p], ConditionMemory 1.9 [0c 0q 0f 0s 0p], ConditionUser 1.9 [0c 0q 0f 0s 0p], JobTimeoutSec 1.9 [0c 0q 0f 0s 0p], MemoryHigh 1.8 [0c 0q 0f 0s 4p], SendSIGHUP 1.8 [0c 0q 0f 0s 0p], ReadOnlyPaths 1.8 [0c 0q 0f 0s 2p], RuntimeMaxSec 1.8 [0c 0q 0f 0s 0p], TimeoutIdleSec 1.8 [0c 0q 0f 0s 1p], LimitMEMLOCK 1.8 [0c 0q 0f 0s 0p], SyslogFacility 1.8 [0c 0q 0f 0s 0p], LimitRSS 1.8 [0c 0q 0f 0s 0p], Priority 1.8 [0c 0q 0f 0s 0p], Delegate 1.8 [0c 0q 6f 0s 0p], ConfigurationDirectory 1.8 [0c 0q 0f 0s 1p], DirectoryMode 1.8 [0c 0q 0f 0s 0p], TemporaryFileSystem 1.7 [0c 0q 0f 0s 3p], LimitSTACK 1.7 [0c 0q 0f 0s 0p], SyslogIdentifier 1.7 [0c 0q 0f 0s 1p], StartLimitAction 1.7 [0c 0q 0f 0s 0p], PrivateIPC 1.7 [0c 0q 0f 0s 1p], CacheDirectory 1.7 [0c 4q 0f 0s 0p], MemoryAccounting 1.7 [0c 0q 0f 0s 0p], ConditionVersion 1.7 [0c 0q 0f 0s 0p], CPUQuota 1.7 [0c 0q 0f 0s 3p], MakeDirectory 1.7 [0c 0q 0f 0s 0p], MemoryMin 1.7 [0c 0q 0f 0s 1p], ConditionEnvironment 1.7 [0c 0q 0f 0s 0p], CapabilityBoundingSet 1.7 [0c 0q 0f 0s 6p], SyslogLevel 1.7 [0c 0q 0f 0s 0p], CoredumpFilter 1.7 [0c 0q 0f 0s 0p], ExecStopPost 1.7 [0c 0q 0f 0s 2p], StartLimitIntervalSec 1.7 [0c 0q 0f 0s 0p], SuccessExitStatus 1.7 [0c 0q 0f 0s 0p], ConditionKernelVersion 1.6 [0c 0q 0f 0s 0p], OnUnitInactiveSec 1.6 [0c 0q 0f 0s 0p], PrivateUsers 1.6 [0c 0q 0f 0s 1p], LimitDATA 1.6 [0c 0q 0f 0s 0p], ProtectProc 1.6 [0c 0q 0f 0s 1p], DefaultDependencies 1.6 [0c 0q 0f 0s 1p], RandomizedDelaySec 1.6 [0c 0q 0f 0s 12p], SocketUser 1.6 [0c 0q 0f 0s 0p], BlockIOAccounting 1.6 [0c 0q 0f 0s 0p], LimitNICE 1.6 [0c 0q 0f 0s 0p], StandardInputText 1.6 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
