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
| Paperclip             | <https://paperclip.fjktkm.com>       |

## Paperclip

Paperclip uses the existing Cloudflare Tunnel with the public hostname
<https://paperclip.fjktkm.com> and origin
`http://paperclip.workloads.svc.cluster.local:3100`. The tunnel is managed in
Cloudflare, outside this repository. Authenticated public mode requires a
one-time bootstrap CEO invite for the first account.

The `paperclip` item in the 1Password `homelab-k8s` vault supplies the database
password and signing/encryption keys through External Secrets. Keep these values
when rebuilding the cluster so existing sessions and encrypted Paperclip secrets
remain usable.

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
