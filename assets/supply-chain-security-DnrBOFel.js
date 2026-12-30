import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Supply-chain Security (SLSA, SBOM)`,summary:`Protect everything between a developer and production: source, dependencies, build systems and artifacts. Know what you ship, prove how it was built, verify before you run it.`,level:`Advanced`,tags:[`SLSA`,`SBOM`,`SPDX`,`CycloneDX`,`Sigstore`,`cosign`,`in-toto`,`provenance`,`VEX`,`dependency confusion`],order:8};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Your software is mostly `,t.jsx(n.strong,{children:`other people's code`}),` built by `,t.jsx(n.strong,{children:`machines you rarely look at`}),`. Supply-chain attacks target that path: a malicious package, a hijacked maintainer account, a compromised CI runner, a swapped artifact. The defense has three pillars: `,t.jsx(n.strong,{children:`know what is inside`}),` (an `,t.jsx(n.strong,{children:`SBOM`}),` in SPDX or CycloneDX), `,t.jsx(n.strong,{children:`prove how it was built`}),` (signed `,t.jsx(n.strong,{children:`provenance`}),`, graded by `,t.jsx(n.strong,{children:`SLSA`}),` levels), and `,t.jsx(n.strong,{children:`verify before running`}),` (check signatures and policy at deploy time, for example with `,t.jsx(n.strong,{children:`Sigstore cosign`}),` and a Kubernetes admission controller). Add dependency hygiene: pinning, lockfiles, private registries, scanning and fast patching.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Software supply-chain security`}),` is the practice of protecting the integrity, provenance and known contents of software from the moment code is written to the moment it runs. The supply chain includes:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Source`}),`: repositories, branches, commits, code review.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dependencies`}),`: open-source packages, base images, SDKs, CI plugins and actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build`}),`: CI/CD systems, runners, build scripts, secrets they hold.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Artifacts`}),`: packages, container images, binaries, and the registries that store them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distribution and deployment`}),`: update channels, deploy pipelines, admission into clusters.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Two key standards:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLSA`}),` (Supply-chain Levels for Software Artifacts, said "salsa"): an OpenSSF framework of incremental levels describing how trustworthy an artifact's `,t.jsx(n.strong,{children:`build provenance`}),` is.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SBOM`}),` (Software Bill of Materials): a machine-readable inventory of every component inside a piece of software, with versions and identifiers. Main formats: `,t.jsx(n.strong,{children:`SPDX`}),` and `,t.jsx(n.strong,{children:`CycloneDX`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`Attackers have learned that compromising one widely used component or build system reaches thousands of victims at once.`}),`
`,t.jsx(o,{items:[{value:`18,000`,label:`Organizations that received the backdoored SolarWinds Orion update (2020)`},{value:`70-90%`,label:`Typical share of a modern application made of open-source components`},{value:`hours`,label:`Time from Log4Shell disclosure to mass exploitation (Dec 2021)`},{value:`~2 years`,label:`Patient social engineering behind the xz-utils backdoor (2024)`},{value:`L0-L3`,label:`SLSA v1.0 Build track levels`}]}),`
`,t.jsxs(n.p,{children:[`When `,t.jsx(n.strong,{children:`Log4Shell`}),` was disclosed, the first question every company asked was "where do we run Log4j?". Organizations with SBOMs answered in minutes with a query; others spent weeks scanning servers and asking teams.`]}),`
`,t.jsx(n.h2,{id:`threats-along-the-chain`,children:`Threats along the chain`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Where attacks enter the software supply chain, in the style of the SLSA threat model
flowchart LR
  DEV["Developer"] -->|"A: compromised account, bad commit"| SRC[("Source repo")]
  SRC -->|"B: tampered source on the way to build"| BUILD["CI build"]
  DEP[("Package registries")] -->|"C: malicious or typosquatted dependency"| BUILD
  BUILD -->|"D: compromised runner or build script"| ART[("Artifact registry")]
  ART -->|"E: swapped or unsigned artifact"| DEPLOY["Deploy / cluster"]
  DEPLOY --> PROD["Production"]
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Threat`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Primary defense`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Compromised developer account`}),t.jsx(n.td,{children:`Stolen token pushes a malicious commit or package version`}),t.jsx(n.td,{children:`MFA, short-lived tokens, branch protection, required review`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Malicious maintainer or takeover`}),t.jsx(n.td,{children:`xz-utils backdoor (2024), event-stream (2018)`}),t.jsx(n.td,{children:`Vet critical dependencies, monitor changes, reproducible builds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typosquatting`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`reqeusts`}),` instead of `,t.jsx(n.code,{children:`requests`})]}),t.jsx(n.td,{children:`Lockfiles, allowlists, registry scanning`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dependency confusion`}),t.jsx(n.td,{children:`Public package with the same name as an internal one wins resolution`}),t.jsx(n.td,{children:`Scoped names, a private registry proxy, explicit source pinning`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Compromised build system`}),t.jsx(n.td,{children:`SolarWinds (2020): build injected a backdoor`}),t.jsx(n.td,{children:`Isolated, ephemeral, hardened builds; SLSA provenance`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Compromised CI component`}),t.jsx(n.td,{children:`tj-actions/changed-files (2025) leaked secrets from many repos`}),t.jsx(n.td,{children:`Pin actions by commit SHA, least-privilege tokens`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Compromised build script fetched at runtime`}),t.jsx(n.td,{children:`Codecov Bash uploader (2021)`}),t.jsx(n.td,{children:`Verify checksums and signatures of tools you download`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Artifact substitution`}),t.jsx(n.td,{children:`Registry push credentials stolen, image retagged`}),t.jsx(n.td,{children:`Sign artifacts, verify digest and signature at deploy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vulnerable dependency`}),t.jsx(n.td,{children:`Log4Shell (2021)`}),t.jsx(n.td,{children:`SBOM plus vulnerability scanning plus fast patching`})]})]})]}),`
`,t.jsx(n.h2,{id:`sbom-know-what-you-ship`,children:`SBOM: know what you ship`}),`
`,t.jsxs(n.p,{children:[`An SBOM lists components, versions, suppliers, licenses, hashes and `,t.jsx(n.strong,{children:`package URLs`}),` (purl, such as `,t.jsx(n.code,{children:`pkg:maven/org.apache.logging.log4j/log4j-core@2.14.1`}),`), plus dependency relationships.`]}),`
`,t.jsx(n.h3,{id:`formats`,children:`Formats`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`SPDX`}),t.jsx(n.th,{children:`CycloneDX`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Steward`}),t.jsx(n.td,{children:`Linux Foundation`}),t.jsx(n.td,{children:`OWASP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Standardization`}),t.jsx(n.td,{children:`ISO/IEC 5962:2021 (SPDX 2.2.1)`}),t.jsx(n.td,{children:`Ecma International ECMA-424`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Origin focus`}),t.jsx(n.td,{children:`License compliance, then security`}),t.jsx(n.td,{children:`Security and vulnerability management`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Serializations`}),t.jsx(n.td,{children:`JSON, YAML, tag-value, RDF, spreadsheet`}),t.jsx(n.td,{children:`JSON, XML, Protobuf`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Extras`}),t.jsx(n.td,{children:`Files, snippets, relationships, newer versions add security and AI profiles`}),t.jsx(n.td,{children:`VEX, services, hardware, ML models (ML-BOM), cryptography (CBOM)`})]})]})]}),`
`,t.jsx(n.p,{children:`Either is accepted by most tools and regulations. Pick one per organization and stay consistent.`}),`
`,t.jsx(n.h3,{id:`minimum-elements`,children:`Minimum elements`}),`
`,t.jsxs(n.p,{children:[`The US NTIA "minimum elements" for an SBOM (2021) are a common baseline: `,t.jsx(n.strong,{children:`supplier name, component name, version, other unique identifiers, dependency relationship, author of the SBOM data, and timestamp`}),`, generated automatically and in a machine-readable format.`]}),`
`,t.jsx(n.h3,{id:`generating-and-using-sboms`,children:`Generating and using SBOMs`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# Generate an SBOM for a container image (CycloneDX JSON)
syft registry.example.com/shop/api@sha256:4f2a... -o cyclonedx-json > sbom.cdx.json

# Scan the SBOM for known vulnerabilities
grype sbom:./sbom.cdx.json --fail-on high

# Or with Trivy
trivy image --format spdx-json --output sbom.spdx.json registry.example.com/shop/api:1.8.0
trivy sbom sbom.spdx.json
`})}),`
`,t.jsx(n.p,{children:`A small CycloneDX fragment:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "metadata": { "component": { "type": "application", "name": "shop-api", "version": "1.8.0" } },
  "components": [
    {
      "type": "library",
      "name": "log4j-core",
      "version": "2.17.2",
      "purl": "pkg:maven/org.apache.logging.log4j/log4j-core@2.17.2",
      "hashes": [{ "alg": "SHA-256", "content": "5f8a..." }],
      "licenses": [{ "license": { "id": "Apache-2.0" } }]
    }
  ]
}
`})}),`
`,t.jsxs(n.p,{children:[`Best results come from generating the SBOM `,t.jsx(n.strong,{children:`during the build`}),` (from the lockfile and build graph), not by scanning the final binary afterwards, and from storing it `,t.jsx(n.strong,{children:`next to the artifact`}),`, ideally as a signed attestation.`]}),`
`,t.jsx(n.h3,{id:`vex-is-it-actually-exploitable`,children:`VEX: is it actually exploitable?`}),`
`,t.jsxs(n.p,{children:[`An SBOM plus a vulnerability database produces many alerts, most of which are not reachable. `,t.jsx(n.strong,{children:`VEX`}),` (Vulnerability Exploitability eXchange) lets a supplier state, per CVE and product: `,t.jsx(n.code,{children:`not_affected`}),` (with a justification such as "vulnerable code not in execute path"), `,t.jsx(n.code,{children:`affected`}),`, `,t.jsx(n.code,{children:`fixed`}),` or `,t.jsx(n.code,{children:`under_investigation`}),`. Formats include CycloneDX VEX, CSAF VEX and OpenVEX. Scanners such as Trivy and Grype can consume VEX to suppress false positives.`]}),`
`,t.jsx(n.h2,{id:`slsa-prove-how-it-was-built`,children:`SLSA: prove how it was built`}),`
`,t.jsxs(n.p,{children:[`SLSA defines `,t.jsx(n.strong,{children:`tracks`}),` with `,t.jsx(n.strong,{children:`levels`}),`. Version 1.0 (2023) specifies the `,t.jsx(n.strong,{children:`Build track`}),`; later revisions extend the framework to other parts of the chain, such as source.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Level`}),t.jsx(n.th,{children:`Requirement in short`}),t.jsx(n.th,{children:`What it protects against`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Build L0`}),t.jsx(n.td,{children:`Nothing`}),t.jsx(n.td,{children:`None`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Build L1`}),t.jsx(n.td,{children:`Provenance exists: the build platform records how the artifact was built`}),t.jsx(n.td,{children:`Mistakes, lets consumers see what was built from what`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Build L2`}),t.jsxs(n.td,{children:[`Hosted build platform generates and `,t.jsx(n.strong,{children:`signs`}),` the provenance`]}),t.jsx(n.td,{children:`Tampering after the build, forged provenance by individuals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Build L3`}),t.jsx(n.td,{children:`Hardened build platform: builds isolated from each other, signing keys inaccessible to user-defined build steps`}),t.jsx(n.td,{children:`Compromised build steps or other tenants forging provenance, cross-build contamination`})]})]})]}),`
`,t.jsx(n.h3,{id:`provenance`,children:`Provenance`}),`
`,t.jsxs(n.p,{children:[`Provenance is a signed statement: "this artifact with digest X was built by builder B, from source repo R at commit C, using build definition D, with these parameters." SLSA provenance is expressed as an `,t.jsx(n.strong,{children:`in-toto attestation`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "_type": "https://in-toto.io/Statement/v1",
  "subject": [{ "name": "registry.example.com/shop/api", "digest": { "sha256": "4f2a..." } }],
  "predicateType": "https://slsa.dev/provenance/v1",
  "predicate": {
    "buildDefinition": {
      "buildType": "https://actions.github.io/buildtypes/workflow/v1",
      "externalParameters": { "workflow": { "repository": "https://github.com/example/shop", "ref": "refs/tags/v1.8.0", "path": ".github/workflows/release.yml" } },
      "resolvedDependencies": [{ "uri": "git+https://github.com/example/shop", "digest": { "gitCommit": "9c1e..." } }]
    },
    "runDetails": { "builder": { "id": "https://github.com/actions/runner/github-hosted" } }
  }
}
`})}),`
`,t.jsxs(n.p,{children:[`The consumer verifies the signature, then checks the claims against `,t.jsx(n.strong,{children:`policy`}),`: "only accept images built by our release workflow from the `,t.jsx(n.code,{children:`main`}),` branch of `,t.jsx(n.code,{children:`example/shop`}),`."`]}),`
`,t.jsx(n.h2,{id:`signing-and-verification-with-sigstore`,children:`Signing and verification with Sigstore`}),`
`,t.jsxs(n.p,{children:[`Traditional signing means managing long-lived private keys, which leak or are never rotated. `,t.jsx(n.strong,{children:`Sigstore`}),` (OpenSSF) offers `,t.jsx(n.strong,{children:`keyless`}),` signing:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fulcio`}),`: a certificate authority that issues a `,t.jsx(n.strong,{children:`short-lived certificate`}),` (minutes) bound to an `,t.jsx(n.strong,{children:`OIDC identity`}),`, such as a GitHub Actions workflow or a developer's email.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rekor`}),`: a public, append-only `,t.jsx(n.strong,{children:`transparency log`}),` recording every signature, so signing events are auditable and cannot be quietly hidden.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`cosign`}),`: the CLI to sign and verify container images, blobs and attestations.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Keyless signing in CI and verification at deploy time
sequenceDiagram
  autonumber
  participant CI as CI workflow
  participant IDP as OIDC issuer
  participant F as Fulcio CA
  participant R as Rekor log
  participant REG as Registry
  participant K as Cluster admission
  CI->>IDP: request OIDC token for this workflow
  IDP-->>CI: token with repo, ref, workflow claims
  CI->>F: ephemeral public key + token
  F-->>CI: short-lived cert binding key to identity
  CI->>REG: push image, signature, SBOM and provenance attestations
  CI->>R: record signature entry
  R-->>CI: inclusion proof
  K->>REG: pull signature and attestations for digest
  K->>K: verify cert chain, identity, Rekor proof, policy
  Note over K: admit only if identity and provenance match policy
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# In CI (keyless, identity comes from the workflow's OIDC token)
cosign sign --yes registry.example.com/shop/api@sha256:4f2a...
cosign attest --yes --type cyclonedx --predicate sbom.cdx.json registry.example.com/shop/api@sha256:4f2a...

# At deploy time, or in an admission controller
cosign verify registry.example.com/shop/api@sha256:4f2a... \\
  --certificate-identity-regexp '^https://github.com/example/shop/.github/workflows/release.yml@refs/tags/v' \\
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
`})}),`
`,t.jsxs(n.p,{children:[`Always sign and deploy by `,t.jsx(n.strong,{children:`digest`}),` (`,t.jsx(n.code,{children:`@sha256:...`}),`), never by a mutable tag like `,t.jsx(n.code,{children:`latest`}),`.`]}),`
`,t.jsx(n.h2,{id:`a-secure-pipeline-end-to-end`,children:`A secure pipeline end to end`}),`
`,t.jsx(l,{title:`From commit to admitted pod with provenance and SBOM`,height:340,nodes:[{id:`dev`,label:`Developer`,sub:`signed commit`,x:8,y:50,kind:`user`},{id:`repo`,label:`Git repo`,sub:`protected main`,x:28,y:18,kind:`db`},{id:`ci`,label:`CI builder`,sub:`ephemeral runner`,x:50,y:50,kind:`worker`},{id:`proxy`,label:`Package proxy`,sub:`Artifactory / Nexus`,x:28,y:82,kind:`external`},{id:`reg`,label:`Image registry`,sub:`OCI`,x:72,y:18,kind:`db`},{id:`k8s`,label:`Kubernetes`,sub:`admission policy`,x:92,y:50,kind:`service`}],steps:[{from:`dev`,to:`repo`,label:`PR merged after 2 reviews`,detail:`Branch protection requires review, passing checks and signed commits. A single stolen developer token cannot push straight to main.`},{from:`repo`,to:`ci`,label:`tag v1.8.0 triggers release`,detail:`The release workflow runs on a fresh, ephemeral runner. All third-party actions are pinned by full commit SHA, and the job token has only the permissions it needs.`},{from:`ci`,to:`proxy`,label:`install from lockfile`,detail:`Dependencies resolve through an internal proxy with exact versions and hashes from the lockfile. The proxy blocks packages that are brand new, flagged malicious or shadow internal names.`},{from:`ci`,to:`ci`,label:`build, SBOM, scan`,detail:`The image is built, an SBOM is generated from the build graph, and a vulnerability scan fails the build on critical issues without a VEX exemption.`},{from:`ci`,to:`reg`,label:`push by digest + sign + attest`,tone:`ok`,detail:`The image is pushed, signed keylessly with the workflow identity, and the SBOM and SLSA provenance are attached as signed attestations. Entries are recorded in the transparency log.`},{from:`k8s`,to:`reg`,label:`fetch signature + attestations`,detail:`When a deployment references the image digest, the admission controller (Kyverno, Sigstore policy-controller or a cloud equivalent) retrieves the signature and attestations.`},{from:`k8s`,to:`k8s`,label:`policy: builder, repo, branch`,tone:`ok`,detail:`The policy checks that the signer is the release workflow of example/shop, that provenance says it was built from a tag on main, and that the SBOM attestation exists. All match, so the pod is admitted.`},{from:`dev`,to:`k8s`,label:`kubectl apply unsigned image`,tone:`bad`,detail:`Someone tries to deploy an image built on a laptop. It has no valid signature or provenance, so admission rejects it with a clear error and the attempt is logged.`}]}),`
`,t.jsx(n.h3,{id:`artifact-lifecycle`,children:`Artifact lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Built
  Built --> Signed: sign + attach SBOM and provenance
  Signed --> Verified: admission checks pass
  Signed --> Rejected: policy mismatch
  Verified --> Running
  Running --> Vulnerable: new CVE matches SBOM
  Vulnerable --> Running: VEX says not affected
  Vulnerable --> Rebuilt: patch dependency
  Rebuilt --> Signed
  Running --> Retired
  Rejected --> [*]
  Retired --> [*]
`})}),`
`,t.jsx(n.h2,{id:`dependency-hygiene`,children:`Dependency hygiene`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lockfiles with hashes`}),` (`,t.jsx(n.code,{children:`package-lock.json`}),`, `,t.jsx(n.code,{children:`poetry.lock`}),`, `,t.jsx(n.code,{children:`go.sum`}),`, `,t.jsx(n.code,{children:`pip install --require-hashes`}),`), committed and enforced in CI with `,t.jsx(n.code,{children:`npm ci`}),` or equivalent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin by digest`}),` for base images and by `,t.jsx(n.strong,{children:`commit SHA`}),` for CI actions, and let a bot (Dependabot, Renovate) propose updates as reviewed PRs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Private registry proxy`}),` as the only source, which caches, scans and can block packages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prevent dependency confusion`}),`: use scoped or namespaced internal packages, reserve your names on public registries, and configure resolvers so internal names never fall through to public.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delay brand-new versions`}),`: many attacks are caught within days, so a short cooldown before adopting a new release reduces risk.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disable or restrict install scripts`}),` where practical (for example `,t.jsx(n.code,{children:`npm`}),` lifecycle scripts), since they run arbitrary code on install.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluate critical dependencies`}),` with `,t.jsx(n.strong,{children:`OpenSSF Scorecard`}),` (branch protection, maintained, signed releases, and more).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reduce the count`}),`: fewer dependencies mean a smaller attack surface; minimal or distroless base images help.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# GitHub Actions: pin third-party actions by full commit SHA, least-privilege token
permissions:
  contents: read
  id-token: write   # needed for keyless signing
  packages: write
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<full-40-char-commit-sha>   # v4
      - uses: sigstore/cosign-installer@<full-commit-sha>
      - run: npm ci --ignore-scripts
`})}),`
`,t.jsx(n.h2,{id:`securing-the-build-platform`,children:`Securing the build platform`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ephemeral, isolated runners`}),`: a fresh VM or container per job, no state carried between builds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Least-privilege credentials`}),`: short-lived OIDC federation to cloud accounts instead of stored long-lived keys. See `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets management`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate untrusted from trusted workflows`}),`: pull requests from forks must not get release secrets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build definitions in version control`}),`, reviewed like code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hermetic builds`}),`: all inputs declared and fetched up front, no network during the build.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reproducible builds`}),`: independent rebuilds produce bit-for-bit identical output, so anyone can check a binary matches its source.`]}),`
`,t.jsxs(n.li,{children:[`Treat CI as `,t.jsx(n.strong,{children:`production infrastructure`}),`, with monitoring, patching and access reviews, consistent with `,t.jsx(n.a,{href:`#/security/zero-trust`,children:`Zero Trust`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SolarWinds (2020)`}),`: attackers compromised the Orion build environment and injected the SUNBURST backdoor into signed updates. The source repo looked clean; only the build was tampered with, the exact scenario SLSA build integrity targets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Codecov (2021)`}),`: a modified Bash uploader script, downloaded by customers' CI jobs, exfiltrated environment variables including credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dependency confusion (2021)`}),`: security researcher Alex Birsan published packages with the names of internal packages used by large companies to public registries and showed that build systems installed them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`xz-utils (CVE-2024-3094, 2024)`}),`: a contributor who gained maintainer trust over about two years hid a backdoor targeting SSH in release tarballs. It was discovered by Andres Freund, who noticed unusual SSH latency, before it reached most stable distributions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`tj-actions/changed-files (2025)`}),`: a popular GitHub Action was compromised and its tags repointed to malicious code that printed CI secrets into logs, affecting repositories that referenced it by tag rather than commit SHA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`npm worm attacks (2025)`}),`: phished maintainer accounts led to malicious versions of widely used packages, and a self-spreading worm (named Shai-Hulud) used stolen tokens to publish infected versions of further packages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),`: internally uses Binary Authorization for Borg, which inspired SLSA; on Google Cloud, Binary Authorization enforces signed images for GKE and Cloud Run.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Answer "are we affected?" in minutes when a new CVE drops`,`Stops unsigned or tampered artifacts from reaching production`,`Provenance makes build compromise much harder to hide`,`Satisfies customer and regulatory demands for SBOMs and secure development`,`Keyless signing removes long-lived signing keys from the picture`],cons:[`Significant pipeline work and new tooling to run`,`SBOM quality varies; inaccurate SBOMs give false confidence`,`Vulnerability alert fatigue without VEX and prioritization`,`Strict admission policies can block urgent deploys if misconfigured`,`Does not stop a trusted maintainer from shipping malicious code that builds correctly`]}),`
`,t.jsx(n.h2,{id:`when-to-invest-and-how-much`,children:`When to invest and how much`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Every team`}),`: lockfiles, automated dependency updates, vulnerability scanning, MFA on registry and repo accounts, pinned CI actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Teams shipping to customers or regulated markets`}),`: SBOM per release, signed artifacts, SLSA Build L2 or higher with hosted CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform teams and critical infrastructure`}),`: Build L3, admission policies requiring provenance, hermetic and reproducible builds, private registry with blocking policies, VEX publication.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small internal scripts`}),`: keep it proportional; scanning and lockfiles are usually enough.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Generate an `,t.jsx(n.strong,{children:`SBOM for every release artifact`}),`, during the build, and store it as a signed attestation.`]}),`
`,t.jsxs(n.li,{children:[`Produce `,t.jsx(n.strong,{children:`SLSA provenance`}),` from a `,t.jsx(n.strong,{children:`hosted, hardened`}),` build platform; aim for Build L3 for critical artifacts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sign by digest`}),`, verify at `,t.jsx(n.strong,{children:`deploy time`}),` with policy on identity and provenance, not just "has a signature".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin everything`}),`: dependencies via lockfiles with hashes, base images by digest, CI actions by commit SHA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a private registry proxy`}),` and protect against typosquatting and dependency confusion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short-lived credentials`}),` everywhere: OIDC federation from CI to cloud and registries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuously match SBOMs against new CVEs`}),`, not only at build time, and use VEX to cut noise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protect source`}),`: branch protection, required reviews, MFA, CODEOWNERS for build files.`]}),`
`,t.jsxs(n.li,{children:[`Integrate with `,t.jsx(n.a,{href:`#/architecture-ops/infrastructure-as-code`,children:`infrastructure as code`}),`, `,t.jsx(n.a,{href:`#/architecture-ops/containers-kubernetes`,children:`containers and Kubernetes`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`deployment strategies`}),` so the policy covers every path to production.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Generating SBOMs nobody stores, queries or keeps current.`}),`
`,t.jsx(n.li,{children:`Signing images but never verifying signatures at deploy.`}),`
`,t.jsxs(n.li,{children:[`Verifying that a signature exists but not `,t.jsx(n.strong,{children:`who`}),` signed it.`]}),`
`,t.jsx(n.li,{children:`Deploying by mutable tag, so the verified image is not the one that runs.`}),`
`,t.jsx(n.li,{children:`Referencing CI actions by tag, which the action owner (or an attacker) can move.`}),`
`,t.jsx(n.li,{children:`Giving pull-request workflows access to release secrets.`}),`
`,t.jsx(n.li,{children:`Treating scanner output as the whole program while ignoring build integrity.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regulation`}),`: US Executive Order 14028 (2021) drove SBOM and secure development attestation requirements for software sold to the federal government. The `,t.jsx(n.strong,{children:`EU Cyber Resilience Act`}),` entered into force in December 2024, with vulnerability reporting obligations applying from September 2026 and the main obligations, including documenting components, from December 2027.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Registry provenance`}),`: npm supports publishing packages with Sigstore-backed provenance, PyPI offers `,t.jsx(n.strong,{children:`trusted publishing`}),` via OIDC and digital attestations, and GitHub offers `,t.jsx(n.strong,{children:`artifact attestations`}),` for builds on Actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Standards maturing`}),`: CycloneDX is standardized as `,t.jsx(n.strong,{children:`ECMA-424`}),`, SPDX 3.0 introduced profiles including security and AI, and SBOM concepts are extending to AI models and datasets (AI-BOM, ML-BOM).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Registry hardening after 2025 attacks`}),`: following large npm compromises, registries are moving toward stronger publishing controls such as mandatory 2FA, shorter-lived tokens and trusted publishing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Source track`}),`: work on SLSA beyond the Build track, starting with source integrity, extends the framework toward the start of the chain.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`SBOM`,tagline:`What is inside`,points:[`Inventory of components and versions`,`Enables vulnerability and license management`,`Formats: SPDX, CycloneDX`,`Says nothing about whether the build was tampered with`]},{title:`SLSA provenance`,tagline:`How it was built`,points:[`Signed record of builder, source and inputs`,`Levels grade build integrity`,`Expressed as in-toto attestations`,`Says nothing about whether components are vulnerable`]},{title:`Signing (Sigstore)`,tagline:`Who vouches for it`,points:[`Binds an artifact digest to an identity`,`Keyless with short-lived certs and a transparency log`,`Verified at deploy by policy`,`Carries SBOM and provenance as attestations`]},{title:`SCA scanning`,tagline:`Is any of it known-bad`,points:[`Matches components to vulnerability databases`,`Runs in CI and continuously`,`Dependabot, Renovate, Snyk, Grype, Trivy, OSV-Scanner`,`Needs VEX and prioritization to avoid noise`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Think of `,t.jsx(n.strong,{children:`food safety`}),`. The `,t.jsx(n.strong,{children:`SBOM`}),` is the ingredients label: you can instantly check whether a recalled ingredient is in your product. `,t.jsx(n.strong,{children:`SLSA provenance`}),` is the factory's signed production record: which plant, which line, which batch of raw materials. `,t.jsx(n.strong,{children:`Signing`}),` is the tamper-evident seal on the jar. And `,t.jsx(n.strong,{children:`verification at deploy`}),` is the supermarket refusing any delivery whose seal is broken or whose paperwork does not match the approved supplier.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`What is a software supply-chain attack? Give examples.`,children:[t.jsx(n.p,{children:`An attack that compromises software through something it depends on or the process that produces it, rather than attacking the running application directly. Because one component reaches many victims, impact is broad.`}),t.jsxs(n.p,{children:[`Examples: `,t.jsx(n.strong,{children:`SolarWinds`}),` (build system injected a backdoor into signed updates), `,t.jsx(n.strong,{children:`Codecov`}),` (CI script tampered to steal secrets), `,t.jsx(n.strong,{children:`xz-utils`}),` (a maintainer-level backdoor in release tarballs), `,t.jsx(n.strong,{children:`dependency confusion`}),` (public packages shadowing internal names), `,t.jsx(n.strong,{children:`typosquatting`}),`, the `,t.jsx(n.strong,{children:`tj-actions`}),` compromise (a CI action repointed to leak secrets), and hijacked npm maintainer accounts publishing malicious versions.`]})]}),`
`,t.jsxs(c,{q:`What is an SBOM and how would you use it in an incident like Log4Shell?`,children:[t.jsx(n.p,{children:`A Software Bill of Materials is a machine-readable list of every component in an artifact: names, versions, identifiers like purl, hashes, licenses and dependency relationships, usually in SPDX or CycloneDX.`}),t.jsxs(n.p,{children:[`In a Log4Shell-style incident, if every release artifact has an SBOM stored centrally (for example in Dependency-Track or a registry as attestations), you query for `,t.jsx(n.code,{children:`log4j-core`}),` versions in the affected range and get the list of services, versions and where they run within minutes. Then prioritize by exposure, patch, rebuild and verify the new SBOMs. Without SBOMs, teams scan filesystems and ask around for weeks. Pair SBOMs with VEX so you can state which products are not affected.`]})]}),`
`,t.jsxs(c,{q:`Explain the SLSA build levels.`,children:[t.jsx(n.p,{children:`SLSA v1.0 Build track:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`L0`}),`: no guarantees.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`L1`}),`: provenance exists, describing how the artifact was built. Helps with mistakes and visibility, easy to forge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`L2`}),`: builds run on a hosted platform that generates and signs the provenance itself, so tampering after the build is detectable and individuals cannot easily forge it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`L3`}),`: the build platform is hardened: builds are isolated from each other and the signing material is not accessible to user-defined build steps, so even a malicious build script cannot forge provenance for another build.`]}),`
`]}),t.jsx(n.p,{children:`Consumers verify provenance against expectations: correct builder, source repo and branch, build definition.`})]}),`
`,t.jsxs(c,{q:`How does Sigstore keyless signing work, and why is it better than long-lived keys?`,children:[t.jsxs(n.p,{children:[`The signer (for example a CI workflow) obtains an `,t.jsx(n.strong,{children:`OIDC token`}),` proving its identity, generates an ephemeral key pair, and asks `,t.jsx(n.strong,{children:`Fulcio`}),` for a short-lived certificate binding the public key to that identity. It signs the artifact, records the signature in the `,t.jsx(n.strong,{children:`Rekor`}),` transparency log, and discards the private key.`]}),t.jsxs(n.p,{children:[`Verifiers check the certificate chain, that the signature was logged while the certificate was valid, and that the `,t.jsx(n.strong,{children:`identity`}),` (such as a specific repo and workflow) matches policy. Benefits: no long-lived private keys to store, leak or rotate; identity is meaningful (who built it, not just which key); and the transparency log makes unexpected signatures visible.`]})]}),`
`,t.jsxs(c,{q:`What is dependency confusion and how do you prevent it?`,children:[t.jsxs(n.p,{children:[`Package managers configured with both a private and a public registry may choose the package with the `,t.jsx(n.strong,{children:`highest version`}),` or the first match. An attacker publishes a public package with the same name as an internal one and a higher version, and builds install it, running the attacker's code.`]}),t.jsxs(n.p,{children:[`Prevention: use `,t.jsx(n.strong,{children:`scoped or namespaced`}),` names (`,t.jsx(n.code,{children:`@company/pkg`}),`) bound to the private registry; route all installs through a `,t.jsx(n.strong,{children:`single proxy`}),` that resolves internal names only internally; `,t.jsx(n.strong,{children:`register your internal names`}),` publicly as placeholders; use `,t.jsx(n.strong,{children:`lockfiles with hashes`}),`; and alert on new public packages that match internal names.`]})]}),`
`,t.jsxs(c,{q:`Signing an image is not enough. What else must be verified at deploy time?`,children:[t.jsx(n.p,{children:`A signature only proves someone with access to a signing identity signed the digest. You must also verify:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Who`}),` signed: the expected identity and issuer (for example the release workflow of a specific repo), not any valid Sigstore identity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provenance claims`}),`: built by the trusted builder, from the expected repo, branch or tag, with the expected build definition.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Digest`}),`: deploy by digest so the verified image is exactly the one that runs.`]}),`
`,t.jsxs(n.li,{children:[`Optionally `,t.jsx(n.strong,{children:`SBOM attestation`}),` present and `,t.jsx(n.strong,{children:`vulnerability policy`}),` satisfied.`]}),`
`]}),t.jsx(n.p,{children:`Enforce this in an admission controller so no path to the cluster bypasses it, with a documented break-glass process.`})]}),`
`,t.jsx(c,{q:`How would you secure a CI/CD pipeline against supply-chain attacks?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ephemeral, isolated runners`}),` per job; no shared state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Least-privilege tokens`}),`: explicit `,t.jsx(n.code,{children:`permissions`}),`, OIDC federation to cloud instead of stored keys, secrets scoped to protected branches and environments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No secrets for untrusted code`}),`: fork pull requests run without release credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin`}),` third-party actions by commit SHA and dependencies by lockfile hashes; route installs through a private proxy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build definitions reviewed`}),` like code, with CODEOWNERS on workflow files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Generate SBOM and provenance`}),`, sign artifacts keylessly, push by digest.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verify at deploy`}),` with admission policies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor`}),` the CI system: audit logs, unusual network egress, unexpected workflow changes.`]}),`
`]})}),`
`,t.jsxs(c,{q:`What is VEX and why does it matter?`,children:[t.jsx(n.p,{children:`VEX (Vulnerability Exploitability eXchange) is a machine-readable statement from a supplier about whether a product is affected by a specific vulnerability: not affected (with a justification such as the vulnerable function is never called), affected, fixed, or under investigation.`}),t.jsx(n.p,{children:`It matters because SBOM-based scanning produces many findings that are not exploitable in context. Without VEX, teams drown in alerts and customers demand patches for irrelevant CVEs. With VEX, scanners can suppress non-applicable findings, and teams focus on what is really exploitable. Formats include CycloneDX VEX, CSAF VEX and OpenVEX.`})]}),`
`,t.jsxs(c,{q:`Can SLSA and SBOMs stop an attack like the xz-utils backdoor?`,children:[t.jsxs(n.p,{children:[`Only partly. In the xz case the malicious code came from a trusted maintainer and was hidden in release tarballs that differed from the git repository. Provenance tied to the source repository would have shown that the release artifact was not built from the public source, and `,t.jsx(n.strong,{children:`reproducible builds`}),` from source would have produced different output from the tarball. An SBOM would let you find affected systems quickly once it was disclosed.`]}),t.jsx(n.p,{children:`But a malicious change committed openly by a trusted maintainer and built correctly would pass provenance checks. That needs other controls: reviewing critical dependencies, monitoring maintainer changes, OpenSSF Scorecard signals, sandboxing and least privilege at runtime, and supporting maintainers of critical projects.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Supply-chain security = `,t.jsx(n.strong,{children:`know what you ship (SBOM), prove how it was built (SLSA provenance), verify before you run (signatures plus policy at admission)`}),`, with hygiene throughout: lockfiles with hashes, pinned actions and images, private registry proxy, short-lived CI credentials and continuous vulnerability matching with VEX. In interviews, walk the chain from commit to cluster and name the defense at each hop.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};