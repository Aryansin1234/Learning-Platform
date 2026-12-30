import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Incident Response & Postmortems`,summary:`How teams detect, coordinate and fix production incidents, then learn from them with blameless postmortems.`,level:`Intermediate`,tags:[`on-call`,`incident commander`,`severity`,`postmortem`,`blameless`,`MTTR`,`status page`,`game day`,`PagerDuty`],order:13};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Incident response is the playbook for when production breaks: `,t.jsx(n.strong,{children:`detect`}),` the problem, `,t.jsx(n.strong,{children:`declare`}),` an incident with a severity, give people clear `,t.jsx(n.strong,{children:`roles`}),` (incident commander, communications, operations), `,t.jsx(n.strong,{children:`mitigate`}),` first to stop user pain, `,t.jsx(n.strong,{children:`resolve`}),` the cause, and write a `,t.jsx(n.strong,{children:`blameless postmortem`}),` whose action items make the same failure less likely. Speed comes from preparation: good alerts, runbooks, rehearsed roles and safe levers like rollbacks and feature flags.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`incident`}),` is an unplanned event that degrades or interrupts a service in a way users or the business notice, or could soon notice. `,t.jsx(n.strong,{children:`Incident response`}),` is the process and the people that handle it. A `,t.jsx(n.strong,{children:`postmortem`}),` (also called incident review or retrospective) is the written analysis afterwards: what happened, why, and what will change.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`During an outage every minute costs money, trust and sometimes regulatory trouble.`}),`
`,t.jsx(n.li,{children:`Without a process, incidents turn into a crowded call where ten people debug, nobody talks to customers and two people roll back different things at once.`}),`
`,t.jsx(n.li,{children:`Without postmortems, the same failure returns. With blame, people hide mistakes and the organisation stops learning.`}),`
`]}),`
`,t.jsx(n.h2,{id:`severity-levels`,children:`Severity levels`}),`
`,t.jsxs(n.p,{children:[`Severity decides who gets woken up, how often you communicate and whether executives are informed. Define it by `,t.jsx(n.strong,{children:`user impact`}),`, not by how hard the bug is.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Severity`}),t.jsx(n.th,{children:`Meaning`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Response`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`SEV1`})}),t.jsx(n.td,{children:`Critical: core service down or data loss for many users`}),t.jsx(n.td,{children:`Checkout fails for everyone, data breach`}),t.jsx(n.td,{children:`Page immediately, IC + comms lead, exec updates, status page within minutes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`SEV2`})}),t.jsx(n.td,{children:`Major: important feature degraded or a subset of users down`}),t.jsx(n.td,{children:`Payments slow in one region, 10% of logins fail`}),t.jsx(n.td,{children:`Page on-call, IC assigned, status page update`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`SEV3`})}),t.jsx(n.td,{children:`Minor: limited impact, workaround exists`}),t.jsx(n.td,{children:`Export emails delayed, one admin page broken`}),t.jsx(n.td,{children:`Handle in working hours, ticket`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`SEV4`})}),t.jsx(n.td,{children:`Cosmetic or near miss`}),t.jsx(n.td,{children:`Typo, alert that self-resolved`}),t.jsx(n.td,{children:`Backlog, optional review`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Rules of thumb: when unsure, `,t.jsx(n.strong,{children:`declare higher`}),` and downgrade later. Declaring an incident should be cheap and never punished.`]}),`
`,t.jsx(n.h2,{id:`on-call`,children:`On-call`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`rota`}),` of engineers, usually a week at a time, with a `,t.jsx(n.strong,{children:`primary`}),` and `,t.jsx(n.strong,{children:`secondary`}),` and an escalation policy (primary does not acknowledge in 5 minutes, page secondary, then the manager).`]}),`
`,t.jsx(n.li,{children:`Tools: PagerDuty, incident.io, Rootly, FireHydrant, Grafana OnCall, Opsgenie.`}),`
`,t.jsx(n.li,{children:`Healthy on-call means few pages (a common target is no more than two incidents per 12-hour shift), every page actionable, compensation or time off for night pages, and handover notes at shift change.`}),`
`,t.jsxs(n.li,{children:[`Every alert should link to a `,t.jsx(n.strong,{children:`runbook`}),`: what it means, how to check, how to mitigate.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`roles-during-an-incident`,children:`Roles during an incident`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Clear roles stop everyone from doing the same thing
flowchart TB
  IC["Incident commander: decides, delegates, keeps time"]
  IC --> OPS["Operations lead: investigates and applies fixes"]
  IC --> COMMS["Communications lead: status page, support, execs"]
  IC --> SCRIBE["Scribe: timeline of actions and findings"]
  OPS --> SME1["Subject matter experts: DB, network, service owners"]
  COMMS --> SP["Status page and customer support"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Incident commander (IC)`}),`: runs the incident, not the keyboard. Sets priorities, assigns tasks, decides on risky actions, calls for help, declares resolution. Often the first responder until someone takes over.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operations lead`}),`: drives the technical work and coordinates the engineers making changes, so only one change happens at a time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Communications lead`}),`: posts regular updates (for example every 30 minutes for a SEV1) to the status page, support and leadership, so engineers are not interrupted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scribe`}),`: records the timeline. Tools such as incident.io and Rootly capture much of this from the Slack channel automatically.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`This structure comes from the `,t.jsx(n.strong,{children:`Incident Command System`}),` used by fire services, adapted by Google SRE and PagerDuty.`]}),`
`,t.jsx(n.h2,{id:`the-incident-lifecycle`,children:`The incident lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Mitigate before you fully understand; learn after the fire is out
flowchart LR
  D["Detect: alert, customer report"] --> T["Triage: impact, severity, declare"]
  T --> M["Mitigate: rollback, flag off, failover, scale"]
  M --> R["Resolve: fix root cause, verify"]
  R --> P["Postmortem: timeline, causes, actions"]
  P --> F["Follow-up: action items done, alerts improved"]
  F -. prevents or speeds up .-> D
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Detect`}),`: ideally an SLO burn-rate alert or synthetic check, before customers tweet.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Triage`}),`: what is broken, for whom, since when? Set severity, open an incident channel, assign an IC.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mitigate`}),`: stop the bleeding with the safest lever available, even if you do not know the cause yet. Roll back the last deploy, turn a feature flag off, shift traffic away from a region, scale up, block an abusive client.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resolve`}),`: confirm metrics are back to normal, fix the underlying issue properly, close the incident.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Postmortem`}),`: within a few days, while memory is fresh.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`a-real-flow-sev2-from-alert-to-postmortem`,children:`A real flow: SEV2 from alert to postmortem`}),`
`,t.jsx(c,{title:`SEV2: page, mitigate with a feature flag, communicate, review`,height:400,nodes:[{id:`mon`,label:`Datadog`,sub:`SLO monitor`,x:10,y:18,kind:`service`},{id:`pd`,label:`PagerDuty`,sub:`escalation policy`,x:38,y:18,kind:`external`},{id:`oc`,label:`On-call engineer`,sub:`checkout team`,x:66,y:18,kind:`user`},{id:`chan`,label:`Slack #inc-2041`,sub:`incident.io bot`,x:48,y:54,kind:`queue`},{id:`flag`,label:`LaunchDarkly`,sub:`feature flags`,x:88,y:50,kind:`service`},{id:`sp`,label:`Status page`,sub:`status.example.com`,x:26,y:86,kind:`edge`},{id:`cust`,label:`Customers`,sub:`subscribers`,x:70,y:86,kind:`client`}],steps:[{from:`mon`,to:`pd`,label:`checkout p99 SLO fast burn`,tone:`bad`,detail:`The latency SLO for checkout is burning at 15 times the allowed rate. The monitor triggers a high-urgency incident.`},{from:`pd`,to:`oc`,label:`page: phone + push`,detail:`The primary on-call acknowledges within 2 minutes. That time is the time to acknowledge.`},{from:`oc`,to:`chan`,label:`/inc declare SEV2`,tone:`warn`,detail:`About 15% of checkouts are timing out, a subset of users, so SEV2. A dedicated channel is created and the on-call is the first incident commander.`},{from:`chan`,to:`chan`,label:`assign IC, ops, comms roles`,detail:`A second engineer takes the IC role so the on-call can focus on operations. Support lead takes comms.`},{from:`chan`,to:`sp`,label:`Investigating: slow checkout`,detail:`Comms posts the first update within 10 minutes: what users see, not internal guesses.`},{from:`sp`,to:`cust`,label:`email + RSS notification`,detail:`Subscribers are notified. Support links the page instead of answering each ticket.`},{from:`oc`,to:`flag`,label:`new-recs-widget: OFF`,tone:`ok`,detail:`The timeline shows latency rose when a new recommendations widget was ramped to 50%. Turning the flag off is the safest mitigation, faster than a rollback.`},{from:`mon`,to:`chan`,label:`p99 back to 280 ms`,tone:`ok`,detail:`Latency recovers within minutes. Mitigated. The IC keeps the incident open while the team watches for 30 minutes.`},{from:`chan`,to:`sp`,label:`Resolved`,tone:`ok`,detail:`Comms marks the incident resolved with a short summary. Total customer impact: 41 minutes.`},{from:`chan`,to:`chan`,label:`postmortem doc, review in 5 days`,detail:`The bot exports the timeline into a postmortem template and assigns an owner. The widget stays off until the cause is fixed.`}]}),`
`,t.jsx(n.h2,{id:`blameless-postmortems`,children:`Blameless postmortems`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Blameless`}),` means you assume everyone acted reasonably given what they knew at the time, and you look for what in the `,t.jsx(n.strong,{children:`system`}),` (tools, process, design, incentives) allowed the failure. "Engineer ran the wrong command" becomes "the tool let one command delete production without confirmation".`]}),`
`,t.jsx(n.p,{children:`A good postmortem contains:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Summary`}),`: what happened, impact (users, duration, money, SLO budget spent), severity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timeline`}),`: detection, key decisions and actions with timestamps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contributing factors`}),`: usually several, not one root cause.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`What went well`}),` and `,t.jsx(n.strong,{children:`where we got lucky`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Action items`}),`: specific, owned, with due dates and priorities.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`5-whys-and-contributing-factors`,children:`5 whys and contributing factors`}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`5 whys`}),` technique keeps asking why until you reach something you can change. Use it to dig, but do not stop at a single chain; complex systems fail through several factors combining.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Several factors combined; each one is a place to act
flowchart TB
  I["Checkout p99 latency 4 s for 41 min"] --> W1["Why: recs widget called a slow ML endpoint on every request"]
  W1 --> W2["Why: no timeout or cache on that call"]
  W2 --> W3["Why: client library default timeout is 30 s"]
  I --> W4["Why it hit 50% of users: ramp went 5% to 50% in one step"]
  I --> W5["Why detection took 9 min: only an hourly latency check existed before the SLO alert"]
  W3 --> A1["Action: 300 ms timeout + fallback"]
  W4 --> A2["Action: ramp policy with automatic guardrails"]
  W5 --> A3["Action: burn-rate alert per journey"]
`})}),`
`,t.jsx(n.h3,{id:`action-items-that-actually-happen`,children:`Action items that actually happen`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Prefer actions that `,t.jsx(n.strong,{children:`change the system`}),` (add a timeout, add a guardrail, automate a check) over "be more careful" or "add training".`]}),`
`,t.jsx(n.li,{children:`Mix short-term fixes and longer-term improvements, and track them in the normal backlog with a priority.`}),`
`,t.jsx(n.li,{children:`Review open postmortem items regularly; an unfinished action item is a known risk.`}),`
`]}),`
`,t.jsx(n.h2,{id:`metrics`,children:`Metrics`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Meaning`}),t.jsx(n.th,{children:`How to improve`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`MTTD`}),` (mean time to detect)`]}),t.jsx(n.td,{children:`Start of impact until someone knows`}),t.jsx(n.td,{children:`SLO alerts, synthetic checks, client telemetry`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`MTTA`}),` (mean time to acknowledge)`]}),t.jsx(n.td,{children:`Alert until a human acknowledges`}),t.jsx(n.td,{children:`Good routing, sane paging load`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`MTTM`}),` (mean time to mitigate)`]}),t.jsx(n.td,{children:`Start until user pain stops`}),t.jsx(n.td,{children:`Rollbacks, feature flags, runbooks`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`MTTR`}),` (mean time to resolve or restore)`]}),t.jsx(n.td,{children:`Start until fully fixed`}),t.jsx(n.td,{children:`All of the above plus clear ownership`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`MTBF`}),` (mean time between failures)`]}),t.jsx(n.td,{children:`Average time between incidents`}),t.jsx(n.td,{children:`Postmortem actions, testing, safer deploys`})]})]})]}),`
`,t.jsx(n.p,{children:`Treat these as trends, not targets. Averages hide a lot when incidents are few and very different; percentiles or per-severity views are more useful.`}),`
`,t.jsx(n.h2,{id:`status-pages-and-communication`,children:`Status pages and communication`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Host the status page `,t.jsx(n.strong,{children:`outside`}),` your own infrastructure (Atlassian Statuspage, incident.io, Instatus, or a static page on a different provider) so it stays up when you are down.`]}),`
`,t.jsx(n.li,{children:`Use plain states: Investigating, Identified, Monitoring, Resolved.`}),`
`,t.jsx(n.li,{children:`Say what users experience and what they can do; avoid internal jargon and avoid guessing at causes too early.`}),`
`,t.jsx(n.li,{children:`Give the next update time and keep it, even if there is no news.`}),`
`]}),`
`,t.jsx(n.h2,{id:`game-days`,children:`Game days`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`game day`}),` is a planned exercise where you cause or simulate a failure and practise the response: kill a database replica, block a dependency, fail over a region, or run a tabletop exercise where people talk through a scenario.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Tests both the system (does failover work) and the people (do they find the runbook, does paging reach the right person).`}),`
`,t.jsx(n.li,{children:`Start in staging and with small, reversible faults; move to production with clear abort criteria.`}),`
`,t.jsx(n.li,{children:`Tools: AWS Fault Injection Service, Azure Chaos Studio, Gremlin, Chaos Mesh, LitmusChaos.`}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Faster mitigation through clear roles and safe levers`,`Customers and support get consistent, timely updates`,`Blameless reviews surface real system weaknesses`,`Game days find broken failovers before real outages do`],cons:[`Process overhead for small incidents if not scaled to severity`,`On-call burnout if alerts are noisy`,`Postmortems become paperwork if action items are not tracked`,`Requires leadership to protect blamelessness in practice`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mitigate first`}),`, investigate second. A rollback that restores service now beats a perfect diagnosis in an hour.`]}),`
`,t.jsxs(n.li,{children:[`Make `,t.jsx(n.strong,{children:`declaring`}),` an incident a one-command action and keep the severity rubric visible.`]}),`
`,t.jsx(n.li,{children:`One incident commander, one channel, one person changing production at a time.`}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`rollback`}),` and `,t.jsx(n.strong,{children:`feature flag kill switches`}),` fast and tested.`]}),`
`,t.jsx(n.li,{children:`Write postmortems for every SEV1 and SEV2, and share them widely.`}),`
`,t.jsx(n.li,{children:`Reduce alert noise continuously; every page should need a human.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google SRE`}),`: popularised blameless postmortems and the incident commander role in the SRE book.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PagerDuty`}),`: publishes its incident response documentation openly, including IC training and role definitions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloudflare and GitLab`}),`: publish detailed public postmortems with timelines and contributing factors, which also builds customer trust.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CrowdStrike, July 2024`}),`: a faulty content update crashed about 8.5 million Windows machines; the published review focused on missing validation and the lack of staged rollout for that content type.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI in incident tooling`}),`: PagerDuty, incident.io, Rootly, Datadog and others added AI features that summarise incident channels, draft status updates and postmortem timelines, and suggest likely related changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool consolidation`}),`: Atlassian announced in 2025 that Opsgenie would stop new sales and move customers to Jira Service Management and Compass, pushing many teams to re-evaluate their paging stack.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regulation`}),`: the EU Digital Operational Resilience Act (DORA) has applied since January 2025 and requires financial firms to classify and report major ICT incidents within set deadlines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DORA research metrics`}),`: the DevOps research program renamed time to restore service to failed deployment recovery time, focusing it on recovering from bad changes.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Incident`,tagline:`Something is broken now`,points:[`Goal: restore service fast`,`Time-boxed, roles active`,`Ends at mitigation and resolution`]},{title:`Problem`,tagline:`Underlying cause of one or more incidents`,points:[`Goal: remove the cause`,`Tracked in the backlog`,`ITIL calls this problem management`]},{title:`Postmortem`,tagline:`Learning after the incident`,points:[`Goal: understand and improve`,`Blameless, written, shared`,`Produces owned action items`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`fire brigade`}),`. The dispatcher pages the crew (on-call), the chief at the scene (incident commander) does not hold a hose but decides where the hoses go, one firefighter talks to the neighbours and the press (comms). First they put the fire out (mitigate), then find out why it started (resolve), and afterwards the fire investigator writes a report that leads to new building codes (postmortem action items), not to blaming whoever lit the stove.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Walk me through how you would handle a production outage.`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Acknowledge`}),` the page and check impact: which users, which features, since when.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Declare`}),` an incident with a severity, open a channel, take or assign the incident commander role.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Communicate`}),`: get someone on the status page and support updates early.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mitigate`}),` with the safest lever: roll back the recent deploy, disable a feature flag, shift traffic, scale out. One change at a time, announced in the channel.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verify`}),` recovery on user-facing metrics, then resolve.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Postmortem`}),`: blameless review with timeline, contributing factors and owned action items.`]}),`
`]})}),`
`,t.jsx(s,{q:`What does an incident commander do?`,children:t.jsx(n.p,{children:`The IC coordinates rather than debugs. They set priorities, assign roles (ops, comms, scribe), make decisions on risky actions such as failover, make sure only one change happens at a time, keep track of time and status, escalate when more help is needed, and declare the incident resolved. Separating coordination from hands-on work prevents tunnel vision and chaotic parallel changes.`})}),`
`,t.jsx(s,{q:`What does blameless mean, and why does it matter?`,children:t.jsxs(n.p,{children:[`Blameless means the review assumes people made reasonable decisions with the information and tools they had, and asks what in the `,t.jsx(n.strong,{children:`system`}),` made the mistake possible or its impact large. It matters because if people are punished, they hide information, and you lose the details you need to fix the real weaknesses. Blameless does not mean no accountability; teams are accountable for completing the action items.`]})}),`
`,t.jsx(s,{q:`Why mitigate before finding the root cause?`,children:t.jsx(n.p,{children:`Users feel the impact, not the cause. A rollback or flag flip often restores service in minutes, while diagnosis can take hours. Mitigation also lowers pressure so the team can investigate calmly. Keep evidence (logs, a heap dump, a copy of the bad config) before you roll back so the postmortem still has data.`})}),`
`,t.jsx(s,{q:`What are MTTD and MTTR, and how would you reduce them?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`MTTD`}),` is the time from the start of impact until detection; reduce it with SLO burn-rate alerts, synthetic checks and client-side telemetry. `,t.jsx(n.strong,{children:`MTTR`}),` is the time until service is restored or the issue resolved; reduce it with fast rollbacks, feature flag kill switches, good runbooks, clear ownership, practised roles and dashboards that link changes to metrics. Look at them per severity and over time, not as a single average.`]})}),`
`,t.jsx(s,{q:`How do you write action items that actually prevent recurrence?`,children:t.jsx(n.p,{children:`Make them specific, owned, dated and prioritised, and prefer changes to the system over changes to behaviour. 'Add a 300 ms timeout and fallback to the recs call' beats 'be careful with new widgets'. Cover detection (better alert), mitigation (faster lever) and prevention (guardrail or design change). Track them in the normal backlog and review overdue ones regularly.`})}),`
`,t.jsx(s,{q:`How do you keep on-call sustainable?`,children:t.jsx(n.p,{children:`Keep pages rare and actionable: alert on symptoms tied to SLOs, delete or fix noisy alerts, and require a runbook for each alert. Have primary and secondary rotations with enough people that each person is on call infrequently, compensate night pages, do handovers, and review paging load every week. If a team is paged constantly, reliability work should take priority over features.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsx(n.p,{children:`Good incident response is preparation plus structure: clear severities, one incident commander, mitigate first, communicate early, and learn with blameless postmortems whose action items change the system. In interviews, describe the lifecycle and the roles, and say which levers (rollback, flags, failover) you would reach for first.`})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};