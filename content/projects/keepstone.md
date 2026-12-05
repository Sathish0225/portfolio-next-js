---
category: Cloud
title: Keepstone — Encrypted Backups
description: Self-hosted dashboard that schedules encrypted backups for every common database and for whole Windows/Linux computers, discovers database servers on the network, and verifies every backup it keeps.
longDescription: Keepstone backs up PostgreSQL, MySQL/MariaDB, MongoDB, SQL Server, Redis/Valkey and SQLite, plus entire Windows and Linux machines through a lightweight Go agent. Every backup goes through dump → gzip → AES-256-GCM with a per-file key → storage, and is then verified by decrypting, decompressing and checking its checksum. It runs as two hardened containers — the app and a Caddy TLS proxy — with a network scanner that finds database servers on the LAN, mandatory TOTP for the admin, a bootable USB rescue option, licensing, and an Astro marketing site that turns purchases into license keys.
technologies:
  - Python (FastAPI)
  - Go (agent)
  - React
  - Recharts
  - Docker
  - Caddy
  - AES-256-GCM
  - PostgreSQL
  - MySQL
  - MongoDB
  - SQL Server
  - Redis
  - Astro
  - Cloudflare Pages
achievements:
  - Supported six database engines with engine-native tools, including network-only SQL Server exports via sqlpackage with no shared folder
  - Encrypted every backup with AES-256-GCM and a per-file key, then verified it by decrypting and checksumming before it counts
  - Built a network scanner that detects PostgreSQL, MySQL/MariaDB, MongoDB, Redis (warning when auth is off), SQL Server and more, restricted to private ranges and rate-limited
  - Applied retention rules (keep N copies / N days) that never delete the newest good backup
  - Shipped as two hardened containers with Caddy TLS — Let's Encrypt for real domains or an internal CA for the LAN — and forced password change plus TOTP on first sign-in
  - Added whole-computer backups through an agent, a bootable USB rescue option, and plan-based licensing sold through Lemon Squeezy
image: ""
date: "2026-11-18"
featured: false
---

# Keepstone — Encrypted Backups for Databases and Computers

A self-hosted dashboard that schedules backups for any common database **and for whole Windows/Linux computers**, finds database servers on your network, and keeps every backup encrypted.

## Supported Engines

| Engine | Tool used | Output |
| --- | --- | --- |
| PostgreSQL | `pg_dump` / `pg_dumpall` | `.pgdump` or `.sql` |
| MySQL / MariaDB | `mariadb-dump --single-transaction` | `.sql` |
| MongoDB / Atlas | `mongodump --archive` | `.archive` |
| SQL Server | `sqlpackage` over the network, or native `BACKUP DATABASE` | `.bacpac` / `.bak` |
| Redis / Valkey | `redis-cli --rdb` | `.rdb` |
| SQLite | online backup API | `.sqlite` |

## The Backup Pipeline

**dump → gzip → AES-256-GCM (per-file key) → storage → verify.** A backup only counts once it has been decrypted, decompressed and its checksum checked. Retention runs after each successful backup, and the newest good backup is never deleted.

## Network Discovery

An admin-only scan probes CIDR ranges, IP ranges or hostnames and reports what it finds — PostgreSQL (with SSL support), MySQL/MariaDB versions, MongoDB, Redis (with a warning when no auth is set), SQL Server, and also Oracle, Cassandra, ClickHouse, Elasticsearch and CouchDB. **Configure** on a result pre-fills a new connection. Scans are limited to private addresses, rate-limited and audited.

## Security

- Two hardened containers: the app and a Caddy TLS proxy
- Let's Encrypt certificates for real domains, or Caddy's internal CA on a LAN
- First sign-in forces a new password and authenticator (TOTP) enrolment
- Secrets generated once by an init script
