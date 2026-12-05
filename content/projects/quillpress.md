---
category: Web
title: Quillpress — Node.js CMS
description: A WordPress-style content management system for Node.js with posts, pages, media, comments, roles, themes, plugins, widgets, menus and custom post types — running on SQLite, MySQL, MariaDB or PostgreSQL.
longDescription: Quillpress recreates the core of a WordPress-style CMS on Node.js. A three-step installer picks the database (SQLite with zero setup, or MySQL, MariaDB or PostgreSQL with an optional table prefix), then the site and admin account. Editors get a visual/HTML editor with Markdown shortcuts, autosave, revisions with word-level diffs and scheduled publishing; administrators get a redesigned dashboard with a command palette, privacy-friendly stats and an activity log; and the site supports themes, plugins, shortcodes, embeds, feeds and SEO.
technologies:
  - Node.js
  - Express
  - EJS
  - SQLite
  - MySQL
  - MariaDB
  - PostgreSQL
  - bcrypt
  - Nodemailer
  - GitHub Actions
achievements:
  - Built a database-agnostic CMS with an installer that supports SQLite, MySQL, MariaDB and PostgreSQL, tested in CI against all of them
  - Implemented drafts, pending review, scheduled, private, password-protected and trashed content, with revisions and word-level comparison
  - Added a plugin API with custom post types that get admin screens, archives and permalinks automatically
  - Secured accounts with TOTP two-factor authentication, application passwords, CSRF tokens, login throttling and HTML sanitising
  - Shipped privacy-friendly site stats with no cookies or stored IP addresses, plus a 90-day activity log
image: ""
date: "2026-10-13"
github: https://github.com/Sathish0225/wordpress-clone
featured: false
---

# Quillpress

**Write. Publish. Bloom.** A WordPress-style content management system for Node.js.

## Content

- Posts and pages with categories, tags, featured images, sticky posts and page templates
- Draft, pending review, scheduled, private, password-protected and trash statuses
- Visual and HTML editor with Markdown shortcuts, focus mode, word count and autosave every 30 seconds
- Custom fields, duplicate, and revisions with one-click restore
- Media library with drag-and-drop uploads; images are checked by content, not extension
- Shortcodes (`[gallery]`, `[button]`, `[youtube]` …) and automatic YouTube/Vimeo embeds

## Admin

- Redesigned dashboard with light/dark mode and six accent colours
- Command palette (Ctrl/Cmd+K) to jump anywhere or search content
- Traffic charts, a getting-started checklist, quick draft and recent activity
- Privacy-friendly stats and a 90-day activity log

## Users and Security

- Administrator, Editor, Author, Contributor and Subscriber roles
- TOTP two-factor authentication with recovery codes
- Password reset links that expire after an hour, "log out everywhere else" and application passwords
- bcrypt hashing, CSRF tokens, login throttling, sanitised HTML and a restrictive upload CSP

## Site

Two themes (Aurora and Inkwell) with a Customizer, widgets and menus; bundled plugins for reading time, contact forms, SEO and portfolios; RSS, sitemap and maintenance mode.
