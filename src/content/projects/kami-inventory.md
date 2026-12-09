<!--
  CASE STUDY: KAMI Inventory Website
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> Received consult request from one of my friend who was running ramen shop, need idea for a real-time inventory and staff scheduling app for a ramen restaurant.

## Overview

A mobile-friendly web app demo where Kami Ramen - Alaska staff can check stock live, while admins update quantities and plan shifts.

## The problem

Stock levels for noodles, appetizers and drinks were tracked by hand, so staff couldn't see what was running low, and anyone could change the numbers.

## My role

- Solo developer: design, build and deployment

## What I built

- **Auth:** email sign-up and sign-in with Firebase Authentication
- **Role-based access:** staff view only, admins adjust stock; enforced in Firestore security rules
- **Live inventory:** real-time sync across devices, auto-seeded categories, step-by-step adjust flow
- **Admin tools:** promote users to admin, and a weekly shift scheduler with colour-coded shifts
- **Deployment:** containerised for Google Cloud Run, also deployable to Firebase Hosting

## Tech stack

React, Vite, React Router, Firebase (Auth, Firestore), Docker, Google Cloud Run

## What I learned

- Enforce permissions in the database rules, not just the UI
- Real-time listeners keep a shared team view consistent without extra backend code

<!-- ===== SOURCE NOTES (not rendered) =====

Source: https://github.com/tingchungcheng/Kami-Inventory

-->
