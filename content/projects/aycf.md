---
category: AI
title: AYCF — Autonomous YouTube Content Factory
description: A fully autonomous pipeline that writes, illustrates, voices, quality-checks and publishes an animated YouTube video every day using Claude, neural text-to-speech and ffmpeg — with a dashboard to steer it.
longDescription: AYCF makes and publishes an animated video every day with no one involved. Claude picks a topic, writes a hook-first script, and draws each scene as SVG in a consistent style (including a recurring channel mascot). A neural voice-over is generated, ffmpeg animates and assembles the video with Ken Burns moves and timed captions, and a two-stage quality gate — technical checks plus a Claude review of the script, thumbnail and sampled frames — decides whether it uploads to YouTube or waits for approval. GitHub Actions runs it on a schedule, and a dashboard handles channel settings, YouTube sign-in, secrets, budgets and review.
technologies:
  - Python
  - Claude API
  - edge-tts
  - ffmpeg
  - CairoSVG
  - Pillow
  - YouTube Data API v3
  - GitHub Actions
  - Docker
  - JavaScript
achievements:
  - Orchestrated about nine Claude calls per video — topic, script and one SVG illustration per scene — into a daily, hands-off publishing pipeline
  - Built a quality gate that checks loudness, silence, black or frozen frames, length and thumbnail, plus an AI review of script, thumbnail and frames before anything goes public
  - Kept a consistent visual identity by having Claude design a channel mascot once and redraw it into every scene and thumbnail
  - Added a kids' safety mode (age-appropriate language, no unsafe or branded content, child-safety review) and bilingual videos such as English + Tamil with switching captions
  - Ran the whole pipeline on GitHub Actions on a daily schedule, with a dashboard for settings, YouTube OAuth, secrets, budgets and approve/reject review
image: /images/projects/aycf/thumbnail.jpg
date: "2026-10-30"
github: https://github.com/Sathish0225/AYCF
featured: true
---

# AYCF — Autonomous YouTube Content Factory

Makes and publishes an animated video every day with no one involved.

```
 Claude picks a topic ─▶ Claude writes the script ─▶ Claude draws each scene (SVG)
                                                              │
                                                              ▼
 Quality gate ◀── ffmpeg animates & assembles ◀── neural voice-over (edge-tts)
   ├── pass ─▶ upload to YouTube
   └── fail ─▶ held for review in the dashboard
```

![Generated thumbnail](/images/projects/aycf/thumbnail.jpg)

## What Each Video Contains

- A hook-first script of about 50 seconds, split into 7 scenes
- One illustration per scene in a consistent palette, with an optional channel mascot redrawn into every scene
- Ken Burns camera moves, fades and bold captions timed to the narration
- Voice-over, optional background music, and generated title, description, tags and thumbnail
- YouTube's synthetic-content disclosure, set automatically

![Scene](/images/projects/aycf/scene-1.jpg) ![Scene](/images/projects/aycf/scene-2.jpg)

## Quality Gate

Every video is checked before upload. Technical checks cover the video stream, resolution, duration, black frames, frozen pictures, loudness and silence. Claude then reviews the script, thumbnail and sampled frames. Anything that fails is held in the dashboard for **Approve & publish** or **Reject**.

## Kids' Channels and Bilingual Videos

- **Kids' safety mode:** age-appropriate language, nothing scary or dangerous to copy, no brands, and an extra child-safety review
- **Bilingual videos:** each scene spoken in two languages with separate voices and captions that switch scripts

## Runs Itself

GitHub Actions runs the pipeline daily, so nothing has to run on a personal computer. The dashboard manages the channel concept, voice, art style, posting times, monthly budget, YouTube connection and GitHub secrets.
