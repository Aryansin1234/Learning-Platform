import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Infrastructure as Code`,summary:`Define servers, networks and cloud services in version-controlled code, then let a tool plan and apply the changes reliably and repeatably.`,level:`Intermediate`,tags:[`Terraform`,`OpenTofu`,`CloudFormation`,`CDK`,`Pulumi`,`state`,`drift`,`GitOps`,`OPA`,`policy as code`],order:8};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Infrastructure as Code (IaC)`}),` describes infrastructure in files that live in Git, get reviewed in pull requests and are applied by a tool instead of by clicking in a console. Declarative tools like `,t.jsx(n.strong,{children:`Terraform / OpenTofu`}),`, `,t.jsx(n.strong,{children:`CloudFormation`}),` and `,t.jsx(n.strong,{children:`Pulumi`}),` compare the desired state with what exists, show a `,t.jsx(n.strong,{children:`plan`}),`, and make only the needed changes. The hard parts are `,t.jsx(n.strong,{children:`state management, drift and safe review`}),`, which is why IaC runs through CI with locking and policy checks.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Infrastructure as Code`}),` is the practice of provisioning and managing infrastructure (networks, VMs, databases, DNS, IAM, Kubernetes clusters) through machine-readable definition files rather than manual processes.`]}),`
`,t.jsx(n.p,{children:`Two styles:`}),`
`,t.jsx(i,{items:[{title:`Declarative`,tagline:`Describe the end state`,points:[`You write: there should be 3 subnets and one RDS instance`,`The tool works out create, update or delete`,`Idempotent: applying twice changes nothing`,`Terraform, OpenTofu, CloudFormation, Pulumi, Kubernetes manifests`]},{title:`Imperative`,tagline:`Describe the steps`,points:[`You write: create subnet, then create instance`,`You handle what already exists`,`Re-running can create duplicates unless scripted carefully`,`AWS CLI scripts, SDK scripts, classic Ansible playbooks (procedural tasks)`]}]}),`
`,t.jsxs(n.p,{children:[`Configuration management tools (Ansible, Chef, Puppet) traditionally configure software `,t.jsx(n.strong,{children:`inside`}),` machines; provisioning tools (Terraform, CloudFormation) create the machines and cloud resources. With containers and immutable images, most teams now provision with IaC and bake images instead of mutating servers.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repeatable`}),`: the same code builds dev, staging and production, and can rebuild a region after a disaster.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reviewable`}),`: every change is a pull request with a diff and a plan, which gives an audit trail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast and consistent`}),`: no snowflake servers or forgotten console tweaks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Testable and governable`}),`: policies run before anything is created.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`terraform-and-opentofu`,children:`Terraform and OpenTofu`}),`
`,t.jsx(n.h3,{id:`core-concepts`,children:`Core concepts`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Providers`}),`: plugins that talk to an API (AWS, Azure, Google, Kubernetes, Cloudflare, GitHub, Datadog). Thousands exist in the registry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resources and data sources`}),`: resources are things Terraform manages; data sources read things it does not.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`State`}),`: a JSON file mapping your code to real resource IDs, plus their last known attributes. It is how Terraform knows that `,t.jsx(n.code,{children:`aws_s3_bucket.logs`}),` is bucket `,t.jsx(n.code,{children:`acme-logs-prod`}),`. State can contain secrets, so store it encrypted and restrict access.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plan and apply`}),`: `,t.jsx(n.code,{children:`plan`}),` refreshes state from the real APIs, diffs against the code and prints the actions; `,t.jsx(n.code,{children:`apply`}),` executes them, ideally from a saved plan file.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Modules`}),`: reusable packages of resources with inputs and outputs (a standard VPC module, a service module).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remote state and locking`}),`: state lives in a shared backend (S3, GCS, Azure Blob, HCP Terraform) with a lock so two applies never run at once.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The core Terraform loop
flowchart LR
  CODE["HCL code in Git"] --> INIT["terraform init: providers, backend"]
  INIT --> PLAN["terraform plan"]
  STATE[("Remote state")] --> PLAN
  CLOUD["Cloud APIs (refresh)"] --> PLAN
  PLAN --> REVIEW{Reviewed and approved?}
  REVIEW -->|yes| APPLY["terraform apply plan.tfplan"]
  APPLY --> CLOUD2["Create / update / delete via APIs"]
  APPLY --> STATE
`})}),`
`,t.jsx(n.h3,{id:`hcl-example`,children:`HCL example`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-hcl`,children:`terraform {
  required_version = ">= 1.6"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
  backend "s3" {
    bucket         = "acme-tf-state"
    key            = "prod/network/terraform.tfstate"
    region         = "eu-west-1"
    encrypt        = true
    dynamodb_table = "terraform-locks"   # newer versions: use_lockfile = true
  }
}

provider "aws" {
  region = var.region
}

module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"

  name            = "prod"
  cidr            = "10.0.0.0/16"
  azs             = ["eu-west-1a", "eu-west-1b", "eu-west-1c"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24", "10.0.103.0/24"]
}

resource "aws_db_instance" "orders" {
  identifier                  = "orders-prod"
  engine                      = "postgres"
  instance_class              = "db.r6g.large"
  allocated_storage           = 100
  multi_az                    = true
  db_subnet_group_name        = aws_db_subnet_group.orders.name
  manage_master_user_password = true   # password kept in Secrets Manager
  deletion_protection         = true

  lifecycle {
    prevent_destroy = true
  }
}
`})}),`
`,t.jsx(n.h2,{id:`a-real-change-end-to-end`,children:`A real change, end to end`}),`
`,t.jsxs(n.p,{children:[`The usual workflow: plans run on every pull request, a human reviews the plan, and the apply runs only after merge, holding the state lock. Tools like `,t.jsx(n.strong,{children:`Atlantis`}),`, `,t.jsx(n.strong,{children:`HCP Terraform`}),`, `,t.jsx(n.strong,{children:`Spacelift`}),`, `,t.jsx(n.strong,{children:`env0`}),` or plain GitHub Actions implement this.`]}),`
`,t.jsx(c,{title:`Pull request to applied infrastructure`,height:380,nodes:[{id:`dev`,label:`Engineer`,sub:`laptop`,x:9,y:50,kind:`user`},{id:`gh`,label:`GitHub`,sub:`infra repo`,x:30,y:18,kind:`external`},{id:`ci`,label:`CI runner`,sub:`GitHub Actions, OIDC role`,x:40,y:66,kind:`worker`},{id:`aws`,label:`AWS APIs`,sub:`eu-west-1`,x:84,y:18,kind:`external`},{id:`s3`,label:`S3 state`,sub:`acme-tf-state`,x:84,y:52,kind:`db`},{id:`lock`,label:`DynamoDB`,sub:`terraform-locks`,x:84,y:86,kind:`db`}],steps:[{from:`dev`,to:`gh`,label:`git push + open PR #42`,detail:`The change adds a read replica and a security group rule. Nobody touches the console.`},{from:`gh`,to:`ci`,label:`pull_request event`,detail:`The workflow assumes a read-only AWS role through OIDC (no long-lived keys), then runs terraform init, fmt, validate and plan.`},{from:`ci`,to:`aws`,label:`refresh: Describe* / Get* calls`,detail:`Plan reads current state from S3 and asks the real APIs what exists, so it can also spot drift.`},{from:`ci`,to:`gh`,label:`comment: Plan: 2 to add, 1 to change`,detail:`The plan and policy results (OPA or Checkov) are posted on the PR so reviewers see exactly what will change.`},{from:`dev`,to:`gh`,label:`approve + merge to main`,tone:`ok`,detail:`A second engineer reviews the code and the plan. Branch protection requires the checks to pass.`},{from:`gh`,to:`ci`,label:`push main: terraform apply`,detail:`The apply job runs with a write role, often behind an environment approval gate.`},{from:`ci`,to:`lock`,label:`PutItem LockID (if not exists)`,tone:`warn`,detail:`A conditional write takes the state lock. If another apply holds it, this one fails instead of corrupting state.`},{from:`ci`,to:`aws`,label:`CreateDBInstanceReadReplica …`,detail:`Terraform walks the dependency graph and calls the APIs in order, in parallel where resources are independent.`},{from:`ci`,to:`s3`,label:`PutObject terraform.tfstate`,tone:`ok`,detail:`The new state with the replica ID is written back. S3 versioning keeps earlier versions for recovery.`},{from:`ci`,to:`lock`,label:`DeleteItem LockID`,tone:`ok`,detail:`The lock is released and the next apply can run.`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Same flow as a sequence, including the lock
sequenceDiagram
  autonumber
  participant PR as Pull request
  participant CI as CI runner
  participant L as Lock (DynamoDB)
  participant S as State (S3)
  participant API as Cloud APIs
  PR->>CI: opened: run plan
  CI->>S: read state
  CI->>API: refresh resources
  CI-->>PR: post plan + policy results
  PR->>CI: merged: run apply
  CI->>L: acquire lock
  CI->>API: create / update resources
  CI->>S: write new state
  CI->>L: release lock
`})}),`
`,t.jsx(n.h2,{id:`other-iac-tools`,children:`Other IaC tools`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`Language`}),t.jsx(n.th,{children:`State`}),t.jsx(n.th,{children:`Clouds`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Terraform`})}),t.jsx(n.td,{children:`HCL`}),t.jsx(n.td,{children:`Your backend or HCP Terraform`}),t.jsx(n.td,{children:`Any, via providers`}),t.jsx(n.td,{children:`Largest ecosystem; Business Source License since 2023`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`OpenTofu`})}),t.jsx(n.td,{children:`HCL`}),t.jsx(n.td,{children:`Your backend`}),t.jsx(n.td,{children:`Any, same providers`}),t.jsx(n.td,{children:`Open-source (MPL) fork under the Linux Foundation; adds features like state encryption`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`CloudFormation`})}),t.jsx(n.td,{children:`YAML / JSON`}),t.jsx(n.td,{children:`Managed by AWS`}),t.jsx(n.td,{children:`AWS only`}),t.jsx(n.td,{children:`No state file to manage; stacks, change sets, StackSets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`AWS CDK`})}),t.jsx(n.td,{children:`TypeScript, Python, Java, C#, Go`}),t.jsx(n.td,{children:`CloudFormation`}),t.jsx(n.td,{children:`AWS`}),t.jsx(n.td,{children:`Real code with loops and classes, synthesises CloudFormation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Pulumi`})}),t.jsx(n.td,{children:`TypeScript, Python, Go, C#, Java, YAML`}),t.jsx(n.td,{children:`Pulumi Cloud or your backend`}),t.jsx(n.td,{children:`Any`}),t.jsx(n.td,{children:`General-purpose languages, unit testing with normal test frameworks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Crossplane`})}),t.jsx(n.td,{children:`Kubernetes YAML`}),t.jsx(n.td,{children:`Kubernetes API`}),t.jsx(n.td,{children:`Any`}),t.jsx(n.td,{children:`Cloud resources as Kubernetes objects, continuously reconciled`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Bicep`})}),t.jsx(n.td,{children:`Bicep DSL`}),t.jsx(n.td,{children:`Managed by Azure`}),t.jsx(n.td,{children:`Azure`}),t.jsx(n.td,{children:`Friendlier syntax over ARM templates`})]})]})]}),`
`,t.jsx(n.h2,{id:`drift-detection`,children:`Drift detection`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Drift`}),` is when real infrastructure differs from the code: someone changed a security group in the console, or an autoscaler modified a value.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.code,{children:`terraform plan -detailed-exitcode`}),` on a schedule; exit code 2 means changes are pending, so alert on it.`]}),`
`,t.jsxs(n.li,{children:[`CloudFormation has built-in `,t.jsx(n.strong,{children:`drift detection`}),` on stacks.`]}),`
`,t.jsx(n.li,{children:`HCP Terraform, Spacelift and env0 offer scheduled drift checks; Crossplane and GitOps controllers reconcile continuously and simply revert drift.`}),`
`,t.jsxs(n.li,{children:[`Prevent drift: read-only console access in production, break-glass roles that are audited, and `,t.jsx(n.code,{children:`ignore_changes`}),` only for fields that are legitimately managed elsewhere.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`iac-and-gitops`,children:`IaC and GitOps`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`GitOps`}),` applies the same idea continuously: Git is the source of truth, and an agent inside the platform (Argo CD, Flux) pulls and `,t.jsx(n.strong,{children:`reconciles`}),` the live state to match, rather than CI pushing changes.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Push-based IaC CI vs pull-based GitOps reconciliation
flowchart LR
  subgraph PUSH [Push: Terraform in CI]
    G1[Git merge] --> CI[CI runs apply] --> C1[Cloud]
  end
  subgraph PULL [Pull: GitOps]
    G2[Git merge] --> AG["Argo CD / Flux in cluster"]
    AG -->|"watch and reconcile"| K[Cluster state]
    K -->|"drift detected"| AG
  end
`})}),`
`,t.jsx(n.p,{children:`A common split: Terraform or OpenTofu builds the cloud foundation (VPCs, clusters, databases, IAM), and GitOps deploys everything that runs inside Kubernetes.`}),`
`,t.jsx(n.h2,{id:`policy-as-code`,children:`Policy as code`}),`
`,t.jsx(n.p,{children:`Policies are checked automatically against the plan before apply:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OPA / Rego`}),` (Open Policy Agent), via `,t.jsx(n.strong,{children:`Conftest`}),` for Terraform plans, or `,t.jsx(n.strong,{children:`Gatekeeper / Kyverno`}),` for Kubernetes admission.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HashiCorp Sentinel`}),` in HCP Terraform and Terraform Enterprise, with advisory, soft-mandatory and hard-mandatory levels.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkov, tfsec / Trivy, KICS`}),`: static scanners with hundreds of built-in rules (public buckets, open security groups, unencrypted volumes).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS CloudFormation Guard`}),` and Service Control Policies as a last line of defence at the account level.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-rego`,children:`package terraform.s3

deny contains msg if {
  rc := input.resource_changes[_]
  rc.type == "aws_s3_bucket_public_access_block"
  rc.change.after.block_public_acls == false
  msg := sprintf("%s must block public ACLs", [rc.address])
}
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Repeatable environments and fast disaster recovery`,`Peer review, history and audit trail for every change`,`Policy and security checks before anything is created`,`Reusable modules spread good defaults across teams`],cons:[`State files need careful storage, locking and access control`,`A bad plan can delete production resources if reviews are careless`,`Learning curve and provider version upgrades`,`Drift when people still change things by hand`,`Huge monolithic state files make plans slow and blast radius large`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Remote state with `,t.jsx(n.strong,{children:`encryption, versioning and locking`}),`; never commit state to Git.`]}),`
`,t.jsxs(n.li,{children:[`Split state by `,t.jsx(n.strong,{children:`environment and component`}),` (network, data, apps) to limit blast radius and speed up plans.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin`}),` provider and module versions; upgrade deliberately.`]}),`
`,t.jsxs(n.li,{children:[`Plan on PR, apply only from CI after merge, from a `,t.jsx(n.strong,{children:`saved plan file`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`OIDC`}),` federation for CI credentials instead of static keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`prevent_destroy`}),` and deletion protection on stateful resources; read the plan for any `,t.jsx(n.code,{children:`destroy`}),` or `,t.jsx(n.code,{children:`must be replaced`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Keep secrets out of code; reference Secrets Manager or Vault, and mark outputs `,t.jsx(n.code,{children:`sensitive`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.code,{children:`terraform import`}),` or `,t.jsx(n.code,{children:`import`}),` blocks to adopt hand-made resources rather than recreating them.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform teams`}),` publish internal module catalogues (a standard VPC, an EKS cluster, a service with alarms) so product teams compose infrastructure without being cloud experts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regional rebuild`}),`: with everything in code, standing up a new region becomes a parameter change and an apply, plus data migration.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Account vending`}),`: AWS Control Tower Account Factory for Terraform (AFT) creates new AWS accounts with baseline guardrails from a pull request.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`License change and fork`}),`: HashiCorp moved Terraform to the Business Source License in August 2023. The community fork `,t.jsx(n.strong,{children:`OpenTofu`}),` joined the Linux Foundation and shipped 1.6 GA in January 2024; later releases added client-side `,t.jsx(n.strong,{children:`state encryption`}),` and other features Terraform does not have.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IBM completed its acquisition of HashiCorp`}),` in early 2025. Terraform Cloud was renamed `,t.jsx(n.strong,{children:`HCP Terraform`}),` in 2024.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`S3 native state locking`}),`: Terraform 1.10 introduced `,t.jsx(n.code,{children:`use_lockfile`}),` for the S3 backend (an S3 lock object using conditional writes), and 1.11 made it generally available, so a DynamoDB lock table is no longer required and is being deprecated.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ephemeral values`}),` (Terraform 1.10) keep secrets out of plan and state files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI-assisted IaC`}),`: code assistants now generate HCL and CDK, which makes plan review and policy checks even more important.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`IaC (Terraform)`}),t.jsx(n.th,{children:`Configuration management (Ansible)`}),t.jsx(n.th,{children:`GitOps (Argo CD)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Manages`}),t.jsx(n.td,{children:`Cloud resources`}),t.jsx(n.td,{children:`Software and files on hosts`}),t.jsx(n.td,{children:`Kubernetes objects`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model`}),t.jsx(n.td,{children:`Declarative, plan and apply`}),t.jsx(n.td,{children:`Mostly procedural tasks, idempotent modules`}),t.jsx(n.td,{children:`Declarative, continuous reconcile`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trigger`}),t.jsx(n.td,{children:`CI or human run`}),t.jsx(n.td,{children:`Run on demand or schedule`}),t.jsx(n.td,{children:`Agent watches Git`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Drift handling`}),t.jsx(n.td,{children:`Detected at next plan`}),t.jsx(n.td,{children:`Corrected at next run`}),t.jsx(n.td,{children:`Corrected automatically`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`IaC is an `,t.jsx(n.strong,{children:`architect's blueprint`}),` instead of instructions shouted at builders. The blueprint lives in the archive (Git), changes need sign-off (PR review), the site manager compares it with the building and lists what to change (plan), and only one crew can work on the site at a time (state lock). If someone knocks down a wall without updating the blueprint, that is drift.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is Terraform state and why is remote state with locking important?`,children:t.jsxs(n.p,{children:[`State maps resources in your code to real resource IDs and stores their last known attributes; Terraform uses it to compute diffs and to know what to destroy. Local state on a laptop cannot be shared and is easily lost. `,t.jsx(n.strong,{children:`Remote state`}),` (S3, GCS, HCP Terraform) makes it shared and durable; `,t.jsx(n.strong,{children:`locking`}),` (S3 lockfile, DynamoDB, or backend-native locks) prevents two applies from writing simultaneously, which could corrupt state or create duplicate resources. Encrypt it and restrict access, because it can contain secrets.`]})}),`
`,t.jsx(s,{q:`Declarative vs imperative IaC: what is the difference?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Declarative`}),` tools take the desired end state and compute the actions; they are idempotent and can show a plan. `,t.jsx(n.strong,{children:`Imperative`}),` approaches list the steps; you must handle existing resources and ordering yourself. Declarative is preferred for provisioning because it supports diffs, drift detection and safe re-runs. Pulumi and CDK use imperative languages to `,t.jsx(n.strong,{children:`build`}),` a declarative model, which is then diffed like Terraform.`]})}),`
`,t.jsx(s,{q:`How do you detect and handle configuration drift?`,children:t.jsxs(n.p,{children:[`Detect it by running `,t.jsx(n.code,{children:`plan`}),` on a schedule (exit code 2 with `,t.jsx(n.code,{children:`-detailed-exitcode`}),`), using CloudFormation drift detection, or platform features in HCP Terraform or Spacelift. Then decide: if the manual change was wrong, re-apply the code; if it was right, update the code to match. Prevent drift with read-only production console access, audited break-glass roles, and GitOps or Crossplane where continuous reconciliation is acceptable.`]})}),`
`,t.jsx(s,{q:`How would you structure Terraform for many teams and environments?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Shared, versioned `,t.jsx(n.strong,{children:`modules`}),` for common building blocks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate state`}),` per environment and per component (network, data, compute), so a plan touches a small blast radius and runs quickly.`]}),`
`,t.jsx(n.li,{children:`Environments as separate directories or workspaces with their own variables and accounts.`}),`
`,t.jsx(n.li,{children:`Outputs from one layer consumed by another via remote state data sources or a parameter store.`}),`
`,t.jsx(n.li,{children:`CI with plan on PR, apply after merge, OIDC credentials and policy checks; CODEOWNERS on sensitive stacks.`}),`
`]})}),`
`,t.jsx(s,{q:`What is policy as code and where does it run in the pipeline?`,children:t.jsxs(n.p,{children:[`Policy as code expresses rules (no public buckets, required tags, allowed instance types, encryption on) as code that is versioned and tested. It runs on the `,t.jsx(n.strong,{children:`plan output`}),` in CI (OPA with Conftest, Sentinel, Checkov), at `,t.jsx(n.strong,{children:`admission`}),` for Kubernetes (Gatekeeper, Kyverno), and at the `,t.jsx(n.strong,{children:`account level`}),` as a backstop (AWS SCPs, Azure Policy). Failing hard-mandatory policies block the apply; advisory ones warn on the PR.`]})}),`
`,t.jsx(s,{q:`Why did OpenTofu appear and how does it differ from Terraform?`,children:t.jsxs(n.p,{children:[`In August 2023 HashiCorp relicensed Terraform from MPL to the Business Source License, which restricts competing commercial use. The community forked the last MPL version as `,t.jsx(n.strong,{children:`OpenTofu`}),`, now under the Linux Foundation (1.6 GA in January 2024). It is largely compatible with Terraform HCL, providers and state, and has added features such as client-side state encryption. The two are diverging slowly, so check feature compatibility before switching.`]})}),`
`,t.jsx(s,{q:`A terraform plan shows a database will be replaced. What do you do?`,children:t.jsxs(n.p,{children:[`Stop and find out why. Replacement usually comes from changing an immutable attribute (identifier, engine, subnet group, encryption setting) or from a provider upgrade. Options: revert or restructure the change, use `,t.jsx(n.code,{children:`lifecycle { ignore_changes }`}),` if the field is managed elsewhere, use `,t.jsx(n.code,{children:`moved`}),` blocks or `,t.jsx(n.code,{children:`terraform state mv`}),` if a resource was only renamed in code, or plan a controlled migration (snapshot, restore, cut over). Protect stateful resources with `,t.jsx(n.code,{children:`prevent_destroy`}),` and deletion protection so this cannot happen by accident.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`IaC = `,t.jsx(n.strong,{children:`infrastructure described in Git, changed through plan, review and apply`}),`. In interviews, explain state and locking, declarative diffs, drift, module and state structure, CI with policy checks, and the Terraform versus OpenTofu split.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};