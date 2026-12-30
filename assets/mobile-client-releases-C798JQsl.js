import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Mobile & Client App Releases`,summary:`Why shipping software you do not control is different: app store review, phased rollouts on iOS and Android, forced and soft updates, minimum supported versions, server-driven UI and remote config, over-the-air JS updates, backward-compatible APIs, crash-based rollout halts, and desktop and web client patterns.`,level:`Intermediate`,tags:[`mobile release`,`phased release`,`staged rollout`,`forced update`,`remote config`,`server-driven UI`,`OTA updates`,`crash monitoring`,`app store`,`client compatibility`],order:8};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Once a mobile or desktop app is installed, `,t.jsx(n.strong,{children:`you cannot roll it back`}),`. Old versions live on devices for months or years, store review adds delay, and users update when they want. So client release engineering is about `,t.jsx(n.strong,{children:`limiting exposure`}),` (phased or staged rollouts on the App Store and Google Play), `,t.jsx(n.strong,{children:`watching crash and health metrics`}),` to `,t.jsx(n.strong,{children:`halt`}),` a bad rollout, keeping `,t.jsx(n.strong,{children:`APIs backward compatible`}),` with every supported version, and moving as much behaviour as possible to the `,t.jsx(n.strong,{children:`server`}),` through `,t.jsx(n.strong,{children:`remote config`}),`, `,t.jsx(n.strong,{children:`feature flags`}),` and `,t.jsx(n.strong,{children:`server-driven UI`}),`. `,t.jsx(n.strong,{children:`Minimum supported versions`}),` and `,t.jsx(n.strong,{children:`forced or soft updates`}),` retire old clients; `,t.jsx(n.strong,{children:`over-the-air updates`}),` patch JavaScript bundles within the store rules.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client release`}),`: shipping a new version of software that runs on user devices: iOS and Android apps, desktop apps, browser extensions, smart TV apps, and single-page web apps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Phased release (iOS)`}),`: App Store Connect option that releases an automatic update to a growing share of users over seven days.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Staged rollout (Google Play)`}),`: Play Console option that releases to a percentage of users you choose, increased manually, with the ability to halt.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forced update (hard update)`}),`: the app blocks use until the user updates. `,t.jsx(n.strong,{children:`Soft update`}),`: the app suggests updating but lets the user continue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Minimum supported version`}),`: the oldest client version the backend still serves; anything older is forced to update.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remote config`}),`: values fetched by the app at runtime that change behaviour without a new binary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-driven UI (SDUI)`}),`: the server sends a description of screens (components, layout, actions) and the app renders it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Over-the-air (OTA) update`}),`: replacing the JavaScript bundle and assets of a React Native or similar app without going through a full store release, within store policy limits.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No rollback.`}),` A server deploy can be reverted in seconds. A shipped app binary is on devices until users update. A crash on launch can make users uninstall.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long tail of versions.`}),` At any time a popular app has dozens of versions in the wild. The backend must serve them all.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store gatekeeping.`}),` Review takes time and can reject builds, so an urgent fix is never instant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Device diversity.`}),` Thousands of Android device models, OS versions, screen sizes and OEM quirks mean bugs that no test lab reproduces.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reputation is public.`}),` Ratings and reviews react within hours to a bad release.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-mobile-release-pipeline`,children:`The mobile release pipeline`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical mobile release train from trunk to full rollout
flowchart LR
  T["Trunk"] --> CUT["Weekly branch cut"]
  CUT --> QA["Automated + manual QA"]
  QA --> BETA["Beta: TestFlight, Play testing tracks"]
  BETA --> SUB["Store submission"]
  SUB --> REV{"Review"}
  REV -->|"approved"| ROLL["Phased / staged rollout"]
  REV -->|"rejected"| FIX["Fix and resubmit"]
  FIX --> SUB
  ROLL --> MON["Crash-free rate, ANRs, metrics"]
  MON -->|"healthy"| FULL["100% of users"]
  MON -->|"regression"| HALT["Pause rollout"]
  HALT --> HOT["Hotfix build"]
  HOT --> SUB
`})}),`
`,t.jsxs(n.p,{children:[`Most large apps run a `,t.jsx(n.strong,{children:`release train`}),` (see `,t.jsx(n.a,{href:`#/delivery/release-engineering`,children:`Release Engineering`}),`): a branch is cut on a fixed schedule, often weekly, stabilised, submitted, and rolled out. Fixes land on trunk first and are cherry-picked to the release branch.`]}),`
`,t.jsx(n.h3,{id:`app-store-review-cycles`,children:`App store review cycles`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apple App Store`}),`: every build and metadata change goes through App Review. Many reviews complete within a day or two, but timing varies and rejections add a full cycle. Expedited review can be requested for critical fixes, but is not guaranteed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Play`}),`: apps go through review as well; timing is often faster but can also take days, especially for new apps or policy-sensitive changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Beta channels`}),`: `,t.jsx(n.strong,{children:`TestFlight`}),` for iOS (internal testers and external testers, with external builds also reviewed) and Play `,t.jsx(n.strong,{children:`internal, closed and open testing tracks`}),` for Android.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plan for delay`}),`: because a fix takes at least review time plus user adoption time, critical code paths should be controllable from the server.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`phased-and-staged-rollouts`,children:`Phased and staged rollouts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`iOS phased release`}),t.jsx(n.th,{children:`Google Play staged rollout`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Who it applies to`}),t.jsx(n.td,{children:`Users with automatic updates on`}),t.jsx(n.td,{children:`Users chosen by percentage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Schedule`}),t.jsx(n.td,{children:`Fixed 7-day ramp: 1%, 2%, 5%, 10%, 20%, 50%, 100%`}),t.jsx(n.td,{children:`You set and raise the percentage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Manual install`}),t.jsx(n.td,{children:`Anyone can still update manually from the store`}),t.jsx(n.td,{children:`Only users in the rollout get the update`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pause`}),t.jsx(n.td,{children:`Yes, for up to 30 days total`}),t.jsx(n.td,{children:`Yes, halt the rollout`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Undo`}),t.jsx(n.td,{children:`No; release a new build`}),t.jsx(n.td,{children:`No downgrade; release a higher version code`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Skip ahead`}),t.jsx(n.td,{children:`Release to all users at any time`}),t.jsx(n.td,{children:`Raise to 100% at any time`})]})]})]}),`
`,t.jsx(n.p,{children:`Important consequences:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`On iOS, phased release only controls `,t.jsx(n.strong,{children:`automatic`}),` updates. Users who open the store page can update immediately, so even day 1 exposure is more than 1%.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Halting does not remove`}),` the build from devices that already have it. You fix forward with a new build.`]}),`
`,t.jsxs(n.li,{children:[`Google Play also supports `,t.jsx(n.strong,{children:`country-targeted`}),` staged rollouts, and both stores can schedule or gate releases.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`crash-monitoring-and-halting-a-rollout`,children:`Crash monitoring and halting a rollout`}),`
`,t.jsx(n.p,{children:`Health signals for client releases:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Crash-free users`}),` and `,t.jsx(n.strong,{children:`crash-free sessions`}),` (Firebase Crashlytics, Sentry, Bugsnag, Embrace and others).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ANR rate`}),` (Application Not Responding) on Android, a Play Console vital that affects store visibility when it exceeds thresholds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`App start time`}),`, frame rendering (jank), memory and battery use.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business funnels`}),`: login success, checkout conversion, content load errors, split by app version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backend errors by client version`}),`: a new client may send malformed requests.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Automated halt:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def evaluate_rollout(version: str, baseline: str, stats) -> str:
    cur = stats.crash_free_users(version)
    base = stats.crash_free_users(baseline)
    sessions = stats.sessions(version)
    if sessions < 50_000:
        return "wait"                       # not enough signal yet
    if cur < base - 0.002 or cur < 0.995:   # 0.2 point drop or below floor
        return "halt"
    if stats.anr_rate(version) > stats.anr_rate(baseline) * 1.3:
        return "halt"
    if stats.funnel_conversion(version, "checkout") < stats.funnel_conversion(baseline, "checkout") * 0.98:
        return "halt"
    return "advance"
`})}),`
`,t.jsx(n.p,{children:`A release bot can call the store APIs (App Store Connect API, Google Play Developer API) to pause a phased release or halt a staged rollout when this returns halt, then page the release owner.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lifecycle of one mobile release
stateDiagram-v2
  [*] --> Cut
  Cut: release branch cut
  Cut --> Beta
  Beta: TestFlight and Play testing tracks
  Beta --> InReview
  InReview: store review
  InReview --> Rejected: policy issue
  Rejected --> InReview: resubmit
  InReview --> Rolling: approved
  Rolling: phased 1 to 50 percent
  Rolling --> Halted: crash or ANR regression
  Halted --> Superseded: hotfix build released
  Rolling --> Complete: healthy at 100 percent
  Complete --> [*]
  Superseded --> [*]
`})}),`
`,t.jsx(n.h3,{id:`forced-updates-soft-updates-and-minimum-supported-version`,children:`Forced updates, soft updates and minimum supported version`}),`
`,t.jsx(n.p,{children:`Old versions accumulate. Eventually you must stop supporting them because of security fixes, removed APIs, or cost. The mechanism:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The app calls a lightweight `,t.jsx(n.strong,{children:`version check`}),` endpoint or reads remote config at startup.`]}),`
`,t.jsxs(n.li,{children:[`The server returns `,t.jsx(n.code,{children:`min_supported`}),` and `,t.jsx(n.code,{children:`recommended`}),` versions, per platform.`]}),`
`,t.jsxs(n.li,{children:[`If the app is older than `,t.jsx(n.code,{children:`min_supported`}),`, show a `,t.jsx(n.strong,{children:`blocking`}),` screen linking to the store (hard update).`]}),`
`,t.jsxs(n.li,{children:[`If older than `,t.jsx(n.code,{children:`recommended`}),`, show a `,t.jsx(n.strong,{children:`dismissible`}),` prompt (soft update).`]}),`
`,t.jsxs(n.li,{children:[`On Android, Google Play's `,t.jsx(n.strong,{children:`In-App Updates`}),` API offers `,t.jsx(n.strong,{children:`immediate`}),` (blocking, full-screen) and `,t.jsx(n.strong,{children:`flexible`}),` (background download) flows. iOS has no equivalent system API, so apps build their own prompt.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`type VersionPolicy = { minSupported: string; recommended: string; message?: string };

function compare(a: string, b: string): number {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d !== 0) return d;
  }
  return 0;
}

export function updateDecision(current: string, policy: VersionPolicy): 'force' | 'suggest' | 'none' {
  if (compare(current, policy.minSupported) < 0) return 'force';
  if (compare(current, policy.recommended) < 0) return 'suggest';
  return 'none';
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Version check at app launch
sequenceDiagram
  autonumber
  participant App as App 8.2
  participant C as Version config
  participant S as Store
  App->>C: GET version policy for ios
  C-->>App: min 8.0, recommended 9.0
  App->>App: 8.2 is above min, below recommended
  App-->>App: show dismissible update prompt
  Note over App: below min would show a blocking screen
  App->>S: user taps Update
  S-->>App: install 9.x
`})}),`
`,t.jsx(n.p,{children:`Guidelines:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use hard updates `,t.jsx(n.strong,{children:`sparingly`}),`: for security issues, broken core flows, or after a long deprecation period. They frustrate users and hurt retention.`]}),`
`,t.jsxs(n.li,{children:[`Make the `,t.jsx(n.strong,{children:`version check endpoint itself`}),` extremely stable and backward compatible, because every version ever shipped calls it.`]}),`
`,t.jsxs(n.li,{children:[`Track the `,t.jsx(n.strong,{children:`version distribution`}),` before raising the minimum: forcing 15% of daily users to update at once is a product decision.`]}),`
`,t.jsxs(n.li,{children:[`Always ship the force-update capability in `,t.jsx(n.strong,{children:`version 1`}),`. An app without it can never be forced off.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`backward-compatible-apis-for-old-clients`,children:`Backward-compatible APIs for old clients`}),`
`,t.jsx(n.p,{children:`The backend must serve every supported client version at once:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Additive changes only`}),`: add fields, never rename or remove those old clients use. Old clients must ignore unknown fields (configure JSON decoders accordingly; Protobuf and similar formats handle this natively).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never change meaning`}),` of an existing field or enum value; add a new one. Old clients must handle `,t.jsx(n.strong,{children:`unknown enum values`}),` gracefully.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version explicitly`}),` when you must break: a new endpoint or API version, with the old one kept until its clients fall below the minimum (see `,t.jsx(n.a,{href:`#/communication/api-versioning`,children:`API Versioning`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Send client version on every request`}),` (header such as `,t.jsx(n.code,{children:`X-App-Version`}),`) so the server can adapt responses and you can measure usage per version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contract tests`}),` against recorded requests from old app versions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not trust the client`}),`: business rules and validation live on the server, since old clients cannot be fixed.`]}),`
`]}),`
`,t.jsx(l,{title:`A bad build is caught at 2% and fixed without a new binary`,height:400,nodes:[{id:`rel`,label:`Release bot`,sub:`train 9.14`,x:10,y:16,kind:`worker`},{id:`store`,label:`App Store / Play`,sub:`phased rollout`,x:45,y:16,kind:`external`},{id:`crash`,label:`Crash reporting`,sub:`crash-free users`,x:84,y:16,kind:`db`},{id:`phone`,label:`Phones on 9.14`,sub:`about 2% of users`,x:45,y:80,kind:`client`},{id:`cfg`,label:`Remote config`,sub:`flags per version`,x:84,y:80,kind:`service`},{id:`api`,label:`Backend API`,sub:`serves 9.0 to 9.14`,x:12,y:80,kind:`service`}],steps:[{from:`rel`,to:`store`,label:`approved, start phased release`,detail:`Version 9.14 passed review. The new video player is in the binary but behind a remote flag that is on for 9.14 only.`},{from:`store`,to:`phone`,label:`automatic updates begin`,detail:`Day one covers a small share of auto-updating users, plus anyone who updates manually from the store page.`},{from:`phone`,to:`crash`,label:`crash reports from 9.14`,tone:`bad`,detail:`Crash-free users drops from 99.8% to 99.1% on 9.14. Stack traces point at the new video player on one Android OS version.`},{from:`rel`,to:`store`,label:`pause rollout via API`,tone:`warn`,detail:`The automated check sees a drop far beyond the 0.2 point tolerance and pauses. Users who already have 9.14 keep it.`},{from:`rel`,to:`cfg`,label:`new_player off for 9.14`,tone:`ok`,detail:`Because the feature is remotely controllable, the team turns it off for affected devices without shipping a binary.`},{from:`cfg`,to:`phone`,label:`config refresh on next launch`,tone:`ok`,detail:`Phones fetch the new config and fall back to the old player. Crash-free users recover within hours.`},{from:`phone`,to:`api`,label:`X-App-Version: 9.14`,detail:`The backend keeps serving 9.0 through 9.14, because every change was additive. The fixed player ships in 9.15 on the next train.`}]}),`
`,t.jsx(n.h3,{id:`remote-config-and-feature-flags-on-clients`,children:`Remote config and feature flags on clients`}),`
`,t.jsxs(n.p,{children:[`Client flags differ from server flags (see `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature Flags`}),`):`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Clients use `,t.jsx(n.strong,{children:`remote evaluation`}),`: they receive only their evaluated values, never the full rule set.`]}),`
`,t.jsxs(n.li,{children:[`Values are `,t.jsx(n.strong,{children:`cached on device`}),` and refreshed periodically or on launch, so changes take effect on the next fetch, not instantly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Defaults are compiled into the binary`}),` for first launch and offline use. They must be safe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Target by app version, OS version and device`}),`, which is how you disable a feature only for the build that crashes.`]}),`
`,t.jsx(n.li,{children:`Firebase Remote Config, LaunchDarkly, Statsig and Optimizely are common tools; many large apps build their own.`}),`
`]}),`
`,t.jsx(n.h3,{id:`server-driven-ui`,children:`Server-driven UI`}),`
`,t.jsx(n.p,{children:`With SDUI, the server returns a tree of components that the app knows how to render:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "screen": "home",
  "version": 3,
  "components": [
    { "type": "banner", "id": "promo-1", "title": "Free delivery today", "action": { "type": "deeplink", "url": "app://offers/42" } },
    { "type": "carousel", "id": "recs", "source": "/v2/recommendations", "itemType": "product_card" },
    { "type": "unknown_future_widget", "fallback": "hide" }
  ]
}
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Benefits`}),`: change layout, order and content without a release; run experiments on every client version; ship the same screen to iOS, Android and web.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rules`}),`: clients must `,t.jsx(n.strong,{children:`skip unknown component types`}),`, the server must know which components each client version supports (capability negotiation by app version), and `,t.jsx(n.strong,{children:`actions`}),` are a fixed, versioned vocabulary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Costs`}),`: an extra layer of indirection, harder debugging, risk of building a poor browser inside your app, and store policies still prohibit changing the app's core purpose dynamically.`]}),`
`,t.jsx(n.li,{children:`Several large companies (for example Airbnb and Lyft) have publicly described server-driven UI systems.`}),`
`]}),`
`,t.jsx(n.h3,{id:`over-the-air-updates-for-js-based-apps`,children:`Over-the-air updates for JS-based apps`}),`
`,t.jsx(n.p,{children:`React Native and similar frameworks run JavaScript bundles that can be replaced without a store release:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expo EAS Update`}),` is a widely used OTA service for React Native. Microsoft `,t.jsx(n.strong,{children:`CodePush`}),` (part of App Center) was a well-known option; App Center has been retired, so teams have moved to alternatives or self-hosted servers.`]}),`
`,t.jsxs(n.li,{children:[`OTA updates can change `,t.jsx(n.strong,{children:`JS and assets only`}),`. Any change to native code or native dependencies needs a full store release, so OTA bundles must be built against a matching `,t.jsx(n.strong,{children:`runtime version`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store rules apply`}),`: Apple's guidelines allow interpreted code downloads only if they do not change the app's primary purpose or bypass review for new features in a way that violates the guidelines. Use OTA mainly for fixes and small changes.`]}),`
`,t.jsxs(n.li,{children:[`Roll OTA updates out `,t.jsx(n.strong,{children:`gradually`}),` with a rollback path (re-publish the previous bundle), and make the app fall back to the embedded bundle if a new one crashes on launch.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`desktop-and-web-clients`,children:`Desktop and web clients`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Client`}),t.jsx(n.th,{children:`Update mechanism`}),t.jsx(n.th,{children:`Rollout control`}),t.jsx(n.th,{children:`Rollback`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Single-page web app`}),t.jsx(n.td,{children:`New assets on CDN, users get them on reload`}),t.jsx(n.td,{children:`Canary by cookie or edge routing, flags`}),t.jsx(n.td,{children:`Fast: repoint to previous assets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Desktop (Electron, native)`}),t.jsx(n.td,{children:`Auto-updater (Squirrel, Sparkle, electron-updater)`}),t.jsx(n.td,{children:`Percentage-based update channel, staging feeds`}),t.jsx(n.td,{children:`New version only, unless updater supports downgrade`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Browser`}),t.jsx(n.td,{children:`Built-in updater with channels`}),t.jsx(n.td,{children:`Canary, Dev, Beta, Stable channels and percentage rollout`}),t.jsx(n.td,{children:`Ship a newer fix`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Browser extension`}),t.jsx(n.td,{children:`Store review, then auto-update`}),t.jsx(n.td,{children:`Limited staged rollout in some stores`}),t.jsx(n.td,{children:`New version`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Smart TV, console`}),t.jsx(n.td,{children:`Platform certification`}),t.jsx(n.td,{children:`Platform controlled`}),t.jsx(n.td,{children:`Slow, plan conservatively`})]})]})]}),`
`,t.jsx(n.p,{children:`Web specifics:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Content-hashed asset filenames`}),` (`,t.jsx(n.code,{children:`app.3f9a1c.js`}),`) with long cache lifetimes, and a short-cache `,t.jsx(n.code,{children:`index.html`}),` that references them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep old assets available`}),` after deploy. Users with an open tab will lazy-load chunks from the old build; deleting them causes chunk load errors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version skew`}),`: an old tab talks to the new API for hours. The API must tolerate it, or the app should detect a new version and prompt a reload.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service workers`}),` can pin users to old versions; design an update flow (skip waiting plus reload prompt) and a kill switch.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`7 days`,label:`iOS phased release ramp for automatic updates`},{value:`1% to 50%`,label:`iOS phased release daily steps before 100%`},{value:`30 days`,label:`Maximum total pause for an iOS phased release`},{value:`99.5%+`,label:`Common crash-free users target for consumer apps`},{value:`months`,label:`How long old versions remain in active use`}]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Large consumer apps`}),` commonly run `,t.jsx(n.strong,{children:`weekly release trains`}),` with branch cuts, beta builds via TestFlight and Play testing tracks, and phased rollouts, and many have written about release automation bots that manage the train.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Airbnb`}),` and `,t.jsx(n.strong,{children:`Lyft`}),` have published engineering posts about `,t.jsx(n.strong,{children:`server-driven UI`}),` to change screens without app releases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Chrome`}),` ships through Canary, Dev, Beta and Stable channels and rolls Stable updates out gradually.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Firebase Remote Config`}),` and `,t.jsx(n.strong,{children:`Crashlytics`}),` are widely used together to gate features by app version and watch crash-free users during rollout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expo EAS Update`}),` is widely used for over-the-air updates in React Native apps.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{prosTitle:`Server-controlled client behaviour`,consTitle:`Costs and limits`,pros:[`Disable a broken feature on shipped versions without a new build`,`Run experiments and layout changes on every supported version`,`Phased rollouts cap exposure to a bad binary`,`Minimum version policies retire insecure or costly old clients`,`OTA updates fix JS bugs quickly within store rules`],cons:[`Cannot roll back a binary that is already installed`,`Backend must support many client versions simultaneously`,`Store review adds unpredictable delay to every fix`,`SDUI and remote config add complexity and harder debugging`,`Forced updates hurt user experience and retention`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Phased or staged rollout`}),`: for essentially every production release of a consumer app.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remote flags`}),`: for any new feature with meaningful risk, and for anything you might need to disable on a version that crashes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-driven UI`}),`: for content-heavy, frequently changing surfaces (home feeds, promotions, onboarding), not for performance-critical or highly interactive screens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forced update`}),`: for security vulnerabilities, legal requirements, or after a planned deprecation window; not for routine releases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OTA updates`}),`: for JS bug fixes and copy changes; not for native changes or to bypass review of new features.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Ship a `,t.jsx(n.strong,{children:`force-update mechanism and remote config in the first version`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Send app version, build number, OS and device`}),` on every API request and in all telemetry.`]}),`
`,t.jsxs(n.li,{children:[`Keep APIs `,t.jsx(n.strong,{children:`additive`}),` and test against `,t.jsx(n.strong,{children:`recorded traffic from old versions`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automate halts`}),` on crash-free, ANR and funnel regressions compared with the previous version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gate risky features`}),` behind flags targetable by app version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep old web assets`}),` around after deploys and handle chunk load failures with a reload.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plan deprecations`}),`: announce, soft-prompt, then hard-update, with dashboards on version distribution.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Symbolicate crashes`}),`: upload dSYMs and ProGuard or R8 mapping files with every build.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Releasing a native feature with no remote kill switch, then waiting days for review to fix it.`}),`
`,t.jsx(n.li,{children:`Removing an API field that a version from last year still requires.`}),`
`,t.jsx(n.li,{children:`Forgetting that iOS phased release does not stop manual updates, so exposure is higher than expected.`}),`
`,t.jsx(n.li,{children:`Strict JSON decoding on clients that crashes on a new enum value or field.`}),`
`,t.jsx(n.li,{children:`Deleting old JS chunks on deploy, breaking every open tab.`}),`
`,t.jsx(n.li,{children:`OTA bundles built against the wrong native runtime, crashing on launch.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store APIs for automation`}),`: App Store Connect and Google Play Developer APIs let release bots manage builds, testing tracks and rollout percentages end to end.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shift away from App Center CodePush`}),` after Microsoft retired App Center, toward Expo EAS Update and self-hosted OTA servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-driven UI goes mainstream`}),`: more frameworks and in-house platforms support SDUI with typed schemas shared by server and clients.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kotlin Multiplatform and shared code`}),` let teams share business logic across iOS and Android, which concentrates release risk in shared modules and makes per-version flags more important.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`On-device AI features`}),` are gated by device capability and app version through remote config, since model availability varies by hardware.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Server deploy`,tagline:`You control every instance`,points:[`Rollback in seconds`,`One version at a time, briefly two`,`Canary by traffic weight`,`No external review`]},{title:`Mobile release`,tagline:`Users control the device`,points:[`No binary rollback, fix forward only`,`Dozens of versions live at once`,`Phased or staged rollout through stores`,`Review delay on every build`]},{title:`Web client release`,tagline:`In between`,points:[`New assets on next load`,`Version skew with open tabs`,`Fast rollback by repointing assets`,`Canary by cookie or edge routing`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A server deploy is like changing the menu in `,t.jsx(n.strong,{children:`your own restaurant`}),`: you can swap a dish tonight and swap it back tomorrow. A mobile release is like `,t.jsx(n.strong,{children:`printing a cookbook`}),`. Once copies are sold, you cannot recall them; people keep cooking from last year's edition for years. So you print a small run first (phased rollout), listen for complaints (crash reports), keep a hotline that can say "skip the recipe on page 40" (remote config), make sure your ingredients still work with every edition in circulation (backward-compatible APIs), and eventually stop supporting very old editions with a clear notice (minimum supported version).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`How is releasing a mobile app fundamentally different from deploying a backend service?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No rollback`}),`: installed binaries stay until users update; you can only fix forward.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Many concurrent versions`}),`: the backend must serve a long tail of old clients for months.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`External gatekeeper`}),`: store review adds delay and uncertainty to every fix.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`User-controlled adoption`}),`: updates arrive gradually and some users never update.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Device diversity`}),`: bugs appear on specific OS versions or devices you cannot reproduce easily.`]}),`
`]}),t.jsx(n.p,{children:`Consequently, mobile teams rely on phased rollouts, remote config and flags targetable by version, crash monitoring with automated halts, strict API compatibility, and minimum version policies.`})]}),`
`,t.jsx(c,{q:`Your new app version has a crash affecting 0.5% of sessions. It is at 10% of a staged rollout. What do you do?`,children:t.jsx(n.p,{children:`Halt the rollout immediately through the store console or API to stop new exposure. If the crash is in a feature behind remote config, disable it for that app version, which fixes users who already have the build on their next config fetch. Investigate with symbolicated stack traces, device and OS breakdowns. Prepare a hotfix build on the release branch (fix on trunk first, cherry-pick), request expedited review if impact is severe, and roll the hotfix out with its own phased rollout. Users on the bad build will move to the hotfix as they update; if the crash is severe and not flag-controllable, consider a soft or hard update prompt once the fix is available. Afterwards, add an automated halt rule and a flag for similar features.`})}),`
`,t.jsx(c,{q:`How do you design a forced update mechanism?`,children:t.jsxs(n.p,{children:[`Build it into the very first release. At launch the app calls a tiny, extremely stable endpoint or reads remote config returning `,t.jsx(n.code,{children:`min_supported`}),` and `,t.jsx(n.code,{children:`recommended`}),` versions per platform, optionally per OS version. Below minimum, show a blocking screen with a store link (or use Android In-App Updates immediate flow); below recommended, show a dismissible prompt. The endpoint must never break for any client version ever shipped, should fail open (if unreachable, allow use) except for security-critical cases, and should be cached. Before raising the minimum, look at version distribution dashboards and announce deprecation with soft prompts first.`]})}),`
`,t.jsx(c,{q:`How do you keep a backend compatible with five years of app versions?`,children:t.jsxs(n.p,{children:[`Make changes `,t.jsx(n.strong,{children:`additive`}),`: add fields and endpoints, never remove or repurpose ones still used. Ensure clients ignore unknown fields and handle unknown enum values. Require clients to send version headers, and track usage of each endpoint and field by version so you know when it is safe to remove. When a break is unavoidable, add a new versioned endpoint and keep the old one until its users drop below the minimum supported version. Run contract tests with recorded requests from old versions. Keep business logic and validation on the server so old clients cannot corrupt state. Use the minimum supported version to cap how far back you need to go.`]})}),`
`,t.jsx(c,{q:`What is server-driven UI and when is it worth it?`,children:t.jsx(n.p,{children:`Server-driven UI means the server sends a structured description of a screen (components, data bindings, actions) and the client renders it with a library of native components. It is worth it for surfaces that change often and need experimentation across many client versions: home feeds, promotions, onboarding, checkout upsells. It is less suited to highly interactive or performance-critical screens. Requirements: clients skip unknown components, the server tailors responses to each client version's supported components, actions come from a versioned, limited vocabulary, and observability covers both server rendering decisions and client rendering failures.`})}),`
`,t.jsx(c,{q:`What can and cannot be changed with over-the-air updates in a React Native app?`,children:t.jsxs(n.p,{children:[`OTA updates replace the `,t.jsx(n.strong,{children:`JavaScript bundle and assets`}),`: business logic, UI written in JS, copy and images. They cannot change `,t.jsx(n.strong,{children:`native code`}),`: new native modules, native dependency upgrades, permissions, entitlements or the app icon. Those require a store release, and OTA bundles must target a compatible native runtime version. Store policies also limit OTA to changes that do not alter the app's primary purpose or bypass review in ways the guidelines prohibit. Roll OTA updates out gradually, monitor crashes, and make the app fall back to the embedded bundle if an update fails to load.`]})}),`
`,t.jsx(c,{q:`How do iOS phased release and Google Play staged rollout differ?`,children:t.jsxs(n.p,{children:[`iOS `,t.jsx(n.strong,{children:`phased release`}),` applies to users with automatic updates and follows a fixed seven-day schedule from 1% to 100%; anyone can still update manually from the store, and you can pause (up to 30 days in total) or release to everyone early. Google Play `,t.jsx(n.strong,{children:`staged rollout`}),` lets you pick the percentage of users who are eligible for the update and raise it whenever you want, optionally per country, and halt it; users outside the percentage do not get the update even manually. Neither can downgrade users who already have the new version, so fixes require a new build.`]})}),`
`,t.jsxs(c,{q:`What release problems are specific to single-page web apps?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version skew`}),`: a tab opened before the deploy keeps running old code against the new API, sometimes for days. APIs must tolerate it, or the app should detect a new version and prompt reload.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Missing chunks`}),`: lazy-loaded chunks of the old build are requested after deploy. Keep old content-hashed assets available and retry or reload on chunk load errors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caching`}),`: `,t.jsx(n.code,{children:`index.html`}),` must have a short cache lifetime while hashed assets can be cached for a long time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service workers`}),` can pin old versions; implement an explicit update flow.`]}),`
`]}),t.jsxs(n.p,{children:[`Rollback is easy by comparison: point the CDN back to the previous build's `,t.jsx(n.code,{children:`index.html`}),`.`]})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Client releases are `,t.jsx(n.strong,{children:`fix-forward only`}),`, so design for control before you ship. Roll out with `,t.jsx(n.strong,{children:`iOS phased release`}),` and `,t.jsx(n.strong,{children:`Play staged rollouts`}),`, `,t.jsx(n.strong,{children:`halt automatically`}),` on crash-free, ANR and funnel regressions, and keep risky features behind `,t.jsx(n.strong,{children:`remote config`}),` targetable by app version. Keep APIs `,t.jsx(n.strong,{children:`additive`}),` for every supported version, retire old ones with `,t.jsx(n.strong,{children:`minimum supported version`}),` and soft-then-hard updates, use `,t.jsx(n.strong,{children:`server-driven UI`}),` and `,t.jsx(n.strong,{children:`OTA`}),` updates where they fit store rules, and handle `,t.jsx(n.strong,{children:`version skew`}),` on the web.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};