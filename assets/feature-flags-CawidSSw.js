import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Feature Flags at Scale`,summary:`Flag types, how SDKs evaluate flags locally with streamed rules, consistent percentage rollouts, kill switches, managing flag debt, and the OpenFeature standard.`,level:`Intermediate`,tags:[`feature flags`,`feature toggles`,`kill switch`,`progressive rollout`,`targeting`,`OpenFeature`,`flagd`,`LaunchDarkly`,`Unleash`,`flag debt`],order:16};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`feature flag`}),` is a runtime decision point: the code asks "is this on for this user?" and gets an answer from a flag system, so behaviour changes `,t.jsx(n.strong,{children:`without a deploy`}),`. At scale, SDKs keep the full rule set `,t.jsx(n.strong,{children:`in memory`}),`, receive updates by `,t.jsx(n.strong,{children:`streaming`}),`, and evaluate locally in microseconds. Percentage rollouts use `,t.jsx(n.strong,{children:`deterministic hashing`}),` so a user stays in the same bucket. Flags are powerful but create `,t.jsx(n.strong,{children:`debt`}),`: every flag needs a type, an owner and a removal plan.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feature flag`}),` (feature toggle, feature switch): a named configuration value, evaluated at runtime against a `,t.jsx(n.strong,{children:`context`}),` (user, tenant, region, device), that selects which code path or value the application uses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Variation`}),` (variant): the possible values of a flag. Boolean flags have two; multivariate flags can return strings, numbers or JSON objects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Targeting rules`}),`: ordered conditions such as "email ends with @example.com" or "plan is enterprise" that pick a variation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rollout`}),`: a percentage split between variations, decided by hashing a stable key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kill switch`}),`: a flag whose only job is to turn something off fast during an incident.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Flags `,t.jsx(n.strong,{children:`decouple deployment from release`}),`: code ships dark, then is turned on gradually, by cohort, independent of the deploy pipeline. The deploy side is covered in `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`Deployment Strategies`}),`.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safer releases`}),`: expose a feature to 1% of users, watch metrics, and turn it off in seconds if something breaks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trunk-based development`}),`: unfinished work merges to main behind a flag, avoiding long-lived branches and painful merges.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Incident control`}),`: kill switches shed expensive features (recommendations, search suggestions) under load, a form of graceful degradation (see `,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`Resilience Patterns`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Experimentation`}),`: A/B tests use the same assignment mechanism with metrics attached.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Entitlements`}),`: plan-based features (enterprise only, beta programme) without separate builds.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`flag-types`,children:`Flag types`}),`
`,t.jsxs(n.p,{children:[`The widely used taxonomy from Pete Hodgson's article on Martin Fowler's site classifies flags by `,t.jsx(n.strong,{children:`how long they live`}),` and `,t.jsx(n.strong,{children:`how dynamic`}),` their decision is:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`Purpose`}),t.jsx(n.th,{children:`Lifetime`}),t.jsx(n.th,{children:`Dynamism`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Release`}),t.jsx(n.td,{children:`Hide incomplete or risky code until it is ready`}),t.jsx(n.td,{children:`Days to weeks`}),t.jsx(n.td,{children:`Changes per rollout stage`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`new-checkout-flow`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Experiment`}),t.jsx(n.td,{children:`A/B or multivariate test`}),t.jsx(n.td,{children:`Weeks`}),t.jsx(n.td,{children:`Per user, sticky`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`pricing-page-variant`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ops`}),t.jsx(n.td,{children:`Operational control, kill switch, degrade under load`}),t.jsx(n.td,{children:`Can be permanent`}),t.jsx(n.td,{children:`Toggled during incidents`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`disable-recommendations`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Permission`}),t.jsx(n.td,{children:`Entitlements and plan-based access`}),t.jsx(n.td,{children:`Long-lived`}),t.jsx(n.td,{children:`Per user or tenant`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`sso-enabled`})})]})]})]}),`
`,t.jsxs(n.p,{children:[`The type determines how you manage it: release flags must be `,t.jsx(n.strong,{children:`removed`}),` soon after full rollout; ops and permission flags are long-lived and belong in the product's configuration model.`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`evaluation-architecture`,children:`Evaluation architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Server-side SDKs evaluate locally from a streamed copy of all rules
flowchart LR
  ADMIN([Engineer / PM]) --> UI["Flag dashboard"]
  UI --> API["Flag service API"]
  API --> STORE[("Flag rules store")]
  API --> STREAM["Streaming endpoint · SSE"]
  STREAM --> RELAY["Relay proxy / edge cache"]
  RELAY --> SDK1["Server SDK · checkout service"]
  RELAY --> SDK2["Server SDK · search service"]
  STREAM --> EVAL["Remote evaluation API"]
  EVAL --> CSDK["Client SDK · browser / mobile"]
  SDK1 -.->|"evaluation events"| EVENTS[("Analytics / experiments")]
  CSDK -.-> EVENTS
`})}),`
`,t.jsx(n.p,{children:`There are two evaluation models:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local evaluation (server-side SDKs)`}),`: on startup the SDK downloads the `,t.jsx(n.strong,{children:`full rule set`}),` for an environment, keeps it in memory and evaluates every call locally. A lookup is a hash map read plus a few rule checks, so it costs microseconds and needs no network call per request. Updates arrive over a `,t.jsx(n.strong,{children:`streaming`}),` connection (Server-Sent Events in LaunchDarkly, for example) or by `,t.jsx(n.strong,{children:`polling`}),` (Unleash server SDKs poll every few seconds by default).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remote evaluation (client-side SDKs)`}),`: browsers and mobile apps are untrusted, so they must not receive all rules (which may list customer names or unreleased features). The client sends its context to an evaluation endpoint and receives `,t.jsx(n.strong,{children:`only the evaluated values`}),` for that user, which it caches and refreshes on change.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`sdk-caching-streaming-and-fallbacks`,children:`SDK caching, streaming and fallbacks`}),`
`,t.jsx(n.p,{children:`A production SDK is built to keep working when the flag service is down:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Initialise`}),` with a timeout. If the service is unreachable, start with `,t.jsx(n.strong,{children:`code defaults`}),` or a `,t.jsx(n.strong,{children:`persisted cache`}),` (local file, Redis) rather than blocking startup.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stream`}),` changes. A rule change propagates to every connected SDK, typically within a second or so.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconnect`}),` with backoff when the stream drops, and keep serving the `,t.jsx(n.strong,{children:`last known good`}),` rules meanwhile.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never throw`}),` on evaluation. An unknown flag or type mismatch returns the default value and logs an error.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch events`}),` (which variation each user saw) asynchronously, so evaluation never waits on analytics.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`relay proxy`}),` (LaunchDarkly Relay Proxy, Unleash Edge, or a self-hosted flagd) sits close to services, holds one upstream connection, and fans out to thousands of SDKs. It cuts egress, survives upstream outages, and is the usual answer for large fleets and serverless functions that cannot keep a long-lived stream.`]}),`
`,t.jsx(n.h3,{id:`targeting-rules`,children:`Targeting rules`}),`
`,t.jsxs(n.p,{children:[`Rules are evaluated `,t.jsx(n.strong,{children:`in order`}),`, first match wins:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flag off?`}),` Return the off variation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Individual targets`}),`: specific user or tenant keys (internal testers, a customer with a known bug).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rules`}),`: attribute conditions (`,t.jsx(n.code,{children:`country in [DE, FR]`}),`, `,t.jsx(n.code,{children:`plan == enterprise`}),`, `,t.jsx(n.code,{children:`appVersion >= 5.2`}),`), or membership in a `,t.jsx(n.strong,{children:`segment`}),` (reusable group such as "beta testers").`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Default rule`}),`: often a percentage rollout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prerequisites`}),`: a flag can depend on another flag being on (for example the new checkout requires the new cart).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`consistent-percentage-rollouts`,children:`Consistent percentage rollouts`}),`
`,t.jsxs(n.p,{children:[`A 10% rollout must be `,t.jsx(n.strong,{children:`sticky`}),`: the same user should see the same variation on every request, from every server, without storing an assignment. The standard approach is deterministic hashing:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-ts`,children:`import { createHash } from 'node:crypto';

// Map (flag, salt, user) to a stable bucket in [0, 100000)
function bucket(flagKey: string, salt: string, userKey: string): number {
  const digest = createHash('sha1').update(\`\${flagKey}.\${salt}.\${userKey}\`).digest('hex');
  const n = parseInt(digest.slice(0, 15), 16);       // first 60 bits of the hash
  return Math.floor((n / 0xfffffffffffffff) * 100000);
}

function variationFor(userKey: string): 'on' | 'off' {
  // 10% rollout: buckets 0..9999 get 'on'
  return bucket('new-checkout', 'a1b2c3', userKey) < 10000 ? 'on' : 'off';
}
`})}),`
`,t.jsx(n.p,{children:`Properties that matter:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deterministic`}),`: no database of assignments; any SDK instance gets the same answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monotonic rollouts`}),`: raising 10% to 25% keeps the original 10% in the "on" group, because their buckets are still under the threshold.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Independent per flag`}),`: including the flag key (and a salt) in the hash means the same 10% of users do not get every experiment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Choose the bucketing key carefully`}),`: use a user ID for user features, a tenant or organisation ID when the whole account must behave the same, and a device or anonymous ID before login (then decide what happens when the user logs in).`]}),`
`,t.jsx(n.li,{children:`Unleash uses MurmurHash3 with a group ID for the same purpose; LaunchDarkly uses a SHA-1 based bucket. The algorithm matters less than consistency across all SDKs.`}),`
`]}),`
`,t.jsx(n.h3,{id:`kill-switches`,children:`Kill switches`}),`
`,t.jsx(n.p,{children:`A kill switch is an ops flag wrapped around an expensive or risky dependency:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from openfeature import api

client = api.get_client()

def product_page(ctx, product_id):
    page = render_core(product_id)
    # Kill switch: default True means "feature stays on" if the flag system is unreachable
    if client.get_boolean_value("recommendations-enabled", True, ctx):
        try:
            page.recs = recommendations.fetch(product_id, timeout=0.15)
        except TimeoutError:
            page.recs = []
    return page
`})}),`
`,t.jsxs(n.p,{children:[`Design rules: choose the `,t.jsx(n.strong,{children:`default for the failure case`}),` deliberately (should the feature be on or off if flags cannot load?), keep the guarded path small, test both states in CI, and document kill switches in runbooks so on-call engineers know they exist. Combine them with circuit breakers: the breaker reacts automatically, the kill switch is the human override.`]}),`
`,t.jsx(n.h3,{id:`a-flag-change-in-flight`,children:`A flag change in flight`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Turning off a feature during an incident: no deploy involved
sequenceDiagram
  autonumber
  participant E as On-call engineer
  participant F as Flag service
  participant R as Relay proxy
  participant S as Checkout service SDK
  participant U as User
  U->>S: POST /checkout
  S->>S: evaluate new-payment-flow = on
  S-->>U: 500 from new payment path
  E->>F: set new-payment-flow off
  F-->>R: SSE patch event
  R-->>S: SSE patch event
  S->>S: update in-memory rules
  U->>S: POST /checkout
  S->>S: evaluate new-payment-flow = off
  S-->>U: 200 via old path
`})}),`
`,t.jsx(c,{title:`Progressive rollout, then a kill switch`,height:380,nodes:[{id:`pm`,label:`Engineer`,sub:`flag dashboard`,x:9,y:16,kind:`user`},{id:`fs`,label:`Flag service`,sub:`rules + audit log`,x:40,y:16,kind:`external`},{id:`relay`,label:`Relay proxy`,sub:`in each region`,x:72,y:16,kind:`cache`},{id:`svc`,label:`Checkout service`,sub:`server SDK, in-memory`,x:72,y:80,kind:`service`},{id:`user`,label:`User u-8812`,sub:`bucket 07341`,x:30,y:80,kind:`client`},{id:`obs`,label:`Metrics`,sub:`errors by variation`,x:94,y:50,kind:`db`}],steps:[{from:`relay`,to:`svc`,label:`stream: full rule set on connect`,detail:`At startup the SDK receives every flag for the production environment and stores them in memory. From now on evaluations are local.`},{from:`pm`,to:`fs`,label:`new-payment-flow: rollout 10%`,detail:`The release flag goes from internal users only to 10% of all users. The change is written to the audit log with who and why.`},{from:`fs`,to:`relay`,label:`SSE patch: version 42`,detail:`Only the changed flag is pushed, tagged with a version so out-of-order updates are ignored.`},{from:`relay`,to:`svc`,label:`patch applied in memory`,tone:`ok`,detail:`Propagation is typically sub-second. No restart, no deploy.`},{from:`user`,to:`svc`,label:`POST /checkout`,detail:`The SDK hashes flag key, salt and user key. Bucket 07341 is under 10000, so this user gets the new flow, on every server, every time.`},{from:`svc`,to:`obs`,label:`payment errors 4.1% on variation on`,tone:`bad`,detail:`Metrics are split by variation. The new path fails far more often than the old one at 0.3%.`},{from:`pm`,to:`fs`,label:`kill switch: flag off`,tone:`warn`,detail:`On-call turns the flag off. This is faster and safer than a rollback deploy because the binary does not change.`},{from:`relay`,to:`svc`,label:`patch: version 43, off`,tone:`ok`,detail:`Within a second every instance serves the old payment path. The team fixes the bug and later resumes the rollout at 1%.`}]}),`
`,t.jsx(n.h3,{id:`flag-lifecycle`,children:`Flag lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A release flag should move toward removal, not live forever
stateDiagram-v2
  [*] --> Created
  Created: Created · default off, owner, expiry
  Internal: Internal users only
  Rollout: Percentage rollout 1 to 50%
  Full: 100% on, flag still in code
  Cleanup: Remove code path and flag
  Archived: Archived
  Created --> Internal
  Internal --> Rollout
  Rollout --> Full
  Rollout --> Internal: regression, flag off
  Full --> Cleanup
  Cleanup --> Archived
  Archived --> [*]
`})}),`
`,t.jsx(n.h2,{id:`flag-debt`,children:`Flag debt`}),`
`,t.jsxs(n.p,{children:[`Every flag doubles the number of possible code paths. Ten independent boolean flags give 1,024 combinations nobody has tested. Stale flags also hide dead code, confuse new engineers, and can be `,t.jsx(n.strong,{children:`dangerous`}),` when reused.`]}),`
`,t.jsx(n.p,{children:`How teams keep debt under control:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Owner and expiry`}),` required at creation; the flag tool or a bot opens a ticket or PR when the expiry passes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stale detection`}),`: flags at 100% or 0% for weeks, or not evaluated at all recently, are flagged as candidates for removal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Code references`}),`: tools scan repos for flag keys, so you can see where a flag is used before deleting it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated removal`}),`: refactoring tools such as Uber's open-source `,t.jsx(n.strong,{children:`Piranha`}),` remove stale flag branches automatically and open a PR.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Limits`}),`: some teams cap the number of active release flags per service.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never reuse a flag name`}),` for a different purpose.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Release and roll back features in seconds without deploying`,`Small blast radius through cohort targeting and percentage rollouts`,`Enables trunk-based development and continuous deployment`,`Kill switches give on-call a fast, safe incident lever`,`Same mechanism powers entitlements and A/B experiments`],cons:[`Combinatorial code paths and testing burden`,`Flag debt: dead code and stale flags accumulate without discipline`,`A new runtime dependency: outages or bad rules can break production`,`Flag changes are production changes and need audit, review and access control`,`Client-side flags can leak unreleased features if rules are exposed`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for risky changes to user-facing behaviour, gradual rollouts, kill switches around expensive dependencies, beta programmes, and experiments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` when practising trunk-based development, to hide unfinished work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` for changes that cannot coexist with the old path, such as one-way database migrations; use expand and contract instead.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` using flags as a general configuration database for secrets or large data. Use a config service or secrets manager (see `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets Management`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` wrapping tiny, low-risk changes: the flag costs more than the risk it removes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classify every flag`}),` (release, experiment, ops, permission) and apply lifecycle rules per type.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluate once per request`}),` at the edge of your code and pass the result down, instead of checking the same flag deep in many places.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pick safe defaults`}),` and make the SDK fail open or closed deliberately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treat flag changes as deploys`}),`: approvals for production, audit logs, change notifications to incident channels, and the ability to see "what changed in the last hour".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Correlate flags with telemetry`}),`: add the evaluated variation to spans and logs (OpenTelemetry has semantic conventions for feature flag evaluation) so you can split error rates by variation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test both paths`}),` in CI, at least for flags currently in rollout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a relay proxy`}),` for large fleets, serverless and multi-region setups.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delete flags`}),` as part of the definition of done for a feature.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repurposing old flags`}),`: Knight Capital in 2012 reused a flag that had once activated obsolete code. One of eight servers had not received the new deployment, ran the old code path, and the firm lost about 440 million dollars in roughly 45 minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unprotected rollouts`}),`: Google Cloud's June 2025 incident postmortem noted that a new code path in Service Control was not behind a feature flag, so it could not be disabled quickly or rolled out gradually.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Startup blocking`}),` on the flag service, turning its outage into yours.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Non-sticky bucketing`}),` (random per request), which makes users flip between variations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bucketing on the wrong key`}),`, so different users in the same company see different behaviour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shipping all rules to the browser`}),`, exposing customer names and unreleased features.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook / Meta`}),` uses `,t.jsx(n.strong,{children:`Gatekeeper`}),` to release features to employees, then to small percentages and specific regions, and its configuration system can push changes across the fleet quickly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Etsy`}),` open-sourced its Feature API early in the continuous deployment movement, deploying many times a day with features hidden behind flags.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),` built `,t.jsx(n.strong,{children:`Flipr`}),` for dynamic configuration and flags, and `,t.jsx(n.strong,{children:`Piranha`}),` to delete stale flag code automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LaunchDarkly`}),`, `,t.jsx(n.strong,{children:`Unleash`}),`, `,t.jsx(n.strong,{children:`Flagsmith`}),`, `,t.jsx(n.strong,{children:`Statsig`}),`, `,t.jsx(n.strong,{children:`Split`}),` (now part of Harness) and `,t.jsx(n.strong,{children:`GrowthBook`}),` are common commercial and open-source flag platforms.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenFeature`}),`, a CNCF incubating project, standardises the flag evaluation API across languages. Applications code against one API, and `,t.jsx(n.strong,{children:`providers`}),` plug in LaunchDarkly, Unleash, Flagsmith, flagd or an in-house system. It defines evaluation context, hooks (for logging, telemetry and validation) and provider events.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`flagd`}),` is OpenFeature's open-source flag daemon: rules in JSON, targeting via JsonLogic, and a `,t.jsx(n.code,{children:`fractional`}),` operator for consistent percentage splits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OFREP`}),` (OpenFeature Remote Evaluation Protocol) defines a vendor-neutral HTTP API for remote evaluation, so client SDKs can talk to any compliant flag service.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flags meet observability`}),`: OpenTelemetry semantic conventions for feature flag events let traces show which variation served a request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flags for AI features`}),`: teams gate model versions, prompts and AI features behind flags and experiments to roll out and compare them safely.`]}),`
`]})}),`
`,t.jsx(n.p,{children:`Using OpenFeature with flagd in Node.js:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-ts`,children:`import { OpenFeature } from '@openfeature/server-sdk';
import { FlagdProvider } from '@openfeature/flagd-provider';

await OpenFeature.setProviderAndWait(new FlagdProvider({ host: 'localhost', port: 8013 }));
const client = OpenFeature.getClient('checkout');

const useNewFlow = await client.getBooleanValue('new-checkout', false, {
  targetingKey: user.id,
  email: user.email,
  plan: user.plan,
});
`})}),`
`,t.jsx(n.p,{children:`And the matching flagd definition, with internal users always on and a 10% rollout for everyone else:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "flags": {
    "new-checkout": {
      "state": "ENABLED",
      "variants": { "on": true, "off": false },
      "defaultVariant": "off",
      "targeting": {
        "if": [
          { "ends_with": [{ "var": "email" }, "@example.com"] },
          "on",
          { "fractional": [["on", 10], ["off", 90]] }
        ]
      }
    }
  }
}
`})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Feature flag`,tagline:`Runtime switch in code`,points:[`Same binary contains both paths`,`Targets users, tenants, segments`,`Toggles in seconds without deploy`,`Controls feature exposure`]},{title:`Canary release`,tagline:`New binary gets a traffic share`,points:[`Routing done by load balancer or mesh`,`Tests the build: crashes, latency, leaks`,`Random share of traffic, not specific users`,`Rollback shifts traffic back`]},{title:`Dynamic config`,tagline:`Tunable values at runtime`,points:[`Timeouts, limits, pool sizes`,`Usually same value for everyone`,`Long-lived, part of operations`,`Flags are a specialised form of it`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Feature flags are like the `,t.jsx(n.strong,{children:`light switches and dimmers in a building`}),` that is already wired. The electrician (deploy) runs all the cables once. Afterwards, anyone with access can turn a room's lights on, dim them to 10%, or light only the rooms for certain tenants, without calling the electrician again. A `,t.jsx(n.strong,{children:`kill switch`}),` is the breaker in the hallway. And a building full of forgotten switches labelled "test 2019" is flag debt: nobody dares touch them, and someone eventually flips the wrong one.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`How would you design a feature flag system for thousands of services?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control plane`}),`: a flag service with an API and UI, storing rules per environment, with RBAC, approvals and an `,t.jsx(n.strong,{children:`audit log`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distribution`}),`: a `,t.jsx(n.strong,{children:`streaming`}),` channel (SSE or gRPC streams) pushing rule changes, with versioning so SDKs ignore stale updates. `,t.jsx(n.strong,{children:`Relay proxies`}),` per region or cluster fan out to SDKs and cache rules so upstream outages do not matter.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server SDKs`}),`: download the full rule set, evaluate `,t.jsx(n.strong,{children:`locally in memory`}),` in microseconds, fall back to persisted cache or code defaults, never block startup or throw.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client SDKs`}),`: use `,t.jsx(n.strong,{children:`remote evaluation`}),` so only evaluated values reach browsers and phones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bucketing`}),`: deterministic hashing of flag key, salt and a chosen context key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Events`}),`: asynchronous, batched evaluation events for analytics and experiments, sampled if needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Governance`}),`: flag types, owners, expiry dates, stale detection and code references.`]}),`
`]})}),`
`,t.jsx(s,{q:`How do percentage rollouts stay consistent for a user across servers?`,children:t.jsxs(n.p,{children:[`They use `,t.jsx(n.strong,{children:`deterministic hashing`}),` instead of random choice or stored assignments. The SDK hashes a string such as `,t.jsx(n.code,{children:`flagKey.salt.userKey`}),` (SHA-1 or MurmurHash), maps the result to a bucket from 0 to 99,999 (or 1 to 100), and compares it with the rollout threshold. Every SDK instance computes the same bucket for the same input, so the user sees the same variation everywhere. Increasing the percentage only raises the threshold, so users already in the rollout stay in. Including the flag key in the hash keeps flags independent, so the same users are not always the first to get every feature.`]})}),`
`,t.jsx(s,{q:`What happens if the feature flag service goes down?`,children:t.jsxs(n.p,{children:[`Nothing visible, if the system is designed well. Server SDKs keep evaluating from the `,t.jsx(n.strong,{children:`in-memory`}),` rule set they already have and reconnect with backoff. New instances start from a `,t.jsx(n.strong,{children:`persisted cache`}),` or relay proxy, or from `,t.jsx(n.strong,{children:`code defaults`}),` after a short initialisation timeout. The main risk is that you cannot `,t.jsx(n.strong,{children:`change`}),` flags during the outage, which matters if you need a kill switch in the middle of an incident; relay proxies and multi-region flag services reduce that risk. Defaults must be chosen deliberately: for a kill switch around a non-critical feature, the default often keeps the system in its safest state.`]})}),`
`,t.jsxs(s,{q:`What are the main types of feature flags and how should their lifecycles differ?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Release flags`}),`: hide incomplete work. Short-lived; remove within days or weeks of reaching 100%.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Experiment flags`}),`: A/B tests. Live for the experiment duration, then removed once a winner is chosen.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ops flags`}),`: kill switches and degradation controls. Can be permanent but must be documented and tested.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Permission flags`}),`: entitlements by plan or customer. Long-lived, effectively part of the product model.`]}),`
`]}),t.jsx(n.p,{children:`Applying the same rules to all of them fails: short-lived ones accumulate as debt, and long-lived ones get deleted by over-eager cleanup.`})]}),`
`,t.jsx(s,{q:`What is flag debt and how do you manage it?`,children:t.jsxs(n.p,{children:[`Flag debt is the cost of flags that stay in code after they are no longer needed: dead code paths, combinatorial testing, confusion, and risk of accidental reactivation (the Knight Capital failure involved a reused flag). Manage it with an `,t.jsx(n.strong,{children:`owner and expiry`}),` on every flag, `,t.jsx(n.strong,{children:`stale detection`}),` (flags at 100% for weeks or not evaluated recently), `,t.jsx(n.strong,{children:`code reference scanning`}),`, automated cleanup PRs (Uber's Piranha), limits on active release flags, and making flag removal part of the feature's definition of done.`]})}),`
`,t.jsx(s,{q:`Why should client-side SDKs not download all flag rules?`,children:t.jsxs(n.p,{children:[`Browsers and mobile apps are `,t.jsx(n.strong,{children:`untrusted`}),` environments. A full rule set can reveal targeting attributes, customer names, unreleased feature names and internal segments to anyone opening developer tools. Client SDKs therefore send the user context to a `,t.jsx(n.strong,{children:`remote evaluation`}),` endpoint and receive only the evaluated values for that user. This also keeps payloads small on mobile networks. The cost is a network round trip at startup and on context changes, mitigated by caching the last values locally and bootstrapping them from the server-rendered page.`]})}),`
`,t.jsx(s,{q:`What is OpenFeature and why would you adopt it?`,children:t.jsxs(n.p,{children:[`OpenFeature is a CNCF incubating project that defines a `,t.jsx(n.strong,{children:`vendor-neutral API and SDKs`}),` for flag evaluation. Application code calls `,t.jsx(n.code,{children:`getBooleanValue`}),` and similar methods with an evaluation context; a `,t.jsx(n.strong,{children:`provider`}),` connects that API to a specific backend (LaunchDarkly, Unleash, Flagsmith, flagd or a custom system). Benefits: no vendor lock-in in application code, the ability to migrate or run multiple providers, consistent `,t.jsx(n.strong,{children:`hooks`}),` for logging and telemetry across languages, and a shared vocabulary. It standardises evaluation, not flag management UIs, so you still choose a backend for rules and governance.`]})}),`
`,t.jsx(s,{q:`How do you test code that has feature flags?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unit tests`}),` for both variations of any flag in active rollout, using an in-memory or test provider to force values.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integration and end-to-end tests`}),` for the production default and the target state, not every combination.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pairwise or risk-based selection`}),` when several flags interact, since full combinations explode.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contract with defaults`}),`: test that the system works when the flag service is unreachable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Production verification`}),`: roll out to internal users first and compare metrics split by variation.`]}),`
`,t.jsx(n.li,{children:`Remove flags quickly, because the cheapest test is the one you no longer need.`}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Feature flags separate `,t.jsx(n.strong,{children:`deploy from release`}),`. At scale, server SDKs `,t.jsx(n.strong,{children:`evaluate locally`}),` from rules streamed through relay proxies, client SDKs use `,t.jsx(n.strong,{children:`remote evaluation`}),`, and percentage rollouts use `,t.jsx(n.strong,{children:`deterministic hashing`}),` for sticky, monotonic assignment. In interviews, cover flag types and lifecycles, failure defaults and kill switches, governance and audit, `,t.jsx(n.strong,{children:`flag debt`}),` cleanup, and `,t.jsx(n.strong,{children:`OpenFeature`}),` as the vendor-neutral API.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};