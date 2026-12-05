---
category: Web
title: Nexa — Cross-Market E-Commerce
description: A multi-vendor storefront that works for any vertical in any region — prices, tax, payments, delivery and language come from configuration — with a seller hub, admin approval workflow and Stripe payments.
longDescription: Nexa is a configurable e-commerce platform for fashion, electronics, grocery, home, beauty and more. A React storefront talks to an Express + PostgreSQL API that handles the catalog, accounts and orders, with Stripe Checkout and signed webhooks for payments. Sellers apply to open a store and go through an admin review workflow; approved sellers manage listings, ship orders and see sales reports, while the server enforces that each seller sees only their own data.
technologies:
  - React
  - TypeScript
  - Zustand
  - Express
  - Node.js
  - PostgreSQL
  - Stripe
  - Tailwind CSS
  - Docker
achievements:
  - Drove region- and vertical-specific pricing, tax, payment methods, delivery estimates and language entirely from configuration
  - Built a seller onboarding workflow (pending, changes requested, approved, suspended, rejected) with audited admin decisions
  - Enforced store visibility and seller data isolation on the server, not just in the UI
  - Integrated Stripe with signed webhooks, a live-key guard and an abandoned-checkout sweeper that releases reserved stock
  - Designed the schema with UUID keys, numeric money, jsonb product documents and trigram/GIN indexes for search and tag filters
  - Wrote API test suites for the seller hub, fulfilment and payments, each on a throwaway database
image: ""
date: "2026-10-20"
featured: false
---

# Nexa — Cross-Market E-Commerce

A storefront that works for any vertical (fashion, electronics, grocery, home, beauty, sports, books, toys) in any region. Prices, tax, payment methods, delivery estimates and language all come from configuration.

## Architecture

- **Storefront:** React with shared pricing logic (coupons, delivery fees, tax) used by both client and server
- **API:** Express on Node with TypeScript run directly — no build step
- **Database:** PostgreSQL with numbered SQL migrations applied on startup under an advisory lock
- **Payments:** Stripe Checkout with signed webhooks

## Seller Hub

Signed-in users can apply to open a store. Every store starts as **pending** and an admin reviews it:

| Status | Products visible | Edit listings | Ship paid orders |
| --- | --- | --- | --- |
| Pending / changes requested | — | Drafts | — |
| Approved | ✓ | ✓ | ✓ |
| Suspended | — | — | ✓ |
| Rejected | — | — | — |

Requesting changes, rejecting and suspending all need a note the seller sees, and every decision is recorded in an audit log.
