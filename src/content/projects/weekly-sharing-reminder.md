<!--
  CASE STUDY: Weekly Sharing Reminder Website
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> Serverless rotation for a team's weekly Wednesday sharing session.

## Overview

A small web app that shows who presents each Wednesday, lets the team rearrange or swap slots, and adds a reminder to each person's calendar.

## The problem

The team's sharing rotation lived in people's heads and chat threads, so turns were missed and swaps were hard to track.

## My role

- Solo developer: frontend, serverless backend and infrastructure

## What I built

- **Auto rotation:** the roster maps to upcoming Wednesdays automatically
- **Editing:** roster editor, drag-to-arrange mode and a two-slot swap tool
- **Calendar reminders:** one click to add to Google Calendar or Outlook/Teams, or download an `.ics`, the day before your turn
- **Auth:** Cognito sign-up and sign-in, with protected write endpoints
- **Backend:** Lambda functions behind an HTTP API, with DynamoDB storage, defined in AWS SAM

## Tech stack

JavaScript, HTML/CSS, AWS (Lambda, API Gateway, DynamoDB, Cognito, SAM, Amplify Hosting)

## What I learned

- Serverless keeps a small internal tool close to zero cost
- CORS and preflight need deliberate setup once an API accepts writes

<!-- ===== SOURCE NOTES (not rendered) =====

Source: https://github.com/tingchungcheng/weeklySharingReminder

-->
