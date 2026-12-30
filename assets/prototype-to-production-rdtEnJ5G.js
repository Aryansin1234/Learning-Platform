import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`From Prototype to Production`,summary:`How FDEs move customer work from POC to pilot to production: demo-driven development, throwaway vs keepable code, a hardening checklist, staged rollout, adoption and change management, handover to customer IT, measuring impact, and escaping pilot purgatory.`,level:`Intermediate`,tags:[`prototype`,`POC`,`pilot`,`production readiness`,`hardening`,`rollout`,`change management`,`handover`,`pilot purgatory`,`FDE`],order:3};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,input:`input`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`POC`}),` proves something can work, a `,t.jsx(n.strong,{children:`pilot`}),` proves real users get value from it in their real workflow, and `,t.jsx(n.strong,{children:`production`}),` means it runs safely, is owned by someone, and moves the business metric without the FDE watching. Speed comes from deciding up front which code is `,t.jsx(n.strong,{children:`throwaway`}),` and which is `,t.jsx(n.strong,{children:`keepable`}),`, then hardening the keepable parts with a checklist: `,t.jsx(n.strong,{children:`auth, error handling, retries, observability, tests, data validation, runbooks and SLAs`}),`. Roll out in stages, invest as much in `,t.jsx(n.strong,{children:`adoption and handover`}),` as in code, and escape `,t.jsx(n.strong,{children:`pilot purgatory`}),` by agreeing go or no-go criteria before the pilot starts.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Proof of concept (POC)`}),`: a time-boxed experiment answering one technical or value question, such as "can we extract these fields from their scanned forms at useful accuracy?". Users may never touch it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pilot`}),`: a limited deployment to a small group of real users doing real work, with real data, measured against agreed success criteria.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Production`}),`: the system is part of the customer's operations: integrated with identity and data sources, monitored, supported, documented, and owned by a named team.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hardening`}),`: the work that turns a working prototype into a dependable service: security, failure handling, observability, testing and operations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pilot purgatory`}),`: the common state in which a pilot "succeeds" but never gets the decision, funding or engineering to reach production.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Stage`}),t.jsx(n.th,{children:`Question answered`}),t.jsx(n.th,{children:`Users`}),t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Code quality bar`}),t.jsx(n.th,{children:`Typical duration`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`POC`}),t.jsx(n.td,{children:`Can it work at all?`}),t.jsx(n.td,{children:`FDE, maybe 1 expert`}),t.jsx(n.td,{children:`Sample or snapshot`}),t.jsx(n.td,{children:`Throwaway is fine`}),t.jsx(n.td,{children:`Days to 2 weeks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pilot`}),t.jsx(n.td,{children:`Do real users get value?`}),t.jsx(n.td,{children:`5 to 20 named users`}),t.jsx(n.td,{children:`Real, live or near-live`}),t.jsx(n.td,{children:`Keepable core, hardened basics`}),t.jsx(n.td,{children:`4 to 8 weeks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Production`}),t.jsx(n.td,{children:`Does it move the metric at scale, safely?`}),t.jsx(n.td,{children:`Whole target group`}),t.jsx(n.td,{children:`Live, integrated`}),t.jsx(n.td,{children:`Full checklist`}),t.jsx(n.td,{children:`Ongoing`})]})]})]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Most enterprise AI work stalls between pilot and production`}),`, and the reasons are mostly not model quality: integration, security, ownership, cost and adoption.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The FDE's reputation is built in production`}),`: a demo impresses for a week; a system the operations team relies on earns renewals and expansion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hardening late is expensive`}),`: retrofitting auth, audit logs or data validation into a prototype often means rewriting it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Handover determines longevity`}),`: systems without an owner decay once the FDE moves on.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`demo-driven-development`,children:`Demo-driven development`}),`
`,t.jsx(n.p,{children:`Demos are a tool, not the goal. Used well, each demo forces a real decision.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Demo on their data, in their words`}),`: a prototype running on the customer's real documents with their field names beats a polished demo on public data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Show the failure cases too`}),`: demonstrating where it breaks builds more trust than a perfect run, and gives you a list of hardening work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Demo weekly`}),`: a short cadence keeps stakeholders engaged and forces scope discipline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`End every demo with a question`}),`: "Is this the right output format?", "Should low-confidence cases go to a senior handler?". Demos without decisions are theatre.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never fake the backend`}),` without saying so. Hard-coded outputs that the customer believes are real destroy trust when found.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`throwaway-vs-keepable-code`,children:`Throwaway vs keepable code`}),`
`,t.jsx(n.p,{children:`Speed comes from being explicit about what will survive.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`Throwaway in POC`}),t.jsx(n.th,{children:`Keep from day one`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`UI`}),t.jsx(n.td,{children:`Notebook, script, simple web page`}),t.jsx(n.td,{children:`Only if the pilot uses it; otherwise plan the real surface, often inside an existing tool`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data access`}),t.jsx(n.td,{children:`CSV export, manual snapshot`}),t.jsx(n.td,{children:`Connector to the real source with service account and least privilege`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Core logic`}),t.jsx(n.td,{children:`Experiments, prompt variations`}),t.jsx(n.td,{children:`The chosen approach, with tests and an eval set`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Configuration`}),t.jsx(n.td,{children:`Hard-coded values`}),t.jsx(n.td,{children:`Config file or platform config surface for anything that varies by customer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infrastructure`}),t.jsx(n.td,{children:`Laptop, sandbox`}),t.jsx(n.td,{children:`Deployed the way production will be: same cloud, region, network path`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Evaluation`}),t.jsx(n.td,{children:`Eyeballing outputs`}),t.jsx(n.td,{children:`Labelled eval set with a repeatable scoring script`})]})]})]}),`
`,t.jsx(n.p,{children:`Rules of thumb:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mark throwaway code`}),` in a separate folder or repo, and delete it when the POC ends.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use the real integration path early`}),`: if production must run inside the customer's VPC behind their proxy, find out in week one, not week ten. See `,t.jsx(n.a,{href:`#/forward-deployed/customer-environment-deployments`,children:`Customer Environment Deployments`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build the eval set before tuning`}),`: it is the most keepable asset of an AI POC. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep the seams clean`}),`: a clear interface between data access, core logic and presentation lets you replace each throwaway piece independently.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-path-through-the-stages`,children:`The path through the stages`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Stage transitions and the purgatory trap
stateDiagram-v2
  [*] --> POC
  POC: POC · can it work
  Pilot: Pilot · real users, real data
  Purgatory: Pilot purgatory · no decision
  Production: Production · owned and monitored
  Retired: Retired or pivoted
  POC --> Pilot: technical question answered
  POC --> Retired: does not work
  Pilot --> Production: go criteria met, owner named
  Pilot --> Purgatory: no criteria, no owner, no budget
  Purgatory --> Production: sponsor decision
  Purgatory --> Retired: quietly abandoned
  Pilot --> Retired: no-go
  Production --> [*]
`})}),`
`,t.jsx(n.h2,{id:`the-hardening-checklist`,children:`The hardening checklist`}),`
`,t.jsx(n.p,{children:`Use this as a gate between pilot and production. Not every item applies to every system, but every item needs a conscious decision.`}),`
`,t.jsx(n.h3,{id:`security-and-access`,children:`Security and access`}),`
`,t.jsxs(n.ul,{className:`contains-task-list`,children:[`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Authentication`}),` through the customer's identity provider (SAML or OIDC SSO). No shared logins.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Authorization`}),` mirrors source system permissions: users see only data they could already see. See `,t.jsx(n.a,{href:`#/security/authn-authz`,children:`Authentication and Authorization`}),`.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Service accounts`}),` with least privilege, credentials in a secrets manager, rotation agreed. See `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets Management`}),`.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Audit log`}),` of who did what, especially for AI-generated outputs that influence decisions.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Data handling`}),`: residency, retention, PII in logs, model provider data terms signed off by security.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`reliability`,children:`Reliability`}),`
`,t.jsxs(n.ul,{className:`contains-task-list`,children:[`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Error handling`}),`: every external call has a timeout; failures produce a clear user message, not a stack trace.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Retries with backoff and jitter`}),` for transient errors only, and `,t.jsx(n.strong,{children:`idempotency`}),` for anything that writes. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Graceful degradation`}),`: if the model or a downstream system is down, users can still do the job the old way. See `,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`Resilience Patterns`}),`.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Rate limits and quotas`}),` respected for customer systems and model APIs.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`data-quality`,children:`Data quality`}),`
`,t.jsxs(n.ul,{className:`contains-task-list`,children:[`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Input validation`}),` at every boundary: schema, types, required fields, ranges.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Schema drift detection`}),` on source data, failing loudly instead of silently producing wrong output.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Output validation`}),`: structured outputs checked against a schema; AI outputs checked by guardrails. See `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`observability`,children:`Observability`}),`
`,t.jsxs(n.ul,{className:`contains-task-list`,children:[`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Structured logs`}),` with request IDs, no sensitive data.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Metrics`}),`: latency, error rate, throughput, plus business metrics (usage, acceptance rate).`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Tracing`}),` across components, and for LLM systems prompt, retrieval and model call traces. See `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Alerts`}),` routed to the team that will own the system, with thresholds agreed.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`testing`,children:`Testing`}),`
`,t.jsxs(n.ul,{className:`contains-task-list`,children:[`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Unit and integration tests`}),` for core logic and connectors, run in CI.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Eval set regression`}),` on every prompt, model or retrieval change.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Contract tests`}),` against customer APIs and data schemas.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Load test`}),` at expected peak, for example month-end or Monday morning.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`operations`,children:`Operations`}),`
`,t.jsxs(n.ul,{className:`contains-task-list`,children:[`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Runbooks`}),` for the top failure modes: what the alert means, how to diagnose, how to mitigate.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`SLA or SLO`}),` agreed: availability hours, latency, support response times. See `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs and Error Budgets`}),`.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Deployment and rollback`}),` automated and documented. See `,t.jsx(n.a,{href:`#/delivery/ci-cd-pipelines`,children:`CI/CD Pipelines`}),`.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Backups and recovery`}),` for any state the system owns.`]}),`
`,t.jsxs(n.li,{className:`task-list-item`,children:[t.jsx(n.input,{type:`checkbox`,disabled:!0}),` `,t.jsx(n.strong,{children:`Cost monitoring`}),`, especially model usage. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost and Latency`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`hardening-in-code`,children:`Hardening in code`}),`
`,t.jsx(n.p,{children:`A typical example: wrapping a customer API call so that it validates input, retries transient failures safely and logs in a structured way.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import logging, random, time, uuid
import requests
from pydantic import BaseModel, Field, ValidationError

log = logging.getLogger("coverage")

class Claim(BaseModel):
    claim_id: str = Field(min_length=6)
    policy_number: str | None = None
    loss_date: str
    amount: float = Field(ge=0)

TRANSIENT = {429, 502, 503, 504}

def fetch_policy(session: requests.Session, policy_number: str, request_id: str,
                 attempts: int = 4, timeout: float = 5.0) -> dict:
    for attempt in range(1, attempts + 1):
        try:
            resp = session.get(f"/policies/{policy_number}", timeout=timeout,
                               headers={"X-Request-ID": request_id})
        except (requests.ConnectionError, requests.Timeout) as exc:
            reason = type(exc).__name__
        else:
            if resp.status_code == 200:
                return resp.json()
            if resp.status_code not in TRANSIENT:
                resp.raise_for_status()          # 4xx: do not retry, surface it
            reason = f"http_{resp.status_code}"
        if attempt == attempts:
            raise RuntimeError(f"policy lookup failed after {attempts} attempts: {reason}")
        sleep = min(8.0, 0.5 * 2 ** attempt) * random.uniform(0.5, 1.0)   # backoff + jitter
        log.warning("policy_lookup_retry", extra={"request_id": request_id,
                    "attempt": attempt, "reason": reason, "sleep_s": round(sleep, 2)})
        time.sleep(sleep)

def handle(raw: dict, session: requests.Session) -> dict:
    request_id = str(uuid.uuid4())
    try:
        claim = Claim.model_validate(raw)
    except ValidationError as exc:
        log.info("claim_rejected", extra={"request_id": request_id, "errors": exc.error_count()})
        return {"status": "needs_manual_review", "reason": "invalid_input"}
    if not claim.policy_number:
        return {"status": "needs_manual_review", "reason": "missing_policy_number"}
    policy = fetch_policy(session, claim.policy_number, request_id)
    return {"status": "ok", "policy_id": policy["id"], "request_id": request_id}
`})}),`
`,t.jsx(n.p,{children:`Note what the prototype version would have lacked: validation, a manual review fallback, no retry on 4xx errors, bounded retries with jitter, and a request ID that support staff can search for. GET requests are safe to retry; for writes, pass an idempotency key so retries cannot create duplicates.`}),`
`,t.jsx(n.h3,{id:`runbook-and-sla-as-artefacts`,children:`Runbook and SLA as artefacts`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`service: coverage-assistant
owner: claims-platform-team@customer.example
support_hours: "Mon-Fri 07:00-19:00 CET"
slo:
  availability_business_hours: 99.5%
  p95_latency_seconds: 8
  eval_accuracy_floor: 0.88        # weekly eval run; below this, page owner
dependencies:
  - policy-api (customer IT, P2 support)
  - llm-provider (vendor, status page linked)
runbooks:
  - alert: PolicyApiErrorRateHigh
    meaning: "Over 5% of policy lookups failing for 10 minutes"
    check: "Dashboard 'Coverage / Dependencies'; policy-api status channel"
    mitigate: "Assistant shows 'lookup unavailable'; handlers continue manually"
    escalate: "Customer IT on-call via ServiceNow, P2"
  - alert: EvalAccuracyBelowFloor
    meaning: "Weekly eval run under 0.88 accuracy"
    check: "Diff eval report against last passing run; recent prompt or model change?"
    mitigate: "Roll back prompt version via flag 'coverage-prompt-version'"
`})}),`
`,t.jsx(n.h2,{id:`production-architecture-for-a-typical-deployment`,children:`Production architecture for a typical deployment`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Pilot-to-production shape for an AI assistant inside a customer network
flowchart LR
  subgraph CUST["Customer network"]
    U["Handlers"] --> IDP["Identity provider"]
    U --> UI["Side panel in claims tool"]
    UI --> API["Assistant API"]
    API --> VAL["Validation and guardrails"]
    API --> CON["Connectors"]
    CON --> SRC[("Policy and claims systems")]
    API --> IDX[("Search index")]
    API --> OBS["Logs, metrics, traces"]
  end
  subgraph VENDOR["Vendor or model provider"]
    LLM["Model endpoint"]
  end
  API -->|"private link, no PII logged"| LLM
  FLAG["Feature flags"] --> UI
  OBS --> ONCALL["Customer on-call"]
`})}),`
`,t.jsx(n.h2,{id:`staged-rollout-to-users`,children:`Staged rollout to users`}),`
`,t.jsxs(n.p,{children:[`Roll out to people the way you roll out code: in rings, with exit criteria per ring. The mechanics are covered in `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`Progressive Delivery`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature Flags`}),`; the FDE-specific part is that each ring is also a `,t.jsx(n.strong,{children:`training and feedback`}),` cohort.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Ring`}),t.jsx(n.th,{children:`Who`}),t.jsx(n.th,{children:`Size`}),t.jsx(n.th,{children:`Exit criteria`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`FDE and customer project team`}),t.jsx(n.td,{children:`2 to 5`}),t.jsx(n.td,{children:`No critical bugs, eval floor met`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Champions and pilot users`}),t.jsx(n.td,{children:`5 to 20`}),t.jsx(n.td,{children:`Weekly use, acceptance rate on target, feedback addressed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`One full team or site`}),t.jsx(n.td,{children:`30 to 100`}),t.jsx(n.td,{children:`Business metric moving vs control group, support load acceptable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`All target users`}),t.jsx(n.td,{children:`Full`}),t.jsx(n.td,{children:`Owner team running operations, handover complete`})]})]})]}),`
`,t.jsx(l,{title:`Staged rollout of a coverage assistant`,height:380,nodes:[{id:`fde`,label:`FDE`,sub:`rollout lead`,x:10,y:18,kind:`service`},{id:`flag`,label:`Feature flags`,sub:`ring targeting`,x:42,y:18,kind:`edge`},{id:`pilot`,label:`Pilot users`,sub:`ring 1, 8 handlers`,x:10,y:82,kind:`client`},{id:`team`,label:`North team`,sub:`ring 2, 45 handlers`,x:42,y:82,kind:`client`},{id:`dash`,label:`Metrics`,sub:`usage and outcome`,x:76,y:82,kind:`db`},{id:`ops`,label:`Customer IT`,sub:`future owner`,x:76,y:18,kind:`external`}],steps:[{from:`fde`,to:`flag`,label:`enable ring 1: 8 named users`,detail:`Pilot users are chosen with the team lead: two champions, a sceptic, and a mix of junior and senior handlers.`},{from:`pilot`,to:`dash`,label:`week 2: 6 of 8 use it daily`,detail:`Usage and draft acceptance are tracked per user. Two users stopped after day three.`},{from:`fde`,to:`pilot`,label:`shadow the 2 drop-offs`,tone:`warn`,detail:`Both said the panel was slow on large claims. The fix is caching policy retrieval, not a better model.`},{from:`fde`,to:`flag`,label:`enable ring 2: North team`,detail:`The South team, doing the same work without the tool, becomes a comparison group for the business metric.`},{from:`team`,to:`dash`,label:`median check 14 to 6 min`,tone:`ok`,detail:`North moves from 14 to 6 minutes median, South is flat. Escalations fall from 12% to 7%. The comparison makes the effect credible.`},{from:`fde`,to:`ops`,label:`runbooks, alerts, shadow on-call`,detail:`Customer IT shadows two weeks of on-call with the FDE before taking primary. Alerts now route to their tool.`},{from:`ops`,to:`flag`,label:`ring 3: all 40 plus South team`,tone:`ok`,detail:`Customer IT runs the final rollout themselves, which proves the handover worked.`}]}),`
`,t.jsx(n.h2,{id:`adoption-and-change-management`,children:`Adoption and change management`}),`
`,t.jsx(n.p,{children:`Software that changes how people work is a people project. Common practice:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embed in the existing workflow`}),`: a side panel in the tool people already use beats a new app they must remember to open.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explain the why`}),`: tell users what problem it solves for them, not what it does for management.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Train with real cases`}),`, in short sessions, and leave a one-page guide.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use champions`}),`: peers are more persuasive than vendors. Give champions early access and a direct line to the FDE.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Close the feedback loop visibly`}),`: "You asked for X last week, it is live today" is the fastest way to build trust.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Address fear directly`}),`: if users worry about being replaced or monitored, managers must answer that honestly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure adoption per user`}),` to find who is struggling, then help them, rather than reporting an average.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remove the old path eventually`}),`, carefully: as long as the old process is easier, people use it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`handover-to-customer-it-and-support`,children:`Handover to customer IT and support`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Handover: from FDE-operated to customer-operated
sequenceDiagram
  autonumber
  participant F as FDE
  participant IT as Customer IT
  participant S as Service desk
  participant V as Vendor support
  F->>IT: architecture walkthrough and docs
  F->>IT: runbooks, dashboards, alert routing
  IT->>F: shadow on-call for two weeks
  F->>IT: reverse shadow, IT is primary
  S->>IT: user ticket, tier 1 triage
  IT->>V: platform bug, tier 3 escalation
  V-->>IT: fix released
  F->>IT: handover sign-off and exit review
`})}),`
`,t.jsxs(n.p,{children:[`A handover package commonly includes: architecture diagram and data flows, deployment and rollback instructions, runbooks for top alerts, dashboards, access lists and secret locations, a support matrix (who handles what, at which tier), known issues and the backlog, and a recorded walkthrough. The `,t.jsx(n.strong,{children:`definition of done`}),` is that the customer team has handled real incidents without the FDE.`]}),`
`,t.jsx(n.h2,{id:`measuring-impact`,children:`Measuring impact`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Baseline first`}),`: from `,t.jsx(n.a,{href:`#/forward-deployed/customer-discovery`,children:`Customer Discovery`}),`, measured before rollout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Comparison group`}),`: a team or region not yet rolled out, or a before and after comparison with seasonality accounted for.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leading and lagging`}),`: usage and acceptance rates move in weeks; business outcomes may take months.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guardrails`}),`: confirm that quality, compliance and customer satisfaction did not get worse.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Report in the sponsor's language`}),`: "Escalations halved, freeing about 2,000 senior handler hours a year", not "the F1 score rose".`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`4-8 wks`,label:`a common pilot length: long enough to see behaviour change, short enough to keep urgency`},{value:`5-20`,label:`named pilot users, mixed seniority, including at least one sceptic`},{value:`2 wks`,label:`shadow on-call before the customer team takes primary, as a common practice`},{value:`1 owner`,label:`named customer team accountable after handover; zero owners means decay`}]}),`
`,t.jsx(n.h2,{id:`pilot-purgatory-and-how-to-escape-it`,children:`Pilot purgatory and how to escape it`}),`
`,t.jsx(n.p,{children:`Symptoms: the pilot is extended "a few more weeks" repeatedly, users like it but nobody decides, the system still runs on the FDE's sandbox, and the business case is anecdotal.`}),`
`,t.jsx(n.p,{children:`Root causes and fixes:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Cause`}),t.jsx(n.th,{children:`Fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`No agreed success criteria`}),t.jsx(n.td,{children:`Write go and no-go criteria into the scoping doc before the pilot starts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`No production owner`}),t.jsx(n.td,{children:`Name the owning team at pilot start; involve them in the pilot`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pilot built on throwaway infrastructure`}),t.jsx(n.td,{children:`Pilot on the production path: real identity, real network, real data access`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Security review not started`}),t.jsx(n.td,{children:`Run it in parallel with the pilot, not after`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`No budget for run costs`}),t.jsx(n.td,{children:`Present run cost estimates with the ROI case early`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sponsor disengaged`}),t.jsx(n.td,{children:`Fortnightly steering with metrics; escalate drift explicitly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Value not measured`}),t.jsx(n.td,{children:`Baseline and comparison group from day one`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Too many pilots at once`}),t.jsx(n.td,{children:`Kill or merge weak pilots; concentrate on the one with the clearest value`})]})]})]}),`
`,t.jsx(n.p,{children:`A useful pre-pilot agreement: "If by week 8 median coverage check time is below 7 minutes for pilot users, with no audit findings, we go to production with the claims platform team as owner and budget line X. If not, we stop or re-scope." Pre-committing to a decision is the single most effective escape.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-a-staged-path`,children:`Advantages and disadvantages of a staged path`}),`
`,t.jsx(s,{prosTitle:`Staged POC, pilot, production`,consTitle:`Costs and traps`,pros:[`Answers the riskiest questions cheaply before heavy investment`,`Real user feedback shapes the product before it is expensive to change`,`Rings limit the blast radius of bugs and bad AI outputs`,`Comparison groups make impact credible to sponsors`,`Gradual handover builds customer ownership`],cons:[`Each stage adds calendar time and decision overhead`,`Prototypes on throwaway foundations cause rewrites`,`Pilots without criteria drift into purgatory`,`Small pilots can be unrepresentative of the full population`,`Running old and new processes in parallel temporarily costs more`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decide go or no-go criteria before starting the pilot`}),`, and get the sponsor to sign them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pilot on the production path`}),`, even if the code is still rough.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treat the eval set as production code`}),`: versioned, reviewed, run in CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Harden incrementally`}),`: auth and data access in the pilot, the full checklist before ring 2.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Make rollback trivial`}),`: flags for prompts, models and features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Involve the future owner from the first week of the pilot`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write the handover doc as you go`}),`, not in the last week.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Polishing the POC UI`}),` while integration risks remain untested.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shipping without an owner`}),`, assuming "IT will pick it up".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Average-based adoption reporting`}),` that hides that half the users dropped off.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrying non-idempotent writes`}),`, creating duplicate records in customer systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silent data failures`}),`: a renamed column produces empty results that look like valid "no matches".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logging sensitive data`}),` in prompts and traces, which then fails the security review.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leaving the old workflow easier`}),` than the new one.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Industry surveys and analyst reports`}),` have repeatedly found that a large share of enterprise AI pilots never reach production, citing data readiness, integration, cost and unclear value as the main reasons rather than model capability.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ring-based rollout`}),` is a well-known practice at large software companies, for example Microsoft's use of deployment rings for Windows and Office updates; FDEs apply the same idea to user cohorts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google's SRE practice`}),` popularised production readiness reviews and SLO-based operations, which map directly onto the hardening checklist and the handover gate.`]}),`
`,t.jsx(n.li,{children:`A common FDE pattern: the pilot UI is a side panel inside the customer's existing case management tool, because adoption rates are much higher than for a separate web app.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eval-gated releases`}),` for LLM systems: prompt, model and retrieval changes only ship if the customer-specific eval set passes, the AI equivalent of a test suite.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI observability tooling`}),` built on OpenTelemetry conventions for generative AI makes prompt, tool and model traces part of standard production readiness. See `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost as a readiness criterion`}),`: per-task model cost is now routinely estimated at pilot time, since usage-based pricing can break the ROI case at full scale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent deployments`}),` add new checklist items: tool permission scopes, human approval for consequential actions and audit of every tool call. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`POC`,tagline:`Can it work?`,points:[`One question, time-boxed`,`Sample data, throwaway code`,`Audience: technical sponsor`,`Output: yes, no, or what it would take`]},{title:`Pilot`,tagline:`Does it deliver value?`,points:[`Real users and real data`,`Production path, partial hardening`,`Audience: sponsor and users`,`Output: go or no-go against criteria`]},{title:`Production`,tagline:`Is it part of operations?`,points:[`Full target users`,`Full hardening checklist`,`Owned by customer team`,`Output: sustained metric movement`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Going from prototype to production is like opening a `,t.jsx(n.strong,{children:`restaurant`}),`. The POC is cooking the dish in your own kitchen to see if it tastes right. The pilot is a soft opening for friends and a few locals, in the real restaurant, with real staff and suppliers, to see whether people come back. Production is opening to the public with health inspections passed, a trained kitchen team, suppliers under contract, and a head chef who is not you. Pilot purgatory is a soft opening that never ends because nobody signed the lease.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is the difference between a POC, a pilot and production?`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`POC`}),` answers one question, usually technical feasibility, quickly and on sample data, with throwaway code. A `,t.jsx(n.strong,{children:`pilot`}),` puts the system in front of a small group of real users doing real work on real data, measured against agreed success criteria, and should run on the production path. `,t.jsx(n.strong,{children:`Production`}),` means the full target population uses it, it meets the hardening bar (security, reliability, observability, operations), and a named customer team owns it. Each stage has a different audience and a different exit criterion.`]})}),`
`,t.jsx(c,{q:`What would be on your checklist before taking a pilot to production?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: SSO, permissions mirroring source systems, least-privilege service accounts, secrets management, audit logs, data residency and logging rules approved.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reliability`}),`: timeouts, retries with backoff for transient errors only, idempotent writes, graceful degradation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data quality`}),`: input validation, schema drift detection, output validation and guardrails.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observability`}),`: structured logs, metrics including business metrics, traces, alerts to the owning team.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Testing`}),`: unit, integration, contract tests, eval regression, load test at peak.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operations`}),`: runbooks, SLOs, automated deploy and rollback, backups, cost monitoring.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ownership`}),`: named owner, support tiers and a completed handover.`]}),`
`]})}),`
`,t.jsx(c,{q:`How do you move fast in a prototype without creating a mess?`,children:t.jsx(n.p,{children:`Decide explicitly what is throwaway and what is keepable. Throw away UI experiments, manual data snapshots and prompt explorations; keep the integration path, core logic, configuration and the eval set. Separate throwaway code physically, keep clean interfaces between data access, logic and presentation, and run the prototype on the production infrastructure path as early as possible, so the riskiest unknowns, like network, identity and data access, surface early. Delete throwaway code when the stage ends.`})}),`
`,t.jsx(c,{q:`What is pilot purgatory and how do you avoid it?`,children:t.jsx(n.p,{children:`It is when a pilot works but never gets a decision to go to production, so it lingers. Causes are missing success criteria, no production owner, pilots built on throwaway infrastructure, security reviews started too late, unbudgeted run costs and disengaged sponsors. Avoid it by agreeing go and no-go criteria and the production owner before the pilot starts, running the pilot on the production path, doing security review in parallel, measuring against a baseline and comparison group, and holding regular steering meetings where the decision is on the agenda.`})}),`
`,t.jsx(c,{q:`How would you roll out a new tool to 500 users at a customer?`,children:t.jsx(n.p,{children:`In rings with exit criteria: the project team first, then 5 to 20 pilot users including champions and a sceptic, then one full team or site with a comparison group, then everyone. Use feature flags for targeting and instant rollback. Each ring gets training on real cases and a feedback channel, and I track adoption per user, not just averages, shadowing anyone who drops off. The customer's future owning team should run the last ring themselves, which validates the handover.`})}),`
`,t.jsx(c,{q:`Why does adoption fail even when the software works?`,children:t.jsx(n.p,{children:`Common reasons: the tool sits outside the existing workflow, so people forget it; the old way is still easier; users do not understand why it helps them; they fear monitoring or replacement; training was generic rather than on their real cases; early bugs destroyed trust and nobody visibly fixed them; managers did not change expectations or processes. Fixes are embedding in existing tools, champions, visible feedback loops, honest communication from management and per-user adoption tracking.`})}),`
`,t.jsx(c,{q:`How do you hand over a system to a customer's IT team?`,children:t.jsx(n.p,{children:`Involve them from the pilot. Provide architecture and data flow docs, deployment and rollback procedures, runbooks for the top alerts, dashboards, access and secrets inventory, a support matrix and known issues. Then run a structured transition: they shadow on-call with me, then I reverse shadow while they are primary, then I exit. Handover is done when they have handled real incidents and deployments without me, and there is a clear escalation path to vendor support for platform issues.`})}),`
`,t.jsx(c,{q:`How do you prove a deployment had business impact?`,children:t.jsx(n.p,{children:`Measure a baseline before rollout using system data, define a comparison group (a team not yet rolled out, or a before and after window adjusted for seasonality), and track both leading indicators (usage, acceptance rate) and the lagging business outcome (cycle time, cost, error rate). Check guardrail metrics did not worsen. Have a customer-side metric owner validate the numbers, and report in the sponsor's language: time, money, risk, customer experience.`})}),`
`,t.jsx(c,{q:`What changes in the hardening checklist for an LLM-based system?`,children:t.jsx(n.p,{children:`Additional items: a versioned eval set that gates prompt, model and retrieval changes; guardrails on inputs and outputs (PII, prompt injection, policy compliance); citations or grounding checks; tracing of prompts, retrieved context and model calls with sensitive data redacted; cost and token monitoring per task; fallbacks when the model provider is slow or down; flags to roll back prompt or model versions; and human review for consequential decisions. For agents, scoped tool permissions and audit of every tool call.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`POC proves it `,t.jsx(n.strong,{children:`can`}),` work, pilot proves it `,t.jsx(n.strong,{children:`delivers value`}),` to real users, production means it is `,t.jsx(n.strong,{children:`hardened, owned and moving the metric`}),`. Be explicit about throwaway versus keepable code, pilot on the production path, gate production with a checklist covering `,t.jsx(n.strong,{children:`auth, errors, retries, observability, tests, data validation, runbooks and SLAs`}),`, roll out in rings, invest in adoption and handover, and escape pilot purgatory by agreeing `,t.jsx(n.strong,{children:`go criteria and an owner before the pilot starts`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};