<!--
  CASE STUDY: DocsToData (RAG Chat)
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> AI agent for chatting with business PDFs and turning them into projects and tasks.

## Overview

DocsToData reads quotations, purchase orders, invoices and project requests, answers questions with page citations, and turns documents into reports, project cards and tasks. It runs on local Ollama models by default, with OpenAI as an option.

## The problem

Business documents hold the information teams need, but finding it, comparing quotes and turning requests into tracked work is slow and manual.

## My role

- Solo project: architecture, RAG pipeline, backend, frontend and deployment

## What I built

- **RAG pipeline:** PyMuPDF and Tesseract OCR parsing, multiple chunking strategies, hybrid search (FAISS + BM25 with reciprocal rank fusion) and reranking
- **Tool routing:** a LangGraph workflow picks the right tool per message (`#summarize`, `#compare`, `#plan`, `#task`)
- **Workspace:** document library with auto-extracted reports, plus a project and task board
- **Evaluation:** saved test questions scored on retrieval, answer quality, speed and pass rate
- **Teach mode:** shows each step of ingestion (read, tokenise, chunk, embed, save)
- **Deployment:** local, Docker, Google Cloud Run, or AWS (Lambda, API Gateway, S3, DynamoDB, Cognito via SAM, Amplify Hosting)

## Tech stack

Python, FastAPI, LangGraph, FAISS, BM25, Ollama, OpenAI, Bedrock, PyMuPDF, Tesseract, vanilla JS, Docker, GCP, AWS

## What I learned

- Hybrid retrieval beats pure vector search on documents full of codes, prices and IDs
- Building evaluation early makes RAG changes measurable instead of guesswork
- Running local-first by default keeps sensitive documents private

<!-- ===== SOURCE NOTES (not rendered) =====

Source: https://github.com/tingchungcheng/DocsToData

-->
