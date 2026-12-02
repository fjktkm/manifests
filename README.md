# Manifests

## Machines

| Hostname | Product                   | OS                            | CPU                                     | Memory | Storage          | Role                |
| -------- | ------------------------- | ----------------------------- | --------------------------------------- | ------ | ---------------- | ------------------- |
| rpi-01   | Raspberry Pi 5            | Raspberry Pi OS Lite (trixie) | Broadcom BCM2712 (Cortex-A76, 4C/4T)    | 8 GB   | 256 GB NVMe SSD  | control-plane, etcd |
| rpi-02   | Raspberry Pi 5            | Raspberry Pi OS Lite (trixie) | Broadcom BCM2712 (Cortex-A76, 4C/4T)    | 8 GB   | 256 GB NVMe SSD  | control-plane, etcd |
| rpi-03   | Raspberry Pi 5            | Raspberry Pi OS Lite (trixie) | Broadcom BCM2712 (Cortex-A76, 4C/4T)    | 8 GB   | 256 GB NVMe SSD  | control-plane, etcd |
| opt-01   | Dell OptiPlex 3080 Micro  | Ubuntu Server 26.04 LTS       | Intel Core i5-10500T (6C/12T)           | 8 GB   | 256 GB NVMe SSD  | worker              |
| opt-02   | Dell OptiPlex 3080 Micro  | Ubuntu Server 26.04 LTS       | Intel Core i5-10500T (6C/12T)           | 8 GB   | 256 GB NVMe SSD  | worker              |
| opt-03   | Dell OptiPlex 3080 Micro  | Ubuntu Server 26.04 LTS       | Intel Core i5-10500T (6C/12T)           | 8 GB   | 256 GB NVMe SSD  | worker              |

## Services

| Name                  | URL                                |
| --------------------- | ---------------------------------- |
| Argo CD               | <https://argocd.fjktkm.com>        |
| Argo CD Image Updater |                                    |
| External Secrets      |                                    |
| Longhorn              | <https://longhorn.fjktkm.com>      |
| kube-prometheus-stack | <https://grafana.fjktkm.com>       |
| cloudflared           |                                    |
| nitech-status         | <https://nitech-status.fjktkm.com> |
| pdf2image             |                                    |
| duel-masters-ml       |                                    |
| Outline               | <https://outline.fjktkm.com>       |
| Paperclip             | <http://localhost:3100> via port-forward |

## Paperclip

Paperclip is currently available only through the cluster service. From this machine, run
`kubectl port-forward -n workloads service/paperclip 3100:3100` and open
<http://localhost:3100>. Create the first account and claim the instance in the UI.

The `workloads/paperclip` Kubernetes Secret supplies the database password and
signing/encryption keys. It was created directly because 1Password CLI authorization
timed out. Before rebuilding the cluster, save these values in the `homelab-k8s`
vault and switch the application to an ExternalSecret. Keep the current values
when migrating so existing sessions and encrypted Paperclip secrets remain usable.

Paperclip uses a dedicated PostgreSQL 17 deployment and Longhorn PVCs for its
database and `/paperclip` data. Back up both PVCs together. The application also
creates periodic database backups under `/paperclip/instances/default/data/backups`.

## Scheduled operations

| Operation                                  | Time (JST) | Schedule |
| ------------------------------------------ | ---------- | -------- |
| Longhorn Outline volume snapshots          | 02:00      | Daily    |
| Longhorn duel-masters-ml web data snapshot | 03:00      | Daily    |
| UDM SE UniFi OS auto-update                | 04:00      | Daily    |
| UniFi Network app auto-update              | 04:00      | Daily    |
| UniFi device auto-update                   | 05:00      | Daily    |
