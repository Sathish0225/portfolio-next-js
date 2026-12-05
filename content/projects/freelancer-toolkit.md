---
category: Web
title: Freelancer Toolkit
description: A free set of browser-based tools for freelancers — invoice and quotation generators, payment reminders, a PERT project estimator and business calculators — connected so data flows from rate to estimate to quote to invoice.
longDescription: Freelancer Toolkit is a static site with no build step and no backend. Each tool runs in the browser and saves to localStorage, and the tools hand data to each other — the hourly-rate calculator feeds the project estimator, an estimate becomes a quotation in one click, a quotation converts into an invoice, and an overdue invoice produces a payment reminder whose tone matches how late it is. Pro templates are unlocked with Gumroad license keys verified directly from the browser.
technologies:
  - HTML
  - CSS
  - JavaScript
  - localStorage
  - Gumroad License API
achievements:
  - Built eight tools — invoice, quotation, payment reminder, project estimator, and hourly-rate, late-fee, profit-margin and tax set-aside calculators
  - Connected the tools into one flow (Rate → Estimate → Quote → Invoice → Reminder) through localStorage hand-offs
  - Implemented PERT three-point estimation with contingency and timelines
  - Exported print-ready PDF invoices and quotes through the browser's print dialog
  - Unlocked Pro templates with Gumroad license keys checked from the browser, with periodic rechecks that revoke refunded purchases
image: ""
date: "2026-10-15"
featured: false
---

# Freelancer Toolkit

Free invoice generators, quotation templates, payment reminders, business calculators and project estimators for freelancers. Everything runs in the browser — no sign-up, no backend.

## Tools

| Tool | What it does |
| --- | --- |
| Invoice generator | Logo, tax, discount, deposits and paid status; export to PDF |
| Quotation generator | Validity date and signature line; convert to an invoice in one click |
| Payment reminder | Overdue emails with a tone picked from how many days late |
| Project estimator | PERT 3-point estimates, contingency and timeline |
| Hourly rate calculator | Works backwards from an income goal to a rate |
| Late fee calculator | Monthly %, annual % or flat fee, with a grace period |
| Profit margin calculator | Margin, markup and target pricing |
| Tax set-aside calculator | How much of a payment to save for tax and VAT/GST |

## Connected Flow

**Rate calculator → Estimator → Quote → Invoice → Reminder.** Each tool hands its data to the next one, so nothing is typed twice.
