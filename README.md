<div align="center">

<img src="public/icons/icon-512.png" alt="Systems Notebook" width="96" />

# Systems Notebook

**Learn systems by tracing requests, testing ideas, and revisiting what you learn.**

A free, local-first workspace for system design, HLD, LLD, AI, and agentic systems.
Read, experiment, practise interview questions, and build a daily study plan.
No account required. Install it as an app and keep learning offline.

[![Live site](https://img.shields.io/badge/open-systems_notebook-ef5a2f?style=for-the-badge)](https://aryansin1234.github.io/systems-notebook/)
&nbsp;
[![Install as app](https://img.shields.io/badge/PWA-installable_%26_offline-10b981?style=for-the-badge)](#offline-and-installation)

![Modules](https://img.shields.io/badge/modules-16-0ea5e9?style=flat-square)
![Topics](https://img.shields.io/badge/topics-210-8b5cf6?style=flat-square)
![Interview questions](https://img.shields.io/badge/interview_questions-1%2C734-f59e0b?style=flat-square)
![Diagrams](https://img.shields.io/badge/diagrams-700-ec4899?style=flat-square)
![Walkthroughs](https://img.shields.io/badge/walkthroughs-219-14b8a6?style=flat-square)
![Learning paths](https://img.shields.io/badge/learning_paths-14-ef4444?style=flat-square)
![Simulators](https://img.shields.io/badge/simulators-10-64748b?style=flat-square)

</div>

---

## Start Here

| Your Goal | Where to Go |
| --- | --- |
| Decide what to study today | [Today](https://aryansin1234.github.io/systems-notebook/#/today): goals, time budgets, and explainable recommendations |
| Prepare for an interview | [Interview sprint](https://aryansin1234.github.io/systems-notebook/#/path/interview-sprint): a curated sequence across domains |
| Practise recall | [Drill](https://aryansin1234.github.io/systems-notebook/#/drill): interview questions with scheduled reviews |
| Understand a concept | [Library](https://aryansin1234.github.io/systems-notebook/#/foundations): explanations, diagrams, walkthroughs, and examples |
| Explore AI systems | [AI engineer path](https://aryansin1234.github.io/systems-notebook/#/path/ai-engineer): models, retrieval, evaluation, and serving |

## At a Glance

| 16 | 210 | 1,734 | 700 | 219 | 14 | 10 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **modules** | **topics** | **interview Q&As** | **Mermaid diagrams** | **playable walkthroughs** | **learning paths** | **live simulators** |

Topics bring together explanations, interactive diagrams, request walkthroughs,
comparison tables, key numbers, and interview questions. The library spans
foundations through production architecture, AI systems, and interview preparation.

## What You Can Do

| Experience | What Is Included |
| --- | --- |
| **Plan** | Target role, experience, optional date, daily budget, foundation checks, and a session-summary modal |
| **Understand** | Theme-aware Mermaid diagrams with zoom, fullscreen, and SVG export; playable request walkthroughs |
| **Experiment** | Ten simulators covering load balancing, caching, sharding, consistency, capacity, and rate limiting |
| **Remember** | FSRS spaced repetition, bounded due-review sessions, topic completion, saved reading, and private notes |
| **Read Comfortably** | Custom reading settings, eleven fonts including OpenDyslexic, focus mode, reading ruler, and light/dark themes |
| **Keep Your Work** | Installable offline PWA and validated JSON backup/restore for learning data |

## How the notebook is organised

<details>
<summary><b>Explore the learning map</b></summary>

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

</details>

## The 16 modules

<details>
<summary><b>See every module and its content counts</b></summary>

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

</details>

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

Choose **Due & new** to review scheduled cards and introduce unscheduled ones.
FSRS schedules the next review after each grade, starting with short learning
steps and progressing to longer intervals. Existing grades remain compatible;
cards without a schedule are eligible for their first scheduled review. Mastery
is self-reported, not an assessment or certification.

## A Plan That Explains Its Choices

Open **Today** to set a target role, experience level, daily time budget, and
optional target date. Your plan uses existing learning paths and scheduled
reviews, with reading blocks that fit the time available. Review activities open
bounded, scheduled-only drill sessions.

Saving a goal opens **Your next learning session**. Reopen it anytime with
**View study plan** to inspect the learning focus, activity sequence, time
allocation, and target-date pacing. Start an activity directly from the summary
or return to the desk and adjust the goal.

The dashboard separates completed reading, self-reported card grades, and
scheduled reviews. It also shows topics marked for review and saved reading.
Changing goals preserves existing progress.

The goal editor includes an optional two-question foundation check for each
target role. Missed answers can suggest a foundation review without changing
reading completion. Correct answers do not establish proficiency, and unanswered
questions make no claim about your knowledge. Answers are included in backups.

The session summary shows a learning focus, an outcome for each block, and
**Why this topic?** with the foundations accounted for. Eligible alternatives can
replace a recommendation for the current desk session, with a reset option.
Replacements keep the time budget and do not change saved goals or progress.

Reading time and target-date pacing are estimates, not a readiness score. Goals
and progress stay in your browser, work offline, and are included in backups.
Recommendations use curated path rules and listed prerequisites, not a complete
assessment of your knowledge. Short blocks are starting points, not promises to
finish or master a topic.

<details>
<summary><b>About topic-level practice</b></summary>

A cache-outage exercise is linked from the URL-shortener case study. It compares
mitigations using explicit teaching assumptions and supports saved attempts and
Markdown incident reports. This is one topic exercise, not a full challenge
library or a production benchmark. It is not a primary navigation section.

</details>

## Keep Your Progress

Open the **Offline** menu and choose **Export backup** to download a JSON file
containing notes, saved topics, topic completion, drill grades, review dates,
study goals, and challenge history. Keep this file private because it includes
your notes and challenge reasoning.

Choose **Import backup** to validate a file, inspect its summary, and explicitly
confirm replacement of current learning data. Export first if you want to keep
the current data. Reading preferences are not changed. Backups must be smaller
than 5 MB; no account or cloud service is required.

New exports use version 2. Older version-1 backups remain supported and preserve
current study goals and challenge history because those files do not contain them.

## Reading and Navigation

Today uses custom dropdowns and a styled date picker, with keyboard selection,
Escape dismissal, and focus return. The session-first desk keeps reading
activities prominent and supporting progress compact on desktop and mobile.

Reading preferences include font, size, spacing, line length, focus mode, and a
reading ruler. Core learning does not require an AI service or a sign-in.

| Shortcut | Does |
| --- | --- |
| <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> + <kbd>K</kbd> | Command palette: topics, questions, settings and actions |
| <kbd>.</kbd> or right-click | Radial quick-settings dial |

## Offline and Installation

Allow the first online visit to finish downloading the offline copy, then check
the **Offline** menu before disconnecting. The PWA stores the app and learning
content for later use and respects mobile safe areas.

| Device | How |
| --- | --- |
| iPhone / iPad | Open the site in Safari, tap **Share**, then **Add to Home Screen** |
| Android | Open it in Chrome and tap **Install app** |
| Desktop | Use the install icon in the address bar (Chrome, Edge), or the **Offline** button in the top bar |

The branded startup screen appears only on the first successful visit in a
browser profile. Reloads and later visits skip it. Clearing site data resets that
state. Reduced-motion preferences are respected; when storage is blocked, the
loader is skipped rather than repeated.

## Privacy and Limits

- Goals, notes, saved topics, completion, and review history are stored in your browser, not synchronised to a server.
- Export a backup before clearing site data or moving devices. JSON backups and incident reports can contain private notes and reasoning.
- Recommendations are rule-based and use curated paths plus listed prerequisites. They are not a complete assessment or a guarantee of the best topic for every learner.
- Foundation checks and card grades do not certify proficiency. Reading and pacing times are estimates; short blocks do not promise topic mastery.
- Simulator outcomes use teaching assumptions, not measured production benchmarks.

## Run Locally

Requires **Node.js 20.19+** and npm. Node.js 22 is used in deployment CI.

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # planner, scheduling, backup, startup, and scenario regressions
npm run build     # production build in dist/
npm run preview   # serve the build
```

The app uses hash routes, so refreshes and deep links work on static hosts without
a server-side routing fallback. Production output is written to the `dist/` directory.

## Improvement Roadmap

See [IMPROVEMENT_PLAN.md](IMPROVEMENT_PLAN.md) for the phased roadmap, acceptance
criteria, and delivery checklist. The shipped platform includes Today, explainable
study plans, scheduled reviews, backups, and the redesigned one-time startup.
Further UI polish, mock interviews, workload comparisons, optional AI, and cloud
sync are roadmap items rather than promises of current functionality. Mock
interviews remain deferred.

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

React 19, Vite 8, MDX, React Router, Mermaid, Workbox/PWA, and ts-fsrs power the
learning experience. Radix UI provides custom select/popover behavior, and React
DayPicker provides the goal calendar. Today is route-loaded to keep its controls
out of the initial reading bundle.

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
