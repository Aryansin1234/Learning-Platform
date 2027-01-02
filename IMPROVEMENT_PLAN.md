# Systems Notebook Improvement Plan

## Goal

Turn the notebook into a practical system-design learning environment: learn,
predict, experiment, explain, and revisit. Ship useful increments that also make
clear, honest LinkedIn demonstrations.

## Constraints

- Preserve account-free, offline-first learning and existing reading controls.
- Reuse React, MDX, the current local store, and the established visual style.
- Keep existing notes, bookmarks, topic completion, and drill mastery compatible.
- Do not present self-reported mastery as proven skill or certification.
- Keep AI and cloud sync optional; never expose provider secrets in the browser.
- Label simulated metrics and assumptions rather than implying real benchmarks.

## Phase 1: Retention and Portable Progress

### P1.1 Scheduled Reviews (REQ-001)

- [x] T001 [Plan:P1.1] Add deterministic review scheduling in src/lib/review.js.
- [x] T002 [Plan:P1.1] Add schedule storage in src/lib/store.js without replacing existing drill verdicts.
- [x] T003 [Plan:P1.1] Add a due-review filter, counts, and next-review feedback in src/pages/Drill.jsx.
- [x] T004 [Plan:P1.1] Validate scheduling, legacy progress, deck stability, keyboard grading, and mobile layout.

Acceptance: new cards and legacy unscheduled cards are eligible for review;
"again" schedules a short retry; successful reviews expand their interval;
grading does not change the active deck midway through a session; due cards can
be reviewed without discarding the existing All/To review/Mastered modes.

### P1.2 Progress Backup (REQ-002)

- [x] T005 [Plan:P1.2] Add versioned, validated JSON export/import in src/lib/backup.js.
- [x] T006 [Plan:P1.2] Expose backup and restore through the existing offline menu.
- [x] T007 [Plan:P1.2] Validate round trips, invalid files, storage failures, and restoration feedback.

Acceptance: export includes notes, saved topics, completion, drill verdicts, and
review schedules; restore requires explicit confirmation, rejects malformed
files, and updates the current session. Reading preferences remain unchanged.
Version-2 exports also include study goals and challenge history. Version-1
restores preserve these newer fields rather than deleting them.

## Phase 2: Break the System

### P2.1 One Complete Failure Challenge (REQ-003)

- [x] T008 [Plan:P2.1] Build one constrained URL-shortener/cache-failure scenario using existing widget conventions.
- [x] T009 [Plan:P2.1] Add prediction, mitigation choices, deterministic outcomes, and a reasoning rubric.
- [x] T010 [Plan:P2.1] Save attempts locally and export a concise incident report.
- [x] T011 [Plan:P2.1] Connect the challenge to its topic and learning path; verify desktop/mobile and reset/replay behavior.

Acceptance: learners can trigger a failure, predict a bottleneck, choose a
mitigation, inspect the outcome, and explain trade-offs. Assumptions and
illustrative metrics are visible. No unconstrained architecture editor yet.

## Phase 3: Guided Practice

### P3.1 Personalised Daily Learning (REQ-004, REQ-005)

- [x] T012 [Plan:P3.1] Collect optional role, experience, target date, and time budget locally in src/pages/Today.jsx; validate goals in src/lib/study.js.
- [x] T013 [Plan:P3.1] Generate a budget-aware plan in src/lib/study.js and bounded review sessions in src/pages/Drill.jsx.
- [x] T014 [Plan:P3.1] Add a dashboard in src/pages/Today.jsx separating completed reading, self-reported card grades, and model-based challenge predictions.

Acceptance: a learner sees a realistic next activity and reviews due; changing
goals regenerates recommendations without deleting progress. Avoid unsupported
"interview readiness" scores.

### P3.2 Mock Interviews and Comparison Workbench (REQ-006, REQ-007)

- [ ] T015 [Plan:P3.2] Add timed requirements/estimates/architecture/trade-offs interview stages with pause and resume.
- [ ] T016 [Plan:P3.2] Provide explicit rubrics, model reasoning, and private notes.
- [ ] T017 [Plan:P3.2] Add workload-specific technology comparisons linked to relevant topics.

Acceptance: interviews work without AI; timers are accessible and optional;
comparisons document assumptions and avoid claiming a universal best choice.

## UI Polish Before More Features

Mock interviews are deferred. The following UI work takes priority before
expanding the feature set. These items are recommendations, not shipped features.

### Delivered: One-Time Startup

- The startup gate runs before the body is painted and records the first successful visit in browser storage.
- Reloads, navigation, and later sessions skip the loader; existing session flags migrate without replaying it.
- The redesigned screen uses the existing brand mark, a restrained drafting grid, clearer typography, and a quiet loading line.
- No fictional loading messages, font-readiness wait, or frame-dependent startup delay remain. Reduced motion removes the minimum hold and exit animation.

### Recommended UI Order

1. Mobile navigation: expose Today, Library, Drill, and Challenges directly instead of requiring the topic drawer for primary navigation. Keep desktop navigation unchanged initially.
2. Library filtering: add difficulty, saved, and completion filters to domain topic lists, with a clear reset and result count. Keep existing summaries and tags.
3. Shared page headers: standardize heading size, spacing, summaries, progress labels, and primary-action placement across Today, Drill, Challenges, paths, and domains.
4. In-place loading and recovery: use compact skeleton rows for review/topic data, consistent empty states, and clear retry actions. Never reintroduce a full-page loader for routine data loading.
5. Topic action access: make completion, question practice, saved state, and notes easier to reach after scrolling, especially on mobile, without stacking multiple fixed toolbars.
6. Search refinement: add domain and difficulty facets to topic search while retaining the existing command palette and question/section results.

Acceptance: primary mobile destinations are discoverable; filters are reversible;
long titles fit; focused controls work with a keyboard; data loading does not
block the whole page; existing reading preferences and offline behavior remain
intact. Validate each increment on desktop and mobile before proceeding.

## Phase 4: Credibility and Launch

### P4.1 Content Quality and Product Reliability (REQ-008, REQ-009)

- [ ] T018 [Plan:P4.1] Extend CONTENT_GUIDE.md with references, prerequisites, difficulty, and last-reviewed metadata.
- [ ] T019 [Plan:P4.1] Add automated content/link checks and core learning-flow regression coverage.
- [ ] T020 [Plan:P4.1] Audit keyboard access, contrast, reduced motion, mobile diagrams, and offline production reloads.
- [ ] T021 [Plan:P4.1] Add a lightweight feedback route; observe real learner sessions before expanding scope.

Acceptance: referenced content is traceable; claims and counts are checked;
critical routes and persisted progress survive reloads; known limitations are
documented. Analytics, if introduced, are privacy-respecting and disclosed.

### P4.2 Shareable Artifacts and Social Preview (REQ-010)

- [ ] T022 [Plan:P4.2] Add a branded bitmap social-preview asset and Open Graph metadata to index.html.
- [ ] T023 [Plan:P4.2] Add honest completion/challenge summary exports without private notes by default.
- [ ] T024 [Plan:P4.2] Record a 30-45 second demonstration of one real interaction and publish a problem-first LinkedIn post.

Acceptance: the public URL has a verified preview; exported artifacts contain no
private data by default; the post distinguishes shipped features from roadmap
ideas and makes no unsupported outcome claims. Topic-level previews require
separate consideration because current routing uses URL fragments.

## Phase 5: Larger Optional Features

### P5.1 Architecture Playground, AI, and Sync (REQ-011, REQ-012)

- [ ] T025 [Plan:P5.1] Expand validated challenge templates into a constrained architecture playground.
- [ ] T026 [Plan:P5.1] Prototype an optional content-grounded tutor with citations, rubrics, uncertainty, and explicit data disclosure.
- [ ] T027 [Plan:P5.1] Design optional cross-device sync with authentication, conflict handling, export, and deletion.

Acceptance: core learning still works offline without accounts; AI calls go
through a protected backend with rate/cost limits; sync has an explicit conflict
policy. These features are deferred until the earlier learning flows are useful.

## Requirement Mapping

| Requirement | Capability | Plan Item | Evidence |
| --- | --- | --- | --- |
| REQ-001 | Spaced repetition | P1.1 | Review scheduler, store, drill, focused checks |
| REQ-002 | Portable progress | P1.2 | Backup parser, offline menu, round-trip checks |
| REQ-003 | Failure challenges | P2.1 | Scenario, outcomes, incident report |
| REQ-004 | Personalised plans | P3.1 | Local goals and daily recommendations |
| REQ-005 | Learning dashboard | P3.1 | Separate reading/review/assessment metrics |
| REQ-006 | Mock interviews | P3.2 | Staged interview and rubrics |
| REQ-007 | Contextual comparisons | P3.2 | Workload-specific comparisons |
| REQ-008 | Content credibility | P4.1 | Metadata and references |
| REQ-009 | Reliability and feedback | P4.1 | Automated checks, accessibility/offline evidence |
| REQ-010 | Shareability and launch | P4.2 | Social preview, exports, demonstration |
| REQ-011 | Architecture playground | P5.1 | Constrained editor and scenarios |
| REQ-012 | Optional AI and cloud sync | P5.1 | Protected tutor and explicit sync policy |

## Current Delivery Notes

- Phase 1 implemented using ts-fsrs, separate review-date storage, and versioned JSON backups.
- All 44 focused Node tests pass, covering one-time startup, storage migration/fallback, reduced motion, daily planning, bounded reviews, backups, and challenge outcomes.
- Browser checks passed for stable grading, reload persistence, future-review exclusion, keyboard retry, malformed import, cancel, confirmed restore, and exported JSON content.
- Desktop/mobile checks covered 1440px, 375px, and 320px widths; mobile filters use a two-column grid.
- The integrated browser did not emit a download event; export was verified by inspecting the generated JSON Blob. Download completion was not automated.
- Dependency installation reported six audit findings (two low, four moderate); remediation is outside this increment.
- Production build passed with existing large-chunk and ineffective dynamic-import warnings.
- Production offline check passed: an uncached network probe failed while the service-worker-backed app reloaded and persisted a graded review.
- Phase 2 implemented at /#/challenges/url-cache-outage with adjustable traffic, three mitigations, a prediction gate, explicit assumptions, private reasoning, 20 local attempts, replay/reset/removal, and Markdown reports.
- Challenge browser checks passed for prediction/reasoning gates, all mitigations, high-load rejection counts, persistence after reload, replay/reset, exported report content, and topic/path navigation. Pointer injection and the complete keyboard flow were verified.
- Challenge layout checks and screenshots covered desktop and 320px/375px mobile widths, including the outcome table. The outage action is available in the simulator header.
- The browser must be foregrounded for reliable startup/animation checks; initial backgrounded boot waits and pointer stability checks were inconclusive, then passed after foregrounding and moving the action into the header.
- Version-2 backups now include study goals and validated challenge history; older version-1 restores preserve these newer fields. Individual incident reports remain available.
- Challenge production offline check passed: an uncached network probe failed while the cached challenge reloaded and completed prediction and admission-control mitigation.
- P3.1 implemented at /#/today: six target roles, three experience levels, 10-120 minute budgets, optional dates, curated reading blocks, due reviews, flagged topics, and recent challenge attempts.
- Today browser checks passed for goal changes without deleting progress, persistence after reload, bounded review sessions, native Enter grading, reactive backup restore, and legacy-data preservation.
- Today layouts fit 1440px, 1280px, 375px, and 320px viewports with no navigation overlap or horizontal overflow. The first daily action is visible within a 375px mobile viewport.
- Reading time and deadline pacing are explicitly estimates. No interview-readiness score or automated reasoning grade is introduced.
- Today production offline check passed: an uncached network probe failed while the cached app saved a goal, generated a 10-minute plan, and exported a version-2 backup.
- Unavailable review data is distinguished from an empty review list; recovery reloads the page because rejected content-module imports are cached.
- One-time startup browser checks passed: fresh visit visible, successful completion recorded, returning loader hidden before the app bundle runs, reload bypass, and navigation without replay. Desktop dark and mobile light screenshots were checked; reduced-motion animation was verified disabled.
- UI polish is prioritized next; mock interviews remain deferred and their tasks stay unchecked.
- Run focused behavior checks after each change, then a production build.
- Verify changed controls in desktop/mobile browsers before marking their tasks complete.
- Keep incomplete phases unchecked; do not treat this roadmap as a completed release.