# Scope: Name a Kubernetes resource kind
id: kubernetes-resource-kind · by: claude (draft: the owner may veto any line)

A kind name served by the Kubernetes API server, meaning a built-in kind from the core group or one of the standard API groups (apps, batch, policy, networking.k8s.io, rbac.authorization.k8s.io and so on), as listed by kubectl api-resources. Kinds are named as the API spells them in CamelCase, such as PodDisruptionBudget, and not by their plural resource or short names.

## Sub-kinds
- workloads: Deployment, StatefulSet, DaemonSet, ReplicaSet, Job, CronJob (apps, batch)
- core objects: Pod, Service, Namespace, ConfigMap, Secret, PersistentVolume (core v1)
- policy and flow control: PodDisruptionBudget (policy), FlowSchema, PriorityLevelConfiguration (flowcontrol.apiserver.k8s.io)
- networking: Ingress, IngressClass, NetworkPolicy, EndpointSlice (networking.k8s.io, discovery.k8s.io)
- storage: StorageClass, CSIDriver, VolumeAttachment (storage.k8s.io)
- access control: ServiceAccount, Role, ClusterRole, RoleBinding (core, rbac.authorization.k8s.io)
- scaling and scheduling: HorizontalPodAutoscaler (autoscaling), PriorityClass (scheduling.k8s.io)
- cluster plumbing: Lease (coordination.k8s.io), CertificateSigningRequest (certificates.k8s.io), MutatingWebhookConfiguration (admissionregistration.k8s.io)

## In
- Built-in kinds in the core v1 group and the standard API groups that kubectl api-resources lists.
- Kind names in the form the API uses, for example PodDisruptionBudget and FlowSchema.

## Out
- Custom resource kinds from CRDs, including those from third-party operators (Certificate from cert-manager, Application from Argo CD, VirtualService from Istio).
- Cluster components and daemons such as kube-apiserver, kubelet, etcd and kube-proxy: these are daemons, not API kinds.
- Per-instance object names such as nginx-7d9f8c or kube-system.
- Plural resource names and short names such as pods, po and deploy.
- Subresources such as pods/log, deployments/scale and pods/exec.
- API calls, verbs and paths such as GET /api/v1/pods, kubectl get and create.
- Field and config names such as spec, metadata, replicas and containers.
- API meta types that are not served objects: List, Status, DeleteOptions, APIResourceList.
- Linux and container-runtime concepts such as cgroup, container and the Linux namespace.

## Examples
off-by-one: Pod, Deployment, Service, Namespace
npe: ConfigMap, Ingress, CronJob, ServiceAccount
leak: NetworkPolicy, HorizontalPodAutoscaler, PersistentVolume, ClusterRole
race: EndpointSlice, PriorityClass, CSIDriver, VolumeAttachment
heisenbug: FlowSchema, PriorityLevelConfiguration, CertificateSigningRequest, MutatingWebhookConfiguration
