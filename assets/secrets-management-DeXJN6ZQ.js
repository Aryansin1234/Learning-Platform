import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Secrets Management`,summary:`Keeping passwords, API keys and certificates out of code and config, handing them to workloads safely, and rotating them automatically.`,level:`Intermediate`,tags:[`Vault`,`AWS Secrets Manager`,`KMS`,`Kubernetes Secrets`,`External Secrets Operator`,`workload identity`,`rotation`,`secret scanning`],order:3};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`secret`}),` is anything that grants access: database passwords, API keys, private keys, tokens. Store them in a dedicated `,t.jsx(n.strong,{children:`secrets manager`}),` (Vault, AWS Secrets Manager, GCP Secret Manager), let workloads fetch them using their `,t.jsx(n.strong,{children:`own identity`}),` rather than another secret, prefer `,t.jsx(n.strong,{children:`dynamic short-lived credentials`}),`, rotate the rest automatically, and `,t.jsx(n.strong,{children:`scan`}),` code and logs for leaks.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Secrets management`}),` is the set of tools and practices for storing, distributing, rotating, auditing and revoking secrets across their lifecycle.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Every secret should go through this lifecycle, with no manual copy steps
flowchart LR
  C["Create / issue"] --> S["Store encrypted"]
  S --> D["Deliver to workload"]
  D --> U["Use"]
  U --> R["Rotate"]
  R --> D
  U --> X["Revoke / expire"]
  S -.-> A[("Audit log of every read")]
  D -.-> A
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leaked credentials are one of the most common breach causes.`}),` Keys committed to Git, baked into Docker images or printed in logs are found by automated scanners within minutes of going public.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-lived shared secrets`}),` mean one leak gives an attacker access for months, and nobody knows who used it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compliance`}),` (PCI DSS, SOC 2, HIPAA) requires access control, rotation and audit of credentials.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`why-not-env-files-or-git`,children:`Why not .env files or Git?`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Practice`}),t.jsx(n.th,{children:`Problem`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Secrets in source code or Git`}),t.jsx(n.td,{children:`Copied to every clone, fork and CI cache; Git history keeps them forever even after deletion`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`.env`}),` files on servers`]}),t.jsx(n.td,{children:`Plaintext on disk, copied by hand, no audit, no rotation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plain environment variables`}),t.jsxs(n.td,{children:[`Visible in `,t.jsx(n.code,{children:`/proc`}),`, crash dumps, debug pages and child processes; often logged`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Baked into container images`}),t.jsx(n.td,{children:`Anyone who can pull the image can extract them from a layer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shared in chat or tickets`}),t.jsx(n.td,{children:`Searchable forever, no revocation`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Environment variables are acceptable as the `,t.jsx(n.strong,{children:`last hop`}),` if a secure system injects them at runtime, but a mounted file or a direct API fetch is safer.`]}),`
`,t.jsx(n.h2,{id:`tools`,children:`Tools`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`What it is`}),t.jsx(n.th,{children:`Strengths`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HashiCorp Vault / OpenBao`}),t.jsx(n.td,{children:`Self-hosted or managed secrets platform`}),t.jsx(n.td,{children:`Dynamic secrets, PKI, transit encryption, many auth methods, multi-cloud`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AWS Secrets Manager`}),t.jsx(n.td,{children:`Managed secret store`}),t.jsx(n.td,{children:`Built-in rotation with Lambda, native RDS integration, cross-region replicas`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AWS SSM Parameter Store`}),t.jsx(n.td,{children:`Managed config + SecureString parameters`}),t.jsx(n.td,{children:`Cheap or free tier, good for config plus a few secrets; limited rotation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GCP Secret Manager / Azure Key Vault`}),t.jsx(n.td,{children:`Managed secret stores`}),t.jsx(n.td,{children:`Versioning, IAM, regional replication; Key Vault also holds keys and certs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AWS KMS / Cloud KMS`}),t.jsx(n.td,{children:`Key management (not a secret store)`}),t.jsx(n.td,{children:`Holds encryption keys in HSMs; used to encrypt the secrets in the stores above`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kubernetes Secrets`}),t.jsx(n.td,{children:`Native API object`}),t.jsx(n.td,{children:`Simple; but see the limits below`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`KMS vs secrets manager`}),`: KMS keeps `,t.jsx(n.strong,{children:`keys you never see`}),` and performs encrypt or decrypt for you. A secrets manager `,t.jsx(n.strong,{children:`stores values you need to read`}),` (a password) and encrypts them with a KMS key.`]}),`
`,t.jsx(n.h2,{id:`kubernetes-secrets-and-their-limits`,children:`Kubernetes Secrets and their limits`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Values are only `,t.jsx(n.strong,{children:`base64 encoded`}),`, not encrypted, in the manifest.`]}),`
`,t.jsxs(n.li,{children:[`They are stored in `,t.jsx(n.strong,{children:`etcd`}),`, which is unencrypted unless you configure encryption at rest (ideally with a `,t.jsx(n.strong,{children:`KMS provider`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Anyone who can `,t.jsx(n.code,{children:`get secrets`}),` in a namespace, or `,t.jsx(n.strong,{children:`create a pod`}),` there that mounts them, can read them. RBAC must be tight.`]}),`
`,t.jsxs(n.li,{children:[`Storing Secret manifests in Git for GitOps leaks them, unless you use `,t.jsx(n.strong,{children:`Sealed Secrets`}),` or `,t.jsx(n.strong,{children:`SOPS`}),` encryption.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Common patterns to keep the source of truth outside the cluster:`}),`
`,t.jsx(i,{items:[{title:`External Secrets Operator`,tagline:`Syncs external secrets into Kubernetes Secrets`,points:[`ExternalSecret resource points at Vault, AWS, GCP or Azure`,`Operator creates and refreshes a normal Secret`,`Apps need no changes: env vars or volume mounts`,`Secret still lands in etcd, so encrypt etcd`]},{title:`Secrets Store CSI Driver`,tagline:`Mounts secrets directly into the pod as files`,points:[`Provider plugins for Vault, AWS, Azure, GCP`,`Fetched at pod start using the pod identity`,`Can avoid creating a Kubernetes Secret at all`,`Rotation needs the app to re-read the file`]},{title:`Vault Agent injector`,tagline:`Sidecar fetches and renews secrets`,points:[`Mutating webhook adds a Vault Agent sidecar`,`Templates secrets into a shared in-memory volume`,`Handles lease renewal for dynamic secrets`,`Extra container per pod`]}]}),`
`,t.jsx(n.h2,{id:`workload-identity-the-end-of-secret-zero`,children:`Workload identity: the end of secret zero`}),`
`,t.jsxs(n.p,{children:[`The classic problem: to fetch secrets, a workload needs a credential, and where does `,t.jsx(n.strong,{children:`that`}),` one live? This is the `,t.jsx(n.strong,{children:`secret zero`}),` problem. The modern answer is that the platform vouches for the workload:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS`}),`: `,t.jsx(n.strong,{children:`IRSA`}),` (IAM Roles for Service Accounts, using an OIDC-signed service account token) and `,t.jsx(n.strong,{children:`EKS Pod Identity`}),` (released late 2023, simpler setup through an agent). EC2 and Lambda use instance or execution roles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GCP`}),`: `,t.jsx(n.strong,{children:`Workload Identity Federation for GKE`}),` maps a Kubernetes service account to IAM.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Azure`}),`: `,t.jsx(n.strong,{children:`Microsoft Entra Workload ID`}),` for AKS.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CI/CD`}),`: GitHub Actions, GitLab and others issue `,t.jsx(n.strong,{children:`OIDC tokens`}),` per job, which cloud IAM trusts directly, so no cloud keys are stored in CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vault`}),`: Kubernetes, AWS IAM, JWT/OIDC and AppRole auth methods let workloads log in with what they already have.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% No stored credential: the platform-signed token is exchanged for short-lived cloud credentials
sequenceDiagram
  autonumber
  participant P as Pod (service account billing)
  participant K as Kubelet
  participant STS as AWS STS
  participant SM as Secrets Manager
  K->>P: Projected service account JWT (aud sts.amazonaws.com)
  P->>STS: AssumeRoleWithWebIdentity(JWT, role billing-prod)
  Note over STS: Verify JWT against cluster OIDC issuer, check trust policy
  STS-->>P: Temporary credentials (expire in about 1 hour)
  P->>SM: GetSecretValue(prod/billing/stripe)
  SM-->>P: Secret value (call logged in CloudTrail)
`})}),`
`,t.jsx(n.h2,{id:`dynamic-short-lived-credentials`,children:`Dynamic, short-lived credentials`}),`
`,t.jsxs(n.p,{children:[`Instead of one static database password shared by every pod, a secrets engine `,t.jsx(n.strong,{children:`creates a unique credential on demand`}),` with a `,t.jsx(n.strong,{children:`lease`}),` (time to live) and deletes it when the lease ends.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Every pod gets its `,t.jsx(n.strong,{children:`own`}),` username, so audit logs show exactly who did what.`]}),`
`,t.jsxs(n.li,{children:[`A leaked credential is valid for `,t.jsx(n.strong,{children:`minutes or hours`}),`, not months.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Revocation`}),` is one API call per lease or per prefix, for example after an incident.`]}),`
`]}),`
`,t.jsx(c,{title:`Pod gets dynamic PostgreSQL credentials from Vault`,height:340,nodes:[{id:`pod`,label:`billing pod`,sub:`SA: billing`,x:12,y:50,kind:`service`},{id:`vault`,label:`Vault`,sub:`k8s auth + database`,x:48,y:50,kind:`external`},{id:`k8s`,label:`Kubernetes API`,sub:`TokenReview`,x:48,y:14,kind:`lb`},{id:`db`,label:`PostgreSQL`,sub:`billing DB`,x:86,y:86,kind:`db`}],steps:[{from:`pod`,to:`vault`,label:`POST auth/kubernetes/login`,detail:`The Vault agent in the pod sends the pod’s service account JWT and the Vault role name billing.`},{from:`vault`,to:`k8s`,label:`TokenReview(jwt)`,detail:`Vault asks the Kubernetes API whether this token is valid and which service account and namespace it belongs to.`},{from:`k8s`,to:`vault`,label:`authenticated: billing/prod`,tone:`ok`,detail:`The token is genuine. Vault checks that service account billing in namespace prod is bound to the Vault role.`},{from:`vault`,to:`pod`,label:`Vault token (policy billing-db)`,tone:`ok`,detail:"The pod receives a Vault token whose policy only allows reading `database/creds/billing`."},{from:`pod`,to:`vault`,label:`GET database/creds/billing`,detail:`The pod asks the database secrets engine for credentials.`},{from:`vault`,to:`db`,label:`CREATE ROLE v-billing-x7 … VALID UNTIL`,detail:`Vault connects with its own admin account and creates a brand-new database user with only the grants defined in the role.`},{from:`vault`,to:`pod`,label:`user, password, lease 1h`,tone:`ok`,detail:"The response carries a `lease_id` and `lease_duration`. The agent renews the lease while the pod runs, up to a max TTL."},{from:`pod`,to:`db`,label:`connect as v-billing-x7`,detail:`The app connects with credentials unique to this pod. Database logs now identify the pod, not a shared account.`},{from:`vault`,to:`db`,label:`DROP ROLE v-billing-x7`,tone:`warn`,detail:"When the lease expires, or an operator revokes it with `vault lease revoke`, Vault deletes the user. A leaked copy stops working."}]}),`
`,t.jsx(n.h2,{id:`rotation`,children:`Rotation`}),`
`,t.jsx(n.p,{children:`For secrets that cannot be dynamic (third-party API keys, legacy databases), rotate on a schedule and after any suspected exposure.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Dual-secret rotation keeps the service up during the switch
sequenceDiagram
  autonumber
  participant R as Rotation job
  participant SM as Secrets Manager
  participant DB as Database
  participant App as App instances
  R->>SM: Create new version (AWSPENDING)
  R->>DB: Set new password on second user or add new key
  R->>DB: Test login with new secret
  R->>SM: Promote new version to AWSCURRENT
  App->>SM: Refresh cache, get AWSCURRENT
  Note over App: Old secret still valid during grace window
  R->>DB: Disable old secret after all apps moved
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use the `,t.jsx(n.strong,{children:`two-secret (alternating users) pattern`}),` so there is always one valid credential during the switch.`]}),`
`,t.jsxs(n.li,{children:[`Apps must `,t.jsx(n.strong,{children:`re-read`}),` secrets (short cache TTL or file watch) instead of loading them once at boot.`]}),`
`,t.jsxs(n.li,{children:[`After a leak, `,t.jsx(n.strong,{children:`revoke first`}),`, then investigate. Deleting the commit does not un-leak it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`secret-scanning`,children:`Secret scanning`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-commit hooks`}),` (gitleaks, trufflehog, detect-secrets) catch secrets before they leave a laptop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform scanning`}),`: GitHub secret scanning with `,t.jsx(n.strong,{children:`push protection`}),`, GitLab secret detection, which block pushes containing known key formats.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CI and image scanning`}),` for secrets in build artifacts and container layers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partner programmes`}),`: providers like AWS, Stripe and Slack are notified when their key formats appear publicly and can revoke them automatically.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`One audited place for every secret, with access policies per workload`,`Dynamic credentials shrink the blast radius of a leak to minutes`,`Workload identity removes stored bootstrap credentials entirely`,`Automated rotation without code changes or downtime`,`Fast incident response: revoke by lease, role or prefix`],cons:[`The secrets manager becomes critical infrastructure: if it is down, apps cannot start`,`Self-hosted Vault needs unsealing, HA, backups and upgrades`,`Apps must handle refreshed or expiring credentials gracefully`,`Dynamic database users can overload databases with many short-lived accounts`,`Managed stores charge per secret and per API call`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No secrets in Git, images or logs.`}),` Enforce with push protection and pre-commit hooks.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`workload identity`}),` (IRSA, Pod Identity, GKE Workload Identity, CI OIDC) so there is no secret zero.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`dynamic or short-lived`}),` credentials; rotate static ones automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Least privilege`}),`: each service can read only its own paths; separate per environment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache`}),` secrets in memory with a short TTL and fail gracefully if the store is briefly unavailable.`]}),`
`,t.jsxs(n.li,{children:[`Encrypt `,t.jsx(n.strong,{children:`etcd`}),` with a KMS provider and restrict who can read Secrets or create pods.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audit`}),` every read and alert on unusual access (a service reading another team's paths).`]}),`
`,t.jsx(n.li,{children:`Redact secrets from logs, error messages and traces.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber 2016 breach`}),`: AWS keys committed to a private GitHub repo gave attackers access to an S3 bucket with data on 57 million users.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Toyota 2022`}),`: an access key to a customer data server sat in a public GitHub repository for nearly five years.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),` and many others run Vault or cloud secret stores with per-service policies and dynamic credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub Actions to AWS via OIDC`}),`: deploy jobs assume an IAM role per run with no stored keys.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leaks keep growing`}),`: GitGuardian's yearly reports counted well over 20 million new secrets exposed in public GitHub commits during 2024, and many leaked keys stay valid long after exposure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Push protection by default`}),`: GitHub turned on secret scanning push protection for all public repositories in 2024, blocking many leaks at push time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vault licensing and ownership`}),`: HashiCorp moved Vault to the Business Source License in 2023, which led to the `,t.jsx(n.strong,{children:`OpenBao`}),` fork under the Linux Foundation. IBM completed its acquisition of HashiCorp in early 2025.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workload identity everywhere`}),`: EKS Pod Identity, GKE and Entra workload identity and CI OIDC federation are now the default way to avoid long-lived cloud keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Non-human identities and AI agents`}),`: service accounts, bots and AI agents that call tools now outnumber human users in most organisations, and securing their tokens is a major focus for security vendors.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Secrets manager`}),t.jsx(n.th,{children:`KMS`}),t.jsx(n.th,{children:`Config service`}),t.jsx(n.th,{children:`Password manager`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stores`}),t.jsx(n.td,{children:`Readable secret values`}),t.jsx(n.td,{children:`Keys that never leave`}),t.jsx(n.td,{children:`Non-sensitive settings`}),t.jsx(n.td,{children:`Human credentials`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consumer`}),t.jsx(n.td,{children:`Applications`}),t.jsx(n.td,{children:`Applications and cloud services`}),t.jsx(n.td,{children:`Applications`}),t.jsx(n.td,{children:`People`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rotation`}),t.jsx(n.td,{children:`Built in or dynamic`}),t.jsx(n.td,{children:`Key versions`}),t.jsx(n.td,{children:`Not applicable`}),t.jsx(n.td,{children:`Manual or assisted`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`Vault, AWS Secrets Manager`}),t.jsx(n.td,{children:`AWS KMS, Cloud KMS, HSMs`}),t.jsx(n.td,{children:`Consul KV, AppConfig`}),t.jsx(n.td,{children:`1Password, Bitwarden`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Hardcoded secrets are a `,t.jsx(n.strong,{children:`house key taped under the doormat`}),`: convenient, and everyone who looks finds it. A secrets manager is a `,t.jsx(n.strong,{children:`hotel front desk`}),`: you show your ID (workload identity), get a key card for your room only (least privilege), it stops working at checkout (lease expiry), and the desk logs every card it issues (audit). Losing a card is cheap because it expires anyway.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why should secrets not be stored in environment files or Git?`,children:t.jsx(n.p,{children:`Git copies secrets to every clone, fork, CI cache and backup, and history keeps them even after deletion. Env files are plaintext on disk with no audit or rotation. Environment variables leak through process listings, crash dumps, debug endpoints and logs. None of these give per-workload access control, audit trails or easy revocation, which a secrets manager provides.`})}),`
`,t.jsx(s,{q:`What is the secret zero problem and how is it solved?`,children:t.jsxs(n.p,{children:[`To fetch secrets from a vault, a workload must authenticate, and storing that bootstrap credential is itself a secret problem. It is solved with `,t.jsx(n.strong,{children:`platform-attested identity`}),`: a Kubernetes service account token, an AWS instance or IRSA role, a GCP workload identity or a CI OIDC token. The platform signs a statement about who the workload is, and the vault or cloud IAM trusts that signature, so no stored credential is needed.`]})}),`
`,t.jsx(s,{q:`What are dynamic secrets and why are they better than static ones?`,children:t.jsxs(n.p,{children:[`Dynamic secrets are `,t.jsx(n.strong,{children:`generated on demand`}),` per client with a lease, for example Vault creating a unique PostgreSQL user for each pod valid for one hour, then dropping it. Benefits: each consumer has distinct credentials (clear audit), a leak expires quickly, revocation is precise, and no human ever sees the password. Costs: the vault must be highly available, and the target system must handle frequent user creation.`]})}),`
`,t.jsx(s,{q:`What are the limitations of Kubernetes Secrets and how do you address them?`,children:t.jsxs(n.p,{children:[`They are base64 encoded, stored in etcd (unencrypted by default), readable by anyone with `,t.jsx(n.code,{children:`get secrets`}),` or the ability to create pods in the namespace, and unsafe to commit to Git. Mitigations: enable `,t.jsx(n.strong,{children:`etcd encryption with a KMS provider`}),`, tight RBAC, keep the source of truth in an external manager synced by `,t.jsx(n.strong,{children:`External Secrets Operator`}),` or mounted with the `,t.jsx(n.strong,{children:`Secrets Store CSI Driver`}),`, and use `,t.jsx(n.strong,{children:`Sealed Secrets`}),` or `,t.jsx(n.strong,{children:`SOPS`}),` for GitOps.`]})}),`
`,t.jsx(s,{q:`How do you rotate a database password without downtime?`,children:t.jsxs(n.p,{children:[`Use the `,t.jsx(n.strong,{children:`two-credential`}),` pattern: create the new credential (or set it on a second user) while the old one still works, verify it, publish it as the current version in the secrets manager, let apps pick it up through a short cache TTL or file watch, and only then disable the old one. AWS Secrets Manager's rotation Lambda follows these create, set, test and finish steps. Better still, switch to dynamic credentials.`]})}),`
`,t.jsx(s,{q:`A developer pushed an AWS key to a public GitHub repo. What do you do?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Revoke or deactivate the key immediately`}),`; assume it is already compromised.`]}),`
`,t.jsxs(n.li,{children:[`Check `,t.jsx(n.strong,{children:`CloudTrail`}),` for activity by that key and contain any damage (unexpected instances, IAM changes, data access).`]}),`
`,t.jsx(n.li,{children:`Issue a replacement through the proper path (ideally workload identity, so no key is needed).`}),`
`,t.jsx(n.li,{children:`Remove it from history if you like, but treat that as hygiene, not remediation.`}),`
`,t.jsx(n.li,{children:`Add push protection and pre-commit scanning, and run a blameless review.`}),`
`]})}),`
`,t.jsx(s,{q:`KMS vs secrets manager: what is the difference?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`KMS`}),` manages `,t.jsx(n.strong,{children:`encryption keys`}),` that typically never leave an HSM; you send data or data keys to it to encrypt and decrypt. A `,t.jsx(n.strong,{children:`secrets manager`}),` stores `,t.jsx(n.strong,{children:`values your app must read`}),`, like passwords and API keys, with versioning, rotation and access policies, and it uses KMS under the hood to encrypt them. You often use both: KMS for envelope encryption of data, a secrets manager for credentials.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Secrets belong in a `,t.jsx(n.strong,{children:`secrets manager`}),`, not in code, images or env files. Authenticate workloads with `,t.jsx(n.strong,{children:`platform identity`}),`, hand out `,t.jsx(n.strong,{children:`short-lived, per-workload credentials`}),`, rotate the rest automatically, audit every read and scan for leaks. In interviews, name the secret zero problem and how workload identity solves it.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};