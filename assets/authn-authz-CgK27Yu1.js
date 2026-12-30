import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Authentication vs Authorization`,summary:`Authentication proves who you are; authorization decides what you are allowed to do. Always in that order.`,level:`Core`,tags:[`AuthN`,`AuthZ`,`OAuth 2.0`,`OIDC`,`JWT`,`RBAC`,`ABAC`,`MFA`,`SSO`,`IAM`],order:1};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Authentication (AuthN)`}),` answers "who are you?" by verifying identity with passwords, MFA, tokens or certificates. `,t.jsx(n.strong,{children:`Authorization (AuthZ)`}),` answers "what can you do?" by checking permissions with models like RBAC or ABAC. Authentication always comes first: you cannot decide what someone may do until you know who they are.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authentication (AuthN)`}),`: the process of `,t.jsx(n.strong,{children:`verifying the identity`}),` of a user, device or service. Output: a trusted identity (for example user ID 42, plus how they proved it).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authorization (AuthZ)`}),`: the process of `,t.jsx(n.strong,{children:`deciding whether that identity may perform an action`}),` on a resource. Output: allow or deny.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% AuthN establishes identity; AuthZ uses it to decide access
flowchart LR
  R([Request]) --> AN{"AuthN: who are you?"}
  AN -->|"invalid credentials"| E401["401 Unauthorized"]
  AN -->|"identity verified"| AZ{"AuthZ: may you do this?"}
  AZ -->|"no permission"| E403["403 Forbidden"]
  AZ -->|allowed| OK[Resource]
`})}),`
`,t.jsxs(n.p,{children:[`Note the HTTP codes: `,t.jsx(n.code,{children:`401 Unauthorized`}),` really means `,t.jsx(n.strong,{children:`unauthenticated`}),`, `,t.jsx(n.code,{children:`403 Forbidden`}),` means `,t.jsx(n.strong,{children:`authenticated but not authorized`}),`.`]}),`
`,t.jsx(n.h2,{id:`side-by-side-comparison`,children:`Side-by-side comparison`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Authentication (AuthN)`}),t.jsx(n.th,{children:`Authorization (AuthZ)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Meaning`}),t.jsx(n.td,{children:`Verifying identity`}),t.jsx(n.td,{children:`Granting or denying permissions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Question`}),t.jsx(n.td,{children:`Who are you?`}),t.jsx(n.td,{children:`What can you do?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Order`}),t.jsx(n.td,{children:`Comes first`}),t.jsx(n.td,{children:`Comes after authentication`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data used`}),t.jsx(n.td,{children:`Credentials: password, OTP, biometrics, certificate, token`}),t.jsx(n.td,{children:`Policies, roles, attributes, access control lists`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Visible to user`}),t.jsx(n.td,{children:`Yes: login screen, MFA prompt`}),t.jsx(n.td,{children:`Mostly invisible: you just see allowed or denied`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Changeable by user`}),t.jsx(n.td,{children:`User can change password`}),t.jsx(n.td,{children:`Only admins or owners change permissions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Example`}),t.jsx(n.td,{children:`Showing your ID at the airport`}),t.jsx(n.td,{children:`Being allowed into the VIP lounge`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical protocols`}),t.jsx(n.td,{children:`OIDC, SAML, WebAuthn`}),t.jsx(n.td,{children:`OAuth 2.0 scopes, RBAC, ABAC, policy engines`})]})]})]}),`
`,t.jsx(n.h2,{id:`authentication-methods`,children:`Authentication methods`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Password-based`}),`: something you know. Store only salted, slow hashes (bcrypt, scrypt, Argon2). Weak alone: phishing, reuse, credential stuffing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-factor (MFA)`}),`: combine factors from different categories:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`know`}),`: password, PIN`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`have`}),`: phone (TOTP app, push), hardware key`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`are`}),`: fingerprint, face`]}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token-based`}),`: after login the client holds a token (for example a `,t.jsx(n.strong,{children:`JWT`}),` or an opaque session ID) and sends it on each request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Certificate-based`}),`: the client proves identity with a private key and X.509 certificate, as in `,t.jsx(n.strong,{children:`mTLS`}),` between services or smart cards.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Federated / SSO`}),`: an external identity provider authenticates the user and the app trusts it: `,t.jsx(n.strong,{children:`OAuth 2.0`}),` (delegated access), `,t.jsx(n.strong,{children:`OpenID Connect (OIDC)`}),` (identity layer on OAuth 2.0), `,t.jsx(n.strong,{children:`SAML`}),` (XML-based, common in enterprises).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Passkeys / WebAuthn`}),`: public-key credentials bound to a device and the site's origin, so they are phishing-resistant.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`sessions-vs-tokens`,children:`Sessions vs tokens`}),`
`,t.jsx(i,{items:[{title:`Server-side session (opaque token)`,tagline:`Random ID; state lives on the server`,points:[`Cookie holds a random session ID, server looks it up (Redis, DB)`,`Instant revocation: delete the session`,`Every request needs a lookup in a shared store`,`Small, reveals nothing if leaked beyond being usable`]},{title:`JWT (self-contained token)`,tagline:`Signed claims; state lives in the token`,points:[`Any service can verify it locally with the public key`,`No lookup per request, scales well across microservices`,`Hard to revoke before expiry: keep lifetimes short, use refresh tokens`,`Larger, and claims are readable (signed, not encrypted)`]}]}),`
`,t.jsx(n.h3,{id:`jwt-structure`,children:`JWT structure`}),`
`,t.jsxs(n.p,{children:[`A JWT is three Base64URL-encoded parts joined by dots: `,t.jsx(n.code,{children:`header.payload.signature`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`// Header
{ "alg": "RS256", "typ": "JWT", "kid": "2026-key-1" }

// Payload (claims)
{
  "iss": "https://auth.example.com",
  "sub": "user-42",
  "aud": "orders-api",
  "exp": 1798675200,
  "iat": 1798674300,
  "scope": "orders:read orders:write",
  "roles": ["customer"]
}

// Signature
RS256( base64url(header) + "." + base64url(payload), private_key )
`})}),`
`,t.jsxs(n.p,{children:[`Verifiers must check the `,t.jsx(n.strong,{children:`signature`}),` (with the issuer's public key from its JWKS endpoint), `,t.jsx(n.code,{children:`exp`}),`, `,t.jsx(n.code,{children:`iss`}),` and `,t.jsx(n.code,{children:`aud`}),`, and must reject `,t.jsx(n.code,{children:`alg: none`}),` or unexpected algorithms. The payload is only encoded, not encrypted, so never put secrets in it.`]}),`
`,t.jsx(n.h2,{id:`authorization-models`,children:`Authorization models`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`How decisions are made`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RBAC (role-based)`}),t.jsx(n.td,{children:`Users get roles, roles get permissions`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`admin`}),` can delete users, `,t.jsx(n.code,{children:`viewer`}),` can only read`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ABAC (attribute-based)`}),t.jsx(n.td,{children:`Rules over attributes of user, resource, action and environment`}),t.jsxs(n.td,{children:[`Allow if `,t.jsx(n.code,{children:`role = manager`}),` AND `,t.jsx(n.code,{children:`location = office`}),` AND during work hours`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PBAC (policy-based)`}),t.jsx(n.td,{children:`Central, declarative policies evaluated by an engine`}),t.jsx(n.td,{children:`AWS IAM JSON policies, OPA/Rego, Cedar`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ReBAC (relationship-based)`}),t.jsx(n.td,{children:`Access follows relationships in a graph`}),t.jsx(n.td,{children:`You can edit a doc if you are in a group that owns its folder (Google Drive)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DAC (discretionary)`}),t.jsx(n.td,{children:`The resource owner decides who gets access`}),t.jsxs(n.td,{children:[`Linux file permissions: owner sets `,t.jsx(n.code,{children:`chmod 640`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MAC (mandatory)`}),t.jsx(n.td,{children:`A central authority assigns labels; users cannot override`}),t.jsx(n.td,{children:`Military clearance: Secret clearance cannot read Top Secret files; SELinux`})]})]})]}),`
`,t.jsxs(n.p,{children:[`RBAC is easy to understand but suffers `,t.jsx(n.strong,{children:`role explosion`}),` when rules depend on context. ABAC and ReBAC handle fine-grained and contextual rules at the cost of more complexity.`]}),`
`,t.jsx(n.h2,{id:`oauth-20-and-oidc`,children:`OAuth 2.0 and OIDC`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`OAuth 2.0`}),` is an `,t.jsx(n.strong,{children:`authorization`}),` framework: it lets an app obtain an `,t.jsx(n.strong,{children:`access token`}),` to call an API on a user's behalf, with limited `,t.jsx(n.strong,{children:`scopes`}),`, without seeing the user's password. `,t.jsx(n.strong,{children:`OpenID Connect`}),` adds `,t.jsx(n.strong,{children:`authentication`}),` on top: an `,t.jsx(n.strong,{children:`ID token`}),` (a JWT) that tells the app who the user is.`]}),`
`,t.jsx(n.h3,{id:`authorization-code-flow-with-pkce`,children:`Authorization code flow with PKCE`}),`
`,t.jsx(n.p,{children:`The recommended flow for web, mobile and single-page apps:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as User
  participant A as App (client)
  participant AS as Authorization server
  participant API as Resource server (API)
  Note over A: Create code_verifier, code_challenge = SHA256(verifier)
  A->>AS: Redirect to /authorize?client_id, scope, code_challenge
  U->>AS: Log in + MFA + consent
  AS-->>A: Redirect back with authorization code
  A->>AS: POST /token with code + code_verifier
  Note over AS: Check SHA256(verifier) matches challenge
  AS-->>A: Access token (+ ID token, refresh token)
  A->>API: GET /orders, Authorization: Bearer access_token
  API-->>A: 200 data (if token valid and scope allows)
`})}),`
`,t.jsxs(n.p,{children:[`PKCE (Proof Key for Code Exchange) means a stolen authorization code is useless without the original `,t.jsx(n.code,{children:`code_verifier`}),`, which never left the app.`]}),`
`,t.jsx(n.p,{children:`Step through the full flow below, from the first redirect to the RBAC check inside the API:`}),`
`,t.jsx(c,{title:`OAuth 2.0 authorization code + PKCE, then an API call`,height:320,nodes:[{id:`browser`,label:`Browser`,sub:`user Asha`,x:10,y:50,kind:`client`},{id:`app`,label:`Web app`,sub:`OAuth client`,x:36,y:50,kind:`service`},{id:`as`,label:`Authorization server`,sub:`Keycloak / Okta`,x:64,y:16,kind:`external`},{id:`api`,label:`Orders API`,sub:`resource server`,x:64,y:84,kind:`service`}],steps:[{from:`app`,to:`browser`,label:`302 /authorize?code_challenge=…`,detail:"The user clicks Log in. The app creates a random `code_verifier`, keeps it, and sends only `code_challenge = BASE64URL(SHA256(verifier))` plus `state` in the redirect."},{from:`browser`,to:`as`,label:`GET /authorize + login, MFA`,detail:`The browser lands on the authorization server. The user signs in with password and MFA (or a passkey) and approves the requested scopes. The app never sees the password.`},{from:`as`,to:`browser`,label:`302 /callback?code=…&state=…`,detail:`The server stores the challenge with a one-time, short-lived authorization code and redirects back to the registered redirect URI.`},{from:`browser`,to:`app`,label:`GET /callback?code=…&state=…`,detail:"The app checks that `state` matches what it sent, which blocks CSRF on the login flow."},{from:`app`,to:`as`,label:`POST /token code + code_verifier`,detail:`Back-channel call. The server hashes the verifier and compares it to the stored challenge. A thief holding only the code fails here.`},{from:`as`,to:`app`,label:`access_token (JWT) + id_token`,tone:`ok`,detail:`The app receives a short-lived access token, an ID token describing the user, and usually a refresh token.`},{from:`app`,to:`api`,label:`GET /orders · Bearer eyJhbGci…`,detail:"The app calls the API with the access token in the `Authorization` header."},{from:`api`,to:`api`,label:`verify sig (JWKS), iss, aud, exp`,detail:`The API checks the signature with the authorization server’s cached public keys (JWKS), then issuer, audience and expiry. This is authentication of the request.`},{from:`api`,to:`api`,label:`RBAC: role viewer → orders:read`,detail:`Now authorization: the token’s roles or scopes are mapped to permissions. Viewer may read orders, so the request is allowed.`},{from:`api`,to:`app`,label:`200 OK [orders]`,tone:`ok`,detail:"Data returns. Had the role lacked the permission, the API would answer `403 Forbidden`; an invalid token would get `401`."}]}),`
`,t.jsx(n.h2,{id:`authentication-and-authorization-in-microservices`,children:`Authentication and authorization in microservices`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Coarse checks at the gateway, fine-grained checks in each service
flowchart LR
  C([Client]) -->|"1 · log in"| IDP[("Identity provider · Keycloak / Cognito / Auth0")]
  IDP -->|"2 · JWT"| C
  C -->|"3 · request + JWT"| GW{{API gateway}}
  GW -->|"validate signature, exp, aud, scope"| GW
  GW -->|"4 · claims forwarded"| OS[Order service]
  OS -->|"5 · can user-42 view order 99?"| PDP[("Policy engine · OPA / Cedar / OpenFGA")]
  OS -->|"6 · mTLS"| PS[Payment service]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Central identity provider`}),` issues tokens; services never handle passwords.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateway`}),` authenticates every request and does coarse authorization (valid token, required scope for the route).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Services`}),` do fine-grained authorization (does this user own this order?), locally or through a policy engine.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service-to-service`}),` calls use mTLS and workload identity, and propagate the user context when needed.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Clear separation: identity verified once, permissions checked everywhere`,`Centralized IdP gives SSO, MFA and audit in one place`,`Token-based auth scales across stateless microservices`,`Fine-grained AuthZ models (ABAC, ReBAC) enforce least privilege`,`Standard protocols (OIDC, OAuth 2.0, SAML) integrate with third parties`],cons:[`Complex to get right: token validation, key rotation, revocation`,`Central IdP is a critical dependency and high-value target`,`JWT revocation is hard before expiry`,`RBAC role explosion; ABAC and ReBAC policies are harder to audit`,`MFA and strict policies add user friction`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Enforce `,t.jsx(n.strong,{children:`MFA`}),`, prefer phishing-resistant factors (passkeys, security keys) for admins.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`OAuth 2.0 + OIDC`}),` with the authorization code flow and `,t.jsx(n.strong,{children:`PKCE`}),`; do not build your own protocol.`]}),`
`,t.jsxs(n.li,{children:[`Apply `,t.jsx(n.strong,{children:`least privilege`}),`: minimal scopes and roles, time-bound elevated access.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`access tokens short-lived`}),`, `,t.jsx(n.strong,{children:`rotate refresh tokens`}),`, and rotate signing keys (publish via JWKS with `,t.jsx(n.code,{children:`kid`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Centralize identity`}),` (one IdP) but `,t.jsx(n.strong,{children:`decentralize enforcement`}),` (every service checks AuthZ, default deny).`]}),`
`,t.jsxs(n.li,{children:[`Store tokens safely: `,t.jsx(n.code,{children:`HttpOnly`}),`, `,t.jsx(n.code,{children:`Secure`}),`, `,t.jsx(n.code,{children:`SameSite`}),` cookies in browsers rather than local storage.`]}),`
`,t.jsx(n.li,{children:`Log and audit authentication events and authorization denials.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),`: you log in (AuthN, with your email and password or a passkey); your subscription plan then decides what you may do (AuthZ): number of simultaneous streams, HD or 4K, number of profiles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS IAM`}),`: users, roles and services authenticate with credentials or temporary STS tokens; JSON IAM policies decide which actions on which resources are allowed, with explicit deny overriding allow.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub`}),`: login with password plus 2FA or a passkey (AuthN); repository and organization permissions such as read, triage, write, maintain and admin (AuthZ). Fine-grained personal access tokens scope automation to specific repos.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Passkeys go mainstream`}),`: built on WebAuthn/FIDO2, passkeys are supported by Apple, Google and Microsoft platforms and by sites like Google, GitHub, Amazon and PayPal. They are phishing-resistant because the credential is bound to the site's origin.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OAuth 2.1 consolidation`}),`: the OAuth 2.1 draft folds a decade of best practice into one spec: PKCE required for the authorization code flow, the implicit and password grants removed, exact redirect URI matching. RFC 9700 (OAuth 2.0 Security Best Current Practice, 2025) gives the same guidance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Relationship-based access control`}),`: inspired by Google's Zanzibar paper (which powers Drive, YouTube and other Google services), open source systems such as `,t.jsx(n.strong,{children:`OpenFGA`}),` and `,t.jsx(n.strong,{children:`SpiceDB`}),` model permissions as relationships for fine-grained, scalable checks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy as code`}),`: `,t.jsx(n.strong,{children:`OPA`}),` with the Rego language (CNCF graduated) and `,t.jsx(n.strong,{children:`AWS Cedar`}),` (open source, used by Amazon Verified Permissions) separate authorization logic from application code so it can be tested and audited.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workload identity`}),`: `,t.jsx(n.strong,{children:`SPIFFE/SPIRE`}),` (CNCF graduated) issue short-lived cryptographic identities to services, replacing long-lived shared secrets; cloud providers offer similar workload identity federation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authorization for AI agents`}),`: the Model Context Protocol (MCP) authorization spec builds on OAuth 2.1, so agents get scoped, user-consented tokens to call tools instead of holding raw API keys. Delegated, least-privilege access for agents is an active area of standards work.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`At the `,t.jsx(n.strong,{children:`airport`}),`, the `,t.jsx(n.strong,{children:`passport check`}),` is authentication: it proves you are who you say you are. The `,t.jsx(n.strong,{children:`boarding pass`}),` is authorization: it decides which flight, which seat and whether you can enter the business lounge. A valid passport does not get you onto any plane you like, and a boarding pass without a matching passport gets you nowhere.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is the difference between authentication and authorization?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Authentication`}),` verifies `,t.jsx(n.strong,{children:`identity`}),` (who are you?) using credentials such as passwords, MFA, certificates or tokens. `,t.jsx(n.strong,{children:`Authorization`}),` decides `,t.jsx(n.strong,{children:`permissions`}),` (what can you do?) using roles, attributes or policies. Authentication comes first; authorization uses its result. In HTTP, failure of the first is `,t.jsx(n.code,{children:`401`}),`, failure of the second is `,t.jsx(n.code,{children:`403`}),`.`]})}),`
`,t.jsx(s,{q:`Give a real-life analogy for authentication vs authorization.`,children:t.jsxs(n.p,{children:[`At an airport, showing your `,t.jsx(n.strong,{children:`passport or ID`}),` is authentication: it proves who you are. Your `,t.jsx(n.strong,{children:`boarding pass`}),` or `,t.jsx(n.strong,{children:`lounge access`}),` is authorization: it determines which flight you may board and whether you can enter the VIP lounge. Similarly, a hotel key card: checking in at the desk with ID is AuthN, the card opening only your room and the gym is AuthZ.`]})}),`
`,t.jsxs(s,{q:`What are common authentication and authorization methods?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Authentication`}),`: passwords, MFA (know / have / are), token-based (JWT, opaque session tokens), certificate-based (mTLS), federated SSO (OIDC, SAML), passkeys/WebAuthn.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Authorization`}),`: RBAC (roles), ABAC (attributes such as role, location, time), PBAC (central policies like AWS IAM, OPA, Cedar), ReBAC (relationships, Zanzibar-style), DAC (owner decides, Linux file permissions), MAC (central labels, military clearance).`]})]}),`
`,t.jsxs(s,{q:`How does OAuth 2.0 fit into authentication and authorization?`,children:[t.jsxs(n.p,{children:[`OAuth 2.0 is an `,t.jsx(n.strong,{children:`authorization`}),` framework: it lets a client app obtain an access token with limited `,t.jsx(n.strong,{children:`scopes`}),` to call an API on a user's behalf, without receiving the user's password. By itself it does not tell the app `,t.jsx(n.strong,{children:`who`}),` the user is.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`OpenID Connect`}),` adds `,t.jsx(n.strong,{children:`authentication`}),` on top of OAuth 2.0: an `,t.jsx(n.strong,{children:`ID token`}),` (JWT) with the user's identity, plus a standard userinfo endpoint. So: OIDC for login, OAuth 2.0 access tokens for API access. The recommended flow for both is authorization code with PKCE.`]})]}),`
`,t.jsx(s,{q:`How would you design authentication and authorization in a microservices system?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Central identity provider`}),` (Keycloak, Amazon Cognito, Auth0, Okta) handles login, MFA, SSO and issues tokens via OIDC/OAuth 2.0.`]}),`
`,t.jsxs(n.li,{children:[`Clients send a short-lived `,t.jsx(n.strong,{children:`JWT access token`}),` on each request; refresh tokens rotate.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`API gateway`}),` validates the token (signature via JWKS, `,t.jsx(n.code,{children:`exp`}),`, `,t.jsx(n.code,{children:`iss`}),`, `,t.jsx(n.code,{children:`aud`}),`) and checks coarse scopes per route.`]}),`
`,t.jsx(n.li,{children:`The gateway forwards verified claims (or a signed internal token) to services.`}),`
`,t.jsxs(n.li,{children:[`Each `,t.jsx(n.strong,{children:`service`}),` enforces fine-grained authorization with `,t.jsx(n.strong,{children:`RBAC/ABAC`}),` rules, ideally through a shared policy engine (OPA, Cedar, OpenFGA) so policies are consistent and auditable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service-to-service`}),` traffic uses `,t.jsx(n.strong,{children:`mTLS`}),` with workload identities (SPIFFE, service mesh), and default deny.`]}),`
`,t.jsx(n.li,{children:`Audit logs for logins and denials; key rotation and short token lifetimes to limit damage from leaks.`}),`
`]})}),`
`,t.jsxs(s,{q:`JWT vs server-side sessions: which would you choose?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Sessions`}),` (opaque ID in a cookie, state in Redis) are simple, small and instantly revocable, but every request needs a store lookup. `,t.jsx(n.strong,{children:`JWTs`}),` are verified locally by any service with a public key, which suits distributed microservices, but are hard to revoke before expiry and expose their claims.`]}),t.jsx(n.p,{children:`A common hybrid: browser to backend uses a session cookie (or a BFF holds the tokens), while internal and API calls use short-lived JWT access tokens with refresh token rotation, plus a deny list for emergencies.`})]}),`
`,t.jsxs(s,{q:`RBAC vs ABAC: when would you use each?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`RBAC`}),` assigns permissions to roles and roles to users. It is simple and easy to audit; use it when access depends mainly on job function (admin, editor, viewer).`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`ABAC`}),` evaluates rules over attributes of user, resource, action and environment, for example allow if `,t.jsx(n.code,{children:`role = manager`}),` AND `,t.jsx(n.code,{children:`department = resource.department`}),` AND request comes from the office network. Use it when rules depend on context or ownership and RBAC would need hundreds of roles. Many systems combine them: roles as one attribute inside ABAC policies.`]})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`AuthN = `,t.jsx(n.strong,{children:`who are you`}),`, AuthZ = `,t.jsx(n.strong,{children:`what can you do`}),`, always in that order. In interviews mention MFA and OIDC for login, OAuth 2.0 scopes and authorization code + PKCE, JWT vs sessions trade-offs, RBAC vs ABAC, validating tokens at the gateway while enforcing fine-grained rules in services, and least privilege.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};