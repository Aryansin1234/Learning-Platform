import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`API Versioning & Backward Compatibility`,summary:`How to change an API without breaking the clients you cannot update: versioning schemes, additive changes, deprecation headers, protobuf rules and contract tests.`,level:`Intermediate`,tags:[`versioning`,`backward compatibility`,`Stripe-Version`,`Sunset`,`Deprecation`,`protobuf`,`Pact`,`OpenAPI`,`expand-contract`],order:7};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Once an API has clients you do not control (mobile apps, partners, other teams), every change is a potential outage. The best strategy is to `,t.jsx(n.strong,{children:`avoid breaking changes`}),`: only add things, and build clients as `,t.jsx(n.strong,{children:`tolerant readers`}),`. When a break is unavoidable, ship it as a `,t.jsx(n.strong,{children:`new version`}),` (in the URL, a header or a date like Stripe), run old and new side by side, announce the end with `,t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`Deprecation`}),` and `,t.jsx(n.code,{children:`Sunset`}),` headers`]}),`, and catch accidental breaks in CI with `,t.jsx(n.strong,{children:`schema diffs and contract tests`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`API versioning`}),`: a way to let different clients use different, explicitly named variants of an API contract at the same time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backward compatibility`}),`: a new server version still works with `,t.jsx(n.strong,{children:`old clients`}),`. This is the one that matters most for APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forward compatibility`}),`: an `,t.jsx(n.strong,{children:`old reader`}),` keeps working when it receives data from a newer writer (it ignores fields it does not know). Important for events, messages and mobile apps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Breaking change`}),`: any change that makes a correct, existing client fail or behave differently.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You cannot force upgrades`}),`: mobile app versions live on phones for years; partner integrations are updated once a year, if ever.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hyrum's law`}),`: with enough users, every observable behaviour (field order, error text, timing) will be depended on by somebody.`]}),`
`,t.jsx(n.li,{children:`Breaking a public API costs revenue and trust; breaking an internal one causes cascading incidents across teams.`}),`
`,t.jsxs(n.li,{children:[`Interviewers want to hear that you think about `,t.jsx(n.strong,{children:`evolution and migration`}),`, not only the first version.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`breaking-vs-non-breaking-changes`,children:`Breaking vs non-breaking changes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Change`}),t.jsx(n.th,{children:`Breaking?`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add a new endpoint or resource`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Old clients never call it`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add an optional request parameter`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Old clients do not send it; server uses a default`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add a field to a response`}),t.jsx(n.td,{children:`Usually no`}),t.jsx(n.td,{children:`Safe if clients ignore unknown fields (tolerant reader)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add a new enum value in a response`}),t.jsx(n.td,{children:`Often yes`}),t.jsxs(n.td,{children:[`Clients with exhaustive `,t.jsx(n.code,{children:`switch`}),` statements crash; document enums as open`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Make an optional request field required`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Old requests now fail validation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Remove or rename a field`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Clients reading it get null or crash`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`Change a field's type or format (`,t.jsx(n.code,{children:`int`}),` to `,t.jsx(n.code,{children:`string`}),`, cents to dollars)`]}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Parsing or meaning breaks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Change default behaviour, status codes or error shapes`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Client logic depends on them`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tighten validation or rate limits`}),t.jsx(n.td,{children:`Often yes`}),t.jsx(n.td,{children:`Previously valid requests fail`})]})]})]}),`
`,t.jsx(n.h2,{id:`versioning-strategies`,children:`Versioning strategies`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Used by`}),t.jsx(n.th,{children:`Pros`}),t.jsx(n.th,{children:`Cons`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`URI path`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`GET /v2/orders/42`})}),t.jsx(n.td,{children:`Google APIs, Twitter/X, many REST APIs`}),t.jsx(n.td,{children:`Obvious, easy routing and caching, visible in logs`}),t.jsx(n.td,{children:`Version is part of resource identity; tempts big-bang rewrites`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Custom header`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Api-Version: 2`}),` or `,t.jsx(n.code,{children:`X-GitHub-Api-Version: 2022-11-28`})]}),t.jsx(n.td,{children:`GitHub`}),t.jsx(n.td,{children:`Clean URLs, per-request choice`}),t.jsxs(n.td,{children:[`Invisible in a browser, easy to forget, caches need `,t.jsx(n.code,{children:`Vary`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Query parameter`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`?api-version=2024-05-01`})}),t.jsx(n.td,{children:`Azure`}),t.jsx(n.td,{children:`Easy to try in a browser`}),t.jsx(n.td,{children:`Mixes versioning with filtering, caching quirks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Media type (content negotiation)`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`Accept: application/vnd.acme.order.v2+json`})}),t.jsx(n.td,{children:`Older GitHub API`}),t.jsx(n.td,{children:`Most 'RESTful', versions each representation`}),t.jsx(n.td,{children:`Complex for clients and tooling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Date-based, pinned per account`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`Stripe-Version: 2024-09-30.acacia`})}),t.jsx(n.td,{children:`Stripe`}),t.jsx(n.td,{children:`Clients pinned automatically, upgrade when ready, tiny frequent changes`}),t.jsx(n.td,{children:`Server must keep transformation code for every old version`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`No versions (evolve only)`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`@deprecated`}),` fields in a schema`]}),t.jsx(n.td,{children:`GraphQL APIs (GitHub, Shopify)`}),t.jsx(n.td,{children:`One contract, no forks`}),t.jsx(n.td,{children:`Needs discipline and usage tracking per field`})]})]})]}),`
`,t.jsxs(n.p,{children:[`There is no single right answer. Many APIs combine a `,t.jsx(n.strong,{children:`coarse major version in the path`}),` (`,t.jsx(n.code,{children:`/v1`}),`) that almost never changes with `,t.jsx(n.strong,{children:`additive evolution`}),` inside it.`]}),`
`,t.jsx(n.h3,{id:`stripes-date-based-versions`,children:`Stripe's date-based versions`}),`
`,t.jsx(n.p,{children:`Stripe is the classic reference for versioning done well:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Each version is a `,t.jsx(n.strong,{children:`date`}),` (now with a release name, like `,t.jsx(n.code,{children:`2025-03-31.basil`}),`).`]}),`
`,t.jsxs(n.li,{children:[`The first API call from a new account `,t.jsx(n.strong,{children:`pins`}),` its default version. Old integrations keep getting exactly the behaviour they were built against, forever unless they upgrade.`]}),`
`,t.jsxs(n.li,{children:[`A request can override the pin with the `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`Stripe-Version`})}),` header, which is how you test an upgrade safely. Webhook endpoints can pin their own version too.`]}),`
`,t.jsxs(n.li,{children:[`Internally, the code only implements the `,t.jsx(n.strong,{children:`latest`}),` API. Each breaking change ships with a small `,t.jsx(n.strong,{children:`version change module`}),` that knows how to turn the new shape back into the old one. For an old client, responses are passed backwards through the chain of modules, newest to oldest, until they match the pinned date.`]}),`
`,t.jsxs(n.li,{children:[`Since `,t.jsx(n.code,{children:`2024-09-30.acacia`}),`, Stripe releases `,t.jsx(n.strong,{children:`monthly versions with no breaking changes`}),` and groups breaking changes into `,t.jsx(n.strong,{children:`two named major releases a year`}),` (Acacia, Basil, Clover, ...).`]}),`
`]}),`
`,t.jsx(s,{title:`A pinned old client hits a gateway with a version transformation layer`,height:320,nodes:[{id:`client`,label:`Partner app`,sub:`built in 2023`,x:10,y:40,kind:`client`},{id:`gw`,label:`API gateway`,sub:`auth + routing`,x:34,y:40,kind:`edge`},{id:`reg`,label:`Version registry`,sub:`supported + sunset`,x:34,y:86,kind:`db`},{id:`ver`,label:`Version layer`,sub:`change modules`,x:61,y:40,kind:`service`},{id:`core`,label:`Charges API`,sub:`latest only`,x:88,y:40,kind:`service`}],steps:[{from:`client`,to:`gw`,label:`POST /v1/charges + Acme-Version`,detail:"The partner sends `Acme-Version: 2023-10-16`, the date it integrated against. Without the header, the gateway would use the version pinned on the account."},{from:`gw`,to:`reg`,label:`lookup 2023-10-16`,detail:`The gateway checks that this version still exists and reads its lifecycle: deprecated, with a sunset date set.`},{from:`reg`,to:`gw`,label:`supported, sunset 2027-03-31`,tone:`warn`,detail:`Still served, but scheduled for removal. The gateway remembers to add deprecation headers to the response.`},{from:`gw`,to:`ver`,label:`request + version=2023-10-16`,detail:`The request moves to the transformation layer along with the version it must look like.`},{from:`ver`,to:`ver`,label:`upgrade request: card -> payment_method`,detail:"Request changes are applied oldest to newest. Here an old `card` parameter is mapped to the newer `payment_method` field."},{from:`ver`,to:`core`,label:`POST /charges (current schema)`,detail:`The core service only knows the latest contract. It has no if-version branches in its business logic.`},{from:`core`,to:`ver`,label:`200 Charge (latest shape)`,tone:`ok`,detail:`The response uses today’s field names and structure.`},{from:`ver`,to:`ver`,label:`downgrade: newest -> 2023-10-16`,detail:"Each version change module since 2023-10-16 is reversed in turn, for example re-adding a removed field and renaming `amount_details` back."},{from:`ver`,to:`gw`,label:`200 Charge (2023-10-16 shape)`,tone:`ok`,detail:`The body is now exactly what this client was built to parse.`},{from:`gw`,to:`client`,label:`200 + Deprecation + Sunset`,tone:`ok`,detail:`The client gets a working response plus machine-readable notice that this version will be turned off, with a link to the migration guide.`}]}),`
`,t.jsx(n.h2,{id:`design-for-compatibility-first`,children:`Design for compatibility first`}),`
`,t.jsx(n.h3,{id:`additive-changes-and-the-tolerant-reader`,children:`Additive changes and the tolerant reader`}),`
`,t.jsx(n.p,{children:`The cheapest version is the one you never create.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add, never change or remove`}),`: new fields, new endpoints, new optional parameters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tolerant reader`}),` (Martin Fowler's term, related to Postel's robustness principle): clients `,t.jsx(n.strong,{children:`ignore unknown fields`}),`, do not depend on field order, read only what they need, and handle unknown enum values with a default branch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server defaults`}),` for new request parameters keep old requests meaning the same thing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not leak internals`}),`: every field you expose is a promise. Start small.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treat enums as open`}),` and document it.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`expand-and-contract-for-apis`,children:`Expand and contract for APIs`}),`
`,t.jsxs(n.p,{children:[`When you must replace something (rename `,t.jsx(n.code,{children:`name`}),` into `,t.jsx(n.code,{children:`first_name`}),` and `,t.jsx(n.code,{children:`last_name`}),`), do it in phases instead of one breaking release.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Expand-contract: old and new live side by side until usage of the old one is zero
flowchart LR
  A["Step 1, expand: add first_name + last_name, keep name"] --> B["Step 2, migrate: SDKs, docs, partners move to new fields"]
  B --> C["Step 3, deprecate: mark name deprecated, send Deprecation + Sunset"]
  C --> D["Step 4, measure: track who still reads or sends name"]
  D -->|"usage is zero or sunset date reached"| E["Step 5, contract: remove name"]
  D -->|"still in use"| B
`})}),`
`,t.jsxs(n.p,{children:[`The same idea applies to databases (expand-contract migrations) and events. The key step is `,t.jsx(n.strong,{children:`measuring`}),` real usage per field or version before removing anything.`]}),`
`,t.jsx(n.h2,{id:`deprecation-and-sunset`,children:`Deprecation and sunset`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lifecycle of an API version or endpoint
stateDiagram-v2
  [*] --> Active
  Active --> Deprecated: successor released, Deprecation header sent
  Deprecated --> Sunset: Sunset date reached
  Sunset --> [*]: returns 410 Gone
  Deprecated --> Deprecated: reminders, usage tracking
`})}),`
`,t.jsx(n.p,{children:`Two standard response headers make deprecation machine-readable:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`HTTP/1.1 200 OK
Deprecation: @1767225599
Sunset: Wed, 31 Mar 2027 23:59:59 GMT
Link: <https://developer.acme.com/migrate/2025>; rel="deprecation"; type="text/html"
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:t.jsx(n.code,{children:`Deprecation`})}),` (RFC 9745, March 2025): when the resource was or will be deprecated, as a structured date (`,t.jsx(n.code,{children:`@`}),` + Unix seconds). It does not change behaviour; it is a hint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:t.jsx(n.code,{children:`Sunset`})}),` (RFC 8594, 2019): the HTTP date after which the resource is expected to stop working. It must not be earlier than the deprecation date.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`Link`}),` with `,t.jsx(n.code,{children:`rel="deprecation"`})]}),` points to human-readable migration docs.`]}),`
`]}),`
`,t.jsx(n.p,{children:`A good deprecation policy:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Publish a `,t.jsx(n.strong,{children:`minimum support window`}),` (for example 12 to 24 months for public APIs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Email owners`}),` of API keys still using the old version, based on actual traffic.`]}),`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:`brownouts`}),`: short, announced periods where the old version fails, so forgotten integrations surface before the final date.`]}),`
`,t.jsxs(n.li,{children:[`After sunset, return `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`410 Gone`})}),` with a body pointing to the migration guide rather than a confusing `,t.jsx(n.code,{children:`404`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`protobuf-and-grpc-compatibility-rules`,children:`Protobuf and gRPC compatibility rules`}),`
`,t.jsxs(n.p,{children:[`Protobuf identifies fields by `,t.jsx(n.strong,{children:`number`}),`, not name, which gives you strong compatibility if you follow the rules:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-protobuf`,children:`message Order {
  reserved 4, 7;                    // numbers of deleted fields, never reuse
  reserved "discount_code";         // old names, so JSON mapping stays safe
  string order_id = 1;
  int64 total_cents = 2;
  OrderStatus status = 3;
  string currency = 5;              // added later: old readers ignore it
  repeated LineItem items = 6;
}

enum OrderStatus {
  ORDER_STATUS_UNSPECIFIED = 0;     // zero value must be a safe default
  ORDER_STATUS_PAID = 1;
  ORDER_STATUS_SHIPPED = 2;
}
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never change a field's number`}),`, and `,t.jsx(n.strong,{children:`never reuse`}),` the number of a deleted field. Mark it `,t.jsx(n.code,{children:`reserved`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adding fields is safe`}),`: old readers skip unknown fields (and keep them when re-serialising).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Renaming`}),` a field is safe for binary, but breaks ProtoJSON and code that uses the name. Treat it as breaking for public APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Changing types`}),` is breaking, apart from a few wire-compatible pairs you should still avoid.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Moving a field into or out of a `,t.jsx(n.code,{children:`oneof`})]}),` is not safe.`]}),`
`,t.jsxs(n.li,{children:[`Enums need a `,t.jsx(n.strong,{children:`zero value`}),` like `,t.jsx(n.code,{children:`UNSPECIFIED`}),`, and readers must handle unknown values.`]}),`
`,t.jsxs(n.li,{children:[`Put the major version in the `,t.jsx(n.strong,{children:`package name`}),` (`,t.jsx(n.code,{children:`acme.orders.v1`}),`, then `,t.jsx(n.code,{children:`v2`}),` alongside it), as Google's API guidelines recommend.`]}),`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`buf breaking`})}),` in CI to compare every change against the last released schema.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`contract-testing-with-pact`,children:`Contract testing with Pact`}),`
`,t.jsxs(n.p,{children:[`Schema diffs catch structural breaks. `,t.jsx(n.strong,{children:`Consumer-driven contract tests`}),` catch the case where the provider still matches its schema but changed something a specific consumer relies on.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Consumer-driven contract testing: consumers publish expectations, providers verify them before deploying
sequenceDiagram
  autonumber
  participant C as Web app consumer
  participant B as Pact Broker
  participant P as Order API provider
  C->>C: Unit test against Pact mock server
  C->>B: Publish pact: GET /orders/42 needs id, status, total
  P->>B: Fetch pacts for all consumers
  P->>P: Replay each interaction against the real provider
  P->>B: Publish verification result
  C->>B: can-i-deploy web-app to production?
  B-->>C: Yes, verified against the deployed provider version
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`consumer`}),` writes tests that describe the requests it makes and the response fields it needs. Pact records them as a `,t.jsx(n.strong,{children:`pact file`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`provider`}),` CI downloads all consumers' pacts and replays them against itself. If a change breaks any consumer, the provider build fails before release.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:t.jsx(n.code,{children:`can-i-deploy`})}),` checks the broker's matrix of verified versions before each deploy.`]}),`
`,t.jsx(n.li,{children:`Pact works best between teams in one organisation. For public APIs, rely on OpenAPI or Protobuf diffs plus usage data.`}),`
`]}),`
`,t.jsx(n.h2,{id:`openapi-as-the-contract`,children:`OpenAPI as the contract`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Keep an `,t.jsx(n.strong,{children:`OpenAPI`}),` document as the source of truth, either written first (design-first) or generated from code, and check it in.`]}),`
`,t.jsxs(n.li,{children:[`Run a `,t.jsx(n.strong,{children:`breaking-change diff`}),` (for example `,t.jsx(n.code,{children:`oasdiff`}),`) in CI against the last released spec.`]}),`
`,t.jsxs(n.li,{children:[`Generate `,t.jsx(n.strong,{children:`SDKs, docs, mocks and validation`}),` from it so they cannot drift.`]}),`
`,t.jsxs(n.li,{children:[`Mark deprecated operations and fields with `,t.jsx(n.code,{children:`deprecated: true`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-explicit-versions`,children:`Advantages and disadvantages of explicit versions`}),`
`,t.jsx(i,{pros:[`Old clients keep working while new ones get improvements`,`Clear communication: clients know exactly what contract they use`,`Lets you fix design mistakes that additive changes cannot`,`Per-account pinning (Stripe style) makes upgrades opt-in and testable`],cons:[`Every live version is code to maintain, test and secure`,`Major path versions tend to become big-bang rewrites that nobody migrates to`,`Fragmented documentation and SDKs`,`Clients still eventually have to migrate, which costs them time`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`additive evolution`}),`; version only for real breaking changes.`]}),`
`,t.jsxs(n.li,{children:[`Pick `,t.jsx(n.strong,{children:`one`}),` versioning scheme and use it consistently across the API.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`business logic on the latest version only`}),`; translate old versions at the edge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure usage`}),` per version and per field before deprecating, and track who the callers are.`]}),`
`,t.jsxs(n.li,{children:[`Communicate with `,t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`Deprecation`}),` and `,t.jsx(n.code,{children:`Sunset`}),` headers`]}),`, changelogs, emails and brownouts.`]}),`
`,t.jsxs(n.li,{children:[`Automate compatibility checks: `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`oasdiff`})}),`, `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`buf breaking`})}),`, GraphQL schema checks, and `,t.jsx(n.strong,{children:`Pact`}),` for internal consumers.`]}),`
`,t.jsxs(n.li,{children:[`Document `,t.jsx(n.strong,{children:`enums as open`}),`, make clients tolerant readers, and give SDKs a sane default version.`]}),`
`,t.jsxs(n.li,{children:[`Version `,t.jsx(n.strong,{children:`events and webhooks`}),` too; they are APIs with even less control over readers.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),`: date-based versions pinned per account, the `,t.jsx(n.code,{children:`Stripe-Version`}),` header for testing upgrades, and twice-yearly major releases since 2024.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub REST API`}),`: moved from media-type versioning (`,t.jsx(n.code,{children:`application/vnd.github.v3+json`}),`) to a date header, `,t.jsx(n.code,{children:`X-GitHub-Api-Version: 2022-11-28`}),`. Its GraphQL API evolves with field deprecations instead of versions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Azure`}),`: every request carries `,t.jsx(n.code,{children:`?api-version=YYYY-MM-DD`}),`, and each service publishes the versions it supports.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Cloud APIs`}),`: major version in the path and package (`,t.jsx(n.code,{children:`v1`}),`, `,t.jsx(n.code,{children:`v1beta1`}),`), with Protobuf compatibility rules described in Google's API Improvement Proposals.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RFC 9745 (March 2025)`}),` standardised the `,t.jsx(n.code,{children:`Deprecation`}),` response header and the `,t.jsx(n.code,{children:`deprecation`}),` link relation, complementing the `,t.jsx(n.code,{children:`Sunset`}),` header from RFC 8594. Gateways and API platforms are starting to emit both.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe's release model`}),` (since `,t.jsx(n.code,{children:`2024-09-30.acacia`}),`) combines safe monthly versions with twice-yearly named majors: Acacia, Basil, Clover, Dahlia and Endive so far. It has become a reference for SaaS APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenAPI 3.2 (September 2025)`}),` is backward compatible with 3.1 and adds hierarchical tags, streaming responses, and support for the `,t.jsx(n.code,{children:`QUERY`}),` method. Overlays and Arazzo (multi-step workflows) are maturing alongside it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protobuf Editions`}),` let schemas change individual feature defaults over time instead of a hard proto2 to proto3 jump. Buf's `,t.jsx(n.code,{children:`buf breaking`}),` checks have become a common CI gate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI agents as API clients`}),`: agents calling APIs through tool protocols depend heavily on accurate, stable schemas, which raises the cost of silent breaking changes.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`API versioning`}),t.jsx(n.th,{children:`Feature flags`}),t.jsx(n.th,{children:`Schema registry compatibility`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Controls`}),t.jsx(n.td,{children:`Which contract a client sees`}),t.jsx(n.td,{children:`Which behaviour a user sees`}),t.jsx(n.td,{children:`Which message schemas producers may publish`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Audience`}),t.jsx(n.td,{children:`External or internal API clients`}),t.jsx(n.td,{children:`End users, cohorts`}),t.jsx(n.td,{children:`Producers and consumers of events`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lifetime`}),t.jsx(n.td,{children:`Months to years`}),t.jsx(n.td,{children:`Days to weeks`}),t.jsx(n.td,{children:`Life of the topic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical tool`}),t.jsx(n.td,{children:`Gateway, version modules, path routing`}),t.jsx(n.td,{children:`LaunchDarkly, Unleash, OpenFeature`}),t.jsx(n.td,{children:`Confluent Schema Registry, Apicurio, Buf Schema Registry`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An API is like a `,t.jsx(n.strong,{children:`power socket`}),`. You can make the power station bigger, greener and cheaper without anyone noticing, as long as the socket shape stays the same (additive changes). If you must change the plug, you sell adapters (version transformation layer), announce the date the old sockets will be removed (Sunset), and keep both kinds in the wall for a long time.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`What counts as a breaking API change?`,children:t.jsxs(n.p,{children:[`Anything that makes an existing, correct client fail or behave differently: removing or renaming fields or endpoints, changing types or units, making optional inputs required, tightening validation, changing defaults, status codes or error formats, and adding enum values that clients do not handle. Adding endpoints, optional parameters and response fields is non-breaking `,t.jsx(n.strong,{children:`if`}),` clients are tolerant readers.`]})}),`
`,t.jsxs(o,{q:`URI versioning vs header versioning: which would you choose?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`URI versioning`}),` (`,t.jsx(n.code,{children:`/v1/...`}),`) is visible, trivial to route at a gateway and cache-friendly. It suits public APIs where clarity matters. `,t.jsx(n.strong,{children:`Header versioning`}),` keeps URLs stable and allows fine-grained or date-based versions, but is easy to forget and needs `,t.jsx(n.code,{children:`Vary`}),` for caches.`]}),t.jsxs(n.p,{children:[`A practical answer: a `,t.jsx(n.strong,{children:`major version in the path`}),` that changes very rarely, plus `,t.jsx(n.strong,{children:`additive evolution`}),` inside it. For APIs with many paying integrators, consider `,t.jsx(n.strong,{children:`date-based pinned versions`}),` like Stripe, which make upgrades opt-in per account.`]})]}),`
`,t.jsx(o,{q:`How does Stripe support hundreds of old API versions without hundreds of code paths?`,children:t.jsxs(n.p,{children:[`Business logic only implements the `,t.jsx(n.strong,{children:`latest`}),` version. Each breaking change ships with a `,t.jsx(n.strong,{children:`version change module`}),` that describes how to transform the new response (and request) into the old shape. When a request arrives pinned to an old date, the request is upgraded to the current shape, handled, and the response is passed backwards through each module, newest to oldest, until it matches that date. Accounts are pinned to their first version, and the `,t.jsx(n.code,{children:`Stripe-Version`}),` header overrides it for testing.`]})}),`
`,t.jsx(o,{q:`How do you safely remove a field from a public API?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expand`}),`: add the replacement and document it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deprecate`}),`: mark the old field deprecated in the spec, send `,t.jsx(n.code,{children:`Deprecation`}),`, `,t.jsx(n.code,{children:`Sunset`}),` and a `,t.jsx(n.code,{children:`Link`}),` to migration docs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure`}),`: log which clients still read or send the field.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Communicate`}),`: email those owners, run brownouts before the date.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contract`}),`: remove it after the sunset date (or only in the next major version), returning clear errors.`]}),`
`]})}),`
`,t.jsx(o,{q:`What are the compatibility rules for Protobuf schemas?`,children:t.jsxs(n.p,{children:[`Never change or reuse field `,t.jsx(n.strong,{children:`numbers`}),`; mark deleted ones (and names) as `,t.jsx(n.code,{children:`reserved`}),`. Adding fields is safe because unknown fields are skipped. Do not change field types, move fields in or out of a `,t.jsx(n.code,{children:`oneof`}),`, or rename fields used in JSON mapping. Enums need a zero `,t.jsx(n.code,{children:`UNSPECIFIED`}),` value and readers must handle unknown values. Put the major version in the package (`,t.jsx(n.code,{children:`orders.v1`}),`), and enforce all this with `,t.jsx(n.code,{children:`buf breaking`}),` in CI.`]})}),`
`,t.jsx(o,{q:`What is consumer-driven contract testing and when is it useful?`,children:t.jsxs(n.p,{children:[`Each `,t.jsx(n.strong,{children:`consumer`}),` writes tests declaring the requests it makes and the response fields it relies on; Pact turns them into a contract file published to a broker. The `,t.jsx(n.strong,{children:`provider`}),` replays all consumers' contracts against itself in CI, so a change that breaks any real consumer fails the provider's build. `,t.jsx(n.code,{children:`can-i-deploy`}),` checks compatibility before release. It is most useful for `,t.jsx(n.strong,{children:`internal microservices`}),` where you know the consumers; for public APIs, use schema diffs and usage analytics instead.`]})}),`
`,t.jsx(o,{q:`What is the tolerant reader pattern?`,children:t.jsxs(n.p,{children:[`Clients read only the fields they need, `,t.jsx(n.strong,{children:`ignore unknown fields`}),`, do not rely on field order, and handle unexpected enum values with a safe default. It lets servers add fields and values without breaking anyone, and it is what makes 'additive changes are non-breaking' actually true. Strict schema validation that rejects unknown fields on the client side defeats it.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Compatibility is cheaper than versioning: `,t.jsx(n.strong,{children:`add, do not change`}),`, and make clients `,t.jsx(n.strong,{children:`tolerant readers`}),`. When you must break, version explicitly, keep business logic on the latest version and `,t.jsx(n.strong,{children:`translate old versions at the edge`}),`, announce with `,t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`Deprecation`}),` and `,t.jsx(n.code,{children:`Sunset`})]}),`, measure usage before removing anything, and let `,t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`oasdiff`}),`, `,t.jsx(n.code,{children:`buf breaking`}),` and Pact`]}),` catch breaks in CI.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};