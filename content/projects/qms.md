---
category: Enterprise
title: QMS — Queue Management System
description: Real-time queue management for walk-in service counters — kiosk ticketing with QR tracking on the customer's phone, a counter console, and a TV display board that announces calls with a chime and text-to-speech.
longDescription: QMS runs walk-in service counters end to end. Customers take a ticket at a touch kiosk (or scan a QR code to follow it on their phone), staff call tickets from a counter console with keyboard shortcuts, and a TV display board announces every call with a chime and speech. It is a ground-up rewrite of an earlier Laravel 10 / jQuery app on Fastify, PostgreSQL with Drizzle ORM, Socket.IO and React 19 — fixing race conditions in ticket numbering and calling, and adding priority tickets, fair transfers, wait-time estimates, reports and a full audit trail.
technologies:
  - TypeScript
  - Fastify 5
  - PostgreSQL
  - Drizzle ORM
  - Socket.IO
  - React 19
  - Vite
  - TanStack Query
  - Tailwind CSS 4
  - Zod
  - Vitest
  - Docker
achievements:
  - Rewrote a Laravel 10 / jQuery queue system on a typed Fastify + React stack, migrating existing users with transparent password-hash upgrades
  - Eliminated duplicate ticket numbers with atomic per-service, per-day sequences, and double-calling with SELECT … FOR UPDATE SKIP LOCKED
  - Built real-time screens over WebSockets — display board with chime and speech, touch kiosk with printable QR tickets, and live customer tracking with wait estimates
  - Added priority tickets, counter-to-service routing, fair transfers that keep a ticket's place in line, and rolling-average wait estimates
  - Delivered dashboards and reports with CSV, Excel and PDF export, protected against spreadsheet formula injection
  - Tested against a real PostgreSQL database, including concurrency tests, and shipped as a single Docker image with CI
image: /images/projects/qms/display-board.png
date: "2026-10-09"
featured: true
---

# QMS — Queue Management System

A real-time queue management system for walk-in service counters: customers take a ticket at a kiosk (or scan a QR code to follow it on their phone), staff call tickets from a counter console, and a TV display board announces each call with a chime and text-to-speech.

![Display board](/images/projects/qms/display-board.png)

## Queue Engine

- **Counter workflow:** call next, call a specific ticket, recall, complete, no-show, move back, transfer and cancel — with keyboard shortcuts
- **Race-free numbering:** tokens (`A001`, `A002` …) come from an atomic per-service, per-day sequence
- **No double-calling:** two counters pressing Next at the same moment never get the same ticket
- **Priority tickets** for the elderly, disabled and appointments
- **Fair transfers:** a transferred ticket keeps its number and its place in line
- **Wait estimates** from a rolling average of real service times

![Counter console](/images/projects/qms/console.png) ![Kiosk](/images/projects/qms/kiosk.png)

## Real-Time Screens

| Screen | What it shows |
| --- | --- |
| **Display board** | "Now calling" banner, counter grid, waiting counts and missed tickets, with chime and speech |
| **Kiosk** | Touch-friendly service tiles with live queue length and a printable QR ticket |
| **Customer tracking** | Live position and estimated wait on the customer's phone, with a notification when it's their turn |
| **Wait times** | Current wait for every service |

![Dashboard](/images/projects/qms/dashboard.png) ![Mobile tracking](/images/projects/qms/mobile-tracking.png)

## Security & Operations

- Argon2id password hashing, with legacy bcrypt hashes upgraded on first login
- HttpOnly SameSite session cookies, re-checked on every request
- Rate limits on login and public ticket issuing; public endpoints expose no personal data
- Zod validation on every input and a single Docker image with health check and CI

![Reports](/images/projects/qms/reports.png)
