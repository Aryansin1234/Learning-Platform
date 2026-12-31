# Systems Notebook

An interactive, offline-first notebook for **system design, AI and agentic systems, HLD, LLD, deployment and interview prep**.
Every topic comes with diagrams, a step-by-step request walkthrough you can play, comparison tables and the follow-up questions interviewers actually ask.

**Live site:** https://aryansin1234.github.io/Learning-Platform/

## What is inside

185 topics across 13 domains:

| Domain | Topics |
| --- | --- |
| Foundations | 13 |
| Traffic & Edge | 11 |
| Data & Storage | 18 |
| Communication | 12 |
| Architecture & Operations | 17 |
| Deployment & Delivery | 11 |
| Security | 8 |
| Low-Level Design | 11 |
| HLD Case Studies | 31 |
| AI & LLM Foundations | 15 |
| Agentic AI Systems | 22 |
| Forward Deployed Engineering | 12 |
| Interview Prep | 4 |

Plus 11 learning paths (interview sprint, AI engineer, agentic AI in production, zero-downtime delivery, forward deployed engineer and more), a flashcard drill built from every interview question, and live simulators (load balancer, hash ring, token bucket, CAP, cache eviction, sharding).

## Features

- Live, theme-aware Mermaid diagrams with zoom, full screen and SVG download
- Playable walkthroughs that animate a request hop by hop
- Command palette (Cmd/Ctrl + K) for topics, questions, settings and actions
- Reading settings: 11 fonts including OpenDyslexic, size, spacing, focus mode, reading ruler
- A radial quick-settings dial (right-click, or press `.`)
- Progress tracking, saved topics and private notes, stored only in your browser
- Installable PWA that works fully offline, with iPhone notch and home-indicator safe areas

## Install it as an app

- **iPhone / iPad:** open the site in Safari, tap Share, then **Add to Home Screen**.
- **Android:** open it in Chrome and tap **Install app**.
- **Desktop:** use the install icon in the address bar (Chrome, Edge), or the "Offline" button in the top bar.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

Requires Node 20.19 or newer.

## Add or edit a topic

Each topic is one MDX file in `src/content/<domain>/<slug>.mdx` and appears automatically.
See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) for the frontmatter, the components you can use (`Callout`, `QA`, `Compare`, `ProsCons`, `KeyNumbers`, `Walkthrough`, Mermaid) and MDX pitfalls.

## Deployment

Every push to `main` builds the site and publishes it to **GitHub Pages** through `.github/workflows/deploy.yml` (Settings > Pages > Source: **GitHub Actions**).

Alternatives included in the repo:


```bash
npm run deploy
```

This builds locally and force-pushes `dist/` to the `gh-pages` branch (see `scripts/deploy.sh`).
One-time setup: **Settings > Pages > Source: Deploy from a branch**, branch **gh-pages**, folder **/ (root)**.

A GitHub Actions workflow (`.github/workflows/deploy.yml`) is also included and can be run manually from the Actions tab.

## Tech

React 19, Vite 8, MDX, React Router (hash routes, so it works on any static host), Mermaid, vite-plugin-pwa (Workbox).
