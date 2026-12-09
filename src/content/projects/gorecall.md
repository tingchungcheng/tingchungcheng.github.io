<!--
  CASE STUDY: GoRecall (Meeting Transcription System)
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> Local-first meeting recorder that writes minutes and action items for you.

## Overview
GoRecall records or uploads meeting audio, transcribes it, works out who spoke when, and generates summaries, minutes and action items, all on your own machine.

## The problem
Taking meeting notes by hand is distracting, and cloud transcription tools aren't an option for confidential conversations.

## My role
- Solo project: ML pipeline, backend and web UI

## What I built
- **Transcription:** local speech-to-text with faster-whisper, including timestamps
- **Speaker diarization:** pyannote labels speakers, aligned to the transcript by time overlap
- **AI minutes:** Ollama generates an executive summary, minutes, action items and per-segment summaries
- **Exports and search:** auto-export to Markdown and PDF, with transcript chunks embedded in ChromaDB
- **Web UI:** upload or record, a live transcript view, a meeting archive and a timeline

## Tech stack
React, Vite, FastAPI, faster-whisper, pyannote, Ollama (Llama 3.2), ChromaDB, SQLite

## What I learned
- Combining two ML outputs (transcript and speakers) is mostly an alignment problem
- Local models make privacy a default rather than a setting

<!-- ===== SOURCE NOTES (not rendered) =====

Source: https://github.com/tingchungcheng/GoRecall

-->
