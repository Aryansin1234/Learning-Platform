import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Deploying into Customer Environments`,summary:`Deployment models from multi-tenant SaaS to air-gapped on-prem, private networking, SSO and SCIM, customer-managed keys, data residency, packaging with Helm and Terraform, version skew across many installs, consented telemetry, licence enforcement and break-glass support access.`,level:`Advanced`,tags:[`BYOC`,`on-prem`,`air-gapped`,`single-tenant`,`PrivateLink`,`VPC peering`,`SAML`,`OIDC`,`SCIM`,`CMK`,`BYOK`,`data residency`,`Helm`,`Terraform`,`Replicated`,`licensing`,`break-glass`],order:6};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Enterprise customers often will not send their data to your multi-tenant cloud. They want your software in `,t.jsx(n.strong,{children:`their`}),` environment: a dedicated tenant, their own cloud account (`,t.jsx(n.strong,{children:`BYOC`}),`), their data centre, or a network with `,t.jsx(n.strong,{children:`no internet at all`}),`. Shipping there means integrating with their `,t.jsx(n.strong,{children:`identity`}),` (SAML or OIDC SSO, SCIM provisioning), their `,t.jsx(n.strong,{children:`network`}),` (PrivateLink, peering, VPN, proxies), their `,t.jsx(n.strong,{children:`keys`}),` (customer-managed encryption) and their `,t.jsx(n.strong,{children:`residency`}),` rules, packaging the product as `,t.jsx(n.strong,{children:`Helm charts, Terraform modules or an installer`}),`, and then operating `,t.jsx(n.strong,{children:`hundreds of installs at different versions`}),` with consented telemetry, licence checks and audited `,t.jsx(n.strong,{children:`break-glass`}),` support access.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer environment deployment`}),`: running your product in infrastructure the customer controls or that is dedicated to them, instead of (or as well as) your shared SaaS.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control plane`}),`: the parts of your product that manage installs, licences, updates and metadata. `,t.jsx(n.strong,{children:`Data plane`}),`: the parts that touch customer data and do the work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BYOC`}),` (bring your own cloud): your software runs in the customer's cloud account, usually in a VPC they own, often still managed by you remotely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Air-gapped`}),`: the environment has no network path to the internet. Everything (images, models, updates, licences) arrives through an approved transfer process.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version skew`}),`: different customers running different versions of your product at the same time.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It unlocks the biggest deals.`}),` Banks, insurers, healthcare, governments, defence and large manufacturers frequently require data to stay in their boundary. "SaaS only" can end the conversation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI makes it more common.`}),` Customers are cautious about sending documents and records to external model APIs, so they ask for models and agents to run inside their VPC (see `,t.jsx(n.a,{href:`#/ai-llm/self-hosting-open-models`,children:`Self-Hosting Open Models`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It changes how you build.`}),` Every assumption, such as "we can SSH in", "we can push a hotfix in ten minutes", "we can read logs", may be false.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forward deployed engineers live here.`}),` Much of the job is getting software running inside a customer's network, passing their security review and keeping it healthy (see `,t.jsx(n.a,{href:`#/forward-deployed/debugging-customer-environments`,children:`Debugging Customer Environments`}),` and `,t.jsx(n.a,{href:`#/forward-deployed/security-compliance-procurement`,children:`Security, Compliance and Procurement`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`deployment-models`,children:`Deployment models`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  MT["Multi-tenant SaaS"] --> ST["Single-tenant SaaS"]
  ST --> BYOC["Customer VPC or BYOC"]
  BYOC --> ONP["On-prem connected"]
  ONP --> AG["Air-gapped"]
`})}),`
`,t.jsx(n.p,{children:`Moving right: more customer control and isolation, less vendor visibility, slower updates, higher cost per customer.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`Who owns infra`}),t.jsx(n.th,{children:`Data location`}),t.jsx(n.th,{children:`Who operates`}),t.jsx(n.th,{children:`Update speed`}),t.jsx(n.th,{children:`Typical buyer`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multi-tenant SaaS`}),t.jsx(n.td,{children:`Vendor`}),t.jsx(n.td,{children:`Vendor cloud, shared`}),t.jsx(n.td,{children:`Vendor`}),t.jsx(n.td,{children:`Continuous`}),t.jsx(n.td,{children:`Most mid-market and many enterprises`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Single-tenant SaaS`}),t.jsx(n.td,{children:`Vendor`}),t.jsx(n.td,{children:`Vendor cloud, dedicated stack per customer`}),t.jsx(n.td,{children:`Vendor`}),t.jsx(n.td,{children:`Fast, per-tenant waves`}),t.jsx(n.td,{children:`Enterprises wanting isolation without running it`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Customer VPC, vendor managed (BYOC)`}),t.jsx(n.td,{children:`Customer cloud account`}),t.jsx(n.td,{children:`Customer account`}),t.jsx(n.td,{children:`Vendor via scoped cross-account role`}),t.jsx(n.td,{children:`Fast to medium`}),t.jsx(n.td,{children:`Regulated enterprises on AWS, Azure or GCP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Customer VPC, self-managed`}),t.jsx(n.td,{children:`Customer`}),t.jsx(n.td,{children:`Customer account`}),t.jsx(n.td,{children:`Customer, vendor supports`}),t.jsx(n.td,{children:`Customer schedule`}),t.jsx(n.td,{children:`Enterprises with strong platform teams`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`On-prem, connected`}),t.jsx(n.td,{children:`Customer data centre`}),t.jsx(n.td,{children:`Customer`}),t.jsx(n.td,{children:`Customer, vendor supports`}),t.jsx(n.td,{children:`Weeks to months`}),t.jsx(n.td,{children:`Banks, telcos, manufacturers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Air-gapped`}),t.jsx(n.td,{children:`Customer, isolated network`}),t.jsx(n.td,{children:`Customer`}),t.jsx(n.td,{children:`Customer, vendor on site or via escorted sessions`}),t.jsx(n.td,{children:`Months`}),t.jsx(n.td,{children:`Defence, intelligence, critical infrastructure`})]})]})]}),`
`,t.jsx(n.h3,{id:`hybrid-control-and-data-planes`,children:`Hybrid control and data planes`}),`
`,t.jsxs(n.p,{children:[`A popular middle ground is `,t.jsx(n.strong,{children:`split plane`}),`: your `,t.jsx(n.strong,{children:`control plane`}),` stays in your SaaS (UI for admins, licence service, update channel, fleet health), while the `,t.jsx(n.strong,{children:`data plane`}),` runs in the customer's account and keeps data there. Data never leaves; only metadata and health signals do. Many data and AI infrastructure vendors use this pattern for BYOC offerings.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph Vendor["Vendor cloud"]
    CP["Control plane API"]
    REG["Image and chart registry"]
    LIC["Licence service"]
    FLEET["Fleet dashboard"]
  end
  subgraph Cust["Customer AWS account"]
    subgraph VPC["Customer VPC"]
      AGENT["Install agent"]
      K8S["Product on EKS"]
      DB[("Postgres and object storage")]
      LLM["Self-hosted model"]
    end
    KMS["Customer KMS key"]
    IDP["Customer IdP"]
  end
  AGENT -->|"outbound only, mTLS"| CP
  AGENT --> REG
  AGENT --> LIC
  CP --> FLEET
  AGENT --> K8S
  K8S --> DB
  K8S --> LLM
  DB -.-> KMS
  K8S -.-> IDP
`})}),`
`,t.jsx(n.p,{children:`Design rules for split plane:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outbound-only`}),` connections from the customer side. Security teams strongly prefer no inbound ports; the agent polls or holds a long-lived outbound connection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Least-privilege cross-account role`}),` for vendor operations, scoped to the product's resources, with every use logged in the customer's audit trail (for example CloudTrail).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data plane keeps working`}),` if the control plane is down. A vendor outage must not stop the customer's production workloads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clear data flow documentation`}),`: exactly which fields leave the customer account, used in the security review.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`private-networking`,children:`Private networking`}),`
`,t.jsx(n.p,{children:`Customers want traffic between them and you, or between their apps and your install, to avoid the public internet.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PrivateLink-style endpoints`}),` (AWS PrivateLink, Azure Private Link, GCP Private Service Connect): you expose a service behind a load balancer; the customer creates an endpoint in their VPC that appears as private IPs. One-directional, no route table merging, `,t.jsx(n.strong,{children:`overlapping CIDRs are fine`}),`. Usually the preferred option for SaaS to customer connectivity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`VPC peering`}),`: joins two networks at the routing level. Simple, but CIDRs must not overlap, it is not transitive, and it exposes more of each network than needed. Often rejected by security teams for vendor connections.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transit gateways`}),` or hub networks: the customer's central routing hub, sometimes where your attachment must go.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Site-to-site VPN`}),` or dedicated links (Direct Connect, ExpressRoute): for on-prem connectivity. See `,t.jsx(n.a,{href:`#/traffic-edge/nat-vpn-networking`,children:`NAT, VPN and Networking`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Egress controls`}),`: enterprises force outbound traffic through `,t.jsx(n.strong,{children:`HTTP proxies`}),` with allowlists and `,t.jsx(n.strong,{children:`TLS inspection`}),`. Your software must honour `,t.jsx(n.code,{children:`HTTPS_PROXY`}),` and `,t.jsx(n.code,{children:`NO_PROXY`}),`, trust a `,t.jsx(n.strong,{children:`custom CA bundle`}),`, and list every external domain it needs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Private DNS`}),`: internal names for your endpoints; verify split-horizon DNS early, it is a common day-one blocker.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-hcl`,children:`# Terraform: customer side of a PrivateLink connection to the vendor service
resource "aws_vpc_endpoint" "vendor" {
  vpc_id              = var.vpc_id
  service_name        = var.vendor_endpoint_service_name   # provided by the vendor
  vpc_endpoint_type   = "Interface"
  subnet_ids          = var.private_subnet_ids
  security_group_ids  = [aws_security_group.vendor_endpoint.id]
  private_dns_enabled = true
}

resource "aws_security_group" "vendor_endpoint" {
  name   = "vendor-endpoint"
  vpc_id = var.vpc_id
  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = var.app_subnet_cidrs
  }
}
`})}),`
`,t.jsx(n.h2,{id:`identity-sso-and-scim`,children:`Identity: SSO and SCIM`}),`
`,t.jsxs(n.p,{children:[`No enterprise wants another set of passwords. Expect to integrate with their identity provider (Microsoft Entra ID, Okta, Ping, ADFS, Google Workspace). See `,t.jsx(n.a,{href:`#/security/authn-authz`,children:`Authentication and Authorization`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SAML 2.0`}),`: XML assertions, the long-standing enterprise standard, browser-based. You configure the IdP's metadata (entity ID, SSO URL, signing certificate); the IdP sends signed assertions with the user's identity and attributes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OIDC`}),`: built on OAuth 2.0 with JSON ID tokens (JWTs). Simpler for modern apps, works for APIs and mobile. Most IdPs support both.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Group to role mapping`}),`: map IdP groups (`,t.jsx(n.code,{children:`fde-claims-admins`}),`) to product roles. Make the mapping configurable per customer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`JIT provisioning`}),`: create the user on first SSO login. Convenient, but does not handle `,t.jsx(n.strong,{children:`deprovisioning`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SCIM 2.0`}),`: a REST standard where the IdP pushes create, update and `,t.jsx(n.strong,{children:`deactivate`}),` for users and groups to your `,t.jsx(n.code,{children:`/scim/v2`}),` endpoints. When someone leaves the company, they lose access to your product automatically. Security reviews often ask about this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service accounts and API tokens`}),` for integrations, scoped and rotated, ideally via workload identity rather than long-lived keys.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as Employee browser
  participant A as Product in customer VPC
  participant I as Customer IdP
  participant S as SCIM endpoint
  I->>S: POST /scim/v2/Users for new hire
  S-->>I: 201 created, groups synced
  U->>A: open app
  A-->>U: redirect to IdP with OIDC auth request
  U->>I: login with MFA
  I-->>U: redirect back with authorization code
  U->>A: callback with code
  A->>I: exchange code for ID token
  I-->>A: ID token with groups claim
  A-->>U: session created, role claims-analyst
  I->>S: PATCH user active false on leaver
  S-->>I: 200, sessions revoked
`})}),`
`,t.jsxs(n.p,{children:[`Pitfalls: clock skew breaking SAML assertion validity windows, IdP certificate rotation breaking login on a Monday, groups claims too large for tokens (some IdPs send a reference instead), and forgetting to `,t.jsx(n.strong,{children:`revoke existing sessions`}),` on SCIM deactivation.`]}),`
`,t.jsx(n.h2,{id:`customer-managed-keys-and-encryption`,children:`Customer-managed keys and encryption`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Encryption at rest`}),` with keys the `,t.jsx(n.strong,{children:`customer controls`}),` (CMK, sometimes called BYOK or HYOK depending on where the key lives). Your service uses `,t.jsx(n.strong,{children:`envelope encryption`}),`: data encrypted with data keys, data keys wrapped by the customer's key in their KMS or HSM.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Revocation as a kill switch`}),`: if the customer disables the key, your service can no longer decrypt their data. Design for it: fail clearly, alert, do not corrupt state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rotation`}),`: support key rotation without re-encrypting everything at once, by re-wrapping data keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In transit`}),`: TLS everywhere, often `,t.jsx(n.strong,{children:`mTLS`}),` between components and to the control plane. Accept the customer's certificates and internal CA (see `,t.jsx(n.a,{href:`#/security/encryption-tls-mtls`,children:`Encryption, TLS and mTLS`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Secrets`}),` in the customer's secret store (Vault, AWS Secrets Manager, Azure Key Vault), not baked into images or values files (see `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets Management`}),`).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Envelope encryption with a customer-managed KMS key
import boto3, os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

kms = boto3.client("kms")

def encrypt_record(plaintext: bytes, customer_key_arn: str, context: dict) -> dict:
    dk = kms.generate_data_key(KeyId=customer_key_arn, KeySpec="AES_256", EncryptionContext=context)
    nonce = os.urandom(12)
    ciphertext = AESGCM(dk["Plaintext"]).encrypt(nonce, plaintext, None)
    return {"ct": ciphertext, "nonce": nonce, "wrapped_key": dk["CiphertextBlob"], "ctx": context}

def decrypt_record(rec: dict) -> bytes:
    # Fails with an access error if the customer has disabled or revoked their key
    key = kms.decrypt(CiphertextBlob=rec["wrapped_key"], EncryptionContext=rec["ctx"])["Plaintext"]
    return AESGCM(key).decrypt(rec["nonce"], rec["ct"], None)
`})}),`
`,t.jsx(n.h2,{id:`data-residency`,children:`Data residency`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Residency`}),`: data must be stored, and sometimes processed, in a specific country or region (EU, a single country, a government cloud).`]}),`
`,t.jsxs(n.li,{children:[`It affects `,t.jsx(n.strong,{children:`every`}),` component: databases, backups, logs, search indexes, caches, queues, model inference endpoints, support tooling and telemetry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Support access`}),` across borders can itself count as a transfer; some customers require that only staff in a given country can access their environment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sub-processors`}),`: every third party that touches data (model APIs, email, error tracking) must be disclosed and region-compliant.`]}),`
`,t.jsxs(n.li,{children:[`Practical approach: per-region stacks, region pinned in deploy config, CI checks that no resource is created outside allowed regions, and telemetry designed to exclude customer data. See `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy and Compliance`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`Multi-Region`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`packaging-the-product`,children:`Packaging the product`}),`
`,t.jsxs(n.p,{children:[`To install in many environments you need a `,t.jsx(n.strong,{children:`repeatable, parameterised package`}),`, not a runbook.`]}),`
`,t.jsx(n.h3,{id:`container-images-and-registries`,children:`Container images and registries`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Publish `,t.jsx(n.strong,{children:`signed images`}),` with `,t.jsx(n.strong,{children:`SBOMs`}),` so customers can scan and verify them (see `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`Supply Chain Security`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Support `,t.jsx(n.strong,{children:`mirroring to the customer's registry`}),` (ECR, ACR, Artifactory, Harbor) and configurable image repositories; many environments cannot pull from public registries.`]}),`
`,t.jsx(n.li,{children:`Minimise base images, pin by digest, and publish a vulnerability response policy. Customer scanners will find CVEs and you will be asked about each one.`}),`
`]}),`
`,t.jsx(n.h3,{id:`helm-charts`,children:`Helm charts`}),`
`,t.jsxs(n.p,{children:[`Kubernetes is the most common target (see `,t.jsx(n.a,{href:`#/delivery/kubernetes-production`,children:`Kubernetes in Production`}),`). A good chart exposes the things that differ between customers and hides everything else.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# values.yaml exposed to customers (excerpt)
global:
  imageRegistry: registry.internal.customer.example/vendor   # mirror
  imagePullSecrets: [vendor-pull]
  storageClass: gp3
  proxy:
    httpsProxy: http://proxy.customer.example:3128
    noProxy: ".svc,.cluster.local,10.0.0.0/8"
  caBundleSecret: corp-root-ca
auth:
  mode: oidc
  oidc:
    issuer: https://login.microsoftonline.com/TENANT_ID/v2.0
    clientIdSecret: app-oidc
    groupsClaim: groups
    roleMapping:
      fde-claims-admins: admin
      fde-claims-users: analyst
database:
  external: true                 # customer-managed Postgres
  hostSecret: app-db
encryption:
  kmsKeyArn: arn:aws:kms:eu-central-1:111122223333:key/EXAMPLE
telemetry:
  enabled: true
  level: health-only             # off | health-only | usage | debug
llm:
  provider: self-hosted
  endpoint: http://vllm.ml.svc:8000/v1
resources:
  profile: medium                # small | medium | large sizing presets
`})}),`
`,t.jsx(n.p,{children:`Chart practices: validate values with a JSON schema, run preflight checks (Kubernetes version, storage class, DNS, outbound access, node resources) before install, avoid cluster-wide permissions unless needed, support running with restricted pod security settings, and ship database migrations as hooks or jobs that are safe to re-run.`}),`
`,t.jsx(n.h3,{id:`terraform-modules`,children:`Terraform modules`}),`
`,t.jsxs(n.p,{children:[`For BYOC, customers often want to provision the surrounding infrastructure themselves: VPC, cluster, databases, buckets, IAM roles, KMS keys. A `,t.jsx(n.strong,{children:`Terraform module`}),` (or OpenTofu, Pulumi, CloudFormation or Bicep for customers who standardise on those) makes it reviewable and repeatable (see `,t.jsx(n.a,{href:`#/architecture-ops/infrastructure-as-code`,children:`Infrastructure as Code`}),`).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-hcl`,children:`module "vendor_platform" {
  source  = "app.terraform.io/vendor/platform/aws"
  version = "~> 3.4"

  name              = "claims-ai"
  region            = "eu-central-1"
  vpc_id            = data.aws_vpc.main.id
  private_subnets   = data.aws_subnets.private.ids
  kms_key_arn       = aws_kms_key.claims.arn
  allowed_ingress   = ["10.20.0.0/16"]
  vendor_access     = "break-glass-only"     # none | break-glass-only | managed
  gpu_node_pool     = { instance_type = "g6.xlarge", min = 0, max = 4 }
}
`})}),`
`,t.jsx(n.h3,{id:`installers-and-appliance-style-distribution`,children:`Installers and appliance-style distribution`}),`
`,t.jsxs(n.p,{children:[`Vendors that ship to many self-managed customers often use an `,t.jsx(n.strong,{children:`installer platform`}),` (Replicated is a well-known example) that bundles charts and images, runs preflight checks, offers an admin console for configuration and upgrades, generates `,t.jsx(n.strong,{children:`support bundles`}),`, handles licence files, and can produce `,t.jsx(n.strong,{children:`air-gap bundles`}),`. Some also ship an embedded Kubernetes distribution for customers who do not have a cluster. Building the same capabilities in-house is possible but substantial work.`]}),`
`,t.jsx(n.h3,{id:`air-gapped-delivery`,children:`Air-gapped delivery`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`bundle`}),` with all images, charts, models, dependencies and a signed manifest, transferred through the customer's approved process (secure file transfer, sometimes physical media).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline licence`}),` files and offline documentation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No runtime calls`}),` to the internet: no telemetry, no model APIs, no font or CDN fetches in the UI, no package downloads during start-up. Test this by running in a network with egress blocked.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model weights`}),` for AI features are often tens of gigabytes; plan transfer and storage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Updates`}),` follow the same path, usually quarterly or less often, so each release must be well tested and include migrations from several older versions.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`updates-and-version-skew`,children:`Updates and version skew`}),`
`,t.jsxs(n.p,{children:[`With SaaS you run one version. With 200 customer installs you run perhaps 15 versions, some a year old. This changes how you release (see `,t.jsx(n.a,{href:`#/delivery/release-engineering`,children:`Release Engineering`}),`).`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Release trains and channels`}),`: for example `,t.jsx(n.code,{children:`stable`}),` and `,t.jsx(n.code,{children:`fast`}),` channels, with long-term support versions for slow customers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Support window policy`}),`: "we support the latest N minor versions" or "versions released in the last 12 months", written into the contract.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Upgrade paths`}),`: test upgrades from every supported version, not just the previous one. Database migrations must work across skipped versions, or you enforce stepping stones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backward compatible APIs`}),` between your control plane and old data planes. The control plane must speak every supported data plane version (see `,t.jsx(n.a,{href:`#/communication/api-versioning`,children:`API Versioning`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feature flags and entitlements`}),` shipped in the binary, controlled by licence or config, so one build serves different customers (see `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature Flags`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safe upgrade mechanics`}),`: preflight checks, backups or snapshots before migration, health checks after, and a documented `,t.jsx(n.strong,{children:`rollback`}),` (see `,t.jsx(n.a,{href:`#/delivery/zero-downtime-db-migrations`,children:`Zero-Downtime DB Migrations`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Staged rollouts`}),` for vendor-managed installs: internal, then design partners, then waves, watching fleet health (see `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`Progressive Delivery`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitOps`}),` for managed BYOC: each install's desired version and values in Git, reconciled by an agent such as Argo CD or Flux in the customer cluster (see `,t.jsx(n.a,{href:`#/delivery/gitops`,children:`GitOps`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security patches`}),`: backport critical fixes to supported versions; this is the hidden cost of long support windows.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Available
  Available --> Scheduled: customer picks window
  Scheduled --> Preflight
  Preflight --> Blocked: check fails
  Blocked --> Scheduled: customer fixes prerequisite
  Preflight --> Upgrading: checks pass, snapshot taken
  Upgrading --> Verifying
  Verifying --> Healthy: smoke tests pass
  Verifying --> RolledBack: health checks fail
  RolledBack --> Scheduled
  Healthy --> [*]
`})}),`
`,t.jsx(n.h2,{id:`telemetry-with-consent`,children:`Telemetry with consent`}),`
`,t.jsx(n.p,{children:`You need visibility to support and improve the product, but the customer owns their environment.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiered telemetry`}),`, configured by the customer: off, health only (version, uptime, error counts, resource usage), usage (feature-level counts), debug (temporary, time-boxed).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never customer data`}),` in telemetry by default: no record contents, prompts, document text or user names. Hash or drop identifiers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inspectable`}),`: document every field, let customers see exactly what is sent, and route it through their proxy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local first`}),`: emit OpenTelemetry signals to the `,t.jsx(n.strong,{children:`customer's`}),` observability stack so their team can see them, and optionally forward a filtered subset to you (see `,t.jsx(n.a,{href:`#/architecture-ops/observability-pipelines`,children:`Observability Pipelines`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Support bundles`}),` as the fallback: a command that collects logs, configs (with secrets redacted), versions and diagnostics into an archive the customer reviews and sends.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contract and DPA`}),`: telemetry terms should be in the agreement, not a surprise in the security review.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`licence-enforcement`,children:`Licence enforcement`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Signed licence files`}),` (for example a JWT or a signed JSON document verified with your public key embedded in the product) containing customer ID, expiry, entitlements (features, seats, node or GPU counts) and install ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online check-in`}),` where allowed, with generous grace periods; `,t.jsx(n.strong,{children:`offline licences`}),` for air-gapped sites.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Degrade gracefully`}),`: on expiry show warnings, then restrict admin functions or new work, never delete data or stop a production workload abruptly. A licence bug that takes down a hospital system is far worse than a few weeks of unpaid use.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Usage reporting`}),` for consumption-based pricing, with customer-visible reports.`]}),`
`,t.jsx(n.li,{children:`Remember the customer controls the machine: enforcement deters accidental overuse and supports honest customers; it will not stop a determined one, and contracts do most of the work.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`// Verify an offline licence signed by the vendor (Ed25519)
type Licence struct {
    CustomerID   string    \`json:"customer_id"\`
    InstallID    string    \`json:"install_id"\`
    ExpiresAt    time.Time \`json:"expires_at"\`
    Entitlements []string  \`json:"entitlements"\`
    MaxNodes     int       \`json:"max_nodes"\`
}

func VerifyLicence(raw, sig []byte, pub ed25519.PublicKey, now time.Time) (*Licence, string, error) {
    if !ed25519.Verify(pub, raw, sig) {
        return nil, "invalid", errors.New("licence signature invalid")
    }
    var l Licence
    if err := json.Unmarshal(raw, &l); err != nil {
        return nil, "invalid", err
    }
    switch {
    case now.Before(l.ExpiresAt):
        return &l, "active", nil
    case now.Before(l.ExpiresAt.Add(30 * 24 * time.Hour)):
        return &l, "grace", nil          // warn admins, keep running
    default:
        return &l, "expired", nil        // read-only mode, never delete data
    }
}
`})}),`
`,t.jsx(n.h2,{id:`support-access-and-break-glass`,children:`Support access and break-glass`}),`
`,t.jsx(n.p,{children:`When something breaks inside a customer's environment, you need access, and they need control.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Default: no standing access.`}),` Vendor staff have no persistent credentials into the customer environment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Escorted sessions`}),`: screen share with the customer's operator running commands. Slow but common in regulated sites.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Just-in-time, break-glass access`}),`: an engineer requests access with a ticket and reason; the `,t.jsx(n.strong,{children:`customer approves`}),`; a short-lived, scoped credential is issued (for example assuming a cross-account role for two hours, or a session through a bastion or privileged access tool); everything is `,t.jsx(n.strong,{children:`recorded`}),`; access expires automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scoped`}),`: read-only by default, write needs separate approval, access to customer data needs a further level.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audit`}),`: sessions and commands logged in the customer's systems, reviewed afterwards, and reported in the incident record (see `,t.jsx(n.a,{href:`#/architecture-ops/incident-response`,children:`Incident Response`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Residency of support`}),`: some customers require support from specific countries or cleared staff only.`]}),`
`]}),`
`,t.jsx(l,{title:`Break-glass support access for a BYOC install during an incident`,height:400,nodes:[{id:`eng`,label:`Vendor engineer`,sub:`on call`,x:8,y:50,kind:`user`},{id:`tkt`,label:`Access broker`,sub:`requests and approvals`,x:32,y:15,kind:`service`},{id:`cust`,label:`Customer admin`,sub:`approver`,x:32,y:85,kind:`user`},{id:`iam`,label:`Customer IAM`,sub:`cross-account role`,x:60,y:15,kind:`external`},{id:`k8s`,label:`Product cluster`,sub:`customer VPC`,x:85,y:50,kind:`service`},{id:`log`,label:`Audit trail`,sub:`customer SIEM`,x:60,y:85,kind:`db`}],steps:[{from:`eng`,to:`tkt`,label:`request read-only access, 2h, incident INC-2291`,detail:`The engineer has no standing access. The request names the incident, the scope (read-only, product namespace only) and the duration.`},{from:`tkt`,to:`cust`,label:`approval request`,detail:`The customer admin gets a notification with the reason and scope. Some customers require two approvers or approval only during business hours.`},{from:`cust`,to:`tkt`,label:`approved`,tone:`ok`,detail:`The approval is recorded on both sides. Without it nothing happens, which is the point.`},{from:`tkt`,to:`iam`,label:`enable trust for session, expiry 2h`,detail:`A time-bound policy lets the vendor engineer assume a read-only role scoped to the product resources.`},{from:`eng`,to:`k8s`,label:`kubectl get pods, logs via bastion`,detail:`Commands go through a recorded session. The engineer finds the ingestion worker crash-looping on an expired certificate in the customer CA bundle.`},{from:`k8s`,to:`log`,label:`session and commands logged`,detail:`Every API call lands in the customer audit trail and SIEM, tagged with the engineer identity and incident ID.`},{from:`eng`,to:`cust`,label:`fix requires write: rotate CA secret`,tone:`warn`,detail:`Write access is a separate approval. Often the customer applies the fix themselves while the vendor engineer guides them.`},{from:`iam`,to:`eng`,label:`access expires automatically`,tone:`ok`,detail:`At the end of the window the credential stops working. A summary of actions goes into the incident report for the customer security team.`}]}),`
`,t.jsx(n.h2,{id:`key-numbers`,children:`Key numbers`}),`
`,t.jsx(o,{items:[{value:`0`,label:`inbound ports most security teams want opened for a vendor`},{value:`1-4 h`,label:`typical break-glass session length`},{value:`N-2`,label:`a common supported-versions policy for self-managed installs`},{value:`30 days`,label:`reasonable licence grace period before restricting use`},{value:`Weeks`,label:`typical security review and network approval lead time`},{value:`Tens of GB`,label:`size of an air-gap bundle once model weights are included`}]}),`
`,t.jsx(n.p,{children:`These are typical planning values from practice, not standards.`}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data and AI platforms`}),` commonly offer BYOC or customer-VPC deployment where the data plane runs in the customer's cloud account and a vendor control plane manages it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Developer tools`}),` such as GitLab and GitHub offer self-managed editions (GitLab Self-Managed, GitHub Enterprise Server) alongside SaaS, which means supporting many versions in the field.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloud providers`}),` run dedicated sovereign and government regions (for example AWS GovCloud and Azure Government) to meet residency and clearance requirements.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replicated`}),` is a well-known vendor for packaging Kubernetes applications for self-managed and air-gapped installs, including preflight checks and support bundles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Palantir`}),` has described Apollo, its system for continuously delivering software across many customer environments, including disconnected ones.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{prosTitle:`Shipping into customer environments`,pros:[`Meets data residency, sovereignty and security requirements that SaaS cannot`,`Unlocks regulated and high-value customers`,`Customer keeps control of data, keys and network`,`Lets AI features run next to sensitive data without external model calls`,`Can reuse customer infrastructure, discounts and committed cloud spend`],cons:[`Many versions in the field, with backports and long support windows`,`Limited visibility makes debugging slow`,`Every environment differs: proxies, CAs, DNS, Kubernetes versions`,`Higher cost per customer and slower feature delivery`,`Licence enforcement and upgrades depend on customer cooperation`]}),`
`,t.jsx(n.h2,{id:`when-to-use-which-model`,children:`When to use which model`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-tenant SaaS`}),` by default: cheapest, fastest to improve, easiest to operate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single-tenant SaaS`}),` when customers need isolation, dedicated keys or performance guarantees but are happy for you to run it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BYOC with split plane`}),` when data must stay in the customer's cloud account but they want you to operate it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-managed or on-prem`}),` when the customer insists on operating it, or the workload must live next to on-prem systems such as a mainframe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Air-gapped`}),` only when the customer requires it; price it accordingly and staff for it.`]}),`
`,t.jsxs(n.li,{children:[`Design the product so `,t.jsx(n.strong,{children:`one codebase`}),` serves all models, with deployment differences in configuration, not forks.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design for the hardest target`}),` early: no internet, custom CA, proxy, external database, restricted permissions. If it runs air-gapped, it runs anywhere.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outbound-only, least-privilege`}),` connections to your control plane.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integrate with customer identity`}),` via SAML or OIDC and support SCIM deprovisioning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer-managed keys`}),` with envelope encryption and clear behaviour on revocation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Package as code`}),`: signed images, Helm charts with schemas, Terraform modules, preflight checks and support bundles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Publish a version support policy`}),` and test upgrades from every supported version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consent-based, inspectable telemetry`}),` that never includes customer data by default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Licence checks that degrade gracefully`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Break-glass access`}),` that is just-in-time, approved, scoped, recorded and expiring.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write the data flow diagram and security answers once`}),`, and keep them current for every review.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hard-coded public endpoints`}),` (container registries, package mirrors, model APIs, analytics scripts) that fail in locked-down networks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ignoring the corporate proxy and CA`}),`, causing TLS errors on every outbound call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Assuming cluster-admin`}),` when the customer gives you one namespace.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forks per customer`}),`, which make every upgrade a merge project.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Migrations that only work from the previous version`}),`, breaking customers who skip releases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Telemetry that leaks data`}),` such as error messages containing record contents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Licence expiry that stops production`}),` on a weekend.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Standing vendor credentials`}),` that fail the next security audit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unplanned GPU and model logistics`}),` for AI features in private environments.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BYOC is mainstream`}),` for data and AI infrastructure vendors, usually as a split control and data plane with outbound-only connectivity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Private AI`}),`: demand for running LLMs and agents inside customer VPCs is growing, with open-weight models served by engines such as vLLM, or cloud model services reached through private endpoints (see `,t.jsx(n.a,{href:`#/ai-llm/self-hosting-open-models`,children:`Self-Hosting Open Models`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sovereign cloud`}),`: providers continue to launch region and country specific offerings with local operations staff to meet sovereignty demands, especially in Europe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Supply chain evidence`}),`: customers increasingly ask for SBOMs, signed images and provenance attestations (for example with Sigstore and SLSA) as part of procurement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fleet management`}),`: GitOps agents and installer platforms make it practical to manage many customer installs as a fleet with staged rollouts.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Single-tenant SaaS`,tagline:`Dedicated stack in vendor cloud`,points:[`Vendor operates everything`,`Strong isolation, fast updates`,`Data leaves customer boundary`,`Moderate cost per customer`]},{title:`BYOC split plane`,tagline:`Data plane in customer account`,points:[`Data stays with customer`,`Vendor manages via scoped role`,`Outbound-only control channel`,`Updates still fairly fast`]},{title:`Air-gapped on-prem`,tagline:`Fully disconnected install`,points:[`Maximum customer control`,`No telemetry or remote access`,`Bundled offline updates`,`Slowest and most expensive to support`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Multi-tenant SaaS is a `,t.jsx(n.strong,{children:`hotel`}),`: you run the building and guests share it. Single-tenant is a `,t.jsx(n.strong,{children:`private villa you manage`}),`. BYOC is being a `,t.jsx(n.strong,{children:`contractor who maintains equipment in the client's own building`}),`: you bring the machines, but they own the keys, decide when you visit, and a security guard escorts you (break-glass). Air-gapped is `,t.jsx(n.strong,{children:`servicing equipment inside a secure facility`}),`: you hand over parts at the gate, they install them, and you never see the room. Each step gives the client more control and makes your job harder.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`A large bank wants your AI product but will not let data leave its AWS account. How do you deploy it?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BYOC split plane`}),`: data plane (APIs, workers, database, vector store, model serving) in the bank's VPC, deployed via a Terraform module and Helm chart they review; control plane (fleet health, licences, update channel) in our cloud.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connectivity`}),`: outbound-only mTLS from an agent in their VPC, through their proxy with a documented allowlist, or PrivateLink to our control plane.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Identity`}),`: OIDC or SAML with their IdP, group to role mapping, SCIM deprovisioning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Encryption`}),`: their KMS key for all storage, envelope encryption, TLS with their CA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI`}),`: self-hosted open-weight model or their cloud provider's model endpoint via private networking, so prompts stay in their boundary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operations`}),`: consented health telemetry only, support bundles, break-glass access with their approval, staged upgrades they schedule.`]}),`
`]})}),`
`,t.jsx(c,{q:`How do you manage upgrades across 300 customer installs running different versions?`,children:t.jsxs(n.p,{children:[`Publish a `,t.jsx(n.strong,{children:`support policy`}),` (for example latest three minor versions), release on `,t.jsx(n.strong,{children:`channels`}),` with LTS versions, keep the control plane `,t.jsx(n.strong,{children:`backward compatible`}),` with every supported data plane, test `,t.jsx(n.strong,{children:`upgrade paths from every supported version`}),` in CI, ship idempotent migrations with preflight checks, snapshots and documented rollback, put entitlements and new features behind flags in one build, and roll out managed installs in `,t.jsx(n.strong,{children:`waves`}),` with fleet health gates. Track version distribution in a fleet dashboard, nudge laggards, and budget engineering time for `,t.jsx(n.strong,{children:`security backports`}),`.`]})}),`
`,t.jsx(c,{q:`What is the difference between SAML, OIDC and SCIM, and why do enterprises want all three?`,children:t.jsxs(n.p,{children:[`SAML and OIDC are `,t.jsx(n.strong,{children:`authentication`}),` protocols for SSO: the user logs in at the company IdP and the app receives a signed assertion (SAML, XML) or ID token (OIDC, JWT) with identity and group claims. OIDC is newer, JSON based and better for APIs and mobile; SAML is entrenched in enterprises. `,t.jsx(n.strong,{children:`SCIM`}),` is a `,t.jsx(n.strong,{children:`provisioning`}),` API: the IdP creates, updates and deactivates users and groups in the app. SSO controls how people log in; SCIM ensures that when someone leaves or changes role, their access in your app changes too, which auditors care about.`]})}),`
`,t.jsx(c,{q:`When would you choose PrivateLink over VPC peering for connecting a customer to your service?`,children:t.jsxs(n.p,{children:[`Usually PrivateLink style endpoints. They expose a `,t.jsx(n.strong,{children:`single service`}),` as private IPs in the customer VPC, traffic is one-directional (customer to service), `,t.jsx(n.strong,{children:`overlapping CIDRs`}),` are fine, and neither side gains routing access to the other's network, which security teams like. VPC peering joins whole networks, requires non-overlapping address space, is not transitive and widens the blast radius. Peering can make sense for a dedicated single-tenant stack where you need bidirectional traffic, or when the provider's private endpoint service does not support the protocol.`]})}),`
`,t.jsx(c,{q:`How do customer-managed keys work and what must your service do when a customer revokes the key?`,children:t.jsxs(n.p,{children:[`Data is encrypted with per-object or per-tenant `,t.jsx(n.strong,{children:`data keys`}),`; those are wrapped by the `,t.jsx(n.strong,{children:`customer's key`}),` in their KMS or HSM, and your service calls KMS to unwrap them when needed, under a key policy the customer controls. If the customer disables or revokes the key, unwrap calls fail, so data becomes unreadable. Your service must detect this, `,t.jsx(n.strong,{children:`fail clearly`}),` (clear errors, alerts to both sides), stop background jobs that would retry endlessly, avoid writing new data it cannot later read, and recover cleanly when the key is re-enabled. Caching unwrapped keys must have short lifetimes so revocation takes effect.`]})}),`
`,t.jsx(c,{q:`How would you design telemetry for a product installed in customer environments?`,children:t.jsxs(n.p,{children:[`Tiered levels the customer controls (off, health, usage, time-boxed debug), a documented schema of every field, `,t.jsx(n.strong,{children:`no customer data`}),` by default and redaction of identifiers, emission via OpenTelemetry to the `,t.jsx(n.strong,{children:`customer's`}),` own observability stack first with an optional filtered forward to us through their proxy, and support bundles with redaction as the offline fallback. Terms belong in the contract. Air-gapped installs get no telemetry, so the product must surface health clearly in its own admin UI.`]})}),`
`,t.jsx(c,{q:`How do you enforce licences in software the customer runs on their own machines?`,children:t.jsxs(n.p,{children:[`Ship a `,t.jsx(n.strong,{children:`signed licence`}),` (verified with an embedded public key) containing customer, install ID, expiry and entitlements; check it on start-up and periodically; support `,t.jsx(n.strong,{children:`offline licences`}),` for disconnected sites; report usage where contracts are consumption based. On expiry, `,t.jsx(n.strong,{children:`degrade gracefully`}),`: warnings, grace period, then restricted functions, never data deletion or sudden production outage. Accept that the customer controls the machine, so enforcement mainly prevents accidental overuse and the contract handles the rest.`]})}),`
`,t.jsx(c,{q:`Design break-glass support access for a regulated customer.`,children:t.jsxs(n.p,{children:[`No standing access. An engineer files a request tied to a ticket with scope and duration; the `,t.jsx(n.strong,{children:`customer approves`}),` (possibly two approvers); an access broker issues a `,t.jsx(n.strong,{children:`short-lived, scoped credential`}),` such as a time-bound cross-account role or a session through the customer's privileged access tool; sessions are `,t.jsx(n.strong,{children:`recorded`}),` and every action logged to the customer's SIEM; read and write are separate approvals; access to customer data is a further tier; access `,t.jsx(n.strong,{children:`expires automatically`}),`; and a summary goes into the incident report. Include restrictions on which staff, from which countries, may be granted access if the customer requires it.`]})}),`
`,t.jsxs(c,{q:`What breaks most often on day one of an on-prem or customer VPC install, and how do you prevent it?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network`}),`: blocked egress, proxy not honoured, TLS inspection with an untrusted CA, private DNS not resolving.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Images`}),`: cannot pull from public registries; mirror missing an image.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Permissions`}),`: no cluster-admin, restricted pod security, IAM roles missing actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Storage`}),`: wrong storage class, too little disk, no GPU nodes for model serving.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Identity`}),`: SAML clock skew or wrong redirect URL.`]}),`
`]}),t.jsxs(n.p,{children:[`Prevention: `,t.jsx(n.strong,{children:`preflight checks`}),` that test all of these before install, a configurable registry, proxy and CA bundle, a minimal-permission install mode, a published network allowlist, and an install rehearsal in an environment that mimics the customer's restrictions.`]})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Deploying into customer environments means meeting enterprises where their data and controls are: pick the `,t.jsx(n.strong,{children:`deployment model`}),` that fits (SaaS to air-gapped), use `,t.jsx(n.strong,{children:`private, outbound-only`}),` networking, integrate with their `,t.jsx(n.strong,{children:`identity`}),` (SSO plus SCIM) and `,t.jsx(n.strong,{children:`keys`}),` (CMK), respect `,t.jsx(n.strong,{children:`residency`}),`, ship `,t.jsx(n.strong,{children:`signed, parameterised packages`}),` with preflight checks, manage `,t.jsx(n.strong,{children:`version skew`}),` with support policies and tested upgrade paths, keep telemetry `,t.jsx(n.strong,{children:`consented and data-free`}),`, enforce licences `,t.jsx(n.strong,{children:`gracefully`}),`, and make support access `,t.jsx(n.strong,{children:`just-in-time, approved and audited`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};