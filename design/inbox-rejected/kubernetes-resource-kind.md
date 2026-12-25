# Rejected from the kubernetes-resource-kind Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- CompositePodGroup Lifecycle (suggested: heisenbug) — Docs page title fragment with 'Lifecycle', not a kind name.

## 2026-12-07

- Job, CronJob | Jobs and Cronjobs (suggested: off-by-one) — Heading naming two kinds, not one answer.
- Scheduling Group (suggested: race) — Documentation section heading, not a resource kind.

## 2026-12-18

- VolumeSnapshotClass | Volume Snapshot Classes (suggested: leak) — snapshot.storage.k8s.io CRD, not built in; scope excludes CRD kinds
- VolumeSnapshot | Volume Snapshots (suggested: leak) — snapshot.storage.k8s.io CRD, not built in; scope excludes CRD kinds
- Eviction (suggested: leak) — Served only as pods/eviction subresource; kubectl api-resources does not list it

## 2026-12-23

- ExternalMetricValue (suggested: heisenbug) — Metrics adapter API type, not a standard served resource kind.
- MetricValue (suggested: heisenbug) — custom.metrics.k8s.io adapter type, not a standard API server kind.
- PodAttachOptions (suggested: heisenbug) — Options type for the attach subresource, not a served object.
- PodExecOptions (suggested: heisenbug) — Options type for the exec subresource, not a served object.
- PodPortForwardOptions (suggested: heisenbug) — Options type for the portforward subresource, not a served object.
- Scale (suggested: leak) — Subresource meta type for scaling, not a served resource kind.
- TokenRequest (suggested: leak) — Subresource request type (serviceaccounts/token), not listed as a resource.

## 2026-12-25

- ExternalAdmissionHookConfiguration (suggested: heisenbug) — the precision check: Evidence is only 'None' plus a model's memory. It was an early alpha kind (v1alpha1, renamed ValidatingWebhookConfiguration before 1.9) and is not served by kubectl api-resources, so it is not in scope.
- NodeMetrics (suggested: leak) — the precision check: metrics.k8s.io is served by metrics-server via aggregation, not a built-in kind in a standard API group of the apiserver.
- PodMetrics (suggested: leak) — the precision check: metrics.k8s.io is served by metrics-server via aggregation, not a built-in kind in a standard API group of the apiserver.
- PodPreset (suggested: race) — the precision check: Evidence shows only 'None' lines and memory. PodPreset was an alpha kind (settings.k8s.io/v1alpha1) removed in Kubernetes 1.20, so current kubectl api-resources does not list it.
- ResourceClass (suggested: race) — the precision check: Evidence shows only 'None' lines and memory. ResourceClass was an alpha dynamic resource allocation kind (resource.k8s.io/v1alpha1) that was replaced by DeviceClass, so it is not a served kind now.
