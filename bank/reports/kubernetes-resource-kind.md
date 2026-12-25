# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: kubernetes.

## kubernetes-resource-kind

67 candidates; 50 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Deployment | 0 | 58 | 245 | 0.80 | npe | counts | off-by-one | — |
| Service | 0 | 55 | 256 | 0.80 | npe | counts | off-by-one | — |
| Workload ⚠ counts said npe | 0 | 34 | 193 | 0.78 | race | judge (override) | race | — |
| Pod | 0 | 42 | 84 | 0.74 | npe | counts | off-by-one | — |
| Node | 0 | 14 | 137 | 0.66 | npe | counts | off-by-one | — |
| Job ⚠ counts said leak | 1 | 9 | 42 | 0.53 | off-by-one | judge (override) | off-by-one | — |
| Event | 0 | 4 | 42 | 0.46 | leak | counts | npe | — |
| Role | 0 | 1 | 31 | 0.34 | leak | counts | npe | — |
| Namespace | 0 | 2 | 8 | 0.28 | off-by-one | judge | off-by-one | — |
| Secret | 0 | 2 | 7 | 0.27 | off-by-one | judge | off-by-one | — |
| Endpoints ⚠ counts said heisenbug | 0 | 0 | 10 | 0.18 | leak | judge (override) | leak | — |
| StatefulSet | 0 | 0 | 3 | 0.11 | npe | judge | npe | — |
| DaemonSet | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| ConfigMap | 0 | 0 | 2 | 0.08 | off-by-one | judge | off-by-one | — |
| NetworkPolicy | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| ValidatingAdmissionPolicy | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Lease | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Ingress | 0 | 0 | 1 | 0.05 | off-by-one | judge | off-by-one | — |
| MutatingAdmissionPolicyBinding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MutatingAdmissionPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MutatingWebhookConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ValidatingAdmissionPolicyBinding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ValidatingWebhookConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CustomResourceDefinition ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| APIService ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ControllerRevision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ReplicaSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| HorizontalPodAutoscaler ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CronJob ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CertificateSigningRequest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ClusterTrustBundle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PodCertificateRequest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LeaseCandidate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ComponentStatus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitRange ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PersistentVolumeClaim ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PersistentVolume ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PodTemplate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ReplicationController ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ResourceQuota ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ServiceAccount ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EndpointSlice ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FlowSchema | 0 | 0 | 0 | 0.00 | bitflip | pin | — | — |
| PriorityLevelConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IngressClass ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IPAddress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ServiceCIDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RuntimeClass ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PodDisruptionBudget | 0 | 0 | 0 | 0.00 | womm | pin | — | — |
| ClusterRoleBinding ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ClusterRole ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RoleBinding ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DeviceClass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DeviceTaintRule ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ResourceClaimTemplate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ResourceClaim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ResourcePoolStatusRequest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ResourceSlice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CompositePodGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PodGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PriorityClass ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CSIDriver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CSINode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CSIStorageCapacity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StorageClass ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| VolumeAttachment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VolumeAttributesClass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Job (counts said leak, now off-by-one), Endpoints (counts said heisenbug, now leak), Workload (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Re-source report

2026-11-30 08:47 UTC, scripts/bank/resource.py (pipeline v1, 4ac4f77+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 67 -> 67 (0 added). Scope: existing.
- Head recall (probe of 55): 55 -> 55 playable. Still missed (no source names them; add by hand if they belong): none.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none. Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/admissionregistration lists 7 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/apiextensions lists 2 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/apiregistration lists 2 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/apps lists 6 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/autoscaling lists 2 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/batch lists 3 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/certificates lists 4 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/coordination lists 3 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/discovery lists 2 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/events lists 2 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/flowcontrol lists 3 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/networking lists 6 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/node lists 2 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/policy lists 2 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/rbac lists 5 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/resource lists 7 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/scheduling lists 5 entries now (below the floor of 8 for a new source). Note: kept plan source kubernetes/website/content/en/docs/reference/kubernetes-api/storage lists 7 entries now (below the floor of 8 for a new source).
- Cost: 1 calls, 6,067 tokens in, 11,981 out; 58 s wall (memory 42s, sources 15s).

### Added, by tier

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (3): Binding, StorageVersion, StorageVersionMigration.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/kubernetes-resource-kind.md: 0.
- Left for you in the Inbox: 0.

### 2026-12-07 05:10 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): LocalSubjectAccessReview, SelfSubjectAccessReview, SelfSubjectReview, SelfSubjectRulesReview, SubjectAccessReview, TokenReview.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/kubernetes-resource-kind.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/kubernetes-resource-kind.md: 2.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:58 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): EvictionRequest.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/kubernetes-resource-kind.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:35 UTC (Sonnet; its 16 unsure to Opus, which answered 16; precision check 8/10, second sample 0/3; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): PodMetrics (metrics.k8s.io is served by metrics-server via aggregation, not a built-in kind in a standard API group of the apiserver.); NodeMetrics (metrics.k8s.io is served by metrics-server via aggregation, not a built-in kind in a standard API group of the apiserver.); ResourceClass (Evidence shows only 'None' lines and memory. ResourceClass was an alpha dynamic resource allocation kind (resource.k8s.io/v1alpha1) that was replaced by DeviceClass, so it is not a served kind now.); PodPreset (Evidence shows only 'None' lines and memory. PodPreset was an alpha kind (settings.k8s.io/v1alpha1) removed in Kubernetes 1.20, so current kubectl api-resources does not list it.); ExternalAdmissionHookConfiguration (Evidence is only 'None' plus a model's memory. It was an early alpha kind (v1alpha1, renamed ValidatingWebhookConfiguration before 1.9) and is not served by kubectl api-resources, so it is not in scope.))

- Accepted into their suggested tiers as (auto), no source names them (8): AuditSink, ClusterCIDR, InitializerConfiguration, PodSchedulingContext, PodSecurityPolicy, ResourceClaimParameters, ResourceClassParameters, ThirdPartyResource.
- Folded into an existing answer as an alias (2): PetSet -> StatefulSet, ScheduledJob -> CronJob.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/kubernetes-resource-kind.md: 7.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): PodScheduling -> PodSchedulingContext.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/kubernetes-resource-kind.md: 5.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
