# Source audit: kubernetes-resource-kind (Name a Kubernetes resource kind)

Status approved, 67 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Networking · ~8 in bank · 8 verified missing

Missing: Gateway, GatewayClass, HTTPRoute, GRPCRoute, TLSRoute, TCPRoute, UDPRoute, ReferenceGrant

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/networking/v1`: 12 entries, 0 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, types test, well known annotations, well known labels, zz generated.deepcopy
- ✓ github `kubernetes/website content/en/docs/reference/kubernetes-api/networking`: 6 entries, 5 already in the bank, 1 new. New: index
- ~ github `kubernetes-sigs/gateway-api config/crd/standard`: 11 entries, 0 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category). New: gateway.networking.k8s.io backendtlspolicies, gateway.networking.k8s.io gatewayclasses, gateway.networking.k8s.io gateways, gateway.networking.k8s.io grpcroutes, gateway.networking.k8s.io httproutes, gateway.networking.k8s.io listenersets, gateway.networking.k8s.io referencegrants, gateway.networking.k8s.io tcproutes, gateway.networking.k8s.io tlsroutes, gateway.networking.k8s.io udproutes

## Authentication, authorization and certificates · ~7 in bank · 6 verified missing

Missing: TokenReview, SubjectAccessReview, SelfSubjectAccessReview, LocalSubjectAccessReview, SelfSubjectRulesReview, TokenRequest

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/rbac/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/authentication/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/certificates/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle

## Storage and volumes · ~8 in bank · 3 verified missing

Missing: VolumeSnapshot, VolumeSnapshotClass, VolumeSnapshotContent

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/storage/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ✓ github `kubernetes/website content/en/docs/reference/kubernetes-api/storage`: 7 entries, 6 already in the bank, 1 new. New: index
- ~ github `kubernetes-csi/external-snapshotter client/config/crd`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: groupsnapshot.storage.k8s.io volumegroupsnapshotclasses, groupsnapshot.storage.k8s.io volumegroupsnapshotcontents, groupsnapshot.storage.k8s.io volumegroupsnapshots, kustomization, snapshot.storage.k8s.io volumesnapshotclasses, snapshot.storage.k8s.io volumesnapshotcontents, snapshot.storage.k8s.io volumesnapshots

## Control plane and coordination · ~6 in bank · 2 verified missing

Missing: StorageVersion, StorageVersionMigration

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/coordination/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ~ github `kubernetes/kubernetes staging/src/k8s.io/apiextensions-apiserver/pkg/apis/apiextensions/v1`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: .import restrictions, conversion, conversion test, deprecated, doc, register, zz generated.conversion
- ~ github `kubernetes/kubernetes staging/src/k8s.io/kube-aggregator/pkg/apis/apiregistration/v1`: 12 entries, 0 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: defaults, doc, generated.pb, generated, helper, register, types, generated.conversion, generated.deepcopy, generated.defaults

## Core v1 objects · ~9 in bank · 1 verified missing

Missing: Binding

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/core/v1`: 20 entries, 0 already in the bank, 20 new (shares almost nothing with the bank: probably not a list of this category). New: annotation key constants, doc, generated.pb, generated, lifecycle, objectreference, register, resource, taint, taint test
- ✓ github `kubernetes/website content/en/docs/reference/kubernetes-api/core`: 17 entries, 16 already in the bank, 1 new. New: index
- ✓ local `refs/kubernetes-swagger.json`: a file (4381165 bytes) naming 1 of the missing (Binding): needs an extract regex to harvest

## Scaling and disruption · ~2 in bank · 1 verified missing

Missing: Eviction

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/autoscaling/v2`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/policy/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ~ github `kubernetes/website content/en/docs/reference/kubernetes-api/policy`: 2 entries, 1 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: index

## Workload controllers · ~8 in bank · 0 verified missing

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/apps/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/batch/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ✓ local `refs/kubernetes-kinds.json`: a file (25056 bytes) naming 0 of the missing: needs an extract regex to harvest

## Admission control and policy · ~6 in bank · 0 verified missing

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/admissionregistration/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ✓ github `kubernetes/website content/en/docs/reference/kubernetes-api/admissionregistration`: 7 entries, 6 already in the bank, 1 new. New: index
- ✓ local `refs/kubernetes-kinds.json`: a file (25056 bytes) naming 0 of the missing: needs an extract regex to harvest

## Scheduling, runtime and flow control · ~7 in bank · 0 verified missing

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/scheduling/v1`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, generated.deepcopy, generated.model name, generated.prerelease lifecycle, generated.validations
- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/flowcontrol/v1`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: doc, generated.pb, generated, register, types, types swagger doc generated, zz generated.deepcopy, zz generated.model name, zz generated.prerelease lifecycle
- ✓ github `kubernetes/website content/en/docs/reference/kubernetes-api/scheduling`: 5 entries, 4 already in the bank, 1 new. New: index

## Dynamic resource allocation · ~6 in bank · 0 verified missing

- ~ github `kubernetes/kubernetes staging/src/k8s.io/api/resource/v1`: 12 entries, 0 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: devicetaint, doc, generated.pb, generated, register, types, types swagger doc generated, validation test, zz generated.deepcopy, zz generated.model name
- ✓ github `kubernetes/website content/en/docs/reference/kubernetes-api/resource`: 7 entries, 6 already in the bank, 1 new. New: index
- ✓ local `refs/kubernetes-kinds.json`: a file (25056 bytes) naming 0 of the missing: needs an extract regex to harvest
