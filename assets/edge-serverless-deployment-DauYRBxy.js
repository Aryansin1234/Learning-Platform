import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Deploying to Edge & Serverless Platforms`,summary:`Preview environments per pull request, atomic immutable deploys and instant rollback, edge vs regional functions, cold starts, static, ISR and SSR hosting, env vars and secrets, versioned aliases and traffic splitting, and database connections from serverless.`,level:`Intermediate`,tags:[`serverless`,`edge functions`,`preview environments`,`immutable deploys`,`instant rollback`,`Lambda aliases`,`traffic splitting`,`ISR`,`SSR`,`cold starts`,`connection pooling`,`Vercel`,`Cloudflare`,`Netlify`],order:10};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`On edge and serverless platforms, every deploy creates a `,t.jsx(n.strong,{children:`new immutable version`}),` with its own URL, and "going live" is just `,t.jsx(n.strong,{children:`moving a pointer`}),` (a domain, route or alias) to that version. That makes `,t.jsx(n.strong,{children:`preview environments per pull request`}),`, `,t.jsx(n.strong,{children:`atomic cutovers`}),` and `,t.jsx(n.strong,{children:`instant rollback`}),` almost free. The hard parts move elsewhere: choosing `,t.jsx(n.strong,{children:`edge vs regional`}),` execution, managing `,t.jsx(n.strong,{children:`cold starts`}),`, splitting traffic between `,t.jsx(n.strong,{children:`function versions`}),`, keeping `,t.jsx(n.strong,{children:`secrets`}),` out of client bundles and build logs, and connecting thousands of short-lived functions to a `,t.jsx(n.strong,{children:`database`}),` that expects a few long-lived connections.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Serverless platform`}),`: a runtime where you upload code (or a container) and the provider runs, scales and bills it per request or per unit of execution time. Examples include AWS Lambda, Google Cloud Run, Azure Functions, and frontend platforms such as Vercel, Netlify and Cloudflare Pages that bundle hosting with functions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge function`}),`: code that runs in many points of presence close to users, usually on a lightweight runtime (V8 isolates or WebAssembly) with tight limits. See `,t.jsx(n.a,{href:`#/traffic-edge/edge-computing`,children:`Edge Computing`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regional function`}),`: code that runs in one or a few cloud regions, usually with a fuller runtime (Node.js, Python, Java, containers), closer to databases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Immutable deploy`}),`: a deploy that is never modified after creation. A change produces a new deploy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Atomic deploy`}),`: the switch from old to new happens at once for all files and routes, so no user sees a mix.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alias`}),`: a stable name (a domain, `,t.jsx(n.code,{children:`prod`}),`, `,t.jsx(n.code,{children:`live`}),`) that points at one immutable version, or splits traffic across two.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`How serverless works internally (event sources, concurrency, limits, cost) is covered in `,t.jsx(n.a,{href:`#/architecture-ops/serverless`,children:`Serverless`}),`. This page is about `,t.jsx(n.strong,{children:`shipping`}),` to these platforms.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deploys become cheap and safe.`}),` If a deploy is a pointer move, rollback is a pointer move too, measured in seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Review gets real.`}),` A preview URL per pull request lets designers, PMs and QA test the actual build, not screenshots.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The runtime is not your server.`}),` Limits on execution time, memory, bundle size and APIs change how you design, and they differ between edge and regional runtimes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`New failure modes`}),`: cold starts after deploys, version skew between browser and server, connection storms on the database, and secrets leaked into client bundles.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`immutable-deploys-and-pointer-based-releases`,children:`Immutable deploys and pointer-based releases`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Builds["Immutable deployments"]
    D1["dpl_a1 · commit 4f2e"]
    D2["dpl_b7 · commit 9c1d"]
    D3["dpl_c3 · commit e77a"]
  end
  subgraph Pointers["Mutable pointers"]
    PROD["shop.example.com"]
    PREV["pr-482.preview URL"]
    STG["staging.example.com"]
  end
  PROD --> D2
  STG --> D3
  PREV --> D3
  PROD -.->|"rollback = repoint"| D1
`})}),`
`,t.jsx(n.p,{children:`The model is the same on most platforms:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build once`}),` per commit. Output: static assets (content-hashed file names), function bundles, routing config and an environment snapshot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Upload`}),` everything to storage under a unique deployment ID. Nothing is served from it yet.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Assign a unique URL`}),` to the deployment for testing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Promote`}),` by pointing the production domain or alias at the new deployment ID in the platform's routing layer. This is one metadata write, so the cutover is atomic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rollback`}),` by pointing back at a previous deployment that still exists and is still warm in caches.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Because old deployments are kept, you get history for free: any past version can be reopened at its URL for debugging. Static assets use content hashes in names, so old and new versions can coexist on the CDN without conflict (see `,t.jsx(n.a,{href:`#/traffic-edge/cdn`,children:`CDN`}),`).`]}),`
`,t.jsx(n.h3,{id:`atomic-cutover-and-version-skew`,children:`Atomic cutover and version skew`}),`
`,t.jsx(n.p,{children:`Atomic at the edge does not mean atomic in the browser. A user who loaded the old HTML can request a JavaScript chunk or call an API route that only existed in the old deployment, after the pointer has moved. Symptoms: "chunk failed to load" errors, or server actions and API calls failing with mismatched payloads right after a deploy.`}),`
`,t.jsx(n.p,{children:`Mitigations:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep old assets available`}),` for a while after a deploy (hashed file names make this safe).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version-pinned routing`}),`: the client sends its deployment ID (header or cookie) and the platform routes its API calls to the matching deployment. Some platforms offer this as a built-in skew protection feature.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backward-compatible APIs`}),` for at least one release, the same expand and contract thinking as for databases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reload on failure`}),`: catch chunk load errors and reload the page once.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`preview-environments-per-pull-request`,children:`Preview environments per pull request`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant Dev as Developer
  participant Git as Git host
  participant P as Platform build
  participant DB as Preview database branch
  participant Rev as Reviewer
  Dev->>Git: push branch, open PR 482
  Git->>P: webhook with commit sha
  P->>DB: create branch from staging snapshot
  P->>P: build with preview env vars
  P-->>Git: status check and preview URL
  Rev->>P: open preview URL behind SSO
  Dev->>Git: merge PR
  Git->>P: build main, promote to production
  P->>DB: delete preview branch
`})}),`
`,t.jsx(n.p,{children:`What makes previews valuable instead of misleading:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Same build as production`}),`: same framework, same runtime, same routing rules, only environment variables differ.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Isolated data`}),`: point previews at a staging database, or better, a `,t.jsx(n.strong,{children:`per-branch database`}),` created by copy-on-write branching (several managed Postgres services and PlanetScale-style MySQL platforms offer this). Never at production data with write access.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate secrets`}),`: preview environments get their own scoped keys (sandbox payment keys, test email provider), so a malicious PR cannot exfiltrate production secrets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Access control`}),`: previews are public by default on some platforms. Protect them with SSO or password if they expose unreleased features or internal data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated checks against the URL`}),`: end-to-end tests, accessibility and performance checks (for example Playwright and Lighthouse) run against the preview and gate the merge. See `,t.jsx(n.a,{href:`#/delivery/ci-cd-pipelines`,children:`CI/CD Pipelines`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cleanup`}),`: tear down database branches and backend resources when the PR closes, or costs grow quietly.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`For backends, the same idea is often called `,t.jsx(n.strong,{children:`ephemeral environments`}),`: a namespace or stack per PR created by infrastructure as code. It is more expensive than a frontend preview, so teams often share heavy dependencies and isolate only the changed services.`]}),`
`,t.jsx(n.h2,{id:`edge-functions-vs-regional-functions`,children:`Edge functions vs regional functions`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Aspect`}),t.jsx(n.th,{children:`Edge functions`}),t.jsx(n.th,{children:`Regional functions`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Where`}),t.jsx(n.td,{children:`Many PoPs worldwide`}),t.jsx(n.td,{children:`One or a few regions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Runtime`}),t.jsx(n.td,{children:`V8 isolates or Wasm, Web standard APIs`}),t.jsx(n.td,{children:`Full Node.js, Python, Java, Go, containers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cold start`}),t.jsx(n.td,{children:`Typically very small, isolates start fast`}),t.jsx(n.td,{children:`From tens of milliseconds to seconds, depending on runtime and package size`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Limits`}),t.jsx(n.td,{children:`Tight CPU time, memory and bundle size, fewer native modules`}),t.jsx(n.td,{children:`Longer timeouts, more memory, any library`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Distance to user`}),t.jsx(n.td,{children:`Very close`}),t.jsx(n.td,{children:`Can be far`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Distance to data`}),t.jsx(n.td,{children:`Usually far from the primary database`}),t.jsx(n.td,{children:`Can sit next to the database`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Good for`}),t.jsx(n.td,{children:`Redirects, auth checks, A/B assignment, geolocation, header rewrites, personalisation from KV`}),t.jsx(n.td,{children:`API logic, database transactions, heavy rendering, long tasks`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The key trade-off is `,t.jsx(n.strong,{children:`latency to user vs latency to data`}),`. An edge function that makes three sequential queries to a database in one region is slower than a regional function next to that database, because each query crosses the world. Rules of thumb:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Run at the edge when the work needs `,t.jsx(n.strong,{children:`no data`}),`, or only data that is replicated to the edge (KV stores, config, feature flags, cached responses).`]}),`
`,t.jsxs(n.li,{children:[`Run regionally, `,t.jsx(n.strong,{children:`next to the database`}),`, when the work does several queries or a transaction.`]}),`
`,t.jsx(n.li,{children:`Some platforms let you pin an edge function to run near a given region or automatically place it near its backend for exactly this reason.`}),`
`]}),`
`,t.jsx(n.h2,{id:`cold-starts-after-a-deploy`,children:`Cold starts after a deploy`}),`
`,t.jsxs(n.p,{children:[`Every deploy creates a new version, and a new version has `,t.jsx(n.strong,{children:`no warm instances`}),`. The first wave of traffic after a cutover pays the cold start cost all at once, which can show up as a latency spike on dashboards right after every release.`]}),`
`,t.jsx(o,{items:[{value:`few ms`,label:`Typical isolate start time for edge runtimes`},{value:`100 ms to seconds`,label:`Range of regional function cold starts, driven by runtime, package size and VPC setup`},{value:`2 versions`,label:`A Lambda alias can split weighted traffic between at most two versions`},{value:`1 write`,label:`Promotion or rollback is a single pointer update`}]}),`
`,t.jsx(n.p,{children:`Ways to reduce the impact:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smaller bundles`}),`: tree-shake, avoid huge SDKs, lazy-load rarely used modules. Bundle size is the main lever you control.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-warming`}),`: provisioned concurrency (Lambda) or minimum instances (Cloud Run, Azure Functions Premium) keep instances initialised for the version behind an alias. Configure it on the `,t.jsx(n.strong,{children:`new`}),` version before shifting traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Snapshotting`}),`: Lambda SnapStart restores from a snapshot of an initialised execution environment instead of running init code each time, which mainly helps slow-starting runtimes like Java.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gradual shifting`}),`: canary traffic warms the new version before it takes all load.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do heavy init lazily but once`}),`: create clients outside the handler so warm invocations reuse them.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`static-isr-and-ssr-hosting-patterns`,children:`Static, ISR and SSR hosting patterns`}),`
`,t.jsx(n.p,{children:`Modern frameworks (Next.js, Nuxt, SvelteKit, Astro, Remix and others) mix rendering modes per route, and the platform maps each mode to infrastructure:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Mode`}),t.jsx(n.th,{children:`When HTML is produced`}),t.jsx(n.th,{children:`Served from`}),t.jsx(n.th,{children:`Freshness`}),t.jsx(n.th,{children:`Cost profile`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Static (SSG)`}),t.jsx(n.td,{children:`Build time`}),t.jsx(n.td,{children:`CDN`}),t.jsx(n.td,{children:`Until next deploy`}),t.jsx(n.td,{children:`Cheapest, fastest`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ISR / stale-while-revalidate`}),t.jsx(n.td,{children:`First request after expiry, in background`}),t.jsx(n.td,{children:`CDN, regenerated by a function`}),t.jsx(n.td,{children:`Bounded staleness or on-demand purge`}),t.jsx(n.td,{children:`Cheap, mostly cache hits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SSR`}),t.jsx(n.td,{children:`Every request`}),t.jsx(n.td,{children:`Function (edge or regional)`}),t.jsx(n.td,{children:`Always fresh`}),t.jsx(n.td,{children:`Pays compute per request`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Streaming SSR`}),t.jsx(n.td,{children:`Every request, sent in chunks`}),t.jsx(n.td,{children:`Function`}),t.jsx(n.td,{children:`Fresh, faster first byte`}),t.jsx(n.td,{children:`Compute per request`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client-side rendering`}),t.jsx(n.td,{children:`In the browser`}),t.jsx(n.td,{children:`CDN for shell, APIs for data`}),t.jsx(n.td,{children:`Fresh data`}),t.jsx(n.td,{children:`Light servers, heavier client`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`ISR (incremental static regeneration)`}),` is the important middle ground: pages are cached at the CDN and regenerated in the background after a time limit or when the app calls a revalidation API (for example after a CMS publish). Deploy considerations:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`new deploy usually invalidates`}),` ISR and data caches for that deployment, so the first requests regenerate pages. Large sites should expect origin load after deploys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`On-demand revalidation`}),` by tag or path is better than short timers: content updates appear in seconds and the cache stays warm.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Personalised content`}),` should not be cached as shared HTML. Keep the shell static and fetch personalised parts on the client or with edge logic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build time`}),` grows with static pages. Pre-render the most visited pages and let ISR generate the long tail on demand.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`versioned-aliases-and-traffic-splitting`,children:`Versioned aliases and traffic splitting`}),`
`,t.jsx(n.p,{children:`Function platforms expose versions and aliases directly. In AWS Lambda:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Publishing creates an `,t.jsx(n.strong,{children:`immutable numbered version`}),` (code plus configuration).`]}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.strong,{children:`alias`}),` (for example `,t.jsx(n.code,{children:`live`}),`) points at one version, and can carry a `,t.jsx(n.strong,{children:`weighted routing`}),` configuration that sends a percentage to a second version.`]}),`
`,t.jsx(n.li,{children:`Callers (API Gateway, event sources) invoke the alias, so shifting traffic never changes caller configuration.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS CodeDeploy`}),` automates canary and linear shifting for Lambda aliases (for example 10% for 5 minutes, then 100%), runs pre- and post-traffic hook functions, and rolls back automatically when CloudWatch alarms fire.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# AWS SAM: publish a version on every deploy and shift traffic gradually
Resources:
  CheckoutFn:
    Type: AWS::Serverless::Function
    Properties:
      Runtime: nodejs20.x
      Handler: index.handler
      AutoPublishAlias: live
      ProvisionedConcurrencyConfig:
        ProvisionedConcurrentExecutions: 20
      DeploymentPreference:
        Type: Canary10Percent5Minutes
        Alarms:
          - !Ref CheckoutErrorsAlarm
          - !Ref CheckoutLatencyAlarm
        Hooks:
          PreTraffic: !Ref SmokeTestFn
`})}),`
`,t.jsx(n.p,{children:`Similar models elsewhere:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Cloud Run`}),`: each deploy creates an immutable `,t.jsx(n.strong,{children:`revision`}),`. Traffic is split across revisions by percentage, and `,t.jsx(n.strong,{children:`tags`}),` give a revision its own URL for testing without serving production traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Azure Functions and App Service`}),`: `,t.jsx(n.strong,{children:`deployment slots`}),` (staging, production) can be swapped, with warm-up before the swap, and support percentage routing to a slot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Frontend platforms`}),`: promote a deployment to the production domain, or use edge middleware or built-in split features to send a share of users to another deployment.`]}),`
`]}),`
`,t.jsx(l,{title:`Canary release of a Lambda function through an alias`,height:400,nodes:[{id:`ci`,label:`CI pipeline`,sub:`sam deploy`,x:10,y:15,kind:`worker`},{id:`cd`,label:`CodeDeploy`,sub:`Canary10Percent5Minutes`,x:45,y:15,kind:`external`},{id:`api`,label:`API Gateway`,sub:`invokes alias live`,x:12,y:60,kind:`lb`},{id:`v7`,label:`Version 7`,sub:`current, warm`,x:50,y:85,kind:`service`},{id:`v8`,label:`Version 8`,sub:`new, provisioned`,x:50,y:45,kind:`service`},{id:`cw`,label:`CloudWatch alarms`,sub:`errors, p99`,x:88,y:60,kind:`db`},{id:`db`,label:`RDS Proxy`,sub:`pooled connections`,x:88,y:88,kind:`db`}],steps:[{from:`ci`,to:`v8`,label:`publish version 8`,detail:`Code and config become an immutable version. Version 7 is untouched and still serving 100% through alias live.`},{from:`v8`,to:`v8`,label:`provisioned concurrency ready`,detail:`Twenty execution environments are initialised for version 8 before any traffic, so the canary does not see cold starts.`},{from:`cd`,to:`v8`,label:`PreTraffic hook: smoke test`,tone:`ok`,detail:`A hook function invokes version 8 directly with test requests. A failure here stops the deployment with zero user impact.`},{from:`cd`,to:`api`,label:`alias weights 90 / 10`,tone:`warn`,detail:`The alias now routes 10% of invocations to version 8. Callers still invoke live and need no change.`},{from:`v8`,to:`db`,label:`queries via RDS Proxy`,detail:`New execution environments reuse pooled database connections instead of opening new ones, so the canary does not cause a connection storm.`},{from:`cw`,to:`cd`,label:`alarms OK after 5 minutes`,tone:`ok`,detail:`Error rate and latency alarms stayed green during the bake period.`},{from:`cd`,to:`api`,label:`alias 100% to version 8`,tone:`ok`,detail:`Full shift. Version 7 still exists, so rollback is another alias update if a late problem appears.`}]}),`
`,t.jsx(n.h2,{id:`environment-variables-and-secrets`,children:`Environment variables and secrets`}),`
`,t.jsxs(n.p,{children:[`Platforms usually manage environment variables per environment (development, preview, production), encrypted at rest and injected at `,t.jsx(n.strong,{children:`build time`}),`, `,t.jsx(n.strong,{children:`runtime`}),`, or both. The distinction matters:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build-time variables`}),` are baked into the output. Anything referenced in client-side code ends up in JavaScript that every visitor can download. Frameworks mark browser-exposed variables with a prefix (for example `,t.jsx(n.code,{children:`NEXT_PUBLIC_`}),` or `,t.jsx(n.code,{children:`VITE_`}),`); anything with that prefix is `,t.jsx(n.strong,{children:`public`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Runtime variables`}),` are read by functions when they run and never reach the browser. Secrets belong here.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Changing a variable usually requires a new deploy`}),` to take effect, because deployments are immutable snapshots. This is a feature (reproducibility) and a trap (an emergency key rotation needs a redeploy or a runtime secret fetch).`]}),`
`]}),`
`,t.jsx(n.p,{children:`Practices:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Keep long-lived secrets in a `,t.jsx(n.strong,{children:`secrets manager`}),` and fetch them at runtime with caching, or have the platform sync them; rotate without code changes. See `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets Management`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`workload identity`}),`: OIDC federation between the platform and your cloud provider gives functions short-lived credentials instead of static access keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope by environment`}),`: previews never get production secrets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never print env vars`}),` in build logs, and treat build logs as sensitive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validate at startup`}),`: fail the build or function init if a required variable is missing, rather than failing on the first user request.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// env.ts: validate once, at module load
import { z } from 'zod';

const Env = z.object({
  DATABASE_URL: z.string().url(),
  STRIPE_SECRET_KEY: z.string().startsWith('sk_'),
  NEXT_PUBLIC_API_BASE: z.string().url(), // public by design
});

export const env = Env.parse(process.env);
`})}),`
`,t.jsx(n.h2,{id:`database-connections-from-serverless`,children:`Database connections from serverless`}),`
`,t.jsxs(n.p,{children:[`Traditional databases like Postgres and MySQL assume a small number of long-lived connections from a few app servers. Serverless creates `,t.jsx(n.strong,{children:`many short-lived execution environments`}),`, each wanting its own connection. A traffic spike or a deploy (all new environments) can open thousands of connections and exhaust `,t.jsx(n.code,{children:`max_connections`}),`, taking the database down.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Functions["Serverless functions · scale to hundreds"]
    F1["fn"]
    F2["fn"]
    F3["fn"]
    F4["fn"]
  end
  subgraph Pool["Connection pooler"]
    PX["RDS Proxy / PgBouncer / Hyperdrive"]
  end
  DB[("Postgres · max_connections limited")]
  F1 --> PX
  F2 --> PX
  F3 --> PX
  F4 --> PX
  PX -->|"few long-lived connections"| DB
`})}),`
`,t.jsx(n.p,{children:`Options:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A connection pooler`}),` between functions and the database: AWS RDS Proxy, PgBouncer (often in transaction mode), Supabase's pooler, Cloudflare Hyperdrive for Workers. Many function connections are multiplexed onto a few database connections.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP or WebSocket based drivers`}),` offered by some serverless database vendors, which suit edge runtimes that cannot open raw TCP sockets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Serverless-native databases`}),` that speak HTTP and scale connections differently (for example DynamoDB, or managed distributed SQL services).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reuse connections across invocations`}),`: create the client outside the handler, keep the per-environment pool size at 1 or very small.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cap concurrency`}),`: reserved concurrency on the function limits how many environments can exist, protecting the database.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transaction mode caveats`}),`: poolers in transaction mode break session features such as session-level prepared statements, advisory locks and `,t.jsx(n.code,{children:`SET`}),` variables; check your ORM settings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge to database latency`}),`: as above, keep data-heavy work in the region of the database, or use read replicas and edge caches for reads.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Schema migrations need extra care because old and new function versions run at the same time during canaries; use expand and contract (see `,t.jsx(n.a,{href:`#/delivery/zero-downtime-db-migrations`,children:`Zero-Downtime DB Migrations`}),`).`]}),`
`,t.jsx(n.h2,{id:`instant-rollback-in-practice`,children:`Instant rollback in practice`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Frontend platforms`}),`: choose a previous deployment and promote it. Because it is already built and its assets exist, this takes seconds. Some platforms turn off auto-promotion after a manual rollback so the next merge does not immediately re-deploy the bad code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Functions`}),`: move the alias back to the previous version, or let CodeDeploy, Cloud Run or slot swaps do it on alarm.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`What rollback does not undo`}),`: database migrations, data written by the bad version, messages sent to queues, cache entries, and environment variable changes made outside the deploy. Plan for these separately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Config and flags`}),`: many incidents are fixed faster by turning off a `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`feature flag`}),` than by rolling back the deployment.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vercel and Netlify`}),` popularised per-commit immutable deployments with unique URLs, deploy previews on pull requests, and instant rollback by repointing the production domain.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloudflare Workers and Pages`}),` run code in V8 isolates across Cloudflare's network, support versioned deployments with gradual percentage rollouts, and offer Hyperdrive for pooled database access.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS Lambda`}),` combines immutable versions, weighted aliases, provisioned concurrency and CodeDeploy traffic shifting, and `,t.jsx(n.strong,{children:`RDS Proxy`}),` was built largely to address serverless connection pressure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Cloud Run`}),` exposes revisions, percentage traffic splits and tagged revision URLs, and supports minimum instances to avoid cold starts.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Deploys and rollbacks are pointer moves that take seconds`,`Preview URLs per pull request make review realistic`,`Immutable history: any past version can be inspected or restored`,`Built-in traffic splitting for canaries without managing load balancers`,`Edge execution cuts latency for logic that does not need central data`],cons:[`Cold starts after every deploy unless versions are pre-warmed`,`Version skew between loaded clients and new server code`,`Database connection storms without a pooler`,`Platform-specific limits and APIs, which creates lock-in`,`Rollback does not undo data or schema changes`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for web frontends, APIs with spiky traffic, webhooks, and teams that want deploy safety without running a platform themselves.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use edge functions`}),` for routing, auth checks, personalisation from replicated data and A/B assignment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefer regional functions`}),` for database-heavy logic and long-running work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Think twice`}),` for steady high-throughput workloads (containers or Kubernetes may be cheaper, see `,t.jsx(n.a,{href:`#/delivery/kubernetes-production`,children:`Running Kubernetes in Production`}),`), long-lived connections, or workloads needing GPUs and large memory.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build once, promote the same artifact`}),` from preview to production.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protect previews`}),` with SSO, scoped secrets and isolated data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gate production promotion`}),` on tests run against the preview URL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-warm new versions`}),` before shifting traffic and shift gradually with alarm-based automatic rollback.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mark public variables explicitly`}),` and audit client bundles for secrets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a connection pooler`}),` and cap function concurrency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep APIs backward compatible`}),` across one release to survive version skew.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tag telemetry with deployment ID`}),` so errors can be tied to a version.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Secrets in client bundles`}),` through a public-prefixed variable or an import into client code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Previews wired to production databases`}),` with write access.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge functions that chat with a far-away database`}),`, ending up slower than a regional function.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forgetting that env var changes need a redeploy`}),`, leaving the old secret in use after rotation.`]}),`
`,t.jsx(n.li,{children:t.jsx(n.strong,{children:`Assuming rollback reverted a migration.`})}),`
`,t.jsx(n.li,{children:t.jsx(n.strong,{children:`Opening a new database connection per invocation.`})}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provisioned concurrency on the wrong version`}),`, so the alias shift lands on cold instances.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skew protection`}),` and deployment-pinned routing are becoming standard features on frontend platforms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gradual deployments at the edge`}),`: edge platforms increasingly support percentage-based rollouts between versions, not just all-or-nothing promotion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Database branching`}),` for previews (copy-on-write branches per PR) is now common among managed Postgres and MySQL providers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Snapshot-based cold start reduction`}),` such as Lambda SnapStart has expanded beyond Java to more runtimes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid rendering`}),` with partial prerendering and streaming blurs static vs dynamic, letting one page combine a cached shell with dynamic holes.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Edge / frontend platform`,tagline:`Deploy is a new URL, release is a domain pointer`,points:[`Preview per PR built in`,`Atomic promote and instant rollback`,`Edge plus regional functions`,`Least operational work`]},{title:`Function platform (Lambda, Cloud Run)`,tagline:`Versions and aliases or revisions`,points:[`Weighted alias or revision splits`,`Pre-warm with provisioned or min instances`,`Alarm-driven automatic rollback`,`More control over runtime and networking`]},{title:`Kubernetes`,tagline:`You run the platform`,points:[`Rolling, blue-green, canary via controllers`,`Full control, long-lived processes, GPUs`,`Previews need namespace automation`,`More operational burden`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An immutable deploy platform is like a `,t.jsx(n.strong,{children:`print shop that never reprints over old posters`}),`. Every version of your poster is printed and stored on its own rack with a label (the deployment URL). The billboard downtown (your domain) just shows whichever rack number you tell it. Changing the billboard takes a second, and if the new poster has a typo, you point back to yesterday's rack. Preview environments are giving reviewers a copy from the new rack before it goes on the billboard. The catch: people who already photographed the old poster (loaded clients) still follow its directions for a while.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How do immutable deployments make instant rollback possible?`,children:t.jsx(n.p,{children:`Each build is stored under a unique deployment ID and never modified. Production traffic reaches a deployment through a mutable pointer: a domain mapping, a route, or a function alias. Promotion updates that pointer in one metadata write, which is atomic for new requests. Since previous deployments still exist with their assets and function bundles, rolling back is pointing the domain or alias back at the old ID, without rebuilding. Limits: it does not revert database migrations, data, queued messages or external config, and clients that already loaded the bad version may need a reload.`})}),`
`,t.jsx(c,{q:`How would you set up preview environments per pull request safely?`,children:t.jsxs(n.p,{children:[`Build each PR with the same pipeline and runtime as production, publish to a unique URL, and post it on the PR. Use `,t.jsx(n.strong,{children:`preview-scoped environment variables`}),` with sandbox credentials, never production secrets, especially for PRs from forks. Point the preview at a `,t.jsx(n.strong,{children:`per-branch database`}),` created from a sanitised snapshot, or at staging. Protect the URL with SSO. Run end-to-end, visual and performance tests against it as merge gates. Delete branch databases and resources when the PR closes, and set TTLs as a backstop.`]})}),`
`,t.jsx(c,{q:`When should code run in an edge function vs a regional function?`,children:t.jsx(n.p,{children:`Edge functions win when the work needs no central data or only data replicated to the edge: redirects, header rewrites, auth token verification, geolocation, bot checks, A/B bucketing, serving personalised content from a KV store. Regional functions win when the work needs the primary database, especially multiple sequential queries or transactions, or needs a full runtime, long execution, or native libraries. The deciding factor is round trips: an edge function far from the database pays the long-distance latency on every query.`})}),`
`,t.jsx(c,{q:`How do Lambda versions and aliases enable canary deployments?`,children:t.jsxs(n.p,{children:[`Publishing a Lambda creates an immutable numbered version. An alias such as `,t.jsx(n.code,{children:`live`}),` points at a version, and callers invoke the alias. The alias can be configured with `,t.jsx(n.strong,{children:`weighted routing`}),` to send a percentage of invocations to a second version. CodeDeploy automates this: it shifts weights on a canary or linear schedule, runs pre- and post-traffic hook functions, watches CloudWatch alarms, and moves the alias back on failure. Provisioned concurrency should be configured for the new version first so the shifted traffic does not hit cold starts.`]})}),`
`,t.jsx(c,{q:`Your serverless API takes down Postgres during traffic spikes. What is happening and how do you fix it?`,children:t.jsxs(n.p,{children:[`Each concurrent execution environment opens its own connection, so a spike or a deploy (which replaces all environments) creates hundreds or thousands of connections, exceeding `,t.jsx(n.code,{children:`max_connections`}),` and exhausting database memory. Fixes: put a `,t.jsx(n.strong,{children:`connection pooler`}),` in front (RDS Proxy, PgBouncer in transaction mode, Hyperdrive), keep client pool size per environment at one and create it outside the handler, cap function concurrency, and consider HTTP-based drivers or databases designed for serverless access. Check that the ORM works with transaction pooling (no session-level state).`]})}),`
`,t.jsx(c,{q:`What is version skew in web deployments and how do you handle it?`,children:t.jsx(n.p,{children:`After a deploy, browsers that loaded the old HTML still request old JavaScript chunks and call APIs with old payload shapes, while the server now runs the new version. This causes chunk load errors and failed API or server action calls. Handle it by keeping old hashed assets available, routing requests from a client to the deployment that served it (deployment ID in a header or cookie), keeping APIs backward compatible for at least one release, and reloading the page gracefully on chunk errors or when a new version is detected.`})}),`
`,t.jsx(c,{q:`What is ISR and how does a deploy affect it?`,children:t.jsx(n.p,{children:`Incremental static regeneration serves pages from the CDN cache and regenerates them in the background when they expire or when the app triggers revalidation for a path or tag. Users always get a fast cached page, at the cost of bounded staleness. A deploy typically starts with fresh caches for the new deployment, so the first requests trigger regeneration and the origin sees extra load. Mitigate by pre-rendering the most popular pages at build, using on-demand revalidation instead of short timers, and ensuring the data sources can absorb the regeneration burst.`})}),`
`,t.jsx(c,{q:`How should secrets and environment variables be managed on these platforms?`,children:t.jsxs(n.p,{children:[`Separate `,t.jsx(n.strong,{children:`public`}),` variables (prefixed for the browser, visible to anyone) from `,t.jsx(n.strong,{children:`server-only`}),` runtime secrets. Scope values per environment so previews use sandbox credentials. Keep high-value secrets in a secrets manager, fetched at runtime with caching or synced by integration, and prefer OIDC-based workload identity over static cloud keys. Remember deployments snapshot env vars, so rotation needs a redeploy or runtime fetching. Validate required variables at build or init, and keep them out of logs.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`On edge and serverless platforms, `,t.jsx(n.strong,{children:`deploys are immutable and releases are pointer moves`}),`, which makes previews per PR, atomic promotion and instant rollback cheap. Design around what remains hard: `,t.jsx(n.strong,{children:`edge vs regional`}),` placement by distance to data, `,t.jsx(n.strong,{children:`pre-warming`}),` new versions to hide cold starts, `,t.jsx(n.strong,{children:`weighted aliases or revisions`}),` with alarm-driven rollback, `,t.jsx(n.strong,{children:`version skew`}),`, keeping `,t.jsx(n.strong,{children:`secrets`}),` server-side and scoped, and `,t.jsx(n.strong,{children:`pooling database connections`}),`. Rollback reverts code, not data.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};