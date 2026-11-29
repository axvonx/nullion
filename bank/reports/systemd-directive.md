# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: systemd.

## systemd-directive

279 candidates; 255 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Also | 7 | 0 | 2 | 0.60 | npe | judge | npe | — |
| Service | 16 | 0 | 3 | 0.60 | npe | counts | npe | — |
| What | 2 | 0 | 2 | 0.54 | npe | judge | npe | — |
| Requires | 4 | 0 | 1 | 0.45 | off-by-one | judge | off-by-one | — |
| Documentation | 3 | 0 | 1 | 0.42 | off-by-one | judge | off-by-one | — |
| Unit | 2 | 0 | 1 | 0.39 | npe | judge | npe | — |
| Before | 1 | 0 | 1 | 0.34 | off-by-one | judge | off-by-one | — |
| Options | 0 | 0 | 1 | 0.25 | leak | judge | leak | — |
| Sockets | 0 | 0 | 1 | 0.25 | npe | judge | npe | — |
| Wants | 3 | 0 | 0 | 0.17 | off-by-one | judge | off-by-one | — |
| After | 2 | 0 | 0 | 0.14 | off-by-one | judge | off-by-one | — |
| FileDescriptorStorePreserve | 2 | 0 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Priority | 2 | 0 | 0 | 0.14 | leak | judge | leak | — |
| Type | 2 | 0 | 0 | 0.14 | off-by-one | judge | off-by-one | — |
| Description | 1 | 0 | 0 | 0.09 | off-by-one | judge | off-by-one | — |
| FileDescriptorStoreMax | 1 | 0 | 0 | 0.09 | leak | judge | leak | — |
| Restart | 1 | 0 | 0 | 0.09 | off-by-one | judge | off-by-one | — |
| Tags | 1 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Timestamping | 1 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Where | 1 | 0 | 0 | 0.09 | npe | judge | npe | — |
| AcceptFileDescriptors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AccuracySec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ActivatingConcurrencyMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AllowIsolate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertACPower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertArchitecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertCPUFeature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertCPUPressure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertCapability ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertControlGroupController ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertCredential ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertDirectoryNotEmpty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertEnvironment ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertFileIsExecutable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertFileNotEmpty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertFraction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertHost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertIOPressure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertKernelCommandLine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertKernelModuleLoaded ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertKernelVersion ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertMachineTag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertMemoryPressure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertNeedsUpdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertOSRelease ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertPathExists ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertPathIsDirectory ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssertPathIsEncrypted ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertPathIsReadWrite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertPathIsSocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertPathIsSymbolicLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertSecurity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertVersion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertVirtualization ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Backlog ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BindIPv6Only ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BindTo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BindToDevice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BindsTo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Broadcast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BusPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CollectMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConcurrencyHardMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConcurrencySoftMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionACPower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionArchitecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConditionCPUFeature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionCPUPressure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionCapability ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionControlGroupController ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionCredential ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionDirectoryNotEmpty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConditionEnvironment ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConditionFileIsExecutable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConditionFileNotEmpty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConditionFirmware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionFraction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionHost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionIOPressure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionKernelCommandLine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConditionKernelModuleLoaded ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConditionKernelVersion ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConditionMachineTag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionMemoryPressure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionNeedsUpdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionOSRelease ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionPathExists ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ConditionPathIsDirectory ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConditionPathIsEncrypted ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionPathIsReadWrite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionPathIsSocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionPathIsSymbolicLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionSecurity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionVersion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionVirtualization ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Conflicts ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DefaultDependencies ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DeferAcceptSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DeferReactivation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DeferTrigger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DeferTriggerMaxSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectoryMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectoryNotEmpty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExecCondition | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| ExecReload ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ExecReloadPost ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ExecStart ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| ExecStartPost ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ExecStartPre ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ExecStop ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ExecStopPost ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ExecStopPre ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ExitType ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ExtraOptions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FailureAction ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FailureActionExitStatus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FileDescriptorName ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FixedRandomDelay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FlushPending ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ForceUnmount ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreeBind ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GuessMainPID ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IPTOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPTTL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IgnoreOnIsolate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IgnoreOnSnapshot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JobRunningTimeoutSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JobTimeoutAction ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JobTimeoutRebootArgument ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JobTimeoutSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JoinsNamespaceOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeepAlive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeepAliveIntervalSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeepAliveProbes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeepAliveTimeSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LUOSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LazyUnmount ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ListenDatagram ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ListenFIFO ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ListenMessageQueue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ListenNetlink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ListenSequentialPacket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ListenSpecial ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ListenStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ListenUSBFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MakeDirectory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MaxConnections ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MaxConnectionsPerSource ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MessageQueueMaxMessages ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MessageQueueMessageSize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NoDelay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NonBlocking ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotifyAccess ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OOMPolicy | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| OnActiveSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OnBootSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OnCalendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OnClockChange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnFailure ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OnFailureJobMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnSuccess ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OnSuccessJobMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnTimezoneChange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnUnitActiveSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OnUnitInactiveSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OpenFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PIDFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PartOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PassCredentials ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PassFileDescriptorsToExec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PassPIDFD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PassPacketInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PassSecurity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PathChanged ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PathExists ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PathModified ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PermissionsStartOnly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Persistent ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PipeSize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PollLimitBurst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PollLimitIntervalSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PropagatesReloadTo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PropagatesStopTo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RandomizedDelaySec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RandomizedOffsetSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ReadWriteOnly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RebootArgument ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ReceiveBuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RefreshOnReload ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RefuseManualStart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RefuseManualStop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ReloadPropagatedFrom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ReloadSignal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RemainAfterExit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RemoveOnStop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RequiredBy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RequiresMountsFor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Requisite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RestartForceExitStatus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RestartMaxDelaySec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RestartMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RestartRandomizedDelaySec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RestartSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RestartSteps ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ReusePort ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RootDirectoryStartOnly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RuntimeMaxSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RuntimeRandomizedExtraSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SELinuxContextFromNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SendBuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SloppyOptions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SmackLabel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SmackLabelIPIn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SmackLabelIPOut | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| SocketGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SocketMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SocketProtocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StartLimitAction ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StartLimitIntervalSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StopPropagatedFrom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StopWhenUnneeded ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SuccessAction ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SuccessActionExitStatus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SuccessExitStatus | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| SurviveFinalKillSignal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SysVStartPriority ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TCPCongestion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TimeoutAbortSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TimeoutIdleSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TimeoutSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TimeoutStartFailureMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TimeoutStartSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TimeoutStopFailureMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TimeoutStopSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Transparent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TriggerLimitBurst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TriggerLimitIntervalSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USBFunctionDescriptors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USBFunctionStrings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UpheldBy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Upholds ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WakeSystem ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WantedBy ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| WantsMountsFor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WatchdogSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Writable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XAttrAccept ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XAttrEntryPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XAttrListen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Accept ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AssertCPUs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertFirstBoot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertMemory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertPathExistsGlob ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertPathIsMountPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssertUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BusName ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConditionCPUs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionFirstBoot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionMemory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionPathExistsGlob ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionPathIsMountPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConditionUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DefaultInstance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnStartupSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PathExistsGlob ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RemainAfterElapse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RestartPreventExitStatus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SourcePath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartLimitBurst ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Symlinks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnFailureIsolate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RequiresOverridable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RequisiteOverridable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## systemd-directive
_Name a systemd unit directive_

Works on my machine:
- [ ] ReusePort
- [ ] OOMPolicy
- [ ] ExecCondition
- [ ] PermissionsStartOnly
- [ ] RootDirectoryStartOnly
- [ ] SuccessExitStatus
- [ ] other: 

Bit Flip:
- [ ] SloppyOptions
- [ ] SELinuxContextFromNet
- [ ] SysVStartPriority
- [ ] FreeBind
- [ ] SmackLabelIPOut
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 30 |
| harvest | done | 3 |
| filter | done | 129 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 8 |
| obvious | done | 25 |
| recall | failed | 38 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## systemd-directive
_Name a systemd unit directive_

Works on my machine:
- [ ] ReusePort
- [ ] OOMPolicy
- [ ] ExecCondition
- [ ] PermissionsStartOnly
- [ ] RootDirectoryStartOnly
- [ ] SuccessExitStatus
- [ ] other: 

Bit Flip:
- [ ] SloppyOptions
- [ ] SELinuxContextFromNet
- [ ] SysVStartPriority
- [ ] FreeBind
- [ ] SmackLabelIPOut
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 30 |
| harvest | done | 3 |
| filter | done | 129 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 8 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 168 |
| precision | failed | 21 |
| report | pending |  |

## systemd-directive
_Name a systemd unit directive_

Works on my machine:
- [ ] ReusePort
- [ ] OOMPolicy
- [ ] ExecCondition
- [ ] PermissionsStartOnly
- [ ] RootDirectoryStartOnly
- [ ] SuccessExitStatus
- [ ] other: 

Bit Flip:
- [ ] SloppyOptions
- [ ] SELinuxContextFromNet
- [ ] SysVStartPriority
- [ ] FreeBind
- [ ] SmackLabelIPOut
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 30 |
| harvest | done | 3 |
| filter | done | 129 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 8 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 168 |
| precision | failed | 0 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 15:30 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/systemd-directive.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (SmackLabelIPOut; OOMPolicy, ExecCondition, SuccessExitStatus): the owner vets them
- scripts/bank/obvious-draft/systemd-directive.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 276, pass B kept 279 of 295 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/systemd-directive-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 0/312 answers have a verified link (0%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 312 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 13 | 13 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 49 | 49 |
| Memory leak | 67 | 67 |
| Race condition | 36 | 36 |
| Heisenbug | 143 | 143 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## systemd-directive
_Name a systemd unit directive_

Works on my machine:
- [ ] ReusePort
- [ ] OOMPolicy
- [ ] ExecCondition
- [ ] PermissionsStartOnly
- [ ] RootDirectoryStartOnly
- [ ] SuccessExitStatus
- [ ] other: 

Bit Flip:
- [ ] SloppyOptions
- [ ] SELinuxContextFromNet
- [ ] SysVStartPriority
- [ ] FreeBind
- [ ] SmackLabelIPOut
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 30 |
| harvest | done | 3 |
| filter | done | 129 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 8 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 168 |
| precision | done | 15 |
| report | running |  |
