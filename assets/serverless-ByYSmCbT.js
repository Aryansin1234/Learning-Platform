import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Serverless Architectures`,summary:`Run code and use managed services without managing servers: functions triggered by events, scaling to zero, and paying only for what runs.`,level:`Intermediate`,tags:[`FaaS`,`AWS Lambda`,`Cloud Run`,`Azure Functions`,`cold start`,`SnapStart`,`Step Functions`,`Fargate`,`event-driven`],order:7};function r(e){let n={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Serverless`}),` means the provider runs, scales and patches the servers; you ship code or a container and pay per use. `,t.jsx(n.strong,{children:`FaaS`}),` (Lambda, Cloud Run functions, Azure Functions) runs short, stateless handlers in response to events, scaling from zero to thousands of copies. The price is `,t.jsx(n.strong,{children:`cold starts, execution limits, concurrency quotas and tighter coupling to one cloud`}),`, so it fits spiky, event-driven work better than steady high-throughput services.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Serverless`}),`: an operating model where you do not provision or manage servers, capacity scales automatically (often to zero), and billing follows actual usage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FaaS (Functions as a Service)`}),`: you deploy a function; the platform starts an execution environment per concurrent request or event. Examples: `,t.jsx(n.strong,{children:`AWS Lambda`}),`, `,t.jsx(n.strong,{children:`Google Cloud Run functions`}),` (formerly Cloud Functions), `,t.jsx(n.strong,{children:`Azure Functions`}),`, Cloudflare Workers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BaaS (Backend as a Service)`}),`: managed building blocks you call instead of running yourself: object storage (S3), databases (DynamoDB, Firestore), auth (Cognito, Firebase Auth, Auth0), queues (SQS), APIs (API Gateway, AppSync).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Serverless containers`}),`: run any container image without managing nodes: `,t.jsx(n.strong,{children:`Google Cloud Run`}),`, `,t.jsx(n.strong,{children:`AWS Fargate`}),` (for ECS and EKS), `,t.jsx(n.strong,{children:`Azure Container Apps`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No idle cost`}),` for spiky or rare workloads: a function that runs 10 minutes a day costs almost nothing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automatic scaling`}),` from zero to thousands of concurrent executions without capacity planning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Less operations`}),`: no OS patching, no cluster upgrades, built-in high availability across zones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Faster delivery`}),`: small teams glue managed services together with little code.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`event-sources`,children:`Event sources`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical triggers, grouped by how Lambda is invoked
flowchart LR
  subgraph SYNC [Synchronous]
    APIGW["API Gateway or Function URL"]
    ALB[Application Load Balancer]
  end
  subgraph ASYNC ["Asynchronous: Lambda queues and retries"]
    S3[S3 object events]
    SNS[SNS topics]
    EB[EventBridge rules and schedules]
  end
  subgraph POLL ["Poll-based: event source mapping"]
    SQS[SQS queues]
    KDS["Kinesis, DynamoDB Streams, Kafka"]
  end
  SYNC --> L((Lambda function))
  ASYNC --> L
  POLL --> L
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Invocation type`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`Retries`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Synchronous`}),t.jsxs(n.td,{children:[`API Gateway, ALB, SDK `,t.jsx(n.code,{children:`Invoke`})]}),t.jsx(n.td,{children:`Caller decides`}),t.jsx(n.td,{children:`Caller waits; API Gateway has its own integration timeout`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Asynchronous`}),t.jsx(n.td,{children:`S3, SNS, EventBridge`}),t.jsx(n.td,{children:`Lambda retries twice on function error`}),t.jsx(n.td,{children:`Configure an on-failure destination or DLQ`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Event source mapping`}),t.jsx(n.td,{children:`SQS, Kinesis, DynamoDB Streams, Kafka`}),t.jsx(n.td,{children:`Until success or expiry; batch-based`}),t.jsx(n.td,{children:`Use partial batch responses to avoid reprocessing a whole batch`})]})]})]}),`
`,t.jsx(n.h2,{id:`how-it-works-a-real-flow`,children:`How it works: a real flow`}),`
`,t.jsxs(n.p,{children:[`An image upload pipeline built entirely from managed services. The upload bucket notifies Lambda only for the `,t.jsx(n.code,{children:`uploads/`}),` prefix, so writing thumbnails to `,t.jsx(n.code,{children:`thumbs/`}),` does not re-trigger the function.`]}),`
`,t.jsx(l,{title:`Image upload to thumbnail, record and notification`,height:360,nodes:[{id:`user`,label:`Mobile app`,sub:`presigned URL`,x:9,y:22,kind:`client`},{id:`s3`,label:`S3 bucket`,sub:`photos-prod`,x:40,y:22,kind:`db`},{id:`fn`,label:`Lambda`,sub:`make-thumbnails`,x:44,y:72,kind:`worker`},{id:`ddb`,label:`DynamoDB`,sub:`images table`,x:84,y:40,kind:`db`},{id:`sns`,label:`SNS`,sub:`image-ready topic`,x:84,y:86,kind:`queue`}],steps:[{from:`user`,to:`s3`,label:`PUT uploads/42.jpg`,detail:`The app uploads straight to S3 with a presigned URL from the API, so the file never passes through a server you run.`},{from:`s3`,to:`fn`,label:`ObjectCreated:Put (async)`,detail:`S3 sends an event notification. Lambda puts it on an internal queue and invokes the function asynchronously.`},{from:`fn`,to:`fn`,label:`cold start: microVM + init`,tone:`warn`,detail:`No warm environment exists, so Lambda starts a Firecracker microVM, loads the code and runtime, and runs init code outside the handler (SDK clients). This adds roughly 100 ms to over a second.`},{from:`fn`,to:`s3`,label:`GetObject uploads/42.jpg`,detail:`The handler reads the bucket and key from the event and downloads the original image.`},{from:`s3`,to:`fn`,label:`200 OK, 4.2 MB`,detail:`Lambda memory size also sets CPU share, so more memory makes image processing faster.`},{from:`fn`,to:`fn`,label:`resize to 320, 640, 1280 px`,detail:`Pure compute inside the handler. Anything kept in memory or /tmp may be gone on the next invocation.`},{from:`fn`,to:`s3`,label:`PutObject thumbs/42-320.jpg`,detail:`Results go under a prefix that is not covered by the trigger, avoiding a recursive loop.`},{from:`fn`,to:`ddb`,label:`PutItem id=42 status=READY`,tone:`ok`,detail:`A conditional write keyed on the object ID makes the handler idempotent, because S3 events are delivered at least once.`},{from:`fn`,to:`sns`,label:`Publish image-ready id=42`,tone:`ok`,detail:`Subscribers such as a push-notification function or an email queue react independently.`},{from:`fn`,to:`fn`,label:`return; environment stays warm`,detail:`The next upload within minutes reuses this environment and skips the cold start.`}]}),`
`,t.jsx(n.h2,{id:`cold-starts`,children:`Cold starts`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lifecycle of one Lambda execution environment
sequenceDiagram
  autonumber
  participant E as Event
  participant L as Lambda service
  participant X as Execution environment
  E->>L: invoke
  alt no idle environment
    L->>X: create microVM, download code
    X->>X: start runtime, run init code
    Note over X: cold start (INIT phase)
  end
  L->>X: run handler(event)
  X-->>L: result
  Note over X: frozen, reused for later invokes, eventually reclaimed
`})}),`
`,t.jsx(n.p,{children:`A cold start happens when there is no idle environment: the first request, a burst above current capacity, after a deploy, or after the environment was reclaimed. AWS reports that in typical production workloads it affects a small share of invocations, but for latency-sensitive APIs that share is the tail you see.`}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`Mitigations`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provisioned concurrency`}),` (Lambda): keep N environments initialised. You pay for them while they exist; pair it with scheduled or target-tracking scaling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SnapStart`}),` (Lambda, for Java, Python and .NET): snapshot the initialised environment at publish time and restore from the snapshot. Make sure uniqueness (random seeds, connections) is re-established after restore.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Minimum instances`}),` (Cloud Run, Cloud Run functions) and the `,t.jsx(n.strong,{children:`Premium / Flex Consumption`}),` plans (Azure Functions) with always-ready instances.`]}),`
`,t.jsx(n.li,{children:`Smaller deployment packages, lazy loading, lighter runtimes (Node.js, Python, Go, Rust) and avoiding heavy frameworks at init.`}),`
`,t.jsx(n.li,{children:`Keep functions out of a VPC unless needed (VPC networking is much faster than it used to be, but every dependency at init adds time).`}),`
`]}),`
`,t.jsx(n.h2,{id:`limits-and-concurrency`,children:`Limits and concurrency`}),`
`,t.jsx(o,{items:[{value:`15 min`,label:`max Lambda invocation duration`},{value:`10,240 MB`,label:`max Lambda memory (CPU scales with it)`},{value:`1,000`,label:`default concurrent executions per account per Region (raisable)`},{value:`1,000 / 10 s`,label:`how fast each function can add concurrency`}]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Concurrency`}),` = requests per second x average duration. 500 rps at 200 ms needs about 100 concurrent environments.`]}),`
`,t.jsxs(n.li,{children:[`The regional quota is `,t.jsx(n.strong,{children:`shared by all functions`}),` in the account. One runaway function can throttle the others; use `,t.jsx(n.strong,{children:`reserved concurrency`}),` to cap or guarantee a function's share.`]}),`
`,t.jsxs(n.li,{children:[`Downstream systems do not scale like Lambda. 1,000 concurrent functions opening database connections will exhaust a relational database; use `,t.jsx(n.strong,{children:`RDS Proxy`}),`, DynamoDB, or put a queue in between to control the rate.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`statelessness`,children:`Statelessness`}),`
`,t.jsx(n.p,{children:`Each invocation may land on a new environment, so:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Store state in managed services (DynamoDB, S3, ElastiCache), never in local memory or `,t.jsx(n.code,{children:`/tmp`}),` between requests.`]}),`
`,t.jsxs(n.li,{children:[`Reuse expensive objects (SDK clients, connection pools) by creating them `,t.jsx(n.strong,{children:`outside the handler`}),`; they survive while the environment is warm.`]}),`
`,t.jsxs(n.li,{children:[`Make handlers `,t.jsx(n.strong,{children:`idempotent`}),`: async and stream sources deliver at least once.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`orchestration-with-step-functions`,children:`Orchestration with Step Functions`}),`
`,t.jsxs(n.p,{children:[`For multi-step workflows, do not chain functions calling each other directly (you pay for waiting, and error handling gets scattered). Use a workflow engine: `,t.jsx(n.strong,{children:`AWS Step Functions`}),`, Google Workflows, Azure Durable Functions, or Temporal.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Order workflow as a state machine with retries and compensation
flowchart TB
  S([Start]) --> V[Validate order]
  V --> P[Charge payment]
  P -->|"error, retry 3x with backoff"| P
  P --> R[Reserve stock]
  R -->|"failed"| RF[Refund payment]
  RF --> F([Order failed])
  R --> PAR{{"Parallel: email + update analytics"}}
  PAR --> DONE([Order complete])
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "StartAt": "ChargePayment",
  "States": {
    "ChargePayment": {
      "Type": "Task",
      "Resource": "arn:aws:states:::lambda:invoke",
      "Parameters": { "FunctionName": "charge-payment", "Payload.$": "$" },
      "Retry": [{ "ErrorEquals": ["States.TaskFailed"], "MaxAttempts": 3, "BackoffRate": 2 }],
      "Catch": [{ "ErrorEquals": ["States.ALL"], "Next": "OrderFailed" }],
      "Next": "ReserveStock"
    },
    "ReserveStock": { "Type": "Task", "Resource": "arn:aws:states:::lambda:invoke", "Parameters": { "FunctionName": "reserve-stock", "Payload.$": "$" }, "End": true },
    "OrderFailed": { "Type": "Fail" }
  }
}
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Standard`}),` workflows run up to a year with exactly-once step execution and per-transition pricing; `,t.jsx(n.strong,{children:`Express`}),` workflows run up to 5 minutes, at-least-once, priced by duration for high-volume event processing.`]}),`
`,t.jsx(n.h2,{id:`serverless-containers`,children:`Serverless containers`}),`
`,t.jsx(i,{items:[{title:`FaaS (Lambda)`,tagline:`Function per event`,points:[`One request per environment at a time`,`Max 15 minutes per invocation`,`Deepest event-source integration`,`Zip or container image up to 10 GB`]},{title:`Cloud Run`,tagline:`Any container, request-driven`,points:[`Many concurrent requests per instance (default 80)`,`Scales to zero, min instances to avoid cold starts`,`Any language, any HTTP framework, portable image`,`Also runs jobs and supports GPUs`]},{title:`Fargate`,tagline:`Serverless nodes for ECS/EKS`,points:[`No servers, but tasks do not scale to zero on their own`,`Long-running services and workers`,`Billed per vCPU and GB per second while running`,`Good bridge from containers to less ops`]}]}),`
`,t.jsx(n.h2,{id:`cost-model`,children:`Cost model`}),`
`,t.jsxs(n.p,{children:[`You pay per request plus `,t.jsx(n.strong,{children:`GB-seconds`}),` (memory x duration). In us-east-1 on x86, Lambda lists $0.20 per million requests and about $0.0000167 per GB-second, with a monthly free tier.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Workload`}),t.jsx(n.th,{children:`Serverless`}),t.jsx(n.th,{children:`Always-on containers or VMs`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spiky, idle most of the day`}),t.jsx(n.td,{children:`Very cheap`}),t.jsx(n.td,{children:`Paying for idle capacity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Steady high traffic, 24x7`}),t.jsx(n.td,{children:`Often more expensive per request`}),t.jsx(n.td,{children:`Cheaper with reserved or spot capacity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unpredictable bursts`}),t.jsx(n.td,{children:`Scales instantly`}),t.jsx(n.td,{children:`Needs headroom or slow autoscaling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hidden costs`}),t.jsx(n.td,{children:`API Gateway, NAT gateway, logs, data transfer`}),t.jsx(n.td,{children:`Ops time, over-provisioning`})]})]})]}),`
`,t.jsx(n.p,{children:`Always include API Gateway, CloudWatch Logs and data transfer in estimates; they often cost more than the functions.`}),`
`,t.jsx(n.h2,{id:`when-not-to-use-serverless`,children:`When not to use serverless`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Steady, high-throughput`}),` services where reserved compute is clearly cheaper.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-running`}),` or stateful work: long video encodes, WebSocket servers with heavy state, in-memory caches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strict low-latency`}),` paths that cannot tolerate cold-start tails (unless you pay for provisioned capacity).`]}),`
`,t.jsxs(n.li,{children:[`Workloads needing `,t.jsx(n.strong,{children:`special hardware or kernel control`}),`, or very large memory.`]}),`
`,t.jsxs(n.li,{children:[`When `,t.jsx(n.strong,{children:`portability`}),` is a hard requirement and the design would lean heavily on one provider's event wiring.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`No servers to patch or scale; built-in multi-AZ availability`,`Scale to zero and pay only for actual use`,`Near-instant scaling for bursts`,`Fast delivery by composing managed services`],cons:[`Cold starts and execution time limits`,`Concurrency quotas, and downstream systems that cannot keep up`,`Vendor lock-in through event formats, IAM and service wiring`,`Harder local testing and distributed debugging`,`Costs can surprise at high steady volume`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`One function per responsibility, but avoid nano-functions that only call other functions.`}),`
`,t.jsx(n.li,{children:`Use queues (SQS) between producers and functions to absorb bursts and protect downstreams.`}),`
`,t.jsx(n.li,{children:`Least-privilege IAM role per function.`}),`
`,t.jsx(n.li,{children:`Idempotency keys for every handler triggered by async or stream sources (Powertools for AWS Lambda has an idempotency utility).`}),`
`,t.jsx(n.li,{children:`Set timeouts below the upstream timeout, and configure DLQs or on-failure destinations.`}),`
`,t.jsx(n.li,{children:`Infrastructure as code (AWS SAM, CDK, Terraform, Serverless Framework, SST) and structured logs plus tracing (X-Ray or OpenTelemetry).`}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`arm64 (Graviton)`}),` where possible; it is priced lower per GB-second.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Image and video processing`}),`: S3 upload triggers Lambda to create thumbnails and transcodes, the classic serverless use case.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coca-Cola`}),` vending machine payments and `,t.jsx(n.strong,{children:`iRobot`}),` device backends are well-known AWS serverless case studies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon Prime Video`}),` moved one monitoring pipeline from Step Functions plus Lambda to a containerised monolith in 2023 to cut cost, a reminder that serverless is a fit-for-workload decision.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scheduled jobs`}),`: EventBridge Scheduler triggers nightly reports and cleanups without a cron server.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SnapStart`}),` expanded from Java to `,t.jsx(n.strong,{children:`Python and .NET`}),` in November 2024.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lambda INIT billing`}),`: since August 2025, the initialisation phase is billed for on-demand functions using managed runtimes with zip packages, making cold-start optimisation a cost issue too.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google renamed Cloud Functions to Cloud Run functions`}),` in 2024, unifying functions and containers on Cloud Run, which also added `,t.jsx(n.strong,{children:`GPU`}),` support.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Azure Functions Flex Consumption`}),` plan (GA late 2024) adds always-ready instances, VNet integration and faster scaling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Faster Lambda scaling`}),` (late 2023): each function can add 1,000 concurrent executions every 10 seconds, independent of other functions.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`FaaS`}),t.jsx(n.th,{children:`Serverless containers`}),t.jsx(n.th,{children:`Kubernetes`}),t.jsx(n.th,{children:`VMs`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unit`}),t.jsx(n.td,{children:`Function`}),t.jsx(n.td,{children:`Container`}),t.jsx(n.td,{children:`Pod`}),t.jsx(n.td,{children:`Machine`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scale to zero`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes (Cloud Run)`}),t.jsx(n.td,{children:`With add-ons`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Max run time`}),t.jsx(n.td,{children:`Minutes`}),t.jsx(n.td,{children:`Hours (jobs) or long-lived`}),t.jsx(n.td,{children:`Unlimited`}),t.jsx(n.td,{children:`Unlimited`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ops effort`}),t.jsx(n.td,{children:`Lowest`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Medium to high`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Portability`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`High (OCI image)`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Medium`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Owning servers is like `,t.jsx(n.strong,{children:`owning a car`}),`: you pay for it parked, you maintain it, but it is always ready. Serverless is a `,t.jsx(n.strong,{children:`ride-hailing app`}),`: a car appears when you need one and you pay per trip. Sometimes you wait a minute for a driver (cold start), and if you commute 200 km a day, owning becomes cheaper.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is a cold start and how do you reduce it?`,children:t.jsxs(n.p,{children:[`A cold start is the extra latency when the platform has no idle environment and must create one: start a microVM or container, download code, start the runtime and run your init code. Reduce it by: `,t.jsx(n.strong,{children:`provisioned concurrency`}),` or `,t.jsx(n.strong,{children:`minimum instances`}),`, `,t.jsx(n.strong,{children:`SnapStart`}),` (Java, Python, .NET on Lambda), smaller packages and lazy loading, lighter runtimes, doing less at init, and avoiding unnecessary VPC or heavy framework start-up. For latency-critical paths, consider a container service with warm instances.`]})}),`
`,t.jsx(c,{q:`How do you handle a Lambda function that overloads a relational database?`,children:t.jsxs(n.p,{children:[`Lambda scales to hundreds or thousands of environments, each opening connections, which exhausts the database. Options: `,t.jsx(n.strong,{children:`RDS Proxy`}),` to pool and share connections; set `,t.jsx(n.strong,{children:`reserved concurrency`}),` on the function to cap parallelism; put `,t.jsx(n.strong,{children:`SQS`}),` in front and control batch size and concurrency of the event source mapping; or use a database built for this access pattern (DynamoDB, Aurora Serverless with the Data API).`]})}),`
`,t.jsx(c,{q:`Why must serverless functions be idempotent?`,children:t.jsxs(n.p,{children:[`Asynchronous sources (S3, SNS, EventBridge) and stream or queue sources (SQS, Kinesis) deliver events `,t.jsx(n.strong,{children:`at least once`}),`, and Lambda retries on errors and timeouts. So the same event can run twice. Use an idempotency key (event ID or object key), a conditional write in DynamoDB to record it, and skip work already done. Otherwise you get duplicate charges, emails or records.`]})}),`
`,t.jsx(c,{q:`When would you choose Cloud Run or Fargate over Lambda?`,children:t.jsxs(n.p,{children:[`When you want `,t.jsx(n.strong,{children:`container portability`}),`, long-lived or long-running work beyond 15 minutes, many concurrent requests per instance (better for I/O-bound APIs and connection reuse), existing HTTP frameworks unchanged, or larger resource needs. Lambda wins for fine-grained event processing with deep native triggers and for truly sporadic workloads.`]})}),`
`,t.jsx(c,{q:`How would you orchestrate a multi-step order workflow in serverless?`,children:t.jsxs(n.p,{children:[`Use a workflow engine such as `,t.jsx(n.strong,{children:`Step Functions`}),` rather than functions calling each other. Model each step as a task with `,t.jsx(n.strong,{children:`retry`}),` policies and `,t.jsx(n.strong,{children:`catch`}),` clauses, add compensating steps (refund, release stock) for a saga, use parallel states for independent work, and `,t.jsx(n.code,{children:`waitForTaskToken`}),` for human or external callbacks. Standard workflows suit long-running, exactly-once business processes; Express suits high-volume short event processing.`]})}),`
`,t.jsx(c,{q:`Is serverless always cheaper?`,children:t.jsx(n.p,{children:`No. It is cheapest when utilisation is low or bursty because you pay nothing at idle. For steady high load, per-request and GB-second pricing usually exceeds reserved or spot compute, and extras like API Gateway, NAT gateways and logs add up. Compare total cost including operations time: serverless often wins on people cost even when compute is pricier.`})}),`
`,t.jsx(c,{q:`What concurrency limits should you watch on Lambda?`,children:t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`account-level regional concurrency quota`}),` (1,000 by default, raisable) is shared by all functions, so one burst can throttle the others. `,t.jsx(n.strong,{children:`Reserved concurrency`}),` guarantees and caps a function's share. Each function's scaling rate is limited to adding 1,000 concurrent executions every 10 seconds. Synchronous callers receive throttling errors (429), while async events are retried for up to 6 hours. Also check downstream limits, which are often the real bottleneck.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Serverless = `,t.jsx(n.strong,{children:`managed scaling and pay-per-use, for stateless event-driven work`}),`. In interviews, cover event sources, cold starts and their fixes, concurrency limits and downstream protection, idempotency, workflow orchestration and when steady load makes containers cheaper.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};