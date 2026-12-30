import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`CI/CD Pipelines`,summary:`How a commit becomes a running release: pipeline stages, immutable artifacts, build once deploy many, caching and parallelism, environment promotion, secrets in CI, DORA metrics, monorepos and flaky tests.`,level:`Core`,tags:[`CI/CD`,`continuous integration`,`continuous delivery`,`GitHub Actions`,`artifacts`,`build cache`,`DORA metrics`,`monorepo`,`flaky tests`,`OIDC`],order:1};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`CI/CD pipeline`}),` is an automated assembly line from commit to production. `,t.jsx(n.strong,{children:`CI`}),` proves every change builds and passes tests within minutes; `,t.jsx(n.strong,{children:`CD`}),` turns the result into one `,t.jsx(n.strong,{children:`immutable, signed artifact`}),` and promotes that same artifact through environments with automated checks and, where needed, approvals. Good pipelines are `,t.jsx(n.strong,{children:`fast`}),` (caching, parallelism, the right test mix), `,t.jsx(n.strong,{children:`trustworthy`}),` (no flaky tests, reproducible builds) and `,t.jsx(n.strong,{children:`safe`}),` (short-lived credentials, least privilege, gated promotion). Measure them with the `,t.jsx(n.strong,{children:`DORA`}),` metrics.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuous Integration (CI)`}),`: developers merge small changes into a shared main branch often (at least daily), and every change is automatically built and tested. The goal is that main is always in a working state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuous Delivery`}),`: every change that passes CI yields a `,t.jsx(n.strong,{children:`releasable artifact`}),`, and deploying it to production is a routine, low-risk, automated action that a human may trigger.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuous Deployment`}),`: the same, minus the human trigger: every green change goes to production automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pipeline`}),`: the ordered set of stages, jobs and gates that carries a change from commit to production. `,t.jsx(n.strong,{children:`Pipeline as code`}),` means this definition lives in the repo next to the application.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Artifact`}),`: the output of the build that gets deployed, such as a container image, a JAR, a binary or a static bundle, identified by an immutable digest.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The strategies that decide `,t.jsx(n.strong,{children:`how`}),` the new version replaces the old one (rolling, blue-green, canary) are covered in `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`Deployment Strategies`}),`. This page is about the pipeline that feeds them.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small batches are safer`}),`: a deploy containing one change is easy to reason about and easy to revert. A deploy containing three weeks of changes is a mystery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast feedback`}),`: a developer who learns about a broken test in 8 minutes fixes it while the context is fresh. After 2 hours they have moved on.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repeatability`}),`: humans running deploy scripts by hand make mistakes. A pipeline does the same thing every time and leaves an audit trail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security and compliance`}),`: the pipeline is the natural place to enforce scanning, signing, provenance and separation of duties (see `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`Supply Chain Security`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interview signal`}),`: system design answers that end with "and then we deploy it" lose points. Saying how changes reach production safely, and how you roll back, shows operational maturity.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-stages`,children:`The stages`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One commit flows through CI, produces one artifact, and CD promotes it
flowchart LR
  subgraph CI["CI · per commit or PR"]
    C([Commit]) --> L["Lint and typecheck"]
    L --> B["Build"]
    B --> UT["Unit tests"]
    B --> SC["Scan · SAST, deps, secrets"]
    UT --> IT["Integration tests"]
  end
  subgraph PKG["Package"]
    IT --> IMG[("Image by digest + SBOM + signature")]
    SC --> IMG
  end
  subgraph CD["CD · promotion"]
    IMG --> DEV["Dev"]
    DEV --> STG["Staging · E2E, smoke"]
    STG --> GATE{"Approval or auto"}
    GATE --> PROD["Prod · canary then full"]
  end
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Stage`}),t.jsx(n.th,{children:`What it does`}),t.jsx(n.th,{children:`Typical tools`}),t.jsx(n.th,{children:`Fails the build when`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lint and typecheck`}),t.jsx(n.td,{children:`Static style and type correctness`}),t.jsx(n.td,{children:`ESLint, ruff, golangci-lint, tsc`}),t.jsx(n.td,{children:`Any error`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Build`}),t.jsx(n.td,{children:`Compile, bundle, resolve dependencies from a lockfile`}),t.jsx(n.td,{children:`Gradle, Maven, Go, Bazel, esbuild`}),t.jsx(n.td,{children:`Compilation fails`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unit tests`}),t.jsx(n.td,{children:`Fast, isolated logic tests`}),t.jsx(n.td,{children:`JUnit, pytest, Jest, go test`}),t.jsx(n.td,{children:`Any failure, coverage drop if enforced`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Static and dependency scan`}),t.jsx(n.td,{children:`Known vulnerable packages, insecure code patterns, committed secrets`}),t.jsx(n.td,{children:`CodeQL, Semgrep, Trivy, Grype, gitleaks`}),t.jsx(n.td,{children:`Findings above an agreed severity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Integration tests`}),t.jsx(n.td,{children:`Real database, broker or neighbour via containers`}),t.jsx(n.td,{children:`Testcontainers, docker compose`}),t.jsx(n.td,{children:`Any failure`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Package`}),t.jsx(n.td,{children:`Build the image, generate SBOM, sign, push by digest`}),t.jsx(n.td,{children:`Docker BuildKit, ko, Jib, Syft, Cosign`}),t.jsx(n.td,{children:`Push or signing fails`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Deploy to environment`}),t.jsx(n.td,{children:`Apply manifests or update GitOps repo`}),t.jsx(n.td,{children:`Helm, Kustomize, Argo CD, Terraform`}),t.jsx(n.td,{children:`Rollout does not become healthy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Verify`}),t.jsx(n.td,{children:`Smoke tests, synthetic checks, metric analysis`}),t.jsx(n.td,{children:`k6, Playwright, Argo Rollouts analysis`}),t.jsx(n.td,{children:`Error rate or latency over threshold`})]})]})]}),`
`,t.jsx(n.h3,{id:`artifacts-and-immutability`,children:`Artifacts and immutability`}),`
`,t.jsxs(n.p,{children:[`An artifact must be `,t.jsx(n.strong,{children:`immutable`}),` and `,t.jsx(n.strong,{children:`addressable by content`}),`. For containers this means deploying by `,t.jsx(n.strong,{children:`digest`}),` (`,t.jsx(n.code,{children:`image@sha256:...`}),`), not by a mutable tag like `,t.jsx(n.code,{children:`latest`}),` or even `,t.jsx(n.code,{children:`v1.4.2`}),`, because tags can be moved to point at different bytes.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`The same digest that passed tests is the one that runs in production, so "it worked in staging" actually means something.`}),`
`,t.jsx(n.li,{children:`Rollback is trivial: point back at the previous digest, which is still in the registry.`}),`
`,t.jsxs(n.li,{children:[`Attach metadata to the artifact: the git SHA, build time, an `,t.jsx(n.strong,{children:`SBOM`}),` and a `,t.jsx(n.strong,{children:`provenance attestation`}),` (who built it, from what source, with which workflow). SLSA defines levels for this provenance.`]}),`
`,t.jsxs(n.li,{children:[`Make builds `,t.jsx(n.strong,{children:`reproducible`}),` where you can: pinned base images by digest, lockfiles, no network fetches of floating versions during the build.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`build-once-deploy-many`,children:`Build once, deploy many`}),`
`,t.jsxs(n.p,{children:[`Build the artifact `,t.jsx(n.strong,{children:`once`}),`, at the start of the pipeline, and promote it. Never rebuild for each environment.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Rebuilding per environment can pull different dependency versions, a different base image, or different compiler output. You end up testing one thing and shipping another.`}),`
`,t.jsxs(n.li,{children:[`Environment differences go in `,t.jsx(n.strong,{children:`configuration`}),`, injected at deploy time: environment variables, config maps, a config service, secrets from a secrets manager.`]}),`
`,t.jsxs(n.li,{children:[`Corollary: no environment names baked into the code (`,t.jsx(n.code,{children:`if env == "prod"`}),`) except via configuration, and no secrets in the image.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`caching-and-parallelism`,children:`Caching and parallelism`}),`
`,t.jsxs(n.p,{children:[`Pipeline speed is mostly about `,t.jsx(n.strong,{children:`not redoing work`}),` and `,t.jsx(n.strong,{children:`not waiting in line`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dependency caches`}),`: cache `,t.jsx(n.code,{children:`~/.m2`}),`, `,t.jsx(n.code,{children:`~/.gradle`}),`, `,t.jsx(n.code,{children:`node_modules`}),` store, Go module cache, keyed by a hash of the lockfile.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Docker layer caching`}),`: order the Dockerfile so rarely changing layers (base image, dependency install) come first and source code last. BuildKit can export and import cache to a registry or the CI cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remote build caches`}),`: Bazel, Gradle, Nx and Turborepo can share task outputs across machines keyed by input hashes, so a test that already ran on identical inputs is skipped.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallel jobs`}),`: lint, unit tests and scans do not depend on each other; run them at the same time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test sharding`}),`: split a large suite across N runners by historical timing so each shard takes about the same time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fail fast`}),`: put the cheapest, most likely to fail checks first.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`the-test-pyramid-in-ci`,children:`The test pyramid in CI`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Many fast tests at the bottom, few slow ones at the top
flowchart TB
  E2E["E2E and UI · few, slow, run on staging"]
  CT["Contract and integration · some, minutes"]
  U["Unit · many, milliseconds, every commit"]
  E2E --- CT
  CT --- U
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unit tests`}),` run on every commit and PR. Thousands of them should finish in a few minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integration and contract tests`}),` run on every PR against real dependencies in containers. Consumer-driven `,t.jsx(n.strong,{children:`contract tests`}),` (for example Pact) catch API breakage between services without a full environment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`End-to-end tests`}),` are slow and brittle. Keep a small set of critical journeys (sign up, checkout) and run them after deploying to staging, or nightly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post-deploy checks`}),` in production (smoke and synthetic tests) are the top of the pyramid and the only ones that test the real thing.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`environments-and-promotion`,children:`Environments and promotion`}),`
`,t.jsxs(n.p,{children:[`A common shape is `,t.jsx(n.strong,{children:`dev, staging, production`}),`, sometimes with a pre-production or a per-PR `,t.jsx(n.strong,{children:`preview environment`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Promotion`}),` moves the same artifact to the next environment once the current one passes its checks. Promotion is a pipeline event (a job, or a commit to a GitOps repo, see `,t.jsx(n.a,{href:`#/delivery/gitops`,children:`GitOps`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Staging parity`}),`: staging should run the same manifests, same infrastructure modules and similar data shapes as production. Differences are where surprises come from.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ephemeral preview environments`}),` per PR give reviewers a running version and let E2E tests run in isolation. They need automatic teardown or they become a cost leak.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Production is several environments`}),`: regions and cells are usually promoted one at a time, smallest first. That is the bridge to `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`Progressive Delivery`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`approvals-and-gates`,children:`Approvals and gates`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated gates`}),`: tests, scan results, policy checks (for example, "image must be signed and from our registry"), metric analysis after a canary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Manual approvals`}),`: required by some compliance regimes or for high-risk services. Keep them few, make them a single click with context (diff, test results, change ticket), and record who approved.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Change windows and freezes`}),`: deploy freezes around peak events are common. Encode them in the pipeline instead of relying on memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separation of duties`}),`: the author of a change should not be the only approver for production. Branch protection with required reviews plus protected environments achieve this.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`secrets-in-ci`,children:`Secrets in CI`}),`
`,t.jsx(n.p,{children:`CI runners are high-value targets: they have access to source code, registries and production credentials.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefer short-lived credentials via OIDC federation`}),`. GitHub Actions, GitLab CI and others can issue a signed identity token per job; the cloud provider (AWS, GCP, Azure) trusts that token for a role scoped to a repo, branch or environment. No long-lived cloud keys stored in CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope secrets to environments`}),`: production credentials are only available to jobs targeting the protected production environment, after approval.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never expose secrets to untrusted code`}),`: workflows triggered by PRs from forks must not get secrets. Be careful with triggers that run in the context of the base repository.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin third-party actions`}),` to a full commit SHA, not a tag. A compromised action tag can exfiltrate every secret the job can see.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mask and avoid printing`}),` secrets, and scan logs. Use least-privilege tokens (for example `,t.jsx(n.code,{children:`permissions: contents: read`}),` by default in GitHub Actions).`]}),`
`,t.jsxs(n.li,{children:[`Pull runtime secrets from a manager at deploy or run time rather than baking them in (see `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets Management`}),`).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`pipeline-as-code-github-actions`,children:`Pipeline as code: GitHub Actions`}),`
`,t.jsx(n.p,{children:`A realistic workflow: parallel checks, one image build pushed by digest, signed with keyless Cosign via OIDC, then promotion through environments.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`name: ci-cd
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck

  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npx jest --shard=\${{ matrix.shard }}/4

  build:
    needs: [lint, test]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
      id-token: write   # OIDC token for keyless signing and cloud auth
    outputs:
      digest: \${{ steps.push.outputs.digest }}
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - id: push
        uses: docker/build-push-action@v6
        with:
          push: true
          tags: ghcr.io/acme/orders:\${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
      - uses: sigstore/cosign-installer@v3
      - run: cosign sign --yes ghcr.io/acme/orders@\${{ steps.push.outputs.digest }}

  deploy-staging:
    needs: build
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - run: ./deploy.sh staging ghcr.io/acme/orders@\${{ needs.build.outputs.digest }}
      - run: ./smoke.sh https://staging.acme.internal

  deploy-prod:
    needs: [build, deploy-staging]
    runs-on: ubuntu-latest
    environment: production   # protected: required reviewers, branch rule
    steps:
      - run: ./deploy.sh production ghcr.io/acme/orders@\${{ needs.build.outputs.digest }}
`})}),`
`,t.jsxs(n.p,{children:[`Points worth noticing: `,t.jsx(n.code,{children:`concurrency`}),` cancels superseded runs on the same branch, the test matrix shards the suite, only the `,t.jsx(n.code,{children:`build`}),` job gets write and `,t.jsx(n.code,{children:`id-token`}),` permissions, and both deploys use the `,t.jsx(n.strong,{children:`same digest`}),`. In real repos, pin actions to commit SHAs rather than version tags.`]}),`
`,t.jsx(n.h3,{id:`a-commits-journey`,children:`A commit's journey`}),`
`,t.jsx(l,{title:`From merge to production with one artifact`,height:380,nodes:[{id:`dev`,label:`Developer`,sub:`merges PR`,x:8,y:18,kind:`user`},{id:`ci`,label:`CI runner`,sub:`lint, test, build`,x:36,y:18,kind:`worker`},{id:`reg`,label:`Registry`,sub:`image + SBOM + sig`,x:68,y:18,kind:`db`},{id:`cloud`,label:`Cloud IAM`,sub:`trusts OIDC`,x:92,y:18,kind:`external`},{id:`stg`,label:`Staging`,sub:`cluster`,x:36,y:80,kind:`service`},{id:`prod`,label:`Production`,sub:`canary then full`,x:72,y:80,kind:`service`}],steps:[{from:`dev`,to:`ci`,label:`push to main, sha 9f2c1e`,detail:`Branch protection already required a green PR run and a review. The merge triggers the main-branch pipeline.`},{from:`ci`,to:`ci`,label:`lint, 4 test shards, scan in parallel`,detail:`Dependency and layer caches keyed by lockfile hash make this take minutes. Any failure stops the pipeline here.`},{from:`ci`,to:`cloud`,label:`exchange OIDC token for role`,detail:`The job presents a signed token naming the repo and branch. IAM issues credentials valid for about an hour. No stored keys.`},{from:`ci`,to:`reg`,label:`push orders@sha256:ab12...`,tone:`ok`,detail:`One image is built, pushed by digest, signed and given an SBOM and provenance. This digest is the only thing that will ever be deployed for this commit.`},{from:`reg`,to:`stg`,label:`deploy digest to staging`,detail:`Staging gets environment-specific config at deploy time. Smoke and E2E tests run against it.`},{from:`stg`,to:`stg`,label:`E2E checkout test fails`,tone:`bad`,detail:`A flaky test? The pipeline retries once and records the result. It fails again, so this is a real failure and promotion is blocked.`},{from:`dev`,to:`ci`,label:`fix merged, new digest cd34...`,detail:`The fix produces a brand new artifact. The failed one is never promoted, and nothing is patched in place.`},{from:`reg`,to:`prod`,label:`approved: canary 5% then 100%`,tone:`ok`,detail:`After staging passes and an approver signs off, the same digest goes to production through a canary with automated metric analysis.`}]}),`
`,t.jsx(n.h2,{id:`dora-metrics`,children:`DORA metrics`}),`
`,t.jsx(n.p,{children:`The DORA research programme (DevOps Research and Assessment, now part of Google Cloud) identified a small set of metrics that correlate with software delivery performance:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Measures`}),t.jsx(n.th,{children:`How to compute`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Deployment frequency`}),t.jsx(n.td,{children:`Throughput`}),t.jsx(n.td,{children:`Production deploys per day or week`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lead time for changes`}),t.jsx(n.td,{children:`Throughput`}),t.jsx(n.td,{children:`Time from commit to running in production`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Change failure rate`}),t.jsx(n.td,{children:`Stability`}),t.jsx(n.td,{children:`Share of deploys that cause a failure needing remediation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Time to restore service`}),t.jsx(n.td,{children:`Stability`}),t.jsx(n.td,{children:`Time from failure to recovery (often called MTTR)`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Later reports added `,t.jsx(n.strong,{children:`reliability`}),` as a fifth dimension and discussed `,t.jsx(n.strong,{children:`rework rate`}),`. The key finding is that throughput and stability are `,t.jsx(n.strong,{children:`not a trade-off`}),`: top performers deploy more often `,t.jsx(n.strong,{children:`and`}),` fail less, because small changes are easier to verify and revert.`]}),`
`,t.jsx(o,{items:[{value:`~10 min`,label:`common target for PR CI feedback`},{value:`less than 1 day`,label:`lead time reported for elite performers in DORA`},{value:`4`,label:`core DORA metrics`},{value:`1 build`,label:`artifacts per commit, promoted everywhere`},{value:`1-2%`,label:`flaky test rate that already erodes trust`},{value:`~1 hour`,label:`typical lifetime of an OIDC-issued CI credential`}]}),`
`,t.jsx(n.h2,{id:`monorepo-ci`,children:`Monorepo CI`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Affected-only CI: a change to a shared library rebuilds only its dependents
flowchart LR
  CH(["Change in libs/money"]) --> G["Dependency graph"]
  G --> M["libs/money · test"]
  M --> O["services/orders · build and test"]
  M --> P["services/payments · build and test"]
  G -.->|"not affected, cache hit"| S["services/search"]
  O --> MQ{{"Merge queue"}}
  P --> MQ
  MQ --> MAIN[("main stays green")]
`})}),`
`,t.jsx(n.p,{children:`A monorepo puts many services and libraries in one repository. Running every test on every commit stops scaling quickly.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Affected-only builds`}),`: compute the dependency graph and only build and test what changed plus its dependents. Bazel, Nx, Turborepo, Pants and Gradle all do this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Path filters`}),` are the cheap version (`,t.jsx(n.code,{children:`paths: ['services/orders/**']`}),` in GitHub Actions), but they miss transitive dependencies on shared libraries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remote caching and remote execution`}),` turn a cold build of the whole repo into mostly cache hits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Merge queues`}),` (GitHub merge queue, GitLab merge trains, Bors-style tools) test each change on top of the changes ahead of it before merging, so main does not break from two individually green PRs that conflict semantically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ownership`}),`: CODEOWNERS files route reviews, and per-directory pipelines let teams own their deploy stages.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`flaky-tests`,children:`Flaky tests`}),`
`,t.jsx(n.p,{children:`A flaky test passes and fails on the same code. It is the main reason engineers stop trusting CI.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Common causes`}),`: timing and sleeps, test order dependence and shared state, real network calls, time zones and clocks, unseeded randomness, resource limits on shared runners.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Detect`}),`: track pass and fail per test across runs; a test that fails then passes on retry with no code change is flaky. Many CI systems and test analytics tools report this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quarantine`}),`: move known flaky tests out of the blocking path into a non-blocking job, with an owner and a ticket. Do not delete them silently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries`}),`: a single automatic retry hides symptoms; use it as a stopgap and record every retry as a signal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fix the root cause`}),`: replace sleeps with waiting on conditions, use fake clocks, isolate data per test, run tests in random order locally to expose order dependence.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`variants-and-pipeline-topologies`,children:`Variants and pipeline topologies`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Push-based CD`}),`: the pipeline itself runs `,t.jsx(n.code,{children:`kubectl apply`}),`, `,t.jsx(n.code,{children:`helm upgrade`}),` or a cloud deploy command. Simple, but the CI system needs production credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pull-based CD (GitOps)`}),`: the pipeline only updates a Git repository; an agent inside the cluster pulls and applies. Production credentials stay in the cluster. See `,t.jsx(n.a,{href:`#/delivery/gitops`,children:`GitOps`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trunk-based development`}),`: short-lived branches, merge to main daily, unfinished work behind `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature Flags`}),`. Pairs naturally with continuous deployment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Release branches`}),`: cut a branch per release, cherry-pick fixes. Common for mobile apps and on-premise software with slower cadences (see `,t.jsx(n.a,{href:`#/delivery/release-engineering`,children:`Release Engineering`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Etsy`}),` was an early, widely cited example of continuous deployment, deploying many times a day with its Deployinator tool and feature flags.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` runs a very large monorepo with Bazel-style build tooling (Blaze internally) and presubmit testing of affected targets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon`}),` has described pipelines that promote changes through stages and waves of regions automatically, with automated rollback on alarm.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub Actions`}),`, `,t.jsx(n.strong,{children:`GitLab CI`}),`, `,t.jsx(n.strong,{children:`Jenkins`}),`, `,t.jsx(n.strong,{children:`CircleCI`}),`, `,t.jsx(n.strong,{children:`Buildkite`}),` and `,t.jsx(n.strong,{children:`Tekton`}),` are common CI engines; `,t.jsx(n.strong,{children:`Argo CD`}),`, `,t.jsx(n.strong,{children:`Flux`}),`, `,t.jsx(n.strong,{children:`Spinnaker`}),` and cloud-native deploy services handle CD.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Small, frequent, reversible changes lower risk per deploy`,`Fast feedback keeps main green and developers productive`,`Immutable artifacts make staging results meaningful and rollback trivial`,`Audit trail and policy enforcement in one place`,`DORA metrics give an objective view of delivery health`],cons:[`Pipelines are software: they need owners, maintenance and upgrades`,`Slow or flaky pipelines destroy trust and encourage bypassing`,`CI runners are a supply-chain attack target with powerful credentials`,`Full environments for testing cost money and drift from production`,`Continuous deployment requires strong tests, observability and rollback first`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use CI everywhere`}),`, including infrastructure code, data pipelines and ML training code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use continuous delivery`}),` for almost every service. The question is only whether the final step is automatic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use continuous deployment`}),` when tests, monitoring and rollback are mature and changes are small. Many web services deploy to production on every merge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Be more cautious`}),` with mobile apps (store review, no instant rollback, see `,t.jsx(n.a,{href:`#/delivery/mobile-client-releases`,children:`Mobile Client Releases`}),`), firmware, regulated systems and one-way changes like destructive database migrations.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Keep PR feedback under about 10 minutes; make the slowest 5% of tests visible and fix them.`}),`
`,t.jsx(n.li,{children:`Build once, deploy by digest, inject configuration per environment.`}),`
`,t.jsxs(n.li,{children:[`Default `,t.jsx(n.code,{children:`permissions`}),` to read-only, use OIDC for cloud access, pin third-party actions to SHAs.`]}),`
`,t.jsx(n.li,{children:`Run the same deploy mechanism for every environment, so staging exercises the production path.`}),`
`,t.jsx(n.li,{children:`Verify after deploy with smoke tests and metrics, and automate rollback on failure.`}),`
`,t.jsx(n.li,{children:`Treat the pipeline definition as production code: review it, test changes on a branch, keep it DRY with reusable workflows.`}),`
`,t.jsx(n.li,{children:`Track DORA metrics per team and use them to find bottlenecks, not to rank people.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rebuilding per environment`}),`, so production runs bytes no test has seen.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Deploying `,t.jsx(n.code,{children:`latest`})]}),`, making it impossible to know what is running or to roll back precisely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A giant E2E suite`}),` as the main safety net: slow, flaky, and still misses production-only failures.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-lived cloud keys`}),` stored as CI secrets, available to every job and every branch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ignoring flaky tests`}),` until everyone clicks re-run by reflex.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deploy and migrate in one step`}),` with an incompatible schema change (see `,t.jsx(n.a,{href:`#/delivery/zero-downtime-db-migrations`,children:`Zero-downtime Database Migrations`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No concurrency control`}),`, so two deploys of the same service race.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OIDC federation from CI to clouds`}),` has become the standard way to avoid stored cloud credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Supply-chain attestations`}),`: SLSA provenance, SBOMs and keyless signing with Sigstore are increasingly built into CI templates and registries, and admission policies in clusters verify them before running images.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Merge queues`}),` are now a built-in feature of major Git hosts, making "main is always green" achievable for busy repos.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test impact analysis`}),` and remote caching are moving from big-tech-only to mainstream tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI in pipelines`}),`: teams experiment with AI-assisted code review, failure triage and flaky test diagnosis inside CI. Treat outputs as suggestions, not gates.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Continuous Integration`,tagline:`Is main healthy?`,points:[`Every merge built and tested`,`Feedback in minutes`,`Output: a verified commit`,`Fails the PR, not production`]},{title:`Continuous Delivery`,tagline:`Can we release any time?`,points:[`Every green commit yields an artifact`,`Promotion automated through envs`,`Prod deploy is a button press`,`Human decides when`]},{title:`Continuous Deployment`,tagline:`Every green change ships`,points:[`No manual gate to prod`,`Needs strong tests and observability`,`Relies on canary and auto rollback`,`Highest deploy frequency`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A CI/CD pipeline is a `,t.jsx(n.strong,{children:`car factory line with quality stations`}),`. Each car is assembled once, stamped with a VIN (the digest) and inspected at every station. Cars that pass are shipped to the regional dealer, then the national one, without ever being rebuilt. If a car fails inspection, you do not hammer the dent out on the lot; you build a new one. A flaky inspection station that rejects good cars at random soon gets ignored, and then a bad car slips through.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why build once and deploy the same artifact everywhere?`,children:t.jsxs(n.p,{children:[`Because the purpose of testing in earlier environments is to gain confidence in `,t.jsx(n.strong,{children:`the thing you will run in production`}),`. Rebuilding per environment can produce different bytes: a dependency range resolves to a newer version, a base image tag moved, a build flag differs. Then staging results say little about production. With one artifact addressed by `,t.jsx(n.strong,{children:`digest`}),`, the only variable between environments is configuration, which is injected at deploy time and versioned separately. It also makes rollback precise: redeploy the previous digest.`]})}),`
`,t.jsx(c,{q:`Your CI takes 45 minutes. How do you make it faster?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure first`}),`: break down time per job and per test; usually a few tests and steps dominate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache`}),`: dependency caches keyed by lockfile, Docker layer cache, remote build cache for Bazel, Gradle, Nx or Turborepo.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallelise`}),`: independent jobs concurrently, shard the test suite by historical timing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run less`}),`: affected-only builds in a monorepo, test impact analysis, move broad E2E suites to post-merge or nightly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fix the pyramid`}),`: replace slow E2E checks with unit and contract tests where possible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hardware`}),`: larger or warm runners, local caches on self-hosted runners.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fail fast`}),`: cheapest checks first, cancel superseded runs.`]}),`
`]})}),`
`,t.jsx(c,{q:`How should a pipeline handle secrets for deploying to the cloud?`,children:t.jsxs(n.p,{children:[`Avoid long-lived keys. Use `,t.jsx(n.strong,{children:`OIDC federation`}),`: the CI job requests a signed identity token whose claims name the repository, branch and environment, and the cloud IAM trusts tokens matching those claims for a narrowly scoped role. Credentials live about an hour. Scope production roles to the protected production environment so only approved jobs on main get them. Default job permissions to read-only. Never pass secrets to workflows running untrusted fork code. Pin third-party actions to commit SHAs. Better still, use `,t.jsx(n.strong,{children:`pull-based GitOps`}),` so CI never needs production cluster credentials at all.`]})}),`
`,t.jsx(c,{q:`What are the DORA metrics and how would you use them?`,children:t.jsxs(n.p,{children:[`Deployment frequency and lead time for changes measure `,t.jsx(n.strong,{children:`throughput`}),`; change failure rate and time to restore measure `,t.jsx(n.strong,{children:`stability`}),`. Compute them from pipeline and incident data automatically, not from surveys. Use them per team to find bottlenecks: a long lead time with fast CI points at review queues or manual approvals; a high change failure rate points at weak tests or large batches. DORA's research shows high performers do well on both throughput and stability, so improving one does not require sacrificing the other. Do not turn them into individual targets, or they will be gamed.`]})}),`
`,t.jsx(c,{q:`How do you deal with flaky tests?`,children:t.jsxs(n.p,{children:[`Detect them by tracking per-test outcomes across runs and flagging tests that pass on retry without code changes. `,t.jsx(n.strong,{children:`Quarantine`}),` them into a non-blocking job with an owner and a deadline, so they stop blocking merges but are not forgotten. Allow at most one automatic retry, and record retries as a metric. Then fix root causes: replace sleeps with condition waits, use fake clocks, isolate test data, avoid real network calls, seed randomness, and run tests in random order. Treat a rising flaky rate as an incident for developer productivity.`]})}),`
`,t.jsx(c,{q:`How would you design CI for a large monorepo?`,children:t.jsxs(n.p,{children:[`Model the repo as a `,t.jsx(n.strong,{children:`dependency graph`}),` (Bazel, Nx, Pants, Gradle) and build and test only targets affected by the change plus their dependents. Back it with a `,t.jsx(n.strong,{children:`remote cache`}),` so identical inputs never rebuild, and optionally remote execution for parallelism. Use a `,t.jsx(n.strong,{children:`merge queue`}),` so each change is tested on top of the ones ahead of it. Give teams ownership through CODEOWNERS and per-service deploy pipelines triggered by affected targets. Keep a periodic full build to catch gaps in the graph. Watch for hidden dependencies (shared config files, generated code) that path filters miss.`]})}),`
`,t.jsx(c,{q:`Where do approvals belong in a pipeline, and how do you keep them from slowing everyone down?`,children:t.jsxs(n.p,{children:[`Put automated gates everywhere and manual approvals only where they add real value: production for high-risk or regulated services, or schema changes that cannot be reversed. Make an approval a single, informed click: show the diff since the last deploy, test and scan results, and linked tickets. Use protected environments so approvals are enforced and recorded. Prefer `,t.jsx(n.strong,{children:`policy as code`}),` (signed image, passing checks, no critical CVEs) over human judgement for routine checks, and reserve humans for judgement calls. Measure approval wait time as part of lead time.`]})}),`
`,t.jsx(c,{q:`Push-based deploys from CI versus pull-based GitOps: which do you prefer?`,children:t.jsx(n.p,{children:`Push is simpler and gives a single place to see the whole flow, but CI needs credentials to every cluster, and nothing corrects drift after the deploy. Pull-based GitOps keeps credentials inside the cluster, continuously reconciles the desired state from Git, gives an audit trail through commits, and makes rollback a revert. It adds a second system and a slight delay. For Kubernetes at scale, most teams prefer CI for build and test and GitOps for deploy. For simple serverless or single-environment apps, push is often fine.`})}),`
`,t.jsx(c,{q:`How do you make a pipeline safe against a compromised dependency or action?`,children:t.jsxs(n.p,{children:[`Pin dependencies with lockfiles and verify checksums, pin CI actions and base images to digests, restrict default token permissions, isolate untrusted PR workflows from secrets, and run builds in ephemeral runners. Generate `,t.jsx(n.strong,{children:`SBOMs`}),` and `,t.jsx(n.strong,{children:`provenance`}),`, sign artifacts, and verify signatures with an admission policy before anything runs. Scan dependencies and images continuously, not just at build time. These map to SLSA and the controls described in `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`Supply Chain Security`}),`.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`A strong pipeline builds `,t.jsx(n.strong,{children:`one immutable artifact`}),` per commit, verifies it with a `,t.jsx(n.strong,{children:`fast, trustworthy`}),` test mix, and `,t.jsx(n.strong,{children:`promotes the same digest`}),` through environments with automated gates and minimal manual approvals. Keep credentials `,t.jsx(n.strong,{children:`short-lived`}),` via OIDC, keep tests `,t.jsx(n.strong,{children:`non-flaky`}),`, scale monorepos with `,t.jsx(n.strong,{children:`affected-only builds and remote caching`}),`, and judge the whole system by the `,t.jsx(n.strong,{children:`DORA`}),` metrics.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};