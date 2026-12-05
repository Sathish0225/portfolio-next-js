---
category: Web
title: Pixmosa — QR Code Generator
description: QR code generator for links, Wi-Fi, menus, business cards, events and text with printable layouts — plus a Pro tier with editable dynamic codes, privacy-friendly scan analytics, bulk generation and branded reports.
longDescription: Pixmosa generates static QR codes entirely in the browser — so Wi-Fi passwords never reach the server — and offers dynamic codes whose destination can be changed after printing. An Express + PostgreSQL backend records scans without storing IP addresses, checks every destination against Google Safe Browsing on create and daily afterwards, and handles Stripe subscriptions. The same app runs on a normal server or as a single Vercel Function with Vercel Cron for daily maintenance.
technologies:
  - Node.js
  - Express
  - PostgreSQL
  - JavaScript
  - Stripe
  - Google Safe Browsing
  - Vercel
  - Docker
achievements:
  - Generated free static codes (PNG/SVG, print layouts) fully client-side, keeping hosting costs near zero
  - Built six-character short links that record a scan and redirect without holding up the response
  - Counted unique scanners with a daily-salted hash instead of storing IP addresses, and skipped bots and link previewers
  - Protected dynamic redirects from phishing abuse with Safe Browsing checks on create, bulk import and edit, plus a daily recheck that blocks compromised links
  - Added Free and Pro plans with Stripe Checkout and webhooks, bulk CSV-to-ZIP generation and branded scan reports
  - Created one SEO landing page per QR type and a light/dark theme that never flashes on load
image: ""
date: "2026-10-16"
featured: false
---

# Pixmosa

QR codes for links, Wi-Fi, menus, business cards (vCard), events and text, with printable layouts. Pro adds dynamic (editable) codes, scan analytics, bulk generation and branded reports.

## Plans

| | Free | Pro |
| --- | --- | --- |
| Static codes | Unlimited | Unlimited |
| Dynamic codes | 2 | 5,000 |
| Analytics history | 7 days | 365 days |
| Bulk CSV → ZIP, CSV export, branded reports | — | ✓ |

## Scan Analytics and Privacy

Each scan stores time, device, OS, browser, country and referrer host. **IP addresses are never stored.** Unique scanners are counted with a hash of IP, user agent and a daily salt, so it resets every day.

## Destination Safety

Because dynamic codes are redirects, every destination is checked against Google's malware and phishing lists when it is created or edited, and every active link is rechecked daily. Flagged links stop redirecting and show a warning page that doesn't reveal the destination.

## Deployment

Runs as a normal Node server or as a single Vercel Function: static files from the CDN, tables created on first request, scan recording via `waitUntil`, and daily maintenance as a Vercel Cron job.
