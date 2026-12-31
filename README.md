<div align="center">

<img src="public/icons/icon-512.png" alt="Systems Notebook" width="96" />

# Systems Notebook

**The system design notebook you can actually play with.**

System design, HLD, LLD, AI and agentic systems, delivery and interview prep, with diagrams you can zoom, requests you can step through and questions you can drill. Works offline.

[![Live site](https://img.shields.io/badge/open-live_site-6366f1?style=for-the-badge)](https://aryansin1234.github.io/systems-notebook/)
&nbsp;
[![Install as app](https://img.shields.io/badge/PWA-installable_%26_offline-10b981?style=for-the-badge)](#install-it-as-an-app)

![Modules](https://img.shields.io/badge/modules-16-0ea5e9?style=flat-square)
![Topics](https://img.shields.io/badge/topics-210-8b5cf6?style=flat-square)
![Interview questions](https://img.shields.io/badge/interview_questions-1%2C734-f59e0b?style=flat-square)
![Diagrams](https://img.shields.io/badge/diagrams-700-ec4899?style=flat-square)
![Walkthroughs](https://img.shields.io/badge/walkthroughs-219-14b8a6?style=flat-square)
![Learning paths](https://img.shields.io/badge/learning_paths-14-ef4444?style=flat-square)
![Simulators](https://img.shields.io/badge/simulators-10-64748b?style=flat-square)

</div>

---

## At a glance

| 16 | 210 | 1,734 | 700 | 219 | 14 | 10 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **modules** | **topics** | **interview Q&As** | **Mermaid diagrams** | **playable walkthroughs** | **learning paths** | **live simulators** |

Every topic gives you the same kit: a clear explanation, diagrams, a request walkthrough you can play hop by hop, comparison tables, key numbers and the follow-up questions interviewers actually ask.

## How the notebook is organised

```mermaid
flowchart LR
    F[Foundations] --> CS[CS Fundamentals]
    CS --> T[Traffic & Edge]
    T --> D[Data & Storage]
    D --> C[Communication]
    C --> FE[Frontend & Mobile]
    C --> A[Architecture & Ops]
    A --> DL[Delivery]
    A --> S[Security]
    F --> L[Low-Level Design]
    D --> H[HLD Case Studies]
    A --> H
    D --> ML[Data & ML Platforms]
    ML --> AI[AI & LLM Foundations]
    AI --> AG[Agentic AI Systems]
    AG --> FDE[Forward Deployed Eng.]
    H --> IP[Interview Prep]
    L --> IP
    FDE --> IP
```

## The 16 modules

| # | Module | Topics | Q&As | What you learn |
| :-: | --- | :-: | :-: | --- |
| 01 | Foundations | 13 | 100 | Scale, failure, consistency and agreement |
| 02 | CS Fundamentals for Systems | 7 | 57 | Processes, memory, I/O, TCP/QUIC, Linux performance |
| 03 | Traffic & Edge | 12 | 91 | Getting a request to the right server, fast and safely |
| 04 | Data & Storage | 18 | 142 | Replication, sharding, indexing, caching |
| 05 | Communication | 12 | 94 | Sync calls, async messaging, live connections |
| 06 | Frontend & Mobile Systems | 6 | 45 | Rendering, web performance, state, micro-frontends, mobile |
| 07 | Architecture & Operations | 18 | 131 | Service shape, safe shipping, observability |
| 08 | Deployment & Delivery | 11 | 96 | Pipelines, GitOps, progressive rollouts, zero downtime |
| 09 | Security | 10 | 79 | Identity, permissions, data in motion and at rest |
| 10 | Low-Level Design | 12 | 89 | Classes, interfaces and patterns that bend, not break |
| 11 | HLD Case Studies | 31 | 278 | End-to-end designs of real systems |
| 12 | Data & ML Platforms | 7 | 51 | Pipelines, streaming, feature stores, GPU infra, recommenders |
| 13 | AI & LLM Foundations | 15 | 134 | Embeddings, RAG, evals, serving, guardrails |
| 14 | Agentic AI Systems | 22 | 201 | Tools, memory, multi-agent, evals, cost and scale |
| 15 | Forward Deployed Engineering | 12 | 105 | Discovery, messy data, enterprise integration, AI rollouts |
| 16 | Interview Prep | 4 | 41 | How big tech runs design rounds and what they ask |
| | **Total** | **210** | **1,734** | |

## Pick a path

Not sure where to start? Follow one of the 14 curated learning paths:

<details>
<summary><b>Show all 14 paths</b></summary>

<br />

| Path | Good for |
| --- | --- |
| Interview sprint | A fast pass before a system design round |
| Big tech interview loop | Preparing for the full loop |
| Distributed systems, properly | Consensus, replication and the theory behind it |
| Under the hood: OS & networks | The machinery under every service |
| Low-level design track | Object-oriented design rounds |
| Frontend system design | Client-side architecture interviews |
| Cloud & DevOps engineer | Infra, pipelines and operations |
| Ship with zero downtime | Rollouts, migrations and safe releases |
| Security essentials | Auth, secrets and data protection |
| Data & ML platform engineer | Pipelines, streaming and training infra |
| AI engineer: LLM apps | Building products on top of LLMs |
| Agentic AI in production | Reliable, secure, observable agents |
| Optimizing agents at scale | Latency, tokens, caching and routing |
| Forward deployed engineer | Shipping inside customer environments |

</details>

## Play with it

Ten live simulators let you poke at the concepts instead of just reading about them:

| Simulator | Try this |
| --- | --- |
| Load balancer | Compare round robin, least connections and more under load |
| Consistent hash ring | Add or remove nodes and watch keys move |
| Token bucket | Tune rate and burst, then fire requests |
| CAP explorer | Partition the network and pick your trade-off |
| Cache eviction | Race LRU, LFU and FIFO on the same access pattern |
| Sharding | See how shard keys spread (or skew) data |
| Quorum calculator | Pick N, R and W and check consistency |
| Vector clocks | Trace causality across replicas |
| Availability calculator | Turn nines into real downtime |
| Estimation calculator | Back-of-the-envelope QPS, storage and bandwidth |

Then open the **Drill**: a flashcard deck built from all 1,734 interview questions. Answer as you would in the room, reveal, grade yourself, and come back to the ones you missed.

## Features

<details open>
<summary><b>Learning</b></summary>

- Live, theme-aware Mermaid diagrams with zoom, full screen and SVG download
- Playable walkthroughs that animate a request hop by hop
- Flashcard drill across every module, with mastery tracking
- Progress tracking, saved topics and private notes, stored only in your browser

</details>

<details>
<summary><b>Reading comfort</b></summary>

- 11 fonts including OpenDyslexic
- Adjustable size and spacing, focus mode and a reading ruler
- Light and dark themes

</details>

<details>
<summary><b>Power-user shortcuts</b></summary>

| Shortcut | Does |
| --- | --- |
| <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> + <kbd>K</kbd> | Command palette: topics, questions, settings and actions |
| <kbd>.</kbd> or right-click | Radial quick-settings dial |

</details>

<details>
<summary><b>Offline and mobile</b></summary>

- Installable PWA that works fully offline
- Respects iPhone notch and home-indicator safe areas

</details>

## Install it as an app

| Device | How |
| --- | --- |
| iPhone / iPad | Open the site in Safari, tap **Share**, then **Add to Home Screen** |
| Android | Open it in Chrome and tap **Install app** |
| Desktop | Use the install icon in the address bar (Chrome, Edge), or the **Offline** button in the top bar |

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

Requires Node 20.19 or newer.

## Add or edit a topic

Each topic is one MDX file in `src/content/<domain>/<slug>.mdx` and shows up automatically, along with its questions in the Drill.

```text
src/content/
└── data-storage/
    └── consistent-hashing.mdx   ->  /#/data-storage/consistent-hashing
```

See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) for the frontmatter, the components you can use (`Callout`, `QA`, `Compare`, `ProsCons`, `KeyNumbers`, `Walkthrough`, Mermaid) and MDX pitfalls.

## Deployment

Every push to `main` builds the site and publishes it to **GitHub Pages** through `.github/workflows/deploy.yml` (Settings > Pages > Source: **GitHub Actions**). The workflow can also be run manually from the Actions tab.

<details>
<summary><b>Manual deploy to the gh-pages branch</b></summary>

```bash
npm run deploy
```

This builds locally and force-pushes `dist/` to the `gh-pages` branch (see `scripts/deploy.sh`).
One-time setup: **Settings > Pages > Source: Deploy from a branch**, branch **gh-pages**, folder **/ (root)**.

</details>

## Tech

![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61dafb)
![Vite](https://img.shields.io/badge/Vite_8-646cff?style=flat-square&logo=vite&logoColor=white)
![MDX](https://img.shields.io/badge/MDX-1b1f24?style=flat-square&logo=mdx&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-ca4245?style=flat-square&logo=reactrouter&logoColor=white)
![Mermaid](https://img.shields.io/badge/Mermaid-ff3670?style=flat-square&logo=mermaid&logoColor=white)
![Workbox](https://img.shields.io/badge/PWA_%2F_Workbox-5a0fc8?style=flat-square&logo=pwa&logoColor=white)

Hash routes mean it runs on any static host.

<div align="center">
<br />
<sub>Built for people who would rather understand a system than memorise it.</sub>
</div>
