<!--
  CASE STUDY: Shiba Watch Tracker (Life RPG)
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->


> A tiny RPG on your wrist: real-life goals become quests for a pixel Shiba buddy on iPhone and Apple Watch.

## Overview
Shiba Watch Tracker (working title *Life RPG*) turns the habits you actually care about into a game. You pick up to five daily goals, and Mochi the Shiba levels up as you complete them, with quick logging and feedback right on the Apple Watch.

## The problem
Most habit apps tell you what to do (exercise, read, drink water) and feel like a to-do list. I wanted the opposite: *you* choose the goals, and finishing them should feel fun.

## My role
- Product design, architecture and build, working with my AI agent team (openMausbot) on the watch app and game engine

## What I built
- **Your goals, your game:** counter goals (glasses of water) and timer goals (60 min of guitar), chosen from a list or custom
- **RPG identity:** your goal mix generates a playful title, in English and Chinese, like "Well-Hydrated Scholar Gunslinger"
- **Progression:** XP and levels, growth stats (Power, Endurance, Focus, Cardio, Explore), daily claim streaks and a quest calendar
- **Watch-first feedback:** Apple-style arc rings, a unique animation for each quest, and haptics on completion
- **Shared game engine:** a Swift package for models, XP, titles and (deferred) battles, with unit tests, used by both apps

## Tech stack
Swift, SwiftUI, watchOS, iOS, Swift Package Manager, XcodeGen, WatchConnectivity

## What I learned
- Scope down to the core loop first: monsters and boss battles were deferred until the basic habit loop feels good
- On a watch, one glance and one tap is the whole UX budget

<!-- ===== SOURCE NOTES (not rendered) =====

Source: https://github.com/tingchungcheng/ios-watchos-tracker (README, life-rpg-watchos-architecture.md, product-roadmap-and-monetization.md) + showcase_landing/shiba-watch-tracker screenshots.

-->
