---
category: Enterprise
title: AccessOS
description: Multi-tenant enterprise access and security platform that unifies visitor management, guard operations, workforce, property services and surveillance (cameras, licence-plate recognition and intercoms) in one web platform with a companion mobile app.
longDescription: AccessOS replaces the five or six disconnected tools most sites run — visitor logbooks, guard-tour wands, roster spreadsheets, NVRs, intercom panels and incident chat groups — with one platform organised by organization, location and property, so a single team can run one building or a hundred. A React 19 web app and an Express 5 + Prisma API on PostgreSQL push every change live over WebSockets, a React Native field app serves guards and supervisors, and a Node.js edge gateway connects on-site cameras, LPR and intercoms over a single outbound link with no VPN, static IP or port forwarding.
technologies:
  - React 19
  - TypeScript
  - Vite
  - TanStack Query
  - Tailwind CSS 4
  - shadcn/ui
  - Node.js 22
  - Express 5
  - Prisma
  - PostgreSQL
  - WebSockets
  - React Native (Expo)
  - FFmpeg
  - Docker
  - Caddy
achievements:
  - Designed a multi-tenant Organization → Location → Property model with a role permission matrix and per-organization module licensing enforced in menus, pages and the API
  - Built an edge gateway that dials out over one TLS WebSocket, connecting Hikvision, Dahua, 2N, Akuvox and ONVIF/RTSP devices without VPNs or inbound firewall rules, with offline event queueing
  - Delivered live in-browser camera video by repackaging RTSP to fragmented MP4 on demand and playing it through Media Source Extensions
  - Implemented licence-plate recognition matched against residents, expected visitors and a watchlist, with automatic barrier opening and intercom call popups with remote door release
  - Secured the platform with TOTP two-factor authentication, OIDC single sign-on (PKCE), server-side revocable sessions, lockout policies and AES-256-GCM encryption of device credentials at rest
  - Added plans and subscriptions with usage limits, trials, grace periods and automatic read-only mode when a subscription lapses
  - Shipped a React Native guard app for clock in/out, QR patrol checkpoints, incident reports, visitor pass scanning and push alerts
image: /images/projects/accessos/dashboard.png
date: "2026-10-12"
featured: true
---

# AccessOS

**Visitors, guards, patrols, cameras, licence plates and intercoms in one platform, for one site or many.**

Most sites run security and access on separate tools that don't talk to each other. AccessOS brings them together: visitors, residents, vehicles, guards, patrols, incidents, cameras, licence plates and intercom calls live in one web platform with a companion phone app.

![Operations dashboard](/images/projects/accessos/dashboard.png)

## Modules

| Area | What it covers |
| --- | --- |
| **Visitor management** | Pre-registration with QR passes, scan check-in/out, self-service kiosk, blacklist, pass designer, automatic check-out |
| **Surveillance** | Live camera wall, licence-plate recognition with watchlist, intercom calls with remote door release, live event feed |
| **Security operations** | Attendance, shifts, duty roster, incidents, guard tours with QR checkpoints, supervisory inspections, digital occurrence book |
| **Workforce** | Employees, leave, payroll and payslips, training and certification, uniforms |
| **Property services** | Residents and units, facility booking, fault reporting, feedback, e-forms, access credentials |
| **Reporting** | Dashboards, operational reports, data exports for every module, full audit log |

![Camera wall](/images/projects/accessos/camera-wall.png) ![Plate recognition](/images/projects/accessos/plate-recognition.png)

## Site Devices Without a VPN

Cameras, plate readers and intercoms are reached through an **edge gateway** — a small Node.js agent on any always-on computer at the site. It dials **out** to AccessOS over one WebSocket, so the site needs no VPN, static IP or port forwarding.

- **LPR** — every plate read is matched against the watchlist, resident vehicles and expected visitors, and can open the barrier automatically.
- **Intercom** — calls are tracked from ringing to answered or missed, and operators get a popup with live video and an **Open door** button.
- **Live video** — RTSP is repackaged as fragmented MP4 only while someone is watching, and played in the browser with Media Source Extensions.
- **Offline sites** — events are queued on the gateway's disk and delivered when the link returns.

![Intercom call](/images/projects/accessos/intercom-call.png) ![Guard tour](/images/projects/accessos/guard-tour.png)

## Security

- Two-factor authentication (TOTP + recovery codes), optionally mandatory
- OIDC single sign-on with PKCE and signature-verified ID tokens
- Server-side sessions users can review and revoke, idle timeouts and account lockout
- Device credentials, stream URLs and SSO secrets sealed with AES-256-GCM; API and gateway keys stored as hashes

## Architecture

- **Web:** React 19, Vite, React Router 7, TanStack Query, Tailwind 4, shadcn/ui — installable as a PWA, with a ⌘K command palette
- **API:** Node.js 22, Express 5, Prisma 6, PostgreSQL, Zod, JWT in an httpOnly cookie, WebSocket hub for live updates
- **Mobile:** React Native (Expo) field app for guards and supervisors with push notifications
- **Gateway:** Node.js edge agent with vendor drivers and a hardware-free simulator
- **Deployment:** one Docker Compose file, with Caddy for automatic HTTPS

![Guard app](/images/projects/accessos/guard-app-phone.png)
