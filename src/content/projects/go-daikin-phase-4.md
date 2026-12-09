<!--
  CASE STUDY: Go Daikin app (2025 - 2027)
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> Phase 4 of GO Daikin: a full app redesign, 500+ commits across nine repos, and an LLM-maintained knowledge graph that kept it all traceable.

## Overview

Phase 4 is the redesign of GO Daikin, Daikin Malaysia's smart air-conditioner app. I worked on this project from September 2025 to December 2026: new navigation, new unit control, offline support, widgets, and hundreds of fixes from QA, affiliates and code review.

![Home · Unit control with AI Mode · Weekly energy usage](go-daikin-p4-1.webp) ![](go-daikin-p4-2.webp) ![](go-daikin-p4-3.webp)

## The problem

The work spread across nine separate repos on a branch that was rebased more than once, so commit hashes kept changing. Commits didn't carry Jira keys, and the existing docs were Word files that went stale quickly.

Simple questions became hard to answer: _What changed this week? Is that ticket really fixed? Which screens does this fix touch?_

## The new DEBUG and DEVELOP idea from LLM wiki concept

Instead of asking an AI to dig through git and Jira from scratch every time, I had it **maintain a wiki**: a persistent, linked knowledge base in Obsidian that gets richer with every release.

I set it up with my own agent team (openMausbot). The agents read, cross-check and write; I review.

## Building the knowledge graph

The vault mirrors the app itself:

- **One hub per bottom-nav tab:** Home, Favourite Devices, All Devices, Schedule, Go Clean, Profile, App Settings, plus Authentication
- **A child note per feature:** what it does, the packages and files behind it, and how it changed
- **A Resolved Issues note per tab:** every fixed ticket, with the commit that fixed it
- **A Phase 4 index:** links everything together

Each hub maps one-to-one to a tab in the app, so the docs read like walking through the product.

![Favourite Devices · Schedule · Home-screen widgets](02-Fav.webp) ![](02-Schedule.webp) ![](02-Widget.webp)

Links are deliberate. Early on, the notes cross-linked everything with "Related" sections, and the graph turned into noise. We cut those, keeping only links where one note genuinely depends on another, so the graph now shows the real structure of the app. Hubs are blue and Resolved Issues are red, so problem areas stand out at a glance.

![The Phase 4 knowledge graph in Obsidian: hubs in blue, resolved-issue notes in red](01-feature-map.webp)

## How the LLM keeps it honest

Every update follows the same loop:

1. **Ingest:** read new commits across all nine repos (by author date, since rebases rewrite commit dates), Jira and the existing docs
2. **Match:** tie each Jira ticket to a commit and label it _Confirmed_, _Inferred_ or _No commit identified_
3. **Count with rules:** only real, Done tickets count; epics, container tasks and removed tickets are kept separately
4. **Check connections:** flag anything that doesn't add up
5. **Write safely:** back up the vault before each edit, keep git and Jira read-only, and redact secrets

The fourth step turned out to be the most valuable. The agent caught a test commit still on the branch, debug logging left in a feature, one commit partly undoing another, and Jira tickets sitting in the wrong status, or "done" with no matching code. These are things a human reviewer easily misses across nine repos.

## What it unlocked

- **213 resolved issues** documented across 8 areas, each traceable to its fix
- **75 linked notes** with about 830 connections between them
- **Code review in a day:** 56 review commits grouped by theme (security, data integrity, robustness) into one hardening note
- **Reusable output:** release changelogs, my monthly department deck and an AGENTS.md onboarding guide for the team, all generated from the same wiki

## What I shipped in Phase 4

- **Offline mode:** an offline banner, offline auto-login, cached units and Bluetooth control without internet
- **Home-screen widgets** for Android and iOS, with quick power control and offline status
- **Sign-in:** SSO in an in-app browser sheet, iOS passkey, and a stale-session fix
- **Pairing:** saved Wi-Fi passwords, more reliable network scanning, and reuse of existing groups
- **Security hardening:** encrypted storage for offline data and Wi-Fi credentials, locked-down WebViews, and no logs in release builds
- **Go Clean service booking, daily rewards and the redesigned energy usage graph**

## Tech stack

React Native, Redux, Redux-Saga, MQTT, Bluetooth, AWS, Obsidian, LLM agents (openMausbot)

## What I learned

- **Docs that maintain themselves actually stay current.** The wiki grew release by release instead of rotting.
- **Fewer, truer links make a better graph.** Structure is a signal, not decoration.
- **AI is best as a cross-checker,** catching the gaps between git, Jira and memory, while I keep the final say.
- **And the most important thing, the developer's game is changing!**

<!-- ===== SOURCE NOTES (not rendered) =====

Sources: openMausbot memory (Dev-03 Intern: Obsidian docs; Dev-04 PM: commit tracking), Obsidian vault Documentation/Phase 4 (Phase 4.md, Code Review Hardening.md, Resolved Issues notes).
Stats: 419 commits / 384 fixes by 19 Nov 2026 + 104 commits 19 Nov - 2 Dec; 213 resolved issues through 2.2.92.364 (Auth 12, Home 20, Fav 22, All Devices 95, Schedule 21, Go Clean 17, Profile 9, App Settings 17); 75 notes, ~829 wiki links.
Kept out on purpose: Jira keys, commit hashes, internal URLs, secrets, specific security findings.

-->
