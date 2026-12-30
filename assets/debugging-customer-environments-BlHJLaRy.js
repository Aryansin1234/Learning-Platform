import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Debugging in Customer Environments`,summary:`How forward deployed engineers debug software running inside a customer's network without direct access: support bundles, diagnostic CLIs, log collection and screen-share sessions, structured incident triage, proxies and TLS interception, DNS and firewalls, SSO failures, data and scale problems, local reproduction, LLM trace replay and prompt diffs, customer-facing RCAs and a runbook template.`,level:`Intermediate`,tags:[`forward deployed`,`debugging`,`support bundle`,`incident triage`,`proxy`,`TLS interception`,`DNS`,`SSO`,`SAML`,`OIDC`,`RCA`,`runbook`,`LLM tracing`],order:9};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`In a customer's environment you usually `,t.jsx(n.strong,{children:`cannot SSH in, cannot see their dashboards and cannot change their network`}),`. Debugging becomes a remote, collaborative investigation: ship software that can `,t.jsx(n.strong,{children:`diagnose itself`}),` (health checks, a diagnostic CLI, a one-command `,t.jsx(n.strong,{children:`support bundle`}),` with redaction), run `,t.jsx(n.strong,{children:`structured triage`}),` (impact, timeline, what changed, hypotheses ranked by likelihood and cost to test), and know the usual suspects in enterprise networks: `,t.jsx(n.strong,{children:`proxies, TLS interception, DNS, firewalls, idle timeouts`}),`, `,t.jsx(n.strong,{children:`SSO misconfiguration`}),`, `,t.jsx(n.strong,{children:`data shapes you never saw`}),` and `,t.jsx(n.strong,{children:`scale`}),` ten times bigger than your tests. For LLM systems, add `,t.jsx(n.strong,{children:`trace replay`}),` and `,t.jsx(n.strong,{children:`prompt diffs`}),`. Finish with a clear, blameless, customer-facing `,t.jsx(n.strong,{children:`RCA`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Debugging in customer environments`}),` is finding and fixing faults in software that runs on infrastructure you do not control: the customer's cloud account, data centre, Kubernetes cluster or laptops, behind their proxies and identity provider, on their data. Access is indirect (through the customer's engineers, screen shares, exported logs), changes need their approval, and every action is visible to the customer.`]}),`
`,t.jsxs(n.p,{children:[`It is closely related to `,t.jsx(n.a,{href:`#/architecture-ops/incident-response`,children:`Incident Response`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`Observability`}),`, but constrained by access, trust and change control. Deployment models are covered in `,t.jsx(n.a,{href:`#/forward-deployed/customer-environment-deployments`,children:`Deploying into Customer Environments`}),`.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Most failures in customer deployments are environmental`}),`, not logic bugs: a proxy strips a header, a corporate CA is missing, a firewall closes idle connections, DNS resolves differently inside the VPC.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time to resolution is trust.`}),` A customer who sees a calm, methodical engineer forgives the bug. One who sees guesswork and "works on my machine" escalates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Every round trip is expensive.`}),` If each question takes a day for the customer's admin to answer, a ten-question investigation takes two weeks. Tooling that collects everything at once is the biggest lever.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security constraints are real.`}),` You may not be allowed to see production data, so debugging must work with redacted logs and metadata.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lessons become product.`}),` Every recurring customer issue is a missing diagnostic, a better error message or a preflight check.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`debugging-without-direct-access`,children:`Debugging without direct access`}),`
`,t.jsx(n.h3,{id:`design-the-product-to-debug-itself`,children:`Design the product to debug itself`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Diagnostic surface built into a customer-hosted product
flowchart LR
  subgraph Customer["Customer environment"]
    ADMIN(["Customer admin"])
    CLI["diag CLI"]
    APP["Product services"]
    HC["/healthz and /readyz"]
    PRE["Preflight checks"]
    LOGS[("Local logs and traces")]
    BUNDLE["Support bundle · redacted tarball"]
  end
  subgraph Vendor["Vendor"]
    UPLOAD["Secure upload portal"]
    ANALYZE["Bundle analyzers"]
    FDE(["FDE"])
  end
  ADMIN --> CLI
  CLI --> PRE
  CLI --> HC
  CLI --> LOGS
  APP --> LOGS
  CLI --> BUNDLE
  BUNDLE -- "admin uploads" --> UPLOAD
  UPLOAD --> ANALYZE
  ANALYZE --> FDE
`})}),`
`,t.jsx(n.p,{children:`What to build in from day one:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Health and readiness endpoints`}),` that check each dependency (database, object store, identity provider, model endpoint, vector store) and say which one failed and why.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Preflight checks`}),` run before install and on demand: DNS resolution of required hosts, outbound connectivity through the proxy, TLS handshake and certificate chain, clock skew, permissions on cloud resources, Kubernetes version and resources.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A diagnostic CLI`}),` that runs checks and prints human-readable results, so the customer admin can run it and paste the output.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A support bundle command`}),`: one command that collects versions, config (secrets removed), recent logs, events, resource usage, check results and recent traces into a tarball, with `,t.jsx(n.strong,{children:`redaction`}),` applied before it leaves the machine, and a manifest the customer can inspect.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured logs with correlation IDs`}),`, surfaced in the UI ("Error reference 7f3a..."), so a user can report a specific request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verbose mode toggles`}),` at runtime, scoped and time-limited, rather than restarting with debug logging.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`For Kubernetes deployments, open-source tooling exists for this pattern, for example the Troubleshoot project from Replicated, which defines preflight checks and support bundle collectors and analyzers in YAML. Standard commands such as `,t.jsx(n.code,{children:`kubectl cluster-info dump`}),`, `,t.jsx(n.code,{children:`kubectl get events`}),` and `,t.jsx(n.code,{children:`kubectl logs --previous`}),` cover the basics.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`#!/usr/bin/env bash
# support-bundle.sh: collect diagnostics for vendor support, redacted before export
set -euo pipefail
NS="\${1:-acme-ai}"
OUT="bundle-$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$OUT"

kubectl -n "$NS" get all,cm,ing,pvc -o wide  > "$OUT/resources.txt"
kubectl -n "$NS" get events --sort-by=.lastTimestamp > "$OUT/events.txt"
kubectl -n "$NS" describe pods               > "$OUT/pods-describe.txt"

for p in $(kubectl -n "$NS" get pods -o name); do
  n="\${p#pod/}"
  kubectl -n "$NS" logs "$p" --all-containers --since=6h      > "$OUT/logs-$n.txt" 2>&1 || true
  kubectl -n "$NS" logs "$p" --all-containers --previous      > "$OUT/logs-$n-prev.txt" 2>&1 || true
done

kubectl -n "$NS" exec deploy/api -- /app/diag check --json   > "$OUT/diag.json" || true
kubectl -n "$NS" exec deploy/api -- /app/diag config --redact > "$OUT/config.txt" || true

# Redact emails, bearer tokens and long keys before anything leaves the cluster
find "$OUT" -type f -exec sed -E -i.bak \\
  -e 's/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}/<email>/g' \\
  -e 's/(Bearer )[A-Za-z0-9._-]+/\\1<token>/g' \\
  -e 's/(sk|key|token)[-_][A-Za-z0-9]{16,}/<secret>/g' {} \\;
find "$OUT" -name '*.bak' -delete
tar czf "$OUT.tgz" "$OUT"
echo "Review $OUT/ then upload $OUT.tgz via the support portal"
`})}),`
`,t.jsx(n.h3,{id:`log-collection-when-there-is-no-bundle`,children:`Log collection when there is no bundle`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Ask for `,t.jsx(n.strong,{children:`exact commands`}),` to run, copy-pasteable, with expected output described. "Can you send logs?" produces a screenshot of the wrong file.`]}),`
`,t.jsxs(n.li,{children:[`Ask for a `,t.jsx(n.strong,{children:`time window`}),` and `,t.jsx(n.strong,{children:`timezone`}),`, and for logs from both sides of a connection (client and server, app and proxy).`]}),`
`,t.jsxs(n.li,{children:[`Ask for `,t.jsx(n.strong,{children:`one failing and one working example`}),` (request ID, user, timestamp). Comparing them is faster than reading everything.`]}),`
`,t.jsx(n.li,{children:`Respect their policies: some customers must review logs before sharing, or can only share through their ticketing system.`}),`
`]}),`
`,t.jsx(n.h3,{id:`screen-share-debugging`,children:`Screen-share debugging`}),`
`,t.jsx(n.p,{children:`Screen shares are high bandwidth but expensive, since the customer's engineer is typing for you.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prepare a plan`}),` before the call: hypotheses and the commands to test each, ordered by information gained per minute.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Narrate and explain`}),` why you ask for each command; you are also teaching their team.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ask them to type`}),`; never take remote control unless policy allows and they offer, and never ask for their credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capture everything`}),` and send a written summary after the call with next steps and owners. Propose production changes through their change process rather than applying them on the fly.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`structured-incident-triage`,children:`Structured incident triage`}),`
`,t.jsx(n.p,{children:`When something breaks in a customer environment, start with structure, not with logs.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`TRIAGE CHECKLIST (first 15 minutes)
1. Impact        Who is affected? All users, one team, one feature? Since when?
                 Severity using the agreed scale (Sev1 down / Sev2 degraded / Sev3 minor)
2. Timeline      First report, first error in logs, any deploys or config changes
3. What changed  Our release? Their change: proxy, IdP, certificates, firewall,
                 OS patching, data volume, new users, model provider change?
4. Scope         Reproducible for everyone or specific users, browsers, networks, data?
5. Mitigate      Is there a safe rollback, feature flag or workaround now?
6. Hypotheses    List, rank by likelihood x ease of testing, test cheapest first
7. Comms         Incident channel, single owner, next update time promised
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Triage flow: mitigate first, then diagnose
stateDiagram-v2
  [*] --> Reported
  Reported --> Assessed: impact and severity set
  Assessed --> Mitigating: workaround or rollback exists
  Assessed --> Investigating: no safe mitigation
  Mitigating --> Investigating: impact contained
  Investigating --> Hypothesis: collect bundle and examples
  Hypothesis --> Investigating: disproved
  Hypothesis --> Fixing: confirmed
  Fixing --> Verifying: fix applied with customer approval
  Verifying --> Investigating: still failing
  Verifying --> Resolved: customer confirms
  Resolved --> RCA: within agreed days
  RCA --> [*]
`})}),`
`,t.jsx(n.p,{children:`Habits that matter:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mitigate before you understand`}),`, if a safe option exists: roll back, disable the feature with a flag, route to a fallback model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`"What changed?"`}),` is the most productive question. Customers often do not know their own changes: ask specifically about proxy rules, certificate renewals, IdP policy changes, OS updates and security agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep a hypothesis log`}),`: hypothesis, evidence for and against, test, result. It avoids going in circles and becomes the RCA timeline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Change one thing at a time`}),` and record it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`network-issues`,children:`Network issues`}),`
`,t.jsx(n.p,{children:`Enterprise networks are the top source of "works in our cloud, fails at the customer" problems.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Symptom`}),t.jsx(n.th,{children:`Likely cause`}),t.jsx(n.th,{children:`How to confirm`}),t.jsx(n.th,{children:`Typical fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`certificate verify failed`}),`, `,t.jsx(n.code,{children:`unable to get local issuer certificate`})]}),t.jsx(n.td,{children:`TLS interception proxy re-signing traffic with a corporate CA`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`openssl s_client -showcerts`}),` shows issuer is the corporate CA`]}),t.jsx(n.td,{children:`Add the corporate CA to the app trust store`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Timeouts to external APIs only`}),t.jsx(n.td,{children:`Outbound blocked or proxy not configured`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`curl -v`}),` with and without `,t.jsx(n.code,{children:`HTTPS_PROXY`})]}),t.jsx(n.td,{children:`Set proxy env vars, request firewall allow-list`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Internal calls broken after proxy set`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`NO_PROXY`}),` missing internal hosts or cluster CIDRs`]}),t.jsxs(n.td,{children:[`Request goes to proxy in `,t.jsx(n.code,{children:`curl -v`}),` output`]}),t.jsxs(n.td,{children:[`Add service domains and CIDRs to `,t.jsx(n.code,{children:`NO_PROXY`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Streaming responses arrive all at once`}),t.jsx(n.td,{children:`Proxy or load balancer buffering SSE`}),t.jsx(n.td,{children:`Response arrives only at completion`}),t.jsx(n.td,{children:`Disable buffering, use heartbeats, or fall back to polling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Long requests fail at a round number of seconds`}),t.jsx(n.td,{children:`Idle or request timeout on proxy, LB or firewall`}),t.jsx(n.td,{children:`Failures cluster at exactly 60 or 300 s`}),t.jsx(n.td,{children:`Raise timeout, send keepalives, make work asynchronous`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`WebSockets fail to connect`}),t.jsx(n.td,{children:`Proxy does not allow Upgrade`}),t.jsx(n.td,{children:`400 or 403 on upgrade request`}),t.jsx(n.td,{children:`Proxy rule change or fallback transport`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Works by IP, fails by name`}),t.jsx(n.td,{children:`DNS: split horizon, private zone, stale cache`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`dig`}),` from inside the pod vs from a laptop`]}),t.jsx(n.td,{children:`Fix private DNS zone or resolver forwarding`})]})]})]}),`
`,t.jsx(n.h3,{id:`tls-interception-in-practice`,children:`TLS interception in practice`}),`
`,t.jsxs(n.p,{children:[`Many enterprises route outbound HTTPS through a security gateway that decrypts and re-encrypts traffic using a `,t.jsx(n.strong,{children:`corporate root CA`}),` installed on managed machines. Your containers do not have that CA, so every TLS call fails. Each runtime reads trust stores differently:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# See who actually signed the certificate you receive
openssl s_client -connect api.model-provider.example:443 \\
  -servername api.model-provider.example -showcerts </dev/null 2>/dev/null \\
  | openssl x509 -noout -issuer -subject -dates

# Check the proxy path and TLS handshake verbosely
curl -v --proxy "$HTTPS_PROXY" https://api.model-provider.example/health

# Common ways to trust a corporate CA bundle
export SSL_CERT_FILE=/etc/ssl/certs/corp-ca-bundle.pem        # OpenSSL-based tools, Go on Linux
export REQUESTS_CA_BUNDLE=/etc/ssl/certs/corp-ca-bundle.pem   # Python requests
export NODE_EXTRA_CA_CERTS=/etc/ssl/certs/corp-ca.pem          # Node.js
keytool -importcert -alias corp-ca -file corp-ca.pem \\
  -keystore "$JAVA_HOME/lib/security/cacerts" -storepass changeit -noprompt   # Java
`})}),`
`,t.jsxs(n.p,{children:[`Make this a `,t.jsx(n.strong,{children:`supported configuration`}),` (a Helm value or config option for an extra CA bundle) rather than a per-customer hack, and never "fix" it by disabling certificate verification.`]}),`
`,t.jsx(n.h3,{id:`dns-and-firewalls`,children:`DNS and firewalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Run DNS checks `,t.jsx(n.strong,{children:`from where the software runs`}),` (inside the pod or VM), not from the admin's laptop. Private endpoints often resolve differently inside the VPC.`]}),`
`,t.jsxs(n.li,{children:[`In Kubernetes, check `,t.jsx(n.code,{children:`ndots`}),` and search domains: short names can cause many extra lookups and slow, flaky resolution.`]}),`
`,t.jsxs(n.li,{children:[`Ask for the firewall rule set as `,t.jsx(n.strong,{children:`source, destination, port, protocol`}),` and test each with a TCP connect (`,t.jsx(n.code,{children:`nc -vz host 443`}),`) before blaming the app.`]}),`
`,t.jsxs(n.li,{children:[`Keep a published `,t.jsx(n.strong,{children:`egress allow-list`}),` (hostnames and ports) in your install docs; it prevents many incidents.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`auth-and-sso-issues`,children:`Auth and SSO issues`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Symptom`}),t.jsx(n.th,{children:`Likely cause`}),t.jsx(n.th,{children:`Check`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SAML "invalid audience" or "recipient mismatch"`}),t.jsx(n.td,{children:`Entity ID or ACS URL in the IdP differs from app config`}),t.jsx(n.td,{children:`Decode the assertion and compare values exactly, including trailing slash`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SAML "assertion not yet valid" or expired`}),t.jsx(n.td,{children:`Clock skew between IdP and app hosts`}),t.jsx(n.td,{children:`Compare host time with NTP; allow small skew`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Signature validation failed after months of working`}),t.jsx(n.td,{children:`IdP signing certificate rotated`}),t.jsx(n.td,{children:`Compare certificate fingerprint in IdP metadata and app config`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`User logs in but has no permissions`}),t.jsx(n.td,{children:`Group or role attribute missing or renamed`}),t.jsx(n.td,{children:`Inspect assertion attributes or ID token claims`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Some users have no groups in the token`}),t.jsx(n.td,{children:`Group claim limit exceeded; for example Microsoft Entra ID replaces groups with an overage indicator above a limit`}),t.jsx(n.td,{children:`Look for overage claims; fetch groups via Graph API or filter groups`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OIDC "issuer mismatch"`}),t.jsx(n.td,{children:`Tenant-specific vs common issuer URL, or proxy rewriting the host`}),t.jsxs(n.td,{children:[`Compare `,t.jsx(n.code,{children:`iss`}),` in token with configured issuer`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redirect loop after login`}),t.jsx(n.td,{children:`Cookie dropped: SameSite, domain, or HTTPS terminated at proxy without forwarded headers`}),t.jsxs(n.td,{children:[`Browser dev tools, check `,t.jsx(n.code,{children:`X-Forwarded-Proto`}),` handling`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`New employees cannot access`}),t.jsx(n.td,{children:`SCIM provisioning failing or not assigned to app`}),t.jsx(n.td,{children:`IdP provisioning logs`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% SP-initiated SAML login and where it typically breaks
sequenceDiagram
  participant B as Browser
  participant P as Corporate proxy
  participant A as App · SP
  participant I as Customer IdP
  B->>A: GET /app
  A-->>B: redirect with AuthnRequest
  B->>I: AuthnRequest, user signs in with MFA
  I-->>B: signed assertion, audience, groups
  B->>P: POST assertion to ACS URL
  P->>A: forwarded, TLS terminated
  A->>A: check signature, audience, time window
  Note over A: breaks here on cert rotation, skew, wrong entity ID
  A-->>B: session cookie
  Note over B,A: breaks here on SameSite or missing X-Forwarded-Proto
`})}),`
`,t.jsxs(n.p,{children:[`Tools: browser developer tools, a SAML tracer extension to capture assertions, `,t.jsx(n.code,{children:`jwt`}),` decoding (never paste production tokens into public websites), and the IdP's sign-in logs, which the customer's identity team can read for you. Background in `,t.jsx(n.a,{href:`#/security/authn-authz`,children:`Authentication and Authorization`}),`.`]}),`
`,t.jsx(n.h2,{id:`data-issues`,children:`Data issues`}),`
`,t.jsx(n.p,{children:`Customer data is always stranger than test data.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Encoding and format`}),`: Windows-1252 files labelled UTF-8, BOMs, mixed date formats, decimal commas, scanned PDFs without a text layer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shape and size`}),`: a field that is "always" present is null for 3% of records; one customer has a document with 4,000 pages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema drift`}),`: a source system upgrade renames a column; a CDC feed starts sending a new type.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Permissions`}),`: users cannot see results because ACL sync failed, not because search is broken.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Approach: get `,t.jsx(n.strong,{children:`one failing record`}),` (or its metadata and a redacted version), reproduce against it, then write a `,t.jsx(n.strong,{children:`data profile`}),` job that runs on their side and reports distributions, null rates and outliers without exporting raw data. Add the case to tests and, for AI systems, to the golden set. See `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-data-integration`,children:`Enterprise Data Integration`}),`.`]}),`
`,t.jsx(n.h2,{id:`performance-at-the-customers-scale`,children:`Performance at the customer's scale`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ask for numbers early`}),`: rows, documents, users, request rates, peak hours. Your test with 10,000 documents says little about their 40 million.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Their hardware and quotas are not yours`}),`: smaller nodes, shared databases, storage with low IOPS, GPU quotas, model provider rate limits on their account.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Find the bottleneck with their metrics`}),`: CPU, memory, disk, network, connection pools, queue depth, and for LLM systems, tokens per minute limits and time to first token.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classic surprises`}),`: N+1 queries on big tenants, missing indexes on columns only they filter by, full re-indexes triggered by a small change, a single hot partition, a noisy neighbour on shared infrastructure, a virus scanner inspecting every file write.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reproduce at scale`}),` with synthetic data matching their profile rather than guessing (see `,t.jsx(n.a,{href:`#/foundations/scalability`,children:`Scalability`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`reproducing-locally`,children:`Reproducing locally`}),`
`,t.jsx(n.p,{children:`The goal is to move the problem from their environment to yours.`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Match versions`}),` exactly: product version, config, model and prompt versions, OS and runtime, dependency versions from the bundle.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recreate the environment feature that matters`}),`: run a TLS-intercepting proxy locally (for example mitmproxy) to reproduce CA problems, a SAML IdP in a container to reproduce SSO issues, or `,t.jsx(n.code,{children:`tc`}),` to add latency and packet loss.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use their data shape`}),`, synthesised from a profile or a redacted sample.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write a failing test`}),` before fixing. It proves the fix and prevents regressions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`When you cannot reproduce`}),`, add targeted instrumentation in a patch release, agree with the customer to deploy it, and collect again.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# docker-compose for reproducing a customer network: corporate proxy with TLS interception
services:
  proxy:
    image: mitmproxy/mitmproxy
    command: mitmdump --listen-port 8080
    volumes: ["./mitm-ca:/home/mitmproxy/.mitmproxy"]
  app:
    image: acme/ai-app:4.12.3          # exact version from the support bundle
    environment:
      HTTPS_PROXY: http://proxy:8080
      NO_PROXY: localhost,db,vector
      EXTRA_CA_BUNDLE: /certs/mitmproxy-ca-cert.pem   # remove to reproduce the failure
    volumes: ["./mitm-ca:/certs:ro"]
    depends_on: [proxy]
`})}),`
`,t.jsx(n.h2,{id:`llm-specific-debugging`,children:`LLM-specific debugging`}),`
`,t.jsxs(n.p,{children:[`LLM systems add non-determinism and many moving parts: prompt templates, retrieved context, tools, model versions and sampling settings. Debugging needs `,t.jsx(n.strong,{children:`traces`}),` that capture all of them (see `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps Observability`}),`).`]}),`
`,t.jsx(n.h3,{id:`trace-replay`,children:`Trace replay`}),`
`,t.jsxs(n.p,{children:[`Record, for every request: prompt template ID and version, fully rendered messages, retrieved chunk IDs and scores, tool calls with inputs and outputs, model name and version, parameters (temperature, max tokens), and the response. Then you can `,t.jsx(n.strong,{children:`replay`}),` the exact call.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Replay a production trace locally and diff against a candidate change
import json, difflib

def load_trace(path):
    return json.load(open(path))     # exported from the tracing store, PII redacted

def replay(trace, model=None, prompt_override=None, temperature=0.0):
    msgs = trace["messages"] if prompt_override is None else prompt_override(trace)
    return llm.chat(model=model or trace["model"], messages=msgs,
                    temperature=temperature, tools=trace.get("tools"))

def prompt_diff(old_msgs, new_msgs):
    a = "\\n".join(m["content"] for m in old_msgs if isinstance(m.get("content"), str))
    b = "\\n".join(m["content"] for m in new_msgs if isinstance(m.get("content"), str))
    return "\\n".join(difflib.unified_diff(a.splitlines(), b.splitlines(), lineterm=""))

t = load_trace("traces/req_7f3a.json")
print("model", t["model"], "prompt", t["prompt_version"], "chunks", t["retrieved_ids"])
same = [replay(t)["content"] for _ in range(5)]
print("stable across 5 runs:", len(set(same)) == 1)
`})}),`
`,t.jsx(n.h3,{id:`a-debugging-checklist-for-bad-llm-outputs`,children:`A debugging checklist for bad LLM outputs`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Was the right context there?`}),` Check retrieved chunks. Most RAG "hallucinations" are retrieval misses, stale index entries or permission filters removing the right document.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Was the context truncated?`}),` Count tokens; long histories or big documents silently push instructions or key passages out (see `,t.jsx(n.a,{href:`#/ai-llm/tokens-context-sampling`,children:`Tokens, Context and Sampling`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`What changed?`}),` Diff prompt template versions, model versions, retrieval config, and tool schemas between a good and a bad period. A `,t.jsx(n.strong,{children:`prompt diff`}),` often explains a regression immediately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Is it reproducible?`}),` Replay at temperature 0 several times. If outputs vary, the issue may be borderline instructions; if stable, it is deterministic and easier to fix.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Did a tool return something odd?`}),` Inspect tool outputs; agents faithfully act on bad data, and injected instructions in documents or emails show up here.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Is it the provider?`}),` Check provider status, error rates, rate limit responses and latency. Some issues are capacity or regional.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add the case to the eval set`}),` before fixing, then confirm the fix does not regress others (see `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`).`]}),`
`]}),`
`,t.jsx(c,{title:`Debugging a broken AI assistant at a bank with no direct access`,height:410,nodes:[{id:`user`,label:`Bank analyst`,sub:`reports blank answers`,x:8,y:20,kind:`user`},{id:`admin`,label:`Bank platform admin`,sub:`runs commands`,x:8,y:80,kind:`user`},{id:`app`,label:`Assistant API`,sub:`customer VPC`,x:40,y:50,kind:`service`},{id:`proxy`,label:`Egress proxy`,sub:`TLS inspection`,x:68,y:20,kind:`edge`},{id:`llm`,label:`Model endpoint`,sub:`cloud region`,x:92,y:20,kind:`external`},{id:`fde`,label:`FDE`,sub:`vendor side`,x:68,y:85,kind:`user`}],steps:[{from:`user`,to:`app`,label:`answers stop mid-sentence`,tone:`bad`,detail:`Since Monday, answers render a few words and then stop. Short answers work. Sev2: degraded for all users. The FDE opens an incident channel and promises updates every two hours.`},{from:`fde`,to:`admin`,label:`what changed since Friday?`,detail:`The admin reports no vendor release. After specific questions about proxies and certificates, they find the network team rolled out a new egress proxy policy over the weekend.`},{from:`admin`,to:`app`,label:`run support bundle`,detail:`One command collects versions, config without secrets, diag checks and six hours of logs, redacted. Upload through the portal takes minutes instead of a week of back-and-forth.`},{from:`app`,to:`proxy`,label:`stream cut at 30 s idle`,tone:`warn`,detail:`Logs show the streaming connection to the model endpoint closing with a reset after exactly 30 seconds whenever the model pauses during long tool calls. Failures cluster at the same duration.`},{from:`fde`,to:`fde`,label:`reproduce locally`,detail:`With a local proxy configured with a 30 second idle timeout and the same product version, the failure reproduces exactly. A failing integration test is written.`},{from:`fde`,to:`admin`,label:`mitigation: non-streaming mode`,tone:`ok`,detail:`A feature flag switches the assistant to non-streaming responses for this tenant. Users wait longer for the first token but get complete answers. Impact contained in an afternoon.`},{from:`proxy`,to:`llm`,label:`fix: keepalive + proxy rule`,tone:`ok`,detail:`The product now sends SSE heartbeat comments every 10 seconds and has a configurable stream idle setting. The network team adds an exception for the model endpoint idle timeout.`},{from:`fde`,to:`user`,label:`RCA shared in 3 days`,detail:`A blameless RCA explains impact, timeline, root cause (proxy idle timeout combined with no heartbeats), mitigation, fix and preventive actions including a new preflight check for stream idle timeouts.`}]}),`
`,t.jsx(n.h2,{id:`writing-customer-facing-rcas`,children:`Writing customer-facing RCAs`}),`
`,t.jsxs(n.p,{children:[`A root cause analysis for a customer is part of the product. It should be `,t.jsx(n.strong,{children:`factual, blameless, specific and short`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`INCIDENT REPORT: Incomplete assistant answers
Customer: <name>     Incident ID: INC-2291     Severity: Sev2
Status: Resolved     Author: <FDE name>        Date: <date>

Summary
  Between <start> and <end> UTC, about 40% of assistant answers longer than
  30 seconds were cut off. No data was lost or exposed.

Impact
  Users affected: all analysts (about 600). Requests affected: about 2,300.
  Short answers and document search were unaffected.

Timeline (UTC)
  <time>  Egress proxy policy updated by network team (scheduled change)
  <time>  Users report truncated answers, incident opened
  <time>  Support bundle received, pattern identified (30 s idle resets)
  <time>  Mitigation: non-streaming mode enabled for tenant
  <time>  Fix deployed (v4.12.4), proxy exception applied, streaming re-enabled

Root cause
  The new proxy policy closes connections idle for 30 seconds. During long tool
  calls the assistant stream sent no bytes for longer than that. Our product did
  not send keepalive heartbeats on streaming responses.

Contributing factors
  No preflight check for stream idle timeouts. Truncated streams were logged as
  successful completions, so alerts did not fire.

What we are doing
  Done      Heartbeats every 10 s on streaming responses (v4.12.4)
  Done      Truncated streams now logged as errors and alerted on
  <date>    Preflight check for proxy idle timeout added to diag CLI
  <date>    Install guide updated with proxy timeout requirements

What we ask of you
  Include the vendor team in change notices for egress proxy policies.
`})}),`
`,t.jsxs(n.p,{children:[`Rules: lead with `,t.jsx(n.strong,{children:`impact in the customer's terms`}),`, use `,t.jsx(n.strong,{children:`UTC`}),` and exact numbers, separate `,t.jsx(n.strong,{children:`root cause`}),` from `,t.jsx(n.strong,{children:`contributing factors`}),`, own your part plainly without blaming their team even when their change triggered it, list actions with `,t.jsx(n.strong,{children:`owners and dates`}),`, and send it within the agreed time (commonly a few business days). Have it reviewed by your account and security leads if it touches data exposure.`]}),`
`,t.jsx(n.h2,{id:`runbook-template`,children:`Runbook template`}),`
`,t.jsx(n.p,{children:`Write a runbook per deployment, kept in the repo, and share the customer-facing parts with their operations team.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`RUNBOOK: <product> at <customer>
Owner: <team>   Last reviewed: <date>   Escalation: <on-call rota, customer contacts>

1. Environment
   Deployment model, cloud account / cluster, namespaces, regions
   Versions: product, Helm chart, model endpoints, prompt bundle
   Dependencies: database, object store, vector store, IdP, model provider, proxy
   Contacts: customer platform admin, network team, identity team, security

2. Access
   How the vendor gets access (screen share, JIT role, bastion), approval path
   What the vendor is NOT allowed to do

3. Health
   Dashboards and where they live, key SLIs and normal ranges
   diag check --all       expected output
   Known benign warnings

4. Common issues
   Symptom -> checks -> fix, for:
   a. TLS errors to external hosts (corporate CA)
   b. SSO failures (audience, clock skew, cert rotation, group claims)
   c. Slow or truncated streaming (proxy buffering, idle timeouts)
   d. Ingestion backlog or ACL sync lag
   e. Model rate limits or provider outage (fallback model, flags)
   f. Bad answer quality (trace replay, prompt diff, eval run)

5. Mitigation levers
   Feature flags, fallback model route, rollback procedure, rate limiting,
   read-only mode, with who may trigger each

6. Collecting diagnostics
   support-bundle.sh usage, redaction, upload path, trace export

7. Change and incident process
   Change windows, approvals, rollback plan; severity definitions,
   response targets, comms channel, update cadence, RCA SLA
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-investing-in-self-diagnosing-software`,children:`Advantages and disadvantages of investing in self-diagnosing software`}),`
`,t.jsx(o,{pros:[`One support bundle replaces days of back-and-forth questions`,`Preflight checks catch proxy, DNS, CA and permission problems before go-live`,`Customer admins can fix common issues themselves from clear diagnostics`,`Redaction built into tooling satisfies security teams and speeds sharing`,`Recurring issues become product improvements instead of tribal knowledge`],cons:[`Diagnostic tooling is engineering work that does not ship features`,`Bundles can still leak sensitive data if redaction is incomplete`,`Checks must be maintained as dependencies and environments change`,`Some environments forbid any data export, limiting even redacted bundles`,`Verbose tracing of LLM calls adds storage cost and privacy risk`]}),`
`,t.jsx(n.h2,{id:`when-to-use-which-approach`,children:`When to use which approach`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Support bundle first`}),` for anything not obvious: it is cheap for the customer and gives you broad context.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Screen share`}),` when the issue is interactive (SSO flows, UI behaviour) or the bundle cannot be exported.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local reproduction`}),` whenever a fix is non-trivial, so you test the fix before asking for a change window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instrumented patch release`}),` when you cannot reproduce and existing logs do not explain the failure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` debug directly in production by trial and error; every change in a customer environment should be intentional, approved and reversible.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Build `,t.jsx(n.strong,{children:`health checks, preflight checks, a diag CLI and a support bundle`}),` into the product before the first customer-hosted deployment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Publish network requirements`}),`: egress hosts, ports, proxy support, timeout requirements, CA bundle configuration.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treat their changes as part of your system`}),`: ask to be included in change notices for proxies, IdP and certificates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep a hypothesis log`}),` in every incident, and `,t.jsx(n.strong,{children:`mitigate first`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace LLM calls`}),` with versions of everything, redacted, with short retention.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write the RCA`}),` promptly and blamelessly, with dated actions.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asking vague questions`}),` ("send logs") and losing days.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disabling TLS verification`}),` to "fix" interception, creating a security finding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logging LLM prompts with PII`}),` into long-retention stores while debugging.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fixing the instance, not the class`}),`: the same proxy issue hits the next customer.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-hosted enterprise products`}),` commonly ship support bundle tooling: for example, GitLab provides scripts to gather diagnostics from self-managed instances, and Red Hat systems use `,t.jsx(n.strong,{children:`sos report`}),` to collect configuration and logs for support cases.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`Troubleshoot`}),` project (used by Replicated for Kubernetes applications) defines preflight checks and support bundles as YAML specs with collectors, redactors and analyzers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS interception`}),` by corporate secure web gateways is a widely known cause of certificate errors for developer tools, which is why tools such as Node.js, Python requests, Git and package managers document how to add a custom CA bundle.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry for LLM calls`}),`: GenAI semantic conventions are emerging so traces from model calls, retrieval and tools look the same across vendors and can be exported to the customer's own observability stack.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer-owned telemetry`}),`: more customers require logs and traces to stay in their environment, so products export via OpenTelemetry to the customer's backend instead of to the vendor.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI-assisted bundle analysis`}),`: vendors use LLMs to summarise support bundles and match them to known issues, with humans confirming.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace replay and eval tooling`}),` (for example Langfuse, LangSmith, Arize Phoenix and similar) make replaying production LLM calls against new prompts or models a routine debugging step.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Debugging your own SaaS`,tagline:`Full access, your tools`,points:[`Direct logs, metrics, shells`,`Change and redeploy at will`,`Known network and data`,`Speed limited by you`]},{title:`Debugging in a customer environment`,tagline:`Indirect access, their rules`,points:[`Bundles, screen shares, exported logs`,`Changes need their approval`,`Proxies, IdPs, data you never saw`,`Speed limited by round trips`]},{title:`Classic incident response`,tagline:`Process around the fix`,points:[`Severity, roles, comms cadence`,`Mitigate then diagnose`,`Postmortem and actions`,`Applies to both settings`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Debugging in a customer environment is like being a `,t.jsx(n.strong,{children:`doctor on a video call`}),`. You cannot touch the patient, so you rely on good questions ("what changed?"), standard tests the patient can run at home (diagnostic CLI), a lab kit they mail in (support bundle), and a calm, structured approach. You stabilise first (mitigation), you avoid prescribing several drugs at once (one change at a time), and afterwards you write a clear letter explaining what happened and what to do next time (RCA).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Your product works in your cloud but every outbound HTTPS call fails at a new customer. How do you debug it?`,children:t.jsxs(n.p,{children:[`Start with the exact error. "certificate verify failed" or "unable to get local issuer certificate" strongly suggests TLS interception. Ask the admin to run `,t.jsx(n.code,{children:`openssl s_client -showcerts`}),` against the target from inside the pod or VM; if the issuer is a corporate CA, that confirms it. Also run `,t.jsx(n.code,{children:`curl -v`}),` with the configured proxy to see whether traffic goes through it at all. Fix by adding the corporate CA bundle through the product's supported configuration for each runtime trust store, never by disabling verification. If it is timeouts instead, check proxy env vars, `,t.jsx(n.code,{children:`NO_PROXY`}),` and firewall allow-lists. Afterwards, add a preflight check for TLS chain and proxy connectivity.`]})}),`
`,t.jsx(s,{q:`You have no access to the customer environment. How do you get the information you need quickly?`,children:t.jsx(n.p,{children:`Rely on tooling built into the product: health endpoints that name the failing dependency, a diagnostic CLI with checks the admin can run, and a one-command support bundle that collects versions, redacted config, logs, events and check results. If there is no bundle, send precise copy-paste commands with a time window, and ask for one failing and one working example with request IDs. Use a screen share for interactive issues, with a prepared plan of hypotheses ordered by information per minute. Follow every session with a written summary and next steps.`})}),`
`,t.jsx(s,{q:`Walk me through how you triage a Sev1 at a customer site.`,children:t.jsx(n.p,{children:`Establish impact and severity, open a single incident channel with one owner, and promise an update cadence. Build a timeline and ask specifically what changed on both sides: our releases, and their proxies, IdP, certificates, firewall, patches, data volume. Look for a safe mitigation first: rollback, feature flag, fallback model, read-only mode. Then collect diagnostics, list hypotheses ranked by likelihood and cost to test, and test cheapest first, changing one thing at a time and logging results. Apply fixes through their change process with a rollback plan, verify with them, and write a blameless RCA with dated actions.`})}),`
`,t.jsx(s,{q:`SSO worked for months and suddenly every login fails with a signature error. What happened?`,children:t.jsx(n.p,{children:`Most likely the identity provider's signing certificate was rotated and our application still trusts the old one. Compare the certificate fingerprint in the current IdP metadata with our configuration. Other candidates: the IdP changed signing algorithm or started signing only the response instead of the assertion, or clock skew on our hosts if the error is about validity windows. Fix by updating the certificate, and prevent it by consuming the IdP metadata URL automatically or supporting two certificates during rotation, and alerting before certificate expiry.`})}),`
`,t.jsx(s,{q:`Some users at a large customer log in but see no data, while others are fine. What would you check?`,children:t.jsx(n.p,{children:`Check the group or role claims for an affected and an unaffected user. Common causes are a group attribute not mapped for some users, users not assigned to the app in the IdP, SCIM provisioning failures, or the group claim limit: Microsoft Entra ID, for example, replaces the groups claim with an overage indicator when a user is in too many groups, and the application must then query membership via the Graph API or the admin must filter groups sent to the app. Also check our side: ACL sync lag for permissioned content can make results empty for users whose groups changed recently.`})}),`
`,t.jsx(s,{q:`Streaming responses from your AI assistant arrive all at once or get cut off at the customer. Why?`,children:t.jsx(n.p,{children:`Enterprise proxies and load balancers often buffer responses, which turns SSE into one delayed blob, or apply idle timeouts that cut streams when the model or a tool call pauses. Confirm by looking at timing: does the response arrive only at completion, or do failures cluster at a fixed duration like 30 or 60 seconds? Fixes include sending heartbeat comments on SSE, disabling buffering via headers or proxy config, raising idle timeouts for the endpoint, or falling back to non-streaming or polling. Mitigate with a feature flag while the network team changes rules, and add a preflight check.`})}),`
`,t.jsx(s,{q:`A customer says the AI gave a wrong answer yesterday. How do you debug it?`,children:t.jsx(n.p,{children:`Find the trace using the error reference or user and time. Check the retrieved context first: was the right document retrieved, was it filtered by permissions, was the index stale? Check token counts for truncation. Diff prompt template, model version and retrieval config against a period when similar questions were right. Replay the trace at temperature 0 several times to see if it is deterministic. Inspect tool outputs for bad data or injected instructions. Then add the case to the eval set, fix the cause (retrieval, prompt, data), and run the full regression suite before releasing.`})}),`
`,t.jsx(s,{q:`The product is slow at one customer only. How do you approach it?`,children:t.jsx(n.p,{children:`Get their scale numbers (documents, rows, users, request rates) and compare with your tested envelope. Collect resource metrics from their side: CPU, memory, disk IOPS, connection pools, queue depth, and for LLM features, rate limit responses, tokens per minute and time to first token on their provider account. Look for scale-specific patterns: N+1 queries on large tenants, missing indexes on columns only they filter by, a hot partition, a virus scanner on file writes, under-sized nodes. Reproduce with synthetic data shaped like theirs, fix, and verify with their metrics after deployment.`})}),`
`,t.jsx(s,{q:`What makes a good customer-facing RCA?`,children:t.jsx(n.p,{children:`It leads with impact in the customer's terms (who, what, how long, any data exposure), has an exact UTC timeline, separates the root cause from contributing factors, states plainly what our product did wrong even if their change triggered it, lists preventive actions with owners and dates, and says what we ask of them, all without blame. It is short, factual and delivered within the agreed time. It is reviewed internally before sending, especially if security or data is involved, and its actions are actually tracked to completion.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`In customer environments you debug `,t.jsx(n.strong,{children:`through other people and through your tooling`}),`. Build `,t.jsx(n.strong,{children:`health checks, preflight checks, a diag CLI and a redacted support bundle`}),` into the product. Triage with structure: `,t.jsx(n.strong,{children:`impact, timeline, what changed, mitigate first, ranked hypotheses, one change at a time`}),`. Know the usual suspects: `,t.jsx(n.strong,{children:`TLS interception, proxies, NO_PROXY, DNS from the right place, idle timeouts, SSO audience, clock skew, certificate rotation, group claims, strange data and real scale`}),`. For LLM systems, `,t.jsx(n.strong,{children:`trace everything and replay with prompt diffs`}),`. Close with a `,t.jsx(n.strong,{children:`blameless, specific RCA`}),` and turn every incident into a check, a test or a runbook entry.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};