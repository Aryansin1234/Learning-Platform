import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`OWASP Top 10`,summary:`The ten most critical web application security risks, what each looks like in real code, and how to design systems that avoid them.`,level:`Core`,tags:[`OWASP`,`access control`,`injection`,`XSS`,`SSRF`,`cryptography`,`misconfiguration`,`AppSec`,`secure design`],order:7};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`OWASP Top 10`}),` is a community-maintained ranking of the most critical web application security risks, built from vulnerability data contributed by many organizations plus a practitioner survey. The `,t.jsx(n.strong,{children:`2021`}),` edition, still the most cited, is: `,t.jsx(n.strong,{children:`A01 Broken Access Control`}),`, `,t.jsx(n.strong,{children:`A02 Cryptographic Failures`}),`, `,t.jsx(n.strong,{children:`A03 Injection`}),`, `,t.jsx(n.strong,{children:`A04 Insecure Design`}),`, `,t.jsx(n.strong,{children:`A05 Security Misconfiguration`}),`, `,t.jsx(n.strong,{children:`A06 Vulnerable and Outdated Components`}),`, `,t.jsx(n.strong,{children:`A07 Identification and Authentication Failures`}),`, `,t.jsx(n.strong,{children:`A08 Software and Data Integrity Failures`}),`, `,t.jsx(n.strong,{children:`A09 Security Logging and Monitoring Failures`}),`, `,t.jsx(n.strong,{children:`A10 Server-Side Request Forgery`}),`. It is an awareness document, not a complete standard: use it to prioritize, then go deeper with ASVS and threat modeling.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`OWASP`}),` (Open Worldwide Application Security Project) is a non-profit foundation that produces free security guidance and tools. Its `,t.jsx(n.strong,{children:`Top 10`}),` lists `,t.jsx(n.strong,{children:`categories`}),` of risk, not individual bugs. Each category groups many `,t.jsx(n.strong,{children:`CWEs`}),` (Common Weakness Enumeration entries); for example, A03 Injection includes SQL injection, OS command injection and cross-site scripting.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ranking inputs`}),`: incidence rate from tested applications, exploitability and impact scores derived from CVE data, plus a community survey that lets emerging risks in.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cadence`}),`: roughly every three to four years (2003, 2004, 2007, 2010, 2013, 2017, 2021, and a newer edition discussed below).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audience`}),`: developers, architects, testers and managers. It is often referenced by compliance frameworks such as PCI DSS as a baseline.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Most breaches still exploit `,t.jsx(n.strong,{children:`well-known classes of mistakes`}),`, not exotic zero-days.`]}),`
`,t.jsxs(n.li,{children:[`It gives teams a `,t.jsx(n.strong,{children:`shared vocabulary`}),`: "this endpoint has an IDOR, that is A01".`]}),`
`,t.jsxs(n.li,{children:[`It is the usual baseline for `,t.jsx(n.strong,{children:`secure code review checklists, pentest scopes, scanner rules and interview questions`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Several categories are `,t.jsx(n.strong,{children:`architecture problems`}),` (insecure design, access control, SSRF, integrity), so system designers, not only coders, are responsible.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`94%`,label:`Applications tested for some form of broken access control in the 2021 data`},{value:`10`,label:`Risk categories, each grouping many CWEs`},{value:`3 new`,label:`Categories in 2021: Insecure Design, Integrity Failures, SSRF`},{value:`2021`,label:`Edition covered in detail here`}]}),`
`,t.jsx(n.h2,{id:`how-the-2021-list-changed-from-2017`,children:`How the 2021 list changed from 2017`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Mapping from the 2017 categories to the 2021 categories
flowchart LR
  subgraph Y2017["2017"]
    a1["A1 Injection"]
    a2["A2 Broken Authentication"]
    a3["A3 Sensitive Data Exposure"]
    a4["A4 XXE"]
    a5["A5 Broken Access Control"]
    a6["A6 Security Misconfiguration"]
    a7["A7 XSS"]
    a8["A8 Insecure Deserialization"]
    a9["A9 Known-vulnerable Components"]
    a10["A10 Insufficient Logging"]
  end
  subgraph Y2021["2021"]
    b1["A01 Broken Access Control"]
    b2["A02 Cryptographic Failures"]
    b3["A03 Injection"]
    b4["A04 Insecure Design (new)"]
    b5["A05 Security Misconfiguration"]
    b6["A06 Vulnerable and Outdated Components"]
    b7["A07 Identification and Authentication Failures"]
    b8["A08 Software and Data Integrity Failures (new)"]
    b9["A09 Logging and Monitoring Failures"]
    b10["A10 SSRF (new)"]
  end
  a5 --> b1
  a3 --> b2
  a1 --> b3
  a7 --> b3
  a4 --> b5
  a6 --> b5
  a9 --> b6
  a2 --> b7
  a8 --> b8
  a10 --> b9
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Broken Access Control`}),` moved from 5th to `,t.jsx(n.strong,{children:`1st`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sensitive Data Exposure`}),` was renamed `,t.jsx(n.strong,{children:`Cryptographic Failures`}),`, focusing on the root cause rather than the symptom.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`XSS`}),` merged into `,t.jsx(n.strong,{children:`Injection`}),`. `,t.jsx(n.strong,{children:`XXE`}),` merged into `,t.jsx(n.strong,{children:`Security Misconfiguration`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Insecure Deserialization`}),` became part of the broader `,t.jsx(n.strong,{children:`Software and Data Integrity Failures`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Insecure Design`}),` and `,t.jsx(n.strong,{children:`SSRF`}),` are new (SSRF entered through the community survey).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-2021-categories-in-detail`,children:`The 2021 categories in detail`}),`
`,t.jsx(n.h3,{id:`overview`,children:`Overview`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`ID`}),t.jsx(n.th,{children:`Category`}),t.jsx(n.th,{children:`One-line description`}),t.jsx(n.th,{children:`Primary fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A01`}),t.jsx(n.td,{children:`Broken Access Control`}),t.jsx(n.td,{children:`Users act outside their permissions`}),t.jsx(n.td,{children:`Server-side, deny-by-default authorization on every request`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A02`}),t.jsx(n.td,{children:`Cryptographic Failures`}),t.jsx(n.td,{children:`Sensitive data unprotected or weakly protected`}),t.jsx(n.td,{children:`TLS everywhere, strong algorithms, managed keys, proper password hashing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A03`}),t.jsx(n.td,{children:`Injection`}),t.jsx(n.td,{children:`Untrusted input interpreted as code or commands`}),t.jsx(n.td,{children:`Parameterized queries, contextual output encoding`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A04`}),t.jsx(n.td,{children:`Insecure Design`}),t.jsx(n.td,{children:`Missing or flawed security controls by design`}),t.jsx(n.td,{children:`Threat modeling, secure design patterns, abuse cases`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A05`}),t.jsx(n.td,{children:`Security Misconfiguration`}),t.jsx(n.td,{children:`Insecure defaults, open storage, verbose errors`}),t.jsx(n.td,{children:`Hardened, automated, repeatable configuration`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A06`}),t.jsx(n.td,{children:`Vulnerable and Outdated Components`}),t.jsx(n.td,{children:`Libraries and platforms with known flaws`}),t.jsx(n.td,{children:`Inventory, SCA scanning, patch quickly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A07`}),t.jsx(n.td,{children:`Identification and Authentication Failures`}),t.jsx(n.td,{children:`Weak login, session and credential handling`}),t.jsx(n.td,{children:`MFA, rate limits, secure session management`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A08`}),t.jsx(n.td,{children:`Software and Data Integrity Failures`}),t.jsx(n.td,{children:`Unverified code, updates, pipelines or serialized data`}),t.jsx(n.td,{children:`Signing, verified pipelines, safe deserialization`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A09`}),t.jsx(n.td,{children:`Security Logging and Monitoring Failures`}),t.jsx(n.td,{children:`Attacks go unseen or uninvestigated`}),t.jsx(n.td,{children:`Log security events, alert, practice response`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A10`}),t.jsx(n.td,{children:`Server-Side Request Forgery`}),t.jsx(n.td,{children:`Server fetches an attacker-chosen URL`}),t.jsx(n.td,{children:`Allowlist destinations, block internal ranges, network egress controls`})]})]})]}),`
`,t.jsx(n.h3,{id:`a01-broken-access-control`,children:`A01 Broken Access Control`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: the application fails to enforce what an authenticated (or anonymous) user may do. Common forms:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IDOR`}),` (insecure direct object reference): `,t.jsx(n.code,{children:`GET /api/invoices/1043`}),` returns another customer's invoice because the server checks only that you are logged in.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Missing function-level checks`}),`: `,t.jsx(n.code,{children:`/admin/users`}),` is hidden in the UI but not protected on the server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Privilege escalation`}),` by editing a role field in a request or a JWT that is not verified.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CORS misconfiguration`}),` allowing any origin with credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Path traversal`}),`: `,t.jsx(n.code,{children:`../../etc/passwd`}),` in a file parameter.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`// Vulnerable: only checks that the user is logged in
app.get('/api/invoices/:id', requireLogin, async (req, res) => {
  res.json(await db.invoices.findById(req.params.id));
});

// Fixed: scope the query to the caller and deny by default
app.get('/api/invoices/:id', requireLogin, async (req, res) => {
  const inv = await db.invoices.findOne({ id: req.params.id, accountId: req.user.accountId });
  if (!inv) return res.sendStatus(404);
  res.json(inv);
});
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`: enforce authorization `,t.jsx(n.strong,{children:`on the server`}),`, on `,t.jsx(n.strong,{children:`every`}),` request, `,t.jsx(n.strong,{children:`deny by default`}),`; check `,t.jsx(n.strong,{children:`ownership`}),` of records, not just roles; centralize rules in middleware or a policy engine; use unguessable IDs only as defense in depth; write tests that try to access another tenant's data; rate-limit and log access-control failures. See `,t.jsx(n.a,{href:`#/security/authn-authz`,children:`Authentication vs Authorization`}),`.`]}),`
`,t.jsx(l,{title:`An IDOR attack and the fix`,height:300,nodes:[{id:`att`,label:`Attacker`,sub:`logged in as user 7`,x:10,y:50,kind:`user`},{id:`gw`,label:`API gateway`,sub:`JWT check`,x:36,y:50,kind:`lb`},{id:`api`,label:`Invoice API`,sub:`service`,x:64,y:50,kind:`service`},{id:`db`,label:`Invoices DB`,sub:`PostgreSQL`,x:90,y:50,kind:`db`}],steps:[{from:`att`,to:`gw`,label:`GET /invoices/1043`,detail:`The attacker logs in normally and opens their own invoice, number 1042. They change the number in the URL to 1043.`},{from:`gw`,to:`api`,label:`valid JWT, forward`,detail:`The gateway correctly verifies the token. Authentication passes, because the attacker really is user 7.`},{from:`api`,to:`db`,label:`SELECT ... WHERE id = 1043`,tone:`warn`,detail:`The vulnerable handler looks up the invoice by ID only. Nothing checks that it belongs to user 7.`},{from:`api`,to:`att`,label:`200 invoice of user 9`,tone:`bad`,detail:`Another customer’s invoice leaks. A script iterating IDs can download every invoice in minutes.`},{from:`api`,to:`db`,label:`WHERE id = 1043 AND account = 7`,tone:`ok`,detail:`The fix scopes every query to the caller’s account, or calls a policy check such as can(user, read, invoice) before returning data.`},{from:`api`,to:`att`,label:`404 Not Found`,tone:`ok`,detail:`The API answers 404 rather than 403 so the attacker cannot even confirm the invoice exists. The denial is logged and repeated failures raise an alert.`}]}),`
`,t.jsx(n.h3,{id:`a02-cryptographic-failures`,children:`A02 Cryptographic Failures`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: sensitive data (passwords, card numbers, health records, tokens) is exposed because cryptography is missing, weak or misused.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Data sent over `,t.jsx(n.strong,{children:`plain HTTP`}),` or internal traffic left unencrypted.`]}),`
`,t.jsxs(n.li,{children:[`Passwords stored with `,t.jsx(n.strong,{children:`MD5, SHA-1 or unsalted SHA-256`}),` instead of a slow password hash.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hard-coded keys`}),`, keys in source control, no rotation.`]}),`
`,t.jsxs(n.li,{children:[`Old protocols and ciphers (TLS 1.0, RC4), `,t.jsx(n.strong,{children:`ECB mode`}),`, reused IVs or nonces, non-random tokens from `,t.jsx(n.code,{children:`Math.random()`}),`.`]}),`
`,t.jsx(n.li,{children:`Certificate validation disabled in HTTP clients.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Vulnerable
hashlib.sha256(password.encode()).hexdigest()

# Fixed: slow, salted, memory-hard password hashing
from argon2 import PasswordHasher
ph = PasswordHasher()
stored = ph.hash(password)
ph.verify(stored, attempt)
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`: classify data and do not store what you do not need; `,t.jsx(n.strong,{children:`TLS 1.2+ everywhere`}),` with HSTS; encrypt sensitive data at rest with keys in a `,t.jsx(n.strong,{children:`KMS`}),`; use `,t.jsx(n.strong,{children:`Argon2id, scrypt or bcrypt`}),` for passwords; use authenticated encryption (AES-GCM, ChaCha20-Poly1305) from vetted libraries; generate secrets with a CSPRNG. See `,t.jsx(n.a,{href:`#/security/encryption-tls-mtls`,children:`Encryption, TLS and mTLS`}),` and `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets management`}),`.`]}),`
`,t.jsx(n.h3,{id:`a03-injection`,children:`A03 Injection`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: untrusted data is sent to an interpreter as part of a command or query. Includes `,t.jsx(n.strong,{children:`SQL, NoSQL, OS command, LDAP, ORM/expression language injection`}),` and `,t.jsx(n.strong,{children:`cross-site scripting (XSS)`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`// Vulnerable SQL injection: name = "' OR '1'='1"
db.query(\`SELECT * FROM users WHERE name = '\${req.query.name}'\`);

// Fixed: parameterized query, the driver keeps data separate from code
db.query('SELECT * FROM users WHERE name = $1', [req.query.name]);
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`// Vulnerable XSS: comment = "<img src=x onerror=alert(document.cookie)>"
el.innerHTML = comment;

// Fixed: treat it as text; frameworks like React escape by default
el.textContent = comment;
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Vulnerable command injection: host = "8.8.8.8; rm -rf /"
os.system("ping -c 1 " + host)

# Fixed: no shell, arguments as a list, validate input
subprocess.run(["ping", "-c", "1", host], check=True, shell=False)
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`: `,t.jsx(n.strong,{children:`parameterized queries`}),` or safe ORMs; `,t.jsx(n.strong,{children:`contextual output encoding`}),` (HTML, attribute, JavaScript, URL); avoid `,t.jsx(n.code,{children:`eval`}),` and shells; `,t.jsx(n.strong,{children:`allowlist validation`}),` of input format; a `,t.jsx(n.strong,{children:`Content Security Policy`}),` to limit the damage of XSS; least-privilege database accounts so a successful injection cannot drop tables.`]}),`
`,t.jsx(n.h3,{id:`a04-insecure-design`,children:`A04 Insecure Design`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: a flaw in the design itself, which no amount of perfect code fixes. A secure implementation of an insecure design is still insecure.`]}),`
`,t.jsx(n.p,{children:`Examples:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A password reset that relies on `,t.jsx(n.strong,{children:`security questions`}),` whose answers are on social media.`]}),`
`,t.jsxs(n.li,{children:[`A cinema booking flow that lets anyone `,t.jsx(n.strong,{children:`reserve unlimited seats`}),` without payment, holding inventory hostage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No rate limit`}),` on a gift card balance check, enabling brute force of card numbers.`]}),`
`,t.jsxs(n.li,{children:[`A checkout that trusts the `,t.jsx(n.strong,{children:`price sent by the client`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`: `,t.jsx(n.strong,{children:`threat modeling`}),` (STRIDE, attack trees) during design; `,t.jsx(n.strong,{children:`abuse cases`}),` next to use cases; secure design patterns and paved-road libraries; business limits (rate limits, quotas, velocity checks); segregate tenants by design; security requirements in user stories; reference architectures reviewed by security. See `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`}),`.`]}),`
`,t.jsx(n.h3,{id:`a05-security-misconfiguration`,children:`A05 Security Misconfiguration`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: the system is insecure because of how it is set up, not how it is coded.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Default credentials`}),` left on admin consoles, databases or routers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Public cloud storage buckets`}),` containing backups or personal data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verbose errors and stack traces`}),` shown to users.`]}),`
`,t.jsx(n.li,{children:`Unneeded features enabled: directory listing, debug endpoints, sample apps, open ports.`}),`
`,t.jsxs(n.li,{children:[`Missing security headers (`,t.jsx(n.code,{children:`Content-Security-Policy`}),`, `,t.jsx(n.code,{children:`Strict-Transport-Security`}),`, `,t.jsx(n.code,{children:`X-Content-Type-Options`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`XXE`}),`: XML parsers that resolve external entities, letting attackers read local files.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Vulnerable to XXE with some parsers and settings
from lxml import etree
etree.fromstring(xml_bytes)

# Safer: a parser that disables entities and network access
import defusedxml.ElementTree as ET
ET.fromstring(xml_bytes)
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`: `,t.jsx(n.strong,{children:`hardened, automated configuration`}),` through `,t.jsx(n.a,{href:`#/architecture-ops/infrastructure-as-code`,children:`infrastructure as code`}),` so every environment is identical; minimal images and services; block public access to buckets by default at the account level; generic error pages; configuration scanning (CSPM, policy as code); regular reviews of cloud permissions.`]}),`
`,t.jsx(n.h3,{id:`a06-vulnerable-and-outdated-components`,children:`A06 Vulnerable and Outdated Components`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: running libraries, frameworks, runtimes or OS packages with known vulnerabilities, or ones that are no longer maintained.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log4Shell`}),` (CVE-2021-44228, December 2021): a JNDI lookup in Log4j 2 allowed remote code execution through a logged string, affecting a huge number of Java applications.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Equifax 2017`}),`: an unpatched Apache Struts vulnerability, months after the fix was published, led to the exposure of data on about 147 million people.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`: keep an `,t.jsx(n.strong,{children:`inventory (SBOM)`}),` of all components including transitive ones; run `,t.jsx(n.strong,{children:`software composition analysis`}),` (Dependabot, Renovate, Snyk, OSV-Scanner, Trivy) in CI; subscribe to advisories; patch on an SLA by severity; remove unused dependencies; prefer actively maintained projects. See `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`Supply-chain security`}),`.`]}),`
`,t.jsx(n.h3,{id:`a07-identification-and-authentication-failures`,children:`A07 Identification and Authentication Failures`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: weaknesses in confirming identity and managing sessions.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Credential stuffing`}),` and brute force because there is no rate limiting or MFA.`]}),`
`,t.jsx(n.li,{children:`Weak or well-known passwords allowed.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Session IDs in URLs`}),`, sessions not invalidated on logout or password change, no idle timeout.`]}),`
`,t.jsx(n.li,{children:`Session fixation: the session ID is not rotated after login.`}),`
`,t.jsxs(n.li,{children:[`JWTs accepted with `,t.jsx(n.code,{children:`alg: none`}),` or without checking `,t.jsx(n.code,{children:`exp`}),`, `,t.jsx(n.code,{children:`iss`}),`, `,t.jsx(n.code,{children:`aud`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`: `,t.jsx(n.strong,{children:`MFA`}),`, preferably phishing-resistant passkeys; check new passwords against breached-password lists; rate-limit and add progressive delays on login; rotate session IDs on login; `,t.jsx(n.code,{children:`HttpOnly`}),`, `,t.jsx(n.code,{children:`Secure`}),`, `,t.jsx(n.code,{children:`SameSite`}),` cookies; use a proven identity provider with OIDC rather than custom auth; generic error messages that do not reveal whether an account exists.`]}),`
`,t.jsx(n.h3,{id:`a08-software-and-data-integrity-failures`,children:`A08 Software and Data Integrity Failures`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: code or data is trusted without verifying its integrity.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Insecure deserialization`}),`: Java native serialization, Python `,t.jsx(n.code,{children:`pickle`}),`, PHP `,t.jsx(n.code,{children:`unserialize`}),` on untrusted input can lead to remote code execution.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auto-updates without signature checks`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CI/CD pipelines`}),` that pull unpinned plugins or allow unreviewed changes to reach production.`]}),`
`,t.jsxs(n.li,{children:[`Loading scripts from third-party CDNs without `,t.jsx(n.strong,{children:`Subresource Integrity`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SolarWinds 2020`}),`: attackers inserted a backdoor into the build process, and signed updates were shipped to thousands of customers.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-html`,children:`<script src="https://cdn.example.com/lib-4.2.1.min.js"
        integrity="sha384-...base64hash..."
        crossorigin="anonymous"><\/script>
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`: never deserialize untrusted data into native objects, use JSON with schemas; `,t.jsx(n.strong,{children:`sign artifacts and verify signatures`}),` before deploy; pin dependencies and CI actions; protect the pipeline with review and least privilege; SRI for third-party scripts. This category overlaps heavily with `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`supply-chain security`}),`.`]}),`
`,t.jsx(n.h3,{id:`a09-security-logging-and-monitoring-failures`,children:`A09 Security Logging and Monitoring Failures`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: attacks happen and nobody notices, or the logs needed to investigate do not exist.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Logins, failed logins, access-control denials and high-value transactions are not logged.`}),`
`,t.jsx(n.li,{children:`Logs only stored locally and lost or tampered with.`}),`
`,t.jsx(n.li,{children:`No alerting thresholds; nobody reviews alerts.`}),`
`,t.jsxs(n.li,{children:[`The opposite problem: `,t.jsx(n.strong,{children:`logging secrets or personal data`}),`, and `,t.jsx(n.strong,{children:`log injection`}),` where user input forges log lines.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`: log security-relevant events with user, source, time and outcome in a structured format; ship them to a central, tamper-resistant store; alert on suspicious patterns; keep retention aligned with compliance; scrub secrets; and `,t.jsx(n.strong,{children:`practice incident response`}),`. See `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`Monitoring`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/incident-response`,children:`Incident response`}),`.`]}),`
`,t.jsx(n.h3,{id:`a10-server-side-request-forgery`,children:`A10 Server-Side Request Forgery`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What it is`}),`: the server fetches a URL supplied by the user (image import, webhook URL, PDF renderer, URL preview) and the attacker points it at `,t.jsx(n.strong,{children:`internal`}),` targets the attacker cannot reach directly.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% SSRF: the server becomes the attacker's proxy into the internal network
sequenceDiagram
  autonumber
  participant A as Attacker
  participant S as App server
  participant M as Cloud metadata service
  A->>S: POST /import-image with url pointing to 169.254.169.254
  S->>M: GET /latest/meta-data/iam/security-credentials/role
  M-->>S: temporary AWS keys
  S-->>A: image preview body containing the keys
  Note over A: attacker now calls cloud APIs as the server role
`})}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`Capital One breach (2019)`}),` combined an SSRF through a misconfigured WAF with an over-privileged IAM role, exposing data on about 100 million people in the US.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fixes`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Allowlist`}),` schemes, hosts and ports where possible.`]}),`
`,t.jsxs(n.li,{children:[`Resolve the hostname, `,t.jsx(n.strong,{children:`block private, loopback, link-local and metadata ranges`}),`, then connect to the resolved IP (to avoid DNS rebinding between check and use).`]}),`
`,t.jsx(n.li,{children:`Disable redirects or re-check each hop.`}),`
`,t.jsxs(n.li,{children:[`Run fetchers in an `,t.jsx(n.strong,{children:`isolated network`}),` with egress through a proxy that enforces policy.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`IMDSv2`}),` on AWS, which requires a session token obtained with a PUT, blocking simple SSRF to metadata.`]}),`
`,t.jsx(n.li,{children:`Do not return raw fetched content or detailed errors to the user.`}),`
`]}),`
`,t.jsx(n.h2,{id:`a-secure-request-path`,children:`A secure request path`}),`
`,t.jsx(n.p,{children:`The Top 10 maps naturally onto layers of a typical request. Defense in depth means each layer covers some risks, and no single layer is relied on alone.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Where controls for each category usually live
flowchart LR
  U([Client]) --> E["CDN / WAF: block known payloads, rate limit"]
  E --> G["API gateway: authN, coarse authZ, schema validation"]
  G --> S["Service: object-level authZ, parameterized queries, output encoding"]
  S --> D[("Database: least-privilege account, encryption at rest")]
  S --> X["Egress proxy: SSRF allowlist"]
  S --> L["Security logs and alerts"]
  CI["CI/CD: SCA, SAST, signed artifacts"] -.-> S
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`Categories it helps with`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`WAF and `,t.jsx(n.a,{href:`#/security/ddos-waf`,children:`DDoS protection`})]}),t.jsx(n.td,{children:`A03 (signatures for common payloads), A07 (bot and credential-stuffing defenses). Never a substitute for fixing code.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.a,{href:`#/traffic-edge/api-gateway`,children:`API gateway`})}),t.jsx(n.td,{children:`A01 (coarse), A07, rate limits for A04`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Application code`}),t.jsx(n.td,{children:`A01, A02, A03, A04, A10`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Platform and configuration`}),t.jsx(n.td,{children:`A05, A02`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CI/CD and dependencies`}),t.jsx(n.td,{children:`A06, A08`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observability`}),t.jsx(n.td,{children:`A09`})]})]})]}),`
`,t.jsx(n.h2,{id:`related-owasp-projects`,children:`Related OWASP projects`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Project`}),t.jsx(n.th,{children:`Purpose`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ASVS (Application Security Verification Standard)`}),t.jsx(n.td,{children:`Detailed, testable security requirements in levels 1 to 3. Use it as the real checklist.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`API Security Top 10 (2023)`}),t.jsx(n.td,{children:`Risks specific to APIs: broken object level authorization, broken authentication, unrestricted resource consumption and more`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Top 10 for LLM Applications`}),t.jsx(n.td,{children:`Risks like prompt injection, sensitive information disclosure and excessive agency in AI apps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cheat Sheet Series`}),t.jsx(n.td,{children:`Short, practical guides per topic: XSS prevention, password storage, SSRF prevention`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SAMM`}),t.jsx(n.td,{children:`Maturity model for an organization's software security program`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ZAP`}),t.jsx(n.td,{children:`Open-source dynamic application security scanner that began as an OWASP flagship project`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dependency-Check, CycloneDX`}),t.jsx(n.td,{children:`Component analysis and SBOM standard`})]})]})]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Equifax (2017)`}),`: an Apache Struts vulnerability (A06) left unpatched for months led to the theft of personal data on about 147 million people.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capital One (2019)`}),`: SSRF (A10) against a misconfigured WAF reached the cloud metadata service and obtained role credentials that were over-privileged (A01, A05).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log4Shell (2021)`}),`: a library flaw (A06) that was also an injection (A03) through log messages, exploited within hours of disclosure worldwide.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SolarWinds (2020)`}),`: compromise of the build system led to signed, backdoored updates (A08).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optus (2022)`}),`: an internet-exposed API endpoint that reportedly required no authentication and used sequential identifiers exposed data on millions of customers, a textbook access-control failure (A01).`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{prosTitle:`Strengths of using the Top 10`,consTitle:`Limitations`,pros:[`Data-driven, vendor-neutral and free`,`Common language across developers, testers, auditors and management`,`Good starting point for training, code review and pentest scope`,`Each category links to CWEs, cheat sheets and testing guidance`],cons:[`Awareness document, not a complete security standard or checklist`,`Categories are broad and overlap (Log4Shell is A03 and A06)`,`Ranking is based on data that is a few years old when published`,`Being Top 10 compliant does not mean an application is secure`,`Web-centric; APIs, mobile and LLM apps need their own lists`]}),`
`,t.jsx(n.h2,{id:`when-to-use-it-and-when-not-to-rely-on-it`,children:`When to use it and when not to rely on it`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Use the Top 10`}),` for developer onboarding and training, as a minimum scope for code reviews and penetration tests, to prioritize scanner rules, and to explain risk to non-specialists.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Do not rely on it alone`}),` when you need verifiable requirements (use `,t.jsx(n.strong,{children:`ASVS`}),`), API-specific coverage (`,t.jsx(n.strong,{children:`API Security Top 10`}),`), AI features (`,t.jsx(n.strong,{children:`LLM Top 10`}),`), or a security program (`,t.jsx(n.strong,{children:`SAMM`}),`, threat modeling, secure SDLC).`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Threat model`}),` new features and architecture changes; ask "how could this be abused?".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deny by default`}),` and check authorization on the server for every object.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use frameworks safely`}),`: parameterized queries, auto-escaping templates, built-in CSRF protection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Centralize`}),` cross-cutting controls: auth middleware, input validation, output encoding, HTTP clients with SSRF protection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automate`}),`: SAST, SCA, secret scanning, IaC scanning in CI; DAST against staging.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Harden by default`}),`: secure baseline images, security headers, no default credentials, private storage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Patch fast`}),` with an inventory of components.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log, alert and rehearse`}),` incident response.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Least privilege`}),` for users, services, database accounts and cloud roles, which limits the blast radius of every other category.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Relying on hiding buttons in the UI instead of checking permissions on the server.`}),`
`,t.jsx(n.li,{children:`Trusting client-supplied fields such as price, role, user ID or tenant ID.`}),`
`,t.jsx(n.li,{children:`Thinking a WAF fixes injection.`}),`
`,t.jsx(n.li,{children:`Encrypting data but storing the key next to it.`}),`
`,t.jsx(n.li,{children:`Writing custom authentication or crypto.`}),`
`,t.jsx(n.li,{children:`Logging full request bodies with passwords and tokens.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OWASP Top 10 2025`}),`: OWASP published a new edition in late 2025. `,t.jsx(n.strong,{children:`Broken Access Control remains number one`}),` and now absorbs SSRF. A new `,t.jsx(n.strong,{children:`Software Supply Chain Failures`}),` category broadens the old vulnerable components item to the whole build and dependency chain, and a new `,t.jsx(n.strong,{children:`Mishandling of Exceptional Conditions`}),` category covers improper error handling and failing open. Most other categories carry over with adjusted ranking and names.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`API Security Top 10 (2023)`}),` and the `,t.jsx(n.strong,{children:`Top 10 for LLM Applications`}),` have become standard companions, reflecting how much traffic is now API calls and how many apps embed language models, where prompt injection is the leading risk.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory-safe languages and secure-by-design`}),`: government agencies such as CISA push vendors toward secure defaults and memory-safe languages, which shifts responsibility from customers configuring safely to vendors shipping safely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Passkeys`}),` are reducing credential stuffing and phishing risk (A07) as major platforms adopt them.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`OWASP Top 10`,tagline:`Awareness ranking`,points:[`Ten broad risk categories`,`Updated every few years from data`,`For prioritization and training`,`Not testable as a standard`]},{title:`OWASP ASVS`,tagline:`Verification standard`,points:[`Hundreds of specific requirements`,`Three levels by application risk`,`Used for design, testing and procurement`,`The detailed checklist behind the Top 10`]},{title:`CWE Top 25`,tagline:`Weakness ranking by MITRE`,points:[`Specific weaknesses, not categories`,`Scored from CVE data every year`,`Covers all software, not only web`,`Good for tooling and secure coding rules`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`The OWASP Top 10 is the `,t.jsx(n.strong,{children:`list of the most common ways houses get burgled`}),`: unlocked back doors (broken access control), spare keys under the mat (misconfiguration), trusting anyone in a uniform (SSRF, injection), old locks with known picks (outdated components), and no alarm (logging failures). Knowing the list does not make your house secure, but a house that ignores it will be robbed first.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Name the OWASP Top 10 2021 categories and briefly describe each.`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A01 Broken Access Control`}),`: users can act on data or functions they should not (IDOR, missing checks).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A02 Cryptographic Failures`}),`: sensitive data unencrypted or weakly protected, bad password hashing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A03 Injection`}),`: untrusted input runs as SQL, commands or script (includes XSS).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A04 Insecure Design`}),`: missing security controls at the design level.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A05 Security Misconfiguration`}),`: default credentials, open buckets, verbose errors, XXE.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A06 Vulnerable and Outdated Components`}),`: known-vulnerable libraries and platforms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A07 Identification and Authentication Failures`}),`: weak login, sessions, credential stuffing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A08 Software and Data Integrity Failures`}),`: unsigned updates, compromised pipelines, unsafe deserialization.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A09 Security Logging and Monitoring Failures`}),`: attacks are not detected or investigated.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A10 SSRF`}),`: the server fetches attacker-controlled URLs, reaching internal systems.`]}),`
`]})}),`
`,t.jsxs(c,{q:`Why is broken access control number one, and how do you prevent it in a microservices system?`,children:[t.jsx(n.p,{children:`It is extremely common (found in some form in 94% of tested apps in the 2021 data), easy to exploit by simply changing an ID or URL, and scanners struggle to find it because they do not know business rules.`}),t.jsxs(n.p,{children:[`Prevention: authenticate at the gateway, but enforce `,t.jsx(n.strong,{children:`object-level authorization in each service`}),`, deny by default. Scope data queries by tenant and owner. Centralize policy in a library or policy engine (OPA, Cedar, OpenFGA) so rules are consistent and testable. Never trust client-sent user IDs, roles or tenant IDs; derive them from the verified token. Add automated tests that attempt cross-tenant access, and log and alert on denials.`]})]}),`
`,t.jsxs(c,{q:`How do you prevent SQL injection and XSS?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`SQL injection`}),`: use parameterized queries or prepared statements, which send code and data separately so input can never change the query structure. ORMs help when used without raw string concatenation. Add allowlist validation for things that cannot be parameterized (column names for sorting), and use a least-privilege database account.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`XSS`}),`: use contextual output encoding (HTML body, attribute, JavaScript, URL contexts differ). Modern frameworks like React escape by default; avoid escape hatches like `,t.jsx(n.code,{children:`dangerouslySetInnerHTML`}),` or `,t.jsx(n.code,{children:`innerHTML`}),`, or sanitize with a vetted library such as DOMPurify. Add a strict Content Security Policy and `,t.jsx(n.code,{children:`HttpOnly`}),` cookies to limit impact.`]})]}),`
`,t.jsxs(c,{q:`What is SSRF and how do you defend against it?`,children:[t.jsxs(n.p,{children:[`Server-Side Request Forgery happens when an application fetches a URL supplied by a user, and the attacker makes it request internal resources: cloud metadata endpoints (`,t.jsx(n.code,{children:`169.254.169.254`}),`), internal admin APIs, databases or localhost services.`]}),t.jsx(n.p,{children:`Defenses: allowlist destinations where possible; otherwise resolve DNS, reject private, loopback and link-local ranges and connect to the validated IP to avoid DNS rebinding; disable or re-validate redirects; route outbound fetches through an egress proxy in an isolated network; use IMDSv2 on AWS; give the server role least privilege so stolen credentials are worth little; never echo raw responses back.`})]}),`
`,t.jsxs(c,{q:`What is the difference between insecure design and an implementation bug?`,children:[t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`implementation bug`}),` is a correct design coded incorrectly, for example a missing parameter binding causing SQL injection. Fix the code and the risk is gone.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Insecure design`}),` means the intended behavior itself is unsafe, for example a password reset based on guessable security questions, or a booking flow that lets anyone hold unlimited inventory. Perfect code still implements the flaw. It is prevented with threat modeling, abuse cases, secure design patterns and business limits early in the design process.`]})]}),`
`,t.jsx(c,{q:`How should passwords be stored, and which Top 10 category covers it?`,children:t.jsxs(n.p,{children:[`Covered by `,t.jsx(n.strong,{children:`A02 Cryptographic Failures`}),` (and A07 for the authentication flow). Store only a hash from a slow, salted, memory-hard function: `,t.jsx(n.strong,{children:`Argon2id`}),` preferred, or scrypt or bcrypt, with parameters tuned so hashing takes tens to hundreds of milliseconds. Never use plain SHA-256 or MD5, never encrypt passwords reversibly. Unique salts are generated per password (libraries do this). Optionally add a pepper kept in a secrets manager. Combine with breached-password checks, rate limiting and MFA.`]})}),`
`,t.jsxs(c,{q:`What does A08 Software and Data Integrity Failures cover, with an example?`,children:[t.jsx(n.p,{children:`It covers trusting code or data without verifying integrity: unsigned software updates, CI/CD pipelines that can be tampered with, dependencies pulled from untrusted sources, third-party scripts without Subresource Integrity, and insecure deserialization of untrusted data.`}),t.jsxs(n.p,{children:[`Example: `,t.jsx(n.strong,{children:`SolarWinds`}),` attackers modified the build process so official, signed updates contained a backdoor. Another: a Java service deserializing untrusted bytes with native serialization, letting attackers chain gadget classes into remote code execution. Fixes: signed artifacts verified at deploy, pinned dependencies and actions, protected pipelines with review, and data formats like JSON with schema validation instead of native serialization.`]})]}),`
`,t.jsx(c,{q:`Is a WAF enough to cover the OWASP Top 10?`,children:t.jsx(n.p,{children:`No. A WAF can block many known injection and XSS payloads, bots and credential stuffing, which buys time (virtual patching). But it cannot understand business logic, so it does not stop broken access control, insecure design, cryptographic failures, misconfiguration of back-end systems, vulnerable components exploited in novel ways, or missing logging. Attackers also bypass signatures with encoding tricks. Treat the WAF as one layer of defense in depth, and fix root causes in code, design and configuration.`})}),`
`,t.jsx(c,{q:`How would you build the Top 10 into a development lifecycle?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design`}),`: threat modeling and security requirements (ASVS level chosen by risk).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Code`}),`: secure frameworks and paved-road libraries, peer review with a security checklist.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CI`}),`: SAST, SCA for dependencies, secret scanning, IaC scanning, signed builds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test`}),`: DAST against staging, targeted penetration tests, authorization tests across tenants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deploy`}),`: hardened baseline configuration, admission checks for signed images.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run`}),`: security logging, alerting, WAF and rate limiting, patch SLAs, incident response drills.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Learn`}),`: feed incidents and findings back into training and guardrails.`]}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`The OWASP Top 10 is the `,t.jsx(n.strong,{children:`shared map of the most common web risks`}),`. Know the 2021 list, lead with `,t.jsx(n.strong,{children:`broken access control`}),` (object-level, server-side, deny by default), know the fixes for `,t.jsx(n.strong,{children:`injection`}),`, `,t.jsx(n.strong,{children:`SSRF`}),`, `,t.jsx(n.strong,{children:`crypto`}),` and `,t.jsx(n.strong,{children:`components`}),`, and remember that several categories are `,t.jsx(n.strong,{children:`design and pipeline problems`}),`. Use it to prioritize, then rely on ASVS, threat modeling and automation for real coverage.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};