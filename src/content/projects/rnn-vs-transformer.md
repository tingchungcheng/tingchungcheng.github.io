<!--
  CASE STUDY: RNN vs Transformer Visualization Tool
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> Interactive side-by-side look at how an RNN and a Transformer read the same sentence.

## Overview
An educational tool: type a sentence, and two small language models (an LSTM and a Transformer) process it in parallel while the browser shows what happens inside each.

## The problem
The difference between recurrence and attention is usually explained with static diagrams, which makes it hard to build real intuition.

## My role
- Solo project: model training, backend API and interactive frontend

## What I built
- **Two models:** a tiny LSTM and a tiny Transformer, both trained on WikiText-2 for next-token prediction
- **Shared tokenisation:** a BERT tokenizer, so both models see identical tokens
- **Split-screen visuals:** an animated RNN hidden-state walkthrough next to a Transformer attention heatmap
- **Predictions and probes:** top-5 next-token predictions and structure probes for each model
- **Bilingual UI:** English and Simplified Chinese

## Tech stack
React, Vite, FastAPI, PyTorch, Hugging Face Tokenizers

## Outcome
- The Transformer reached lower validation perplexity (~2,009 vs ~2,419 for the LSTM) after 15 epochs at a similar size

## What I learned
- Small models are enough to make big ideas visible
- Visualisations need clear caveats so people don't read them as ground truth

<!-- ===== SOURCE NOTES (not rendered) =====

Source: https://github.com/tingchungcheng/RNNandTransformerVisualTool

-->
