# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: systemd.

## systemd-directive

200 candidates; 200 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| IPCNamespacePath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetworkNamespacePath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Personality ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrivateIPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrivateNetwork ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ImportCredential ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AppArmorProfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AllowedCPUs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AllowedMemoryNodes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BPFDelegateAttachments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BPFDelegateCommands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BPFDelegateMaps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BPFDelegatePrograms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BPFProgram ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BindLogSockets ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BindNetworkInterface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BindReadOnlyPaths ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlockIOAccounting ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CPUAccounting ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CPUAffinity ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CPUPressureThresholdSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPUPressureWatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPUSchedulingPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CPUSchedulingPriority ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CPUSchedulingResetOnFork ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CPUSetPartition ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CacheDirectory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CacheDirectoryAccounting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CacheDirectoryMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CacheDirectoryQuota ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConfigurationDirectory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConfigurationDirectoryMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CoredumpFilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CoredumpReceive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DelegateNamespaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DelegateSubgroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DeviceAllow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DevicePolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DisableControllers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExecPaths ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ExecSearchPath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExtensionDirectories ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExtensionImage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExtensionImagePolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ExtensionImages ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FinalKillSignal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IODeviceWeight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IOPressureThresholdSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IOPressureWatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IOSchedulingClass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IOSchedulingPriority ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IOUringFilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPAccounting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IPAddressAllow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IPEgressFilterPath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPIngressFilterPath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IgnoreSIGPIPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InaccessiblePaths ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| KillSignal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LimitAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitCORE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitCPU ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitDATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitFSIZE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitLOCKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitMEMLOCK ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitMSGQUEUE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitNICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitNPROC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitRSS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitRTPRIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitRTTIME ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitSIGPENDING ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitSTACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LoadCredential ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LoadCredentialEncrypted ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LogExtraFields ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LogFilterPatterns ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LogNamespace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LogRateLimitBurst ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LogRateLimitIntervalSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LogsDirectory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LogsDirectoryAccounting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LogsDirectoryMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LogsDirectoryQuota ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ManagedOOMMemoryPressure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ManagedOOMMemoryPressureDurationSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ManagedOOMMemoryPressureLimit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MaxLevelStore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MemoryAccounting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MemoryHigh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MemoryKSM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MemoryLow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MemoryMin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MemoryPressureThresholdSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MemoryPressureWatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MemorySwapMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MemoryTHP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MemoryZSwapMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MemoryZSwapWriteback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MountAPIVFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MountFlags ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MountImage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MountImagePolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MountImages ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFTSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NUMAMask ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NUMAPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NoExecPaths ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OOMRules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PAMName ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PassEnvironment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrivateBPF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrivateDevices ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PrivateMounts ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrivatePIDs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrivateUsers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProcSubset ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProtectClock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProtectControlGroups ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProtectHostname ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProtectKernelLogs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProtectKernelModules ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RateLimitBurst ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RateLimitIntervalSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ReadOnlyPaths ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RestartKillSignal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RestrictAddressFamilies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RestrictFileSystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RestrictNetworkInterfaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RestrictRealtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RestrictSUIDSGID ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RootDirectoryFileDescriptor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootEphemeral ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootHash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootHashSignature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootImage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RootImageOptions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootImagePolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootMStack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootVerity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RuntimeDirectoryMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RuntimeDirectoryPreserve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SELinuxContext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SecureBits ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SendSIGHUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SendSIGKILL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SetCredential ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SetCredentialEncrypted ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SetLoginEnvironment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SmackProcessLabel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StandardError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StandardInput ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StandardInputData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StandardInputText ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StartupAllowedCPUs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartupAllowedMemoryNodes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartupCPUWeight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartupIOWeight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartupMemoryHigh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartupMemoryLow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartupMemoryMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartupMemorySwapMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartupMemoryZSwapMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StateDirectory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StateDirectoryAccounting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StateDirectoryMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StateDirectoryQuota ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SyslogFacility ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SyslogLevel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SyslogLevelPrefix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SystemCallArchitectures ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SystemCallErrorNumber ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SystemCallLog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TTYColumns ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TTYPath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TTYReset ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TTYRows ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TTYVHangup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TTYVTDisallocate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TasksAccounting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TemporaryFileSystem ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TimerSlackNSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UMask ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnsetEnvironment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UserNamespacePath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UtmpIdentifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UtmpMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WatchdogSignal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SocketBindAllow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SocketBindDeny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPUQuotaPeriodSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LimitNOFILE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nice ⚠ no evidence | 1 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RemoveIPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RootDirectory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RuntimeDirectory ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SupplementaryGroups ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TimeoutCleanSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slice ⚠ no evidence | 0 | 0 | 1 | 0.00 | npe | judge | npe | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: accept, acceptfiledescriptors, accuracysec, activatingconcurrencymax, after, alias, allowisolate, also, ambientcapabilities, assertacpower, assertarchitecture, assertcapability, assertcontrolgroupcontroller, assertcpufeature, assertcpupressure, assertcpus, assertcredential, assertdirectorynotempty, assertenvironment, assertfileisexecutable, assertfilenotempty, assertfirstboot, assertfraction, assertgroup, asserthost, assertiopressure, assertkernelcommandline, assertkernelmoduleloaded, assertkernelversion, assertmachinetag, assertmemory, assertmemorypressure, assertneedsupdate, assertosrelease, assertpathexists, assertpathexistsglob, assertpathisdirectory, assertpathisencrypted, assertpathismountpoint, assertpathisreadwrite, assertpathissocket, assertpathissymboliclink, assertsecurity, assertuser, assertversion, assertvirtualization, backlog, before, bindipv6only, bindpaths, bindsto, bindto, bindtodevice, broadcast, busname, buspolicy, capabilityboundingset, collectmode, concurrencyhardmax, concurrencysoftmax, conditionacpower, conditionarchitecture, conditioncapability, conditioncontrolgroupcontroller, conditioncpufeature, conditioncpupressure, conditioncpus, conditioncredential, conditiondirectorynotempty, conditionenvironment, conditionfileisexecutable, conditionfilenotempty, conditionfirmware, conditionfirstboot, conditionfraction, conditiongroup, conditionhost, conditioniopressure, conditionkernelcommandline, conditionkernelmoduleloaded, conditionkernelversion, conditionmachinetag, conditionmemory, conditionmemorypressure, conditionneedsupdate, conditionosrelease, conditionpathexists, conditionpathexistsglob, conditionpathisdirectory, conditionpathisencrypted, conditionpathismountpoint, conditionpathisreadwrite, conditionpathissocket, conditionpathissymboliclink, conditionsecurity, conditionuser, conditionversion, conditionvirtualization, conflicts, cpuquota, cpuweight, defaultdependencies, defaultinstance, deferacceptsec, deferreactivation, defertrigger, defertriggermaxsec, delegate, description, directorymode, directorynotempty, documentation, dynamicuser, environment, environmentfile, execcondition, execreload, execreloadpost, execstart, execstartpost, execstartpre, execstop, execstoppost, execstoppre, exittype, extraoptions, failureaction, failureactionexitstatus, filedescriptorname, filedescriptorstoremax, filedescriptorstorepreserve, fixedrandomdelay, flushpending, forceunmount, freebind, group, guessmainpid, ignoreonisolate, ignoreonsnapshot, ioweight, ipaddressdeny, iptos, ipttl, jobrunningtimeoutsec, jobtimeoutaction, jobtimeoutrebootargument, jobtimeoutsec, joinsnamespaceof, keepalive, keepaliveintervalsec, keepaliveprobes, keepalivetimesec, keyringmode, killmode, lazyunmount, listendatagram, listenfifo, listenmessagequeue, listennetlink, listensequentialpacket, listenspecial, listenstream, listenusbfunction, lockpersonality, loglevelmax, luosession, makedirectory, mark, maxconnections, maxconnectionspersource, memorydenywriteexecute, memorymax, messagequeuemaxmessages, messagequeuemessagesize, nodelay, nonblocking, nonewprivileges, notifyaccess, onactivesec, onbootsec, oncalendar, onclockchange, onfailure, onfailureisolate, onfailurejobmode, onstartupsec, onsuccess, onsuccessjobmode, ontimezonechange, onunitactivesec, onunitinactivesec, oompolicy, oomscoreadjust, openfile, options, partof, passcredentials, passfiledescriptorstoexec, passpacketinfo, passpidfd, passsecurity, pathchanged, pathexists, pathexistsglob, pathmodified, permissionsstartonly, persistent, pidfile, pipesize, polllimitburst, polllimitintervalsec, priority, privatetmp, propagatesreloadto, propagatesstopto, protecthome, protectkerneltunables, protectproc, protectsystem, randomizeddelaysec, randomizedoffsetsec, readwriteonly, readwritepaths, rebootargument, receivebuffer, refreshonreload, refusemanualstart, refusemanualstop, reloadpropagatedfrom, reloadsignal, remainafterelapse, remainafterexit, removeonstop, requiredby, requires, requiresmountsfor, requiresoverridable, requisite, requisiteoverridable, restart, restartforceexitstatus, restartmaxdelaysec, restartmode, restartpreventexitstatus, restartrandomizeddelaysec, restartsec, restartsteps, restrictnamespaces, reuseport, rootdirectorystartonly, runtimemaxsec, runtimerandomizedextrasec, selinuxcontextfromnet, sendbuffer, service, sloppyoptions, smacklabel, smacklabelipin, smacklabelipout, socketgroup, socketmode, socketprotocol, sockets, socketuser, sourcepath, standardoutput, startlimitaction, startlimitburst, startlimitintervalsec, stoppropagatedfrom, stopwhenunneeded, successaction, successactionexitstatus, successexitstatus, survivefinalkillsignal, symlinks, syslogidentifier, systemcallfilter, sysvstartpriority, tags, tasksmax, tcpcongestion, timeoutabortsec, timeoutidlesec, timeoutsec, timeoutstartfailuremode, timeoutstartsec, timeoutstopfailuremode, timeoutstopsec, timestamping, transparent, triggerlimitburst, triggerlimitintervalsec, type, unit, upheldby, upholds, usbfunctiondescriptors, usbfunctionstrings, user, wakesystem, wantedby, wants, wantsmountsfor, watchdogsec, what, where, workingdirectory, writable, xattraccept, xattrentrypoint, xattrlisten


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 19:52 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/systemd-directive.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 207, pass B kept 203 of 1015 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/systemd-directive-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 0/312 answers have a verified link (0%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 312 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 47 | 47 |
| Memory leak | 4 | 4 |
| Race condition | 1 | 1 |
| Heisenbug | 257 | 257 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 200.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## systemd-directive
_Name a systemd unit directive_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 30 |
| harvest | done | 0 |
| filter | done | 117 |
| compare | done | 0 |
| escalate | done | 21 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 0 |
| precision | done | 15 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:16 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (193): IPCNamespacePath, NetworkNamespacePath, Personality, PrivateIPC, PrivateNetwork, ImportCredential, AppArmorProfile, AllowedCPUs, AllowedMemoryNodes, BPFDelegateAttachments, BPFDelegateCommands, BPFDelegateMaps, BPFDelegatePrograms, BPFProgram, BindLogSockets, BindNetworkInterface, BindReadOnlyPaths, BlockIOAccounting, CPUAccounting, CPUAffinity, CPUPressureThresholdSec, CPUPressureWatch, CPUSchedulingPolicy, CPUSchedulingPriority, CPUSchedulingResetOnFork, CPUSetPartition, CacheDirectory, CacheDirectoryAccounting, CacheDirectoryMode, CacheDirectoryQuota, ConfigurationDirectory, ConfigurationDirectoryMode, CoredumpFilter, CoredumpReceive, DelegateNamespaces, DelegateSubgroup, DeviceAllow, DevicePolicy, DisableControllers, ExecPaths, ExecSearchPath, ExtensionDirectories, ExtensionImagePolicy, ExtensionImages, FinalKillSignal, IODeviceWeight, IOPressureThresholdSec, IOPressureWatch, IOSchedulingClass, IOSchedulingPriority, IOUringFilter, IPAccounting, IPAddressAllow, IPEgressFilterPath, IPIngressFilterPath, IgnoreSIGPIPE, InaccessiblePaths, KillSignal, LimitAS, LimitCORE, LimitCPU, LimitDATA, LimitFSIZE, LimitLOCKS, LimitMEMLOCK, LimitMSGQUEUE, LimitNICE, LimitNPROC, LimitRSS, LimitRTPRIO, LimitRTTIME, LimitSIGPENDING, LimitSTACK, LoadCredential, LoadCredentialEncrypted, LogExtraFields, LogFilterPatterns, LogNamespace, LogRateLimitBurst, LogRateLimitIntervalSec, LogsDirectory, LogsDirectoryAccounting, LogsDirectoryMode, LogsDirectoryQuota, ManagedOOMMemoryPressure, ManagedOOMMemoryPressureDurationSec, ManagedOOMMemoryPressureLimit, MemoryAccounting, MemoryHigh, MemoryKSM, MemoryLow, MemoryMin, MemoryPressureThresholdSec, MemoryPressureWatch, MemorySwapMax, MemoryTHP, MemoryZSwapMax, MemoryZSwapWriteback, MountAPIVFS, MountFlags, MountImagePolicy, MountImages, NFTSet, NUMAMask, NUMAPolicy, NoExecPaths, PAMName, PassEnvironment, PrivateBPF, PrivateDevices, PrivateMounts, PrivatePIDs, PrivateUsers, ProcSubset, ProtectClock, ProtectControlGroups, ProtectHostname, ProtectKernelLogs, ProtectKernelModules, ReadOnlyPaths, RestartKillSignal, RestrictAddressFamilies, RestrictFileSystems, RestrictNetworkInterfaces, RestrictRealtime, RestrictSUIDSGID, RootEphemeral, RootHash, RootHashSignature, RootImage, RootImageOptions, RootImagePolicy, RootMStack, RootVerity, RuntimeDirectoryMode, RuntimeDirectoryPreserve, SELinuxContext, SecureBits, SendSIGHUP, SendSIGKILL, SetCredential, SetCredentialEncrypted, SetLoginEnvironment, SmackProcessLabel, StandardError, StandardInput, StandardInputData, StandardInputText, StartupAllowedCPUs, StartupAllowedMemoryNodes, StartupCPUWeight, StartupIOWeight, StartupMemoryHigh, StartupMemoryLow, StartupMemoryMax, StartupMemorySwapMax, StartupMemoryZSwapMax, StateDirectory, StateDirectoryAccounting, StateDirectoryMode, StateDirectoryQuota, SyslogFacility, SyslogLevel, SyslogLevelPrefix, SystemCallArchitectures, SystemCallErrorNumber, SystemCallLog, TTYColumns, TTYPath, TTYReset, TTYRows, TTYVHangup, TTYVTDisallocate, TasksAccounting, TemporaryFileSystem, TimerSlackNSec, UMask, UnsetEnvironment, UserNamespacePath, UtmpIdentifier, UtmpMode, WatchdogSignal, SocketBindAllow, SocketBindDeny, CPUQuotaPeriodSec, LimitNOFILE, Nice, RemoveIPC, RootDirectory, RuntimeDirectory, SupplementaryGroups, TimeoutCleanSec, Slice.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/systemd-directive.md: 4.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:13 UTC (Sonnet; precision check 0/2; flagged (stayed in the Inbox): MountImage (The documented systemd.exec keys are MountImages= (plural) and MountImagePolicy=. The singular looks like a truncation or variant of MountImages=, and the evidence line is only a reconstructed fragment.); RootDirectoryFileDescriptor (I don't know of a unit-file key with this name. It looks like a D-Bus/API-level property, which the scope excludes, and the evidence is only a reconstructed line, so I can't confirm it exists as a directive.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/systemd-directive.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:48 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): RootDirectoryFileDescriptor (The source line shows only the name, no trailing '='. I recall RootDirectoryFileDescriptor as a D-Bus property or exec context field for transient units, not a unit-file directive, and the scope excludes D-Bus property names. No settable key by that name appears in systemd.exec, so I can't confirm it exists as a directive.))

- Accepted into their suggested tiers as (auto), no source names them (1): MountImage.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/systemd-directive.md: 4.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 03:03 UTC (Sonnet; its 2 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/systemd-directive.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:41 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): BlockIODeviceWeight, BlockIOReadBandwidth, BlockIOWriteBandwidth, IODeviceLatencyTargetSec, IOReadBandwidthMax, IOReadIOPSMax, IOWriteBandwidthMax, IOWriteIOPSMax, StartupBlockIOWeight, StartupCPUShares.
- Folded into an existing answer as an alias (3): InaccessibleDirectories -> InaccessiblePaths, ReadOnlyDirectories -> ReadOnlyPaths, ReadWriteDirectories -> ReadWritePaths.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/systemd-directive.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/systemd-directive.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
