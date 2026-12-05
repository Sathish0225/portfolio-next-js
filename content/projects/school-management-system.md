---
category: Enterprise
title: School Management System
description: Multi-tenant school management platform — one deployment serves many schools with isolated data — covering academics, attendance, exams, fees, messaging, library, transport, hostel and payroll across web and mobile.
longDescription: A multi-tenant platform where a platform admin onboards schools and each school runs its own staff, students, guardians and logins with isolated data enforced by PostgreSQL row-level security. A NestJS + Prisma API powers a Next.js portal for admins, staff, parents and students, and an Expo app for teachers, parents and students. It covers the full school day — classes, timetables with clash detection, attendance, exams and results, fee invoicing and payments, parent–teacher messaging, announcements and events, library, transport, hostel and payroll.
technologies:
  - TypeScript
  - NestJS 11
  - Prisma 6
  - PostgreSQL 17
  - Next.js 16
  - Tailwind CSS 4
  - TanStack Query
  - React Native (Expo)
  - Zod
  - pnpm
  - Docker
achievements:
  - Isolated each school's data with PostgreSQL row-level security in a single multi-tenant deployment
  - Built web and mobile apps for six roles — super admin, school admin, teacher, accountant, student and parent
  - Rejected clashing timetable periods and double-booked teachers at the API level
  - Implemented fee structures, class-wide invoicing, payments and outstanding balances, plus idempotent monthly payroll runs
  - Added single-use, expiring links for password resets and parent invitations, with sessions revoked on password change
  - Centralised email through one platform SMTP server with per-school display names and reply-to, with encrypted credentials
image: ""
date: "2026-10-12"
featured: false
---

# School Management System

A multi-tenant school management platform: one deployment serves many schools, each with its own isolated data, staff and logins.

| App | Stack |
| --- | --- |
| API | NestJS 11, Prisma 6, PostgreSQL 17 |
| Web (admin, staff, parent and student portal) | Next.js 16, Tailwind CSS 4, TanStack Query |
| Mobile (teachers, parents, students) | Expo (React Native), Expo Router |
| Shared types and validation | TypeScript, Zod |

## Features

- **Platform:** a super admin onboards and suspends schools and sees platform totals
- **People:** students with guardians (siblings share one parent record), staff, and optional logins
- **Academics:** academic years, classes, sections and subjects
- **Attendance:** daily marking per section, 7-day trends and monthly history for parents
- **Timetable:** weekly periods; clashes and double-booked teachers are rejected
- **Exams:** mark entry per subject and results with percentages
- **Fees:** structures, invoices for a student or a class, payments and balances
- **Messages:** one thread per child and teacher, started by either side
- **Library, transport and hostel:** capacity rules stop overfull buses and rooms
- **Payroll:** monthly runs create draft payslips to be marked paid
