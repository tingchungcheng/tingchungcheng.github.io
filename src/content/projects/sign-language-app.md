<!--
  CASE STUDY: Sign Language Recognition Mobile App
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> On-device ASL fingerspelling app that turns hand signs into spoken words.

## Overview
A React Native app that reads American Sign Language letters (A–Z) from the phone camera in real time, builds them into words and speaks them aloud. Everything runs on the device, with no server.

## The problem
My dissertation proved sign recognition on a laptop with two signs. This project takes it to where it's useful: a phone, covering the full alphabet, with spoken output.

## My role
- Solo project: architecture, ML training and mobile app

## What I built
- **Hand tracking:** MediaPipe Hands on live Vision Camera frames, with an overlay that follows the hand
- **Letter classifier:** a CNN trained on ~2,500 ASL images, exported to TFLite and run on-device
- **Prediction smoothing:** majority vote over recent frames to keep letters stable
- **Word building:** add letters and spaces, then speak the word with text-to-speech
- **Clone-and-run:** pretrained models bundled in the repo, plus a WSL2 GPU training guide

## Tech stack
React Native, TypeScript, Expo dev client, Vision Camera, MediaPipe, TensorFlow / TFLite, Expo Speech

## What I learned
- Getting native ML into React Native is mostly build tooling: frame processors, config plugins, page-size fixes
- Smoothing predictions matters as much as raw model accuracy for real-time UX

## What's next
- iOS hand tracking (currently Android only)
- Automatic word detection from pauses, and support for digits and motion letters (J, Z)

<!-- ===== SOURCE NOTES (not rendered) =====

Source: https://github.com/tingchungcheng/signlanguage-recognition-app
Architecture plan image: sign-language-app/02-architecture-plan.webp (shown in carousel)

-->
