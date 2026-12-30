import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Release Engineering at Big Tech`,summary:`How large engineering organisations ship safely and often: trunk-based development, short-lived branches, release trains, monorepo vs polyrepo, code review and merge queues, continuous deployment at scale, staged rollouts across regions and cells, change freezes, versioning and release notes.`,level:`Intermediate`,tags:[`release engineering`,`trunk-based development`,`release train`,`monorepo`,`merge queue`,`continuous deployment`,`cells`,`change freeze`,`SemVer`,`CalVer`],order:7};function r(e){let n={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Release engineering`}),` is the discipline of turning thousands of commits from thousands of engineers into safe, repeatable releases. The common pattern at large companies: everyone integrates into `,t.jsx(n.strong,{children:`trunk`}),` with `,t.jsx(n.strong,{children:`short-lived branches`}),`, a `,t.jsx(n.strong,{children:`merge queue`}),` keeps trunk green, builds are `,t.jsx(n.strong,{children:`hermetic and reproducible`}),`, and the same artifact is promoted through `,t.jsx(n.strong,{children:`staged rollouts`}),` across rings, cells and regions with automated health gates. Where continuous deployment is not possible (mobile apps, on-prem products), `,t.jsx(n.strong,{children:`release trains`}),` ship on a fixed schedule. `,t.jsx(n.strong,{children:`Versioning`}),` (SemVer or CalVer), `,t.jsx(n.strong,{children:`release notes`}),` and `,t.jsx(n.strong,{children:`change freezes`}),` tie it together.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Release engineering`}),`: the practices, tools and policies that take source code to running production software: branching, building, testing, packaging, versioning, deploying and rolling back.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trunk-based development (TBD)`}),`: all engineers integrate into a single main branch at least daily, using short-lived feature branches or direct commits, with unfinished work hidden behind flags.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Release train`}),`: releases leave on a fixed schedule (weekly, every two weeks, every six weeks). Whatever is ready boards the train; whatever is not waits for the next one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Merge queue`}),`: an automated system that tests changes in the order they will land on trunk, so trunk stays green even when hundreds of changes merge per hour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuous delivery`}),` means every change on trunk `,t.jsx(n.strong,{children:`can`}),` be released; `,t.jsx(n.strong,{children:`continuous deployment`}),` means every change that passes the pipeline `,t.jsx(n.strong,{children:`is`}),` released automatically.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The mechanics of pipelines are in `,t.jsx(n.a,{href:`#/delivery/ci-cd-pipelines`,children:`CI/CD Pipelines`}),`; this topic focuses on how organisations structure the flow of changes at scale.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integration cost grows with branch age.`}),` A branch that lives for a month accumulates conflicts and semantic drift. Merging small changes often is cheaper in total.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small batches are safer.`}),` A deploy containing one change is easy to diagnose and roll back; a deploy containing 400 changes is a forensic exercise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Velocity and stability are not opposites.`}),` Research popularised by the DORA programme and the book `,t.jsx(n.em,{children:`Accelerate`}),` found that high-performing teams deploy more often `,t.jsx(n.strong,{children:`and`}),` have lower change failure rates and faster recovery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`At scale, process is the product.`}),` With thousands of engineers, any manual step becomes a queue. Release engineering automates the path so it scales.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`branching-strategies`,children:`Branching strategies`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Good for`}),t.jsx(n.th,{children:`Problems`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trunk-based`}),t.jsx(n.td,{children:`Everyone merges to main daily, flags hide unfinished work`}),t.jsx(n.td,{children:`Services, web apps, continuous deployment`}),t.jsx(n.td,{children:`Needs strong CI, flags and review discipline`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GitHub flow`}),t.jsx(n.td,{children:`Short feature branches, PR, merge to main, deploy`}),t.jsx(n.td,{children:`Most product teams`}),t.jsx(n.td,{children:`Branches drift if reviews are slow`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Release branches off trunk`}),t.jsxs(n.td,{children:[`Cut `,t.jsx(n.code,{children:`release/2026.12`}),` from trunk, cherry-pick fixes only`]}),t.jsx(n.td,{children:`Mobile apps, release trains, on-prem`}),t.jsx(n.td,{children:`Cherry-pick bookkeeping`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GitFlow`}),t.jsx(n.td,{children:`Long-lived develop, release and hotfix branches`}),t.jsx(n.td,{children:`Infrequent, versioned releases`}),t.jsx(n.td,{children:`Merge overhead, slow integration`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Long-lived feature branches`}),t.jsx(n.td,{children:`Big features developed in isolation for weeks`}),t.jsx(n.td,{children:`Rarely justified`}),t.jsx(n.td,{children:`Merge hell, late integration bugs`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Large companies overwhelmingly use `,t.jsx(n.strong,{children:`trunk-based development`}),` with release branches cut from trunk when they need a stabilisation window. Fixes land on trunk first and are `,t.jsx(n.strong,{children:`cherry-picked`}),` to the release branch, never the other way around, so no fix is lost.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Trunk-based development with a release branch cut for a train
gitGraph
  commit id: "a1"
  commit id: "a2"
  branch feature-x
  commit id: "fx1"
  checkout main
  merge feature-x
  commit id: "a3"
  branch release-48
  checkout main
  commit id: "a4"
  commit id: "fix"
  checkout release-48
  cherry-pick id: "fix"
  checkout main
  commit id: "a5"
`})}),`
`,t.jsx(n.h2,{id:`monorepo-vs-polyrepo`,children:`Monorepo vs polyrepo`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`monorepo`}),` holds many projects in one repository; a `,t.jsx(n.strong,{children:`polyrepo`}),` setup gives each service or library its own repository.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` has publicly described its very large monorepo and its in-house version control system, `,t.jsx(n.strong,{children:`Piper`}),`, and its build system `,t.jsx(n.strong,{children:`Blaze`}),`, open-sourced in a form as `,t.jsx(n.strong,{children:`Bazel`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meta`}),` has described a large monorepo using a customised Mercurial lineage and later its own source control system, `,t.jsx(n.strong,{children:`Sapling`}),`, open-sourced.`]}),`
`,t.jsx(n.li,{children:`Many companies (for example those built around many independent microservices) use polyrepos with shared libraries published as versioned packages.`}),`
`]}),`
`,t.jsx(i,{items:[{title:`Monorepo`,tagline:`One repo, many projects`,points:[`Atomic cross-project changes and refactors`,`One version of each dependency, no diamond conflicts`,`Code search and ownership in one place`,`Needs build tooling that scales: Bazel, Buck2, Pants, Nx, Turborepo`]},{title:`Polyrepo`,tagline:`One repo per service or library`,points:[`Clear ownership and independent release cadence`,`Simple, standard Git tooling`,`Cross-repo changes need coordinated PRs and version bumps`,`Dependency drift between services`]}]}),`
`,t.jsxs(n.p,{children:[`The key enabler of a monorepo at scale is a `,t.jsx(n.strong,{children:`build system with a dependency graph`}),`, so CI builds and tests only what a change affects, with remote caching and remote execution. Without it, every commit rebuilds the world.`]}),`
`,t.jsx(n.h2,{id:`code-review-and-merge-queues`,children:`Code review and merge queues`}),`
`,t.jsx(n.h3,{id:`code-review`,children:`Code review`}),`
`,t.jsx(n.p,{children:`At large companies every change is typically reviewed before it lands. Common practices:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small changes`}),`: reviewers can understand 200 lines; they skim 2,000. Stacked diffs (a chain of small dependent changes) let engineers keep moving while early ones are reviewed. Tools such as Phabricator historically, Sapling and Graphite support stacking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Code owners`}),`: an `,t.jsx(n.code,{children:`OWNERS`}),` or `,t.jsx(n.code,{children:`CODEOWNERS`}),` file requires approval from the team responsible for the code being changed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Readability or style approval`}),`: some organisations require approval from someone certified in the language's conventions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated checks first`}),`: linters, formatters, type checks and static analysis run before a human looks.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`merge-queues`,children:`Merge queues`}),`
`,t.jsxs(n.p,{children:[`The problem: change A passes CI against trunk at time T, change B also passes against trunk at time T. Merged together, they break trunk (a `,t.jsx(n.strong,{children:`semantic conflict`}),`). With hundreds of merges per hour, trunk would be red most of the time.`]}),`
`,t.jsxs(n.p,{children:[`A merge queue solves it by testing each change `,t.jsx(n.strong,{children:`against the state trunk will be in when it lands`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Merge queue speculatively tests changes on top of those ahead of them
sequenceDiagram
  autonumber
  participant Dev as Developers
  participant Q as Merge queue
  participant CI as CI runners
  participant T as Trunk
  Dev->>Q: enqueue A, B, C
  Q->>CI: test main + A
  Q->>CI: test main + A + B
  Q->>CI: test main + A + B + C
  CI-->>Q: main+A pass
  Q->>T: fast-forward A
  CI-->>Q: main+A+B fail
  Q->>Dev: eject B with failure
  Q->>CI: retest main + A + C
  CI-->>Q: pass
  Q->>T: fast-forward C
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Speculative batching`}),` tests several queued changes in parallel, each on top of the ones ahead, so throughput is not limited by serial CI time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bisection`}),` on failure finds which change in a batch is guilty.`]}),`
`,t.jsxs(n.li,{children:[`Examples: GitHub merge queue, GitLab merge trains, Mergify, Aviator, Bors, and Uber's publicly described `,t.jsx(n.strong,{children:`SubmitQueue`}),`, which predicts which changes are likely to conflict.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`build-and-artifact-principles`,children:`Build and artifact principles`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build once, deploy many`}),`: the artifact (container image, binary, app bundle) built from a commit is the exact one promoted to every environment. Rebuilding per environment invites drift.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hermetic, reproducible builds`}),`: pinned dependencies and toolchains so the same commit produces the same output.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Immutable, signed artifacts`}),` with provenance (see `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`Supply Chain Security`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Everything is versioned`}),`: code, config, infrastructure and database migrations.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`continuous-deployment-at-scale`,children:`Continuous deployment at scale`}),`
`,t.jsx(n.p,{children:`Publicly described patterns, framed generally:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook / Meta`}),` has written about moving its web tier from a weekly push with daily updates to a quasi-continuous push system, with changes going first to employees, then to a small percentage of production, then everywhere, several times a day.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon`}),` has described deploying very frequently, with each service owning its own pipeline, and rolling out in waves: one box, one availability zone, one region, then more regions, with automatic rollback on alarms (Amazon Builders' Library).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` has described release processes where binaries are built from a known trunk revision, canaried, then rolled out progressively, often on a regular cadence per service, with configuration changes subject to the same caution.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Etsy`}),` was an early, well-known public example of deploying many times per day with tooling (Deployinator) and feature flags.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Common themes rather than company-specific details:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small, frequent changes`}),` behind feature flags.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated pipeline`}),` from merge to production with no manual steps for the normal path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Staged exposure`}),`: employees first, then canary, then waves.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated rollback`}),` on health signals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ownership`}),`: the team that writes the code owns its deployment and on-call.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`staged-rollouts-across-regions-and-cells`,children:`Staged rollouts across regions and cells`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`cell`}),` is an independent, full copy of a service stack serving a subset of customers. Cells limit blast radius: a bad deploy to one cell affects only its customers. Rollouts move through cells and regions in `,t.jsx(n.strong,{children:`waves`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Wave-based rollout across cells and regions
flowchart TB
  subgraph W0["Wave 0"]
    C0["Internal cell"]
  end
  subgraph W1["Wave 1"]
    C1["Canary cell, region A"]
  end
  subgraph W2["Wave 2"]
    C2["All cells, region A"]
  end
  subgraph W3["Wave 3"]
    C3["Region B, C"]
  end
  subgraph W4["Wave 4"]
    C4["Remaining regions"]
  end
  W0 -->|"bake + alarms clean"| W1
  W1 -->|"bake + alarms clean"| W2
  W2 -->|"bake + alarms clean"| W3
  W3 -->|"bake + alarms clean"| W4
`})}),`
`,t.jsx(n.p,{children:`Rules that commonly appear:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never deploy to all cells or regions at once`}),`, including for config.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grow wave size`}),` geometrically: 1 cell, then a few, then a region, then many regions.`]}),`
`,t.jsx(n.li,{children:t.jsx(n.strong,{children:`Do not deploy to failover pairs together.`})}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bake times`}),` between waves, with automatic halt if alarms fire anywhere already deployed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Respect local time`}),`: avoid deploying to a region during its peak hours, or at night when its on-call is thin.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global stop button`}),`: one command halts every pipeline during an incident.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The in-cluster mechanics of each wave are covered in `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`Progressive Delivery`}),`.`]}),`
`,t.jsx(l,{title:`One change from commit to every region`,height:400,nodes:[{id:`dev`,label:`Engineer`,sub:`small change + flag`,x:8,y:18,kind:`user`},{id:`mq`,label:`Merge queue`,sub:`speculative CI`,x:36,y:18,kind:`queue`},{id:`build`,label:`Build`,sub:`hermetic, signed`,x:66,y:18,kind:`worker`},{id:`reg`,label:`Artifact registry`,sub:`image 2026.12.31-3`,x:92,y:18,kind:`db`},{id:`dog`,label:`Wave 0`,sub:`employees cell`,x:18,y:80,kind:`service`},{id:`can`,label:`Wave 1`,sub:`canary cell`,x:50,y:80,kind:`service`},{id:`all`,label:`Waves 2-4`,sub:`regions in order`,x:84,y:80,kind:`service`}],steps:[{from:`dev`,to:`mq`,label:`approved PR enqueued`,detail:`The change is about 150 lines, reviewed by a code owner, with the new behaviour behind a release flag that is off.`},{from:`mq`,to:`mq`,label:`test on top of 3 changes ahead`,tone:`ok`,detail:`The queue runs CI for trunk plus everything ahead of this change, so it lands only if trunk will still be green afterwards.`},{from:`mq`,to:`build`,label:`land on trunk, build`,detail:`Only targets affected by the change are rebuilt, using a remote build cache. The artifact is signed with provenance.`},{from:`build`,to:`reg`,label:`push immutable artifact`,detail:`This exact artifact will be deployed everywhere. Nothing is rebuilt per environment.`},{from:`reg`,to:`dog`,label:`deploy to employees`,detail:`Employees use the new build first. Crash rates, error rates and internal bug reports are watched during a bake period.`},{from:`reg`,to:`can`,label:`deploy to one production cell`,tone:`ok`,detail:`A small share of real customers. Automated canary analysis passes and alarms stay quiet through the bake time.`},{from:`reg`,to:`all`,label:`waves across regions`,detail:`Region by region, never two failover partners together, with growing bake times and an automatic halt on any alarm.`},{from:`dev`,to:`dev`,label:`later: flip the flag`,tone:`ok`,detail:`The code is now everywhere but dark. The feature itself is released separately, by flag, to 1% of users and up.`}]}),`
`,t.jsx(n.h2,{id:`release-trains`,children:`Release trains`}),`
`,t.jsxs(n.p,{children:[`Not everything can be deployed continuously. Mobile apps go through app store review, desktop apps need user downloads, on-prem software ships to customers, and some platforms coordinate many teams. `,t.jsx(n.strong,{children:`Release trains`}),` handle this:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fixed schedule`}),`: the train leaves on time. A feature that is not ready waits; it never delays the train.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Branch cut`}),`: on cut day, a release branch is created from trunk. Only fixes (cherry-picked from trunk) go into it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stabilisation`}),`: QA, beta channels and dogfooding run on the branch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ship`}),`: staged rollout to users.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Well-known public examples: `,t.jsx(n.strong,{children:`Chrome`}),` uses a fixed major release cadence (publicly announced as a four-week cycle) with Canary, Dev, Beta and Stable channels; `,t.jsx(n.strong,{children:`Firefox`}),` has a similar channel model; many mobile apps ship weekly or bi-weekly trains (see `,t.jsx(n.a,{href:`#/delivery/mobile-client-releases`,children:`Mobile and Client App Releases`}),`).`]}),`
`,t.jsx(n.h2,{id:`change-freezes`,children:`Change freezes`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`change freeze`}),` pauses non-essential production changes during high-risk periods: major sales events, end of year holidays, fiscal close, large launches.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Why`}),`: change is a major source of incidents, and during peak events the cost of an incident and the difficulty of staffing are both higher.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`How`}),`: pipelines enforce the freeze (deploy blocked unless the change has an approved exception), rather than relying on email.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exceptions`}),`: security fixes and incident remediations usually go through an expedited approval path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Risks`}),`: changes pile up and the first deploy after a freeze is large and risky. Mitigations include a gradual thaw and keeping trunk deployable to staging during the freeze.`]}),`
`,t.jsxs(n.li,{children:[`Error budget policies (see `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs and Error Budgets`}),`) can act as `,t.jsx(n.strong,{children:`automatic freezes`}),`: when a service has exhausted its budget, feature releases stop until reliability improves.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`versioning-and-release-notes`,children:`Versioning and release notes`}),`
`,t.jsx(n.h3,{id:`semver`,children:`SemVer`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Semantic Versioning`}),` uses `,t.jsx(n.code,{children:`MAJOR.MINOR.PATCH`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MAJOR`}),`: incompatible API changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MINOR`}),`: backward-compatible new functionality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PATCH`}),`: backward-compatible bug fixes.`]}),`
`,t.jsxs(n.li,{children:[`Pre-release and build metadata: `,t.jsx(n.code,{children:`2.0.0-rc.1`}),`, `,t.jsx(n.code,{children:`1.4.2+build.77`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`SemVer is a `,t.jsx(n.strong,{children:`contract`}),` for consumers: libraries, SDKs, public APIs, CLIs. Dependency managers rely on it for ranges such as `,t.jsx(n.code,{children:`^1.4.0`}),`.`]}),`
`,t.jsx(n.h3,{id:`calver`,children:`CalVer`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Calendar Versioning`}),` encodes the release date: `,t.jsx(n.code,{children:`2026.12`}),`, `,t.jsx(n.code,{children:`24.04`}),` (Ubuntu style, year and month), `,t.jsx(n.code,{children:`2026.12.31.3`}),`. It suits products where the release date matters more than compatibility signals: operating systems, applications, release trains, internal services.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Scheme`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Communicates`}),t.jsx(n.th,{children:`Typical users`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SemVer`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`3.2.1`})}),t.jsx(n.td,{children:`Compatibility`}),t.jsx(n.td,{children:`Libraries, SDKs, public APIs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CalVer`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`2026.12.1`})}),t.jsx(n.td,{children:`Age and cadence`}),t.jsx(n.td,{children:`OS releases, apps, trains`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Build number`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`4812`})}),t.jsx(n.td,{children:`Monotonic order`}),t.jsx(n.td,{children:`Mobile build codes, internal artifacts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Commit SHA`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`a1b2c3d`})}),t.jsx(n.td,{children:`Exact source`}),t.jsx(n.td,{children:`Container tags for services`})]})]})]}),`
`,t.jsx(n.p,{children:`Many services combine them: a CalVer or build number for humans, plus the commit SHA in image tags and labels for traceability.`}),`
`,t.jsx(n.h3,{id:`release-notes-and-changelogs`,children:`Release notes and changelogs`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Generate a draft automatically from `,t.jsx(n.strong,{children:`conventional commit messages`}),` (`,t.jsx(n.code,{children:`feat:`}),`, `,t.jsx(n.code,{children:`fix:`}),`, `,t.jsx(n.code,{children:`feat!:`}),` for breaking) or PR labels. Tools such as semantic-release and release-please can bump versions and write changelogs.`]}),`
`,t.jsxs(n.li,{children:[`Edit for `,t.jsx(n.strong,{children:`audience`}),`: customers want behaviour changes and migration steps; operators want config and compatibility notes; engineers want links to PRs.`]}),`
`,t.jsxs(n.li,{children:[`Always call out `,t.jsx(n.strong,{children:`breaking changes`}),`, `,t.jsx(n.strong,{children:`deprecations`}),` with timelines, and `,t.jsx(n.strong,{children:`security fixes`}),`.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`Daily`,label:`Minimum integration frequency in trunk-based development`},{value:`under 1 day`,label:`Typical target lifetime for a feature branch`},{value:`4 weeks`,label:`Publicly announced Chrome major release cycle`},{value:`1 week`,label:`Common mobile app release train cadence`},{value:`1, few, many`,label:`Wave sizing: one cell, a few cells, then regions`}]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` has written publicly about its monorepo, the Piper version control system and Blaze, whose open-source form is `,t.jsx(n.strong,{children:`Bazel`}),`, and the SRE books describe release engineering as a dedicated discipline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meta`}),` has described moving from weekly to continuous web pushes with employee-first exposure, and open-sourced `,t.jsx(n.strong,{children:`Sapling`}),` and the `,t.jsx(n.strong,{children:`Buck2`}),` build system.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon`}),` has described pipelines with one-box, availability zone and region waves and automatic rollback in the Amazon Builders' Library.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),` has published research on `,t.jsx(n.strong,{children:`SubmitQueue`}),` for keeping its monorepo trunk green at high commit volume.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chrome`}),` and `,t.jsx(n.strong,{children:`Firefox`}),` use public release channels and fixed train cadences.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Trunk-based development minimises merge pain and integration bugs`,`Merge queues keep trunk always green at high commit rates`,`Build once, deploy many removes environment drift`,`Wave and cell rollouts cap blast radius of any single change`,`Release trains give predictable dates for client software`],cons:[`Requires heavy investment in CI, build caching and tooling`,`Feature flags become mandatory and create flag debt`,`Monorepos need specialised build and source control tooling at scale`,`Wave rollouts with bake times make global rollout take hours or days`,`Freezes concentrate risk into the post-freeze release`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trunk-based plus continuous deployment`}),` for services and web frontends owned by the deploying team.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Release trains`}),` for mobile, desktop, firmware, on-prem and anything with external review or download.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monorepo`}),` when many teams share code and need atomic cross-cutting changes, and you can invest in build tooling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Polyrepo`}),` when teams are truly independent and tooling investment must stay small.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SemVer`}),` for anything with external consumers; `,t.jsx(n.strong,{children:`CalVer`}),` or build numbers for products and internal services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid GitFlow-style long-lived branches`}),` unless you maintain several shipped versions in parallel.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Keep changes `,t.jsx(n.strong,{children:`small`}),`, reviews `,t.jsx(n.strong,{children:`fast`}),`, and branches `,t.jsx(n.strong,{children:`short-lived`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Protect trunk with a `,t.jsx(n.strong,{children:`merge queue`}),` and required checks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate deploy from release`}),` with flags.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fix on trunk, cherry-pick to release branches`}),`, never the reverse.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automate the normal path completely`}),`; reserve humans for exceptions.`]}),`
`,t.jsxs(n.li,{children:[`Roll out by `,t.jsx(n.strong,{children:`waves and cells`}),`, including config.`]}),`
`,t.jsxs(n.li,{children:[`Track `,t.jsx(n.strong,{children:`DORA metrics`}),`: deployment frequency, lead time for changes, change failure rate, and time to restore service.`]}),`
`,t.jsxs(n.li,{children:[`Make `,t.jsx(n.strong,{children:`rollback a single action`}),`, practised regularly.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Long-lived branches merged right before a deadline.`}),`
`,t.jsx(n.li,{children:`Rebuilding artifacts per environment, so production runs something never tested.`}),`
`,t.jsx(n.li,{children:`Trunk broken for hours because changes are tested in isolation, not in queue order.`}),`
`,t.jsx(n.li,{children:`Global config pushes that skip the staged rollout code gets.`}),`
`,t.jsx(n.li,{children:`Change freezes enforced by email, bypassed by accident.`}),`
`,t.jsx(n.li,{children:`Version numbers that lie: breaking changes shipped as minor versions.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Merge queues are mainstream`}),`: hosted Git platforms now offer built-in merge queues, bringing what used to be in-house big tech tooling to everyone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stacked diffs`}),` are spreading beyond the companies that pioneered them, through tools such as Graphite and Sapling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Supply chain provenance`}),`: SLSA levels, Sigstore signing and SBOMs are becoming standard release outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI-assisted review and release notes`}),`: teams use LLMs to summarise changes, draft release notes and pre-review PRs, with humans still approving.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform engineering`}),` packages release best practice into golden paths (see `,t.jsx(n.a,{href:`#/architecture-ops/platform-engineering`,children:`Platform Engineering`}),`).`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Release engineering at scale is like running a `,t.jsx(n.strong,{children:`busy railway`}),`. Trunk is the main line: trains must never collide, so the `,t.jsx(n.strong,{children:`merge queue`}),` is the signalling system that only lets a train onto the line when the track ahead is clear. `,t.jsx(n.strong,{children:`Release trains`}),` leave on timetable, full or not. `,t.jsx(n.strong,{children:`Cells and regions`}),` are separate branch lines, so a derailment on one does not stop the whole network. New rolling stock runs on a quiet branch line first (canary wave) before entering the busiest routes. And on the biggest holiday weekends, the railway freezes maintenance work, because that is when a breakdown hurts most.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why do large companies prefer trunk-based development over long-lived feature branches?`,children:t.jsxs(n.p,{children:[`Integration cost grows faster than linearly with branch age: conflicts multiply, and `,t.jsx(n.strong,{children:`semantic`}),` conflicts (code that merges cleanly but breaks) are found late. Trunk-based development forces integration at least daily, so problems are small and found early. Combined with feature flags, unfinished work can be merged dark. It also enables continuous deployment, since trunk is always the release candidate. The prerequisites are fast CI, a merge queue or equivalent, good test coverage, flag tooling and fast code review.`]})}),`
`,t.jsx(c,{q:`What problem does a merge queue solve and how does it keep throughput high?`,children:t.jsxs(n.p,{children:[`Two changes can each pass CI against the current trunk yet break trunk when combined. Testing every change serially against the latest trunk is correct but too slow at hundreds of merges per hour. A merge queue tests each change `,t.jsx(n.strong,{children:`on top of the changes ahead of it`}),` in the queue, speculatively and in parallel, so the tested state equals the state that will exist after merge. On failure it ejects the guilty change (using bisection for batches) and retests the rest. Throughput comes from parallel speculative builds, batching, and affected-target-only builds.`]})}),`
`,t.jsx(c,{q:`Monorepo or polyrepo for a 2,000 engineer company?`,children:t.jsxs(n.p,{children:[`It depends on coupling and tooling budget. A `,t.jsx(n.strong,{children:`monorepo`}),` gives atomic cross-project changes, one dependency version, easy large-scale refactoring and unified code search, but needs a graph-aware build system (Bazel, Buck2, Pants), remote caching, scalable source control and ownership tooling. A `,t.jsx(n.strong,{children:`polyrepo`}),` gives simpler tooling and clear independence, but cross-repo changes become multi-step version bumps and dependency drift grows. Many companies of that size pick a monorepo per large product area, or a monorepo for shared libraries and frontends with polyrepos for truly independent services. The wrong answer is either one without the matching tooling.`]})}),`
`,t.jsx(c,{q:`How would you roll out a change to a service running in 30 regions with a cell-based architecture?`,children:t.jsx(n.p,{children:`Build one immutable artifact. Deploy to an internal cell first, then one canary cell in one region, then all cells in that region, then a few regions, then the rest in growing waves. Each wave runs in-cluster progressive delivery with automated analysis, has a bake time that grows with wave size, and halts automatically on any alarm in already-deployed locations. Never deploy to a region and its failover partner in the same wave, and avoid regions at local peak. Config changes follow the same path. Keep a global stop button and a one-action rollback, and make the change backward compatible so mixed versions across regions are safe for the hours or days the rollout takes.`})}),`
`,t.jsx(c,{q:`When would you use a release train instead of continuous deployment?`,children:t.jsx(n.p,{children:`When the software is not under your direct control after release: mobile apps with app store review, desktop apps, browser releases, firmware, on-prem enterprise software, or SDKs consumed by others. Also when many teams must coordinate a user-visible release. Trains give predictable dates, a stabilisation window on a release branch, and a clear rule that features never delay the train. Services behind your own load balancer usually do better with continuous deployment, though they may still use a cadence for coordination.`})}),`
`,t.jsx(c,{q:`What are the trade-offs of change freezes?`,children:t.jsx(n.p,{children:`Freezes reduce change-induced incidents during high-stakes periods, when incidents are costly and staffing is thin. But they let changes pile up, so the first release after a freeze is larger and riskier; they can slow security fixes; and they may hide that the release process itself is not trustworthy. Good practice: enforce freezes in the pipeline, have an expedited exception path for security and incident fixes, thaw gradually, and use error budget policies so freezes are triggered by reliability data rather than only by the calendar.`})}),`
`,t.jsx(c,{q:`SemVer or CalVer: how do you choose?`,children:t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`SemVer`}),` when consumers need to know whether an upgrade is safe: libraries, SDKs, APIs, CLIs and anything resolved by dependency managers. The version is a compatibility contract. Use `,t.jsx(n.strong,{children:`CalVer`}),` when the date or cadence is more meaningful than compatibility: operating systems, end-user apps, release trains, internal services that always move forward. For services, the commit SHA in the artifact tag is the real identity, with a human-friendly CalVer or build number on top. Whatever you pick, never ship a breaking change without signalling it.`]})}),`
`,t.jsx(c,{q:`What metrics would you use to evaluate a release process?`,children:t.jsxs(n.p,{children:[`The four `,t.jsx(n.strong,{children:`DORA metrics`}),`: deployment frequency, lead time for changes (commit to production), change failure rate (share of deploys causing incidents or rollbacks) and time to restore service. Add operational ones: merge queue wait time and trunk green percentage, CI duration and flakiness, rollback frequency and time to rollback, percentage of deploys fully automated, and time from incident to stopping all pipelines. Track them per team to find bottlenecks, not to rank people.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`At scale, release engineering is about `,t.jsx(n.strong,{children:`small changes integrated constantly`}),` and `,t.jsx(n.strong,{children:`one artifact promoted safely`}),`. Use `,t.jsx(n.strong,{children:`trunk-based development`}),` with flags, keep trunk green with a `,t.jsx(n.strong,{children:`merge queue`}),`, build hermetically `,t.jsx(n.strong,{children:`once`}),`, and roll out by `,t.jsx(n.strong,{children:`waves across cells and regions`}),` with bake times and automatic halts. Use `,t.jsx(n.strong,{children:`release trains`}),` where you cannot deploy continuously, enforce `,t.jsx(n.strong,{children:`freezes`}),` in tooling, and version honestly with `,t.jsx(n.strong,{children:`SemVer`}),` for contracts or `,t.jsx(n.strong,{children:`CalVer`}),` for cadence.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};