---
category: Enterprise
title: VVMS v2 — Visitor & Vehicle Management
description: TypeScript rewrite of a C# WPF visitor and vehicle management system into one cloud-or-on-premise platform — API, web console, Electron desktop station, Expo mobile app and a site edge gateway with multi-brand licence-plate recognition.
longDescription: VVMS manages the people and vehicles entering residential and controlled-access properties — walk-in and pre-registered visitors, residents, resident vehicles and barrier control. Version 1 was a C# WPF desktop app on MySQL. Version 2 rebuilds it as a TypeScript monorepo — a PostgreSQL/Prisma API, a web console, an Electron desktop station for the guardhouse, an Expo app for residents and guards, and an edge gateway that pairs with the server and drives Hikvision, Dahua and other LPR cameras — deployable to the cloud or on-premise from one codebase, with a cutover path from the legacy system.
technologies:
  - TypeScript
  - Node.js
  - React
  - PostgreSQL
  - Prisma
  - Electron
  - React Native (Expo)
  - Turborepo
  - pnpm
  - Docker
  - C# WPF (v1)
  - MySQL (v1)
achievements:
  - Rebuilt a C# WPF + MySQL desktop system as a TypeScript monorepo with API, web console, Windows desktop station, mobile app and edge gateway
  - Built an edge gateway that pairs with the server and runs gates with Hikvision and Dahua LPR cameras, including a simulator for testing without hardware
  - Added a no-code "Other LPR camera" integration — map fields from any camera's HTTP push in the console, without writing a driver
  - Delivered a guard console with a review queue for unknown plates and keyboard shortcuts to allow-and-open or register walk-ins
  - Implemented Excel/PDF reports, per-site data retention, system status monitoring with alerts, and auto-fill of known visitors and vehicles
  - Planned a cutover path that imports data from the legacy WPF/MySQL system
image: ""
date: "2026-11-24"
featured: false
---

# VVMS v2 — Visitor & Vehicle Management

A desktop-based **Visitor & Vehicle Management System** for residential properties and controlled-access facilities, rebuilt from C# WPF into a modern TypeScript platform.

## From v1 to v2

| | Version 1 | Version 2 |
| --- | --- | --- |
| **Stack** | C# WPF, MySQL | TypeScript monorepo, PostgreSQL + Prisma |
| **Apps** | Windows desktop | API, web console, Electron desktop, Expo mobile, edge gateway |
| **Deployment** | On-premise PC | Cloud or on-premise from one codebase |
| **Cameras** | Fixed integration | Hikvision, Dahua and any HTTP-push LPR camera via field mapping |

## What It Does

- **Visitors:** walk-in, pre-registered, long-term and contractor visits, with entry/exit tracking and visit history
- **Residents & vehicles:** resident and vehicle records for automated or operator-assisted barrier control
- **Gates:** the edge gateway reads plates, opens barriers and sends unknown plates to a review queue
- **Guard console:** allow-and-open (F8) or register a walk-in (F7) without leaving the keyboard
- **Reports:** visitor and gate logs with Excel and PDF export, permission-controlled
- **Operations:** per-site data retention, system status for database, disks, backups and gate computers, with alerts to administrators or a chat webhook
- **Multi-site:** add residences or buildings, see each site's numbers and gate health

## Add a Camera Brand Without Code

In the console, choose **Other LPR camera**, point the camera's HTTP push at the address shown, trigger an event and click the fields to map them. Cameras without plate reading can use **Plain camera + ANPR service** instead.
