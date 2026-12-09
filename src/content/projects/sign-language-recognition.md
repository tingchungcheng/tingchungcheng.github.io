<!--
  CASE STUDY: Real-Time sign language recognition (static sign based)
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> Final-year dissertation, University of Nottingham Malaysia (2022–2023).

## Overview

A real-time app that recognises static ASL signs from a webcam, plus a benchmark of the SSD models in the TensorFlow 2 Detection Model Zoo.

## The problem

Open sign datasets mostly cover fingerspelled letters, which are slow to use in real conversation. Whole-word signs like **YES** and **NO** are more practical, but had no ready dataset. Besides, we would like to find out which model performs best in such use case.

## My role

- Solo project, supervised by Dr. Tissa Chandesa
- Research, dataset, training, evaluation and app

## What I built

- Custom word-level dataset, captured by webcam and labelled with labelImg
- Augmentation (rotation and mirroring): 15 → 120 images per sign
- Transfer learning on **7 SSD-family models** under identical settings
- Loss and mAP evaluation in TensorBoard
- Live webcam recognition

## Tech stack

Python, TensorFlow 2, Object Detection API, TensorBoard, labelImg

## Outcome

- **SSD MobileNet V2 FPNLite** and **EfficientDet D0** performed best (~0.70 mAP)
- Plain SSD MobileNet V2 performed poorly, even at 640×640
- Larger inputs improved accuracy at a steep training-time cost

## What I learned

- Data quality and quantity matter more than model choice
- ML tooling often needs patching to work together

<!-- ===== SOURCE NOTES (not rendered) =====

Source: 20198633_dissertation_report (1).pdf in this folder
("Exploring the Use of TensorFlow 2 Detection SSD Models for Real-Time sign language recognition (static sign based)", COMP3024, 2022-2023).

-->
