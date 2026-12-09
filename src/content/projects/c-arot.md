<!--
  CASE STUDY: C-arot — Tarot & Astrology Experience
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> An Alice-in-Wonderland themed AI tarot and astrology site for Malaysian Chinese-speaking users.

## Overview
C-arot (奇境塔罗与星盘) lets users draw a three-card tarot reading, generate a birth chart from real astronomical data, and get an AI interpretation that combines both. It's live at c-arot.com.

## The problem
Most tarot apps are either generic English templates or pure randomness dressed up. I wanted something fair, grounded in real astronomy, culturally tuned for Chinese-speaking users, and beautiful enough to feel like an experience.

## My role
- Solo project: product, design direction, full-stack build and cloud setup

## What I built
- **Fair draws:** a cryptographically secure (CSPRNG) three-card draw from all 78 cards; the AI only interprets, it never picks the cards
- **Real birth charts:** sun, moon and planet positions from real ephemeris data, rendered as an SVG chart
- **Precise locations:** a Leaflet map with geocoding and automatic time-zone lookup for accurate charts
- **AI readings:** OpenAI interpretations for tarot, the birth chart and a combined reading, with a mock mode for development
- **Wonderland design:** GSAP rabbit-hole transitions, card flips and a pocket-watch loader, plus a custom 78-card art set
- **Accounts:** Cognito sign-in with email or Google, user-owned reading history in DynamoDB, and tier-gated paid routes

## Tech stack
Next.js, TypeScript, Tailwind CSS, GSAP, OpenAI, astronomy-engine, Leaflet, AWS (Cognito, DynamoDB, Lambda, API Gateway, SAM), Vercel

## What I learned
- Keep randomness and AI separate: fairness is a product feature
- Server-side token checks and user-owned data partitions are the foundation for adding payments later

<!-- ===== SOURCE NOTES (not rendered) =====

Source: https://github.com/tingchungcheng/C-arot (README, docs/phase-2-aws.md, infra/README.md, architecture.txt)

-->
