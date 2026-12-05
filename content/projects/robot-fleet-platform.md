---
category: Enterprise
title: Rondel — Robot Fleet Platform
description: Monitoring and control software for security patrol robots — a web dashboard with live 3D map and patrols, a mobile app with SOS push alerts, the robot's own display screen, and the agent that runs on each robot.
longDescription: Rondel runs a fleet of security patrol robots. A Python agent on each robot's LattePanda connects out to a Node/TypeScript fleet server over WebSockets, so robots work behind a 4G router with no port forwarding. Operators drive and monitor robots from a React dashboard with a live map, camera picture-in-picture, patrol routes and alerts; guards carry an Expo mobile app that receives urgent SOS notifications; and each robot shows a kiosk screen on its Android display. A simulation mode runs the whole fleet without hardware.
technologies:
  - TypeScript
  - Node.js
  - WebSockets
  - React
  - Python
  - React Native (Expo)
  - SQLite
  - Expo Push Notifications
achievements:
  - Designed outbound-only robot connectivity so robots behind 4G routers need no port forwarding or VPN
  - Built a pilot view with the robot's 3D map front and centre, camera picture-in-picture, labelled checkpoints and route focus
  - Implemented SOS from any surface (robot screen, web, phone or the robot itself) with Android push alerts that bypass Do Not Disturb and an "I'm responding" follow-up
  - Added role-based access (Admin, Operator, Viewer) where anyone signed in can press the emergency stop but only operators can reset it
  - Secured the platform with scrypt-hashed passwords, hashed 30-day sessions, sign-in lockout, per-robot keys and a full audit log
  - Recorded telemetry every 5 seconds with 30-day retention, and a simulator mode that runs two virtual robots for development
image: ""
date: "2026-11-26"
featured: false
---

# Rondel — Robot Fleet Platform

Monitoring and control software for security patrol robots.

```
robot-agent/       Python agent for the robot's LattePanda (has a --sim mode)
apps/server/       Fleet server: REST API + WebSockets (Node/TypeScript)
apps/web/          Web dashboard (React): live map, controls, patrols, alerts
apps/display/      Kiosk screen for the robot's Android display (React)
apps/mobile/       Mobile app (Expo / React Native)
packages/shared/   Data model and protocol shared by all of the above
```

## How It Fits Together

Robot displays, robot agents, the web dashboard and the mobile app all connect to one fleet server over WebSockets and REST. Robots connect **out**, so they work behind a 4G router without port forwarding.

## Highlights

- **Pilot page:** the robot's 3D map with a camera picture-in-picture, labelled checkpoints, readouts and the robot's controls beside it
- **Patrols:** routes with checkpoints, edited by operators
- **SOS:** raised from the robot, its screen, the web or a phone — every signed-in phone gets an urgent notification, and a quieter "SOS handled" follow-up when someone responds
- **Emergency stop:** available to anyone signed in; resetting it needs an operator
- **Site setup:** admins drag a map to the site's location; simulated robots move there automatically

## Roles

| Role | Can do |
| --- | --- |
| Admin | Everything, plus the site location, people, robot keys and the history log |
| Operator | Control robots, edit patrol routes, acknowledge alerts |
| Viewer | Watch, raise SOS, and press the emergency stop |

## Data

SQLite through Node's built-in driver stores people, sessions, robot keys, patrol routes, alerts, the audit log and telemetry sampled every 5 seconds (kept for 30 days). All SQL is contained in three modules so a move to Postgres stays simple.
