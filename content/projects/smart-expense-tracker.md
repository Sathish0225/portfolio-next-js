---
category: Web
title: Smart Expense Tracker
description: An installable PWA that categorises expenses automatically, reads totals from receipt photos with on-device OCR, tracks budgets with month-end projections and shows spending insights.
longDescription: A privacy-first expense tracker that runs entirely in the browser. Expenses can be typed in or scanned from a receipt photo — Tesseract.js reads the merchant, total and date on the device, and the user confirms before saving. Categories are learnt from previous choices for the same merchant, budgets project the month-end total, and an insights tab shows trends, category splits, day-of-week patterns and plain-language tips. Data stays in localStorage and can be exported as CSV.
technologies:
  - React
  - TypeScript
  - Vite
  - Tesseract.js
  - Recharts
  - PWA
  - Vitest
achievements:
  - Implemented on-device receipt OCR that extracts merchant, total and date without uploading images
  - Tested the receipt parser against OCR text from 12 real-world receipts — thermal, photographed, multi-currency and ambiguous dates
  - Built automatic categorisation that remembers the user's choice per merchant before falling back to keyword rules
  - Added per-category budgets with month-end projections and warnings
  - Delivered a 6-month trend, category split, day-of-week pattern and top-merchant insights with plain-language tips
image: ""
date: "2026-10-15"
featured: false
---

# Smart Expense Tracker

A free, installable web app (PWA) that categorises expenses, tracks budgets and shows spending patterns. Expenses can be typed in or read from a receipt photo.

## Features

- **Manual entry with auto-categorisation:** reuses the category picked for the same merchant before, otherwise matches keywords
- **Receipt scanning:** on-device OCR pulls out the merchant, total and date for you to check before saving
- **Budgets:** per category, with a month-end projection and warnings
- **Insights:** 6-month trend, category split, day-of-week pattern, top merchants and tips
- **Your data:** stays in the browser; export as CSV or delete it all

## Premium Reports

A premium report highlights recurring charges, savings opportunities and a budget check.
