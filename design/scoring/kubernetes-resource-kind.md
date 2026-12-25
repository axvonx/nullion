# Scoring: kubernetes-resource-kind (Name a Kubernetes resource kind)

84 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 20 (24%) | 20 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 3 (4%) | 3 | 0 |
| heisenbug | 58 (69%) | 58 | 0 |

Same tier as today: 84/84 (100%).

## Off-by-one (2)

Pod 4.5 [0c 0q 0f 0s 0p], Deployment 4.5 [0c 0q 1f 0s 0p]

## Null pointer exception (20)

Service 4.2 [0c 0q 1f 0s 0p], Ingress 3.5 [0c 0q 0f 0s 0p], ConfigMap 3.4 [0c 530q 0f 0s 33p], Secret 3.3 [0c 0q 2f 0s 0p], Node 3.3 [0c 0q 0f 0s 0p], Namespace 3.2 [0c 12745q 0f 0s 0p], Job 3.0 [0c 0q 0f 0s 0p], ReplicaSet 3.0 [0c 617q 0f 0s 13p], PersistentVolumeClaim 3.0 [0c 0q 0f 0s 3p], PersistentVolume 2.8 [0c 0q 0f 0s 3p], CronJob 2.7 [0c 21604q 0f 0s 193p], ServiceAccount 2.7 [0c 0q 0f 0s 5p], DaemonSet 2.6 [0c 75q 0f 0s 25p], StatefulSet 2.5 [0c 99q 0f 0s 20p], Role 2.5 [0c 0q 0f 0s 0p], NetworkPolicy 2.4 [0c 0q 0f 0s 11p], ClusterRole 2.3 [0c 0q 0f 0s 2p], HorizontalPodAutoscaler 2.2 [0c 34q 0f 0s 7p], RoleBinding 2.2 [0c 0q 0f 0s 1p], ResourceQuota 2.1 [0c 0q 24f 0s 2p]

## Memory leak (1)

IPAddress 0.8 [0c 5315q 0f 0s 0p]

## Race condition (3)

PodSecurityPolicy 1.5 [0c 29q 0f 0s 1p], CertificateSigningRequest 1.1 [0c 24q 0f 0s 0p], CSIDriver 0.9 [0c 27q 0f 0s 1p]

## Heisenbug (58)

CustomResourceDefinition 2.0 [0c 0q 0f 0s 0p], StorageClass 2.0 [0c 5q 0f 0s 4p], Event 1.9 [0c 0q 0f 0s 0p], ClusterRoleBinding 1.8 [0c 0q 0f 0s 1p], PodDisruptionBudget 1.8 [0c 0q 0f 0s 0p], IngressClass 1.8 [0c 0q 0f 0s 0p], ReplicationController 1.8 [0c 0q 0f 0s 1p], Endpoints 1.7 [0c 0q 0f 0s 0p], LimitRange 1.5 [0c 0q 0f 0s 1p], PriorityClass 1.2 [0c 0q 0f 0s 0p], EndpointSlice 1.1 [0c 0q 0f 0s 1p], ValidatingWebhookConfiguration 1.0 [0c 0q 0f 0s 0p], PodTemplate 1.0 [0c 0q 0f 0s 2p], Binding 1.0 [0c 0q 0f 0s 0p], ValidatingAdmissionPolicy 0.9 [0c 0q 0f 0s 2p], MutatingWebhookConfiguration 0.8 [0c 0q 0f 0s 0p], APIService 0.8 [0c 0q 0f 0s 0p], ThirdPartyResource 0.8 [0c 0q 0f 0s 0p], VolumeAttachment 0.8 [0c 0q 0f 0s 0p], Lease 0.7 [0c 0q 1f 1s 0p], RuntimeClass 0.7 [0c 0q 0f 0s 4p], SubjectAccessReview 0.7 [0c 0q 0f 0s 0p], CSINode 0.6 [0c 0q 0f 0s 1p], ControllerRevision 0.6 [0c 0q 0f 0s 0p], MutatingAdmissionPolicy 0.6 [0c 0q 0f 0s 1p], Workload 0.6 [0c 0q 0f 0s 0p], PriorityLevelConfiguration 0.5 [0c 0q 0f 0s 0p], TokenReview 0.5 [0c 0q 0f 0s 1p], ValidatingAdmissionPolicyBinding 0.5 [0c 0q 0f 0s 0p], AuditSink 0.5 [0c 0q 0f 0s 0p], SelfSubjectAccessReview 0.5 [0c 0q 0f 0s 0p], ResourceClaim 0.4 [0c 0q 0f 0s 0p], MutatingAdmissionPolicyBinding 0.4 [0c 0q 0f 0s 0p], ClusterCIDR 0.4 [0c 0q 0f 0s 0p], VolumeAttributesClass 0.4 [0c 0q 0f 0s 0p], FlowSchema 0.4 [0c 0q 0f 0s 0p], StorageVersion 0.4 [0c 0q 0f 0s 0p], ServiceCIDR 0.3 [0c 0q 0f 0s 0p], CSIStorageCapacity 0.3 [0c 0q 0f 0s 0p], PodSchedulingContext 0.3 [0c 0q 0f 0s 0p], ClusterTrustBundle 0.3 [0c 0q 0f 0s 0p], PodGroup 0.3 [0c 0q 0f 0s 0p], DeviceClass 0.3 [0c 0q 0f 0s 0p], LocalSubjectAccessReview 0.3 [0c 0q 0f 0s 0p], InitializerConfiguration 0.3 [0c 0q 0f 0s 0p], PodCertificateRequest 0.3 [0c 0q 0f 0s 0p], SelfSubjectReview 0.3 [0c 0q 0f 0s 0p], StorageVersionMigration 0.2 [0c 0q 0f 0s 0p], SelfSubjectRulesReview 0.2 [0c 0q 0f 0s 0p], ResourceSlice 0.2 [0c 0q 0f 0s 0p], ResourceClassParameters 0.2 [0c 0q 0f 0s 0p], ResourceClaimTemplate 0.2 [0c 0q 0f 0s 0p], ResourceClaimParameters 0.2 [0c 0q 0f 0s 0p], LeaseCandidate 0.2 [0c 0q 0f 0s 0p], EvictionRequest 0.2 [0c 0q 0f 0s 0p], DeviceTaintRule 0.1 [0c 0q 0f 0s 0p], CompositePodGroup 0.1 [0c 0q 0f 0s 0p], ResourcePoolStatusRequest 0.1 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
