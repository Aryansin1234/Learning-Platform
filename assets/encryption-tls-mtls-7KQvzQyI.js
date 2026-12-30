import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Encryption, TLS & mTLS`,summary:`How data stays secret and tamper-proof at rest and in transit: keys, envelope encryption, TLS 1.3, certificates and mutual TLS.`,level:`Core`,tags:[`encryption`,`TLS 1.3`,`mTLS`,`KMS`,`envelope encryption`,`certificates`,`ACME`,`PKI`,`post-quantum`],order:2};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Encrypt data `,t.jsx(n.strong,{children:`in transit`}),` with TLS (1.3 where possible) and `,t.jsx(n.strong,{children:`at rest`}),` with keys held in a KMS, usually through `,t.jsx(n.strong,{children:`envelope encryption`}),`. Certificates prove who a server is; `,t.jsx(n.strong,{children:`mTLS`}),` makes both sides prove it, which is the standard for service-to-service traffic. The hard part is not the algorithm but `,t.jsx(n.strong,{children:`key and certificate management`}),`: issuing, rotating and revoking without outages.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Encryption`}),` turns readable data (plaintext) into unreadable data (ciphertext) using a key. Only someone with the right key can reverse it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS (Transport Layer Security)`}),` is the protocol that encrypts and authenticates a connection. HTTPS is HTTP over TLS.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`mTLS (mutual TLS)`}),` is TLS where the client also presents a certificate, so both ends are authenticated.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Three properties you want from cryptography:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Confidentiality`}),`: nobody else can read it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integrity`}),`: nobody can change it without detection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authenticity`}),`: you know who sent it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`building-blocks`,children:`Building blocks`}),`
`,t.jsx(n.h3,{id:`symmetric-vs-asymmetric`,children:`Symmetric vs asymmetric`}),`
`,t.jsx(i,{items:[{title:`Symmetric`,tagline:`One shared secret key encrypts and decrypts`,points:[`Very fast, hardware accelerated (AES-NI)`,`Used for bulk data: files, disks, TLS records`,`Problem: how do both sides get the key safely?`,`Examples: AES-256-GCM, ChaCha20-Poly1305`]},{title:`Asymmetric`,tagline:`Public key + private key pair`,points:[`Anyone can encrypt or verify with the public key`,`Only the private key holder can decrypt or sign`,`Hundreds to thousands of times slower than AES`,`Examples: RSA, ECDSA, Ed25519, X25519 (key exchange)`]}]}),`
`,t.jsxs(n.p,{children:[`Real systems combine them: asymmetric crypto `,t.jsx(n.strong,{children:`agrees on or protects a key`}),`, then symmetric crypto `,t.jsx(n.strong,{children:`encrypts the data`}),`. TLS and envelope encryption both follow this pattern.`]}),`
`,t.jsx(n.h3,{id:`hashing-vs-encryption-vs-signing`,children:`Hashing vs encryption vs signing`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Hashing`}),t.jsx(n.th,{children:`Encryption`}),t.jsx(n.th,{children:`Digital signature`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Reversible?`}),t.jsx(n.td,{children:`No, one-way`}),t.jsx(n.td,{children:`Yes, with the key`}),t.jsx(n.td,{children:`Not about secrecy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Key needed`}),t.jsx(n.td,{children:`None (or a secret key for HMAC)`}),t.jsx(n.td,{children:`Symmetric or public/private`}),t.jsx(n.td,{children:`Private key signs, public key verifies`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gives you`}),t.jsx(n.td,{children:`Integrity fingerprint`}),t.jsx(n.td,{children:`Confidentiality`}),t.jsx(n.td,{children:`Integrity + authenticity + non-repudiation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`SHA-256, HMAC-SHA256`}),t.jsx(n.td,{children:`AES-GCM, RSA-OAEP`}),t.jsx(n.td,{children:`ECDSA, Ed25519, RSA-PSS`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical use`}),t.jsx(n.td,{children:`File checksums, HMAC on webhooks`}),t.jsx(n.td,{children:`Data at rest, TLS records`}),t.jsx(n.td,{children:`JWTs, certificates, software releases`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Passwords are a special case`}),`: store them with a slow, salted password hash such as `,t.jsx(n.strong,{children:`Argon2id`}),`, `,t.jsx(n.strong,{children:`scrypt`}),` or `,t.jsx(n.strong,{children:`bcrypt`}),`, never with plain SHA-256 and never with reversible encryption.`]}),`
`,t.jsx(n.h2,{id:`encryption-at-rest`,children:`Encryption at rest`}),`
`,t.jsx(n.p,{children:`Data at rest lives on disks, databases, object stores and backups. Layers, from coarse to fine:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disk / volume encryption`}),` (EBS, LUKS, BitLocker): protects against stolen drives. Transparent to the app.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Database or storage encryption`}),` (TDE, S3 SSE-KMS): the service encrypts on write with a KMS key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Application-level (field-level) encryption`}),`: the app encrypts sensitive fields (card numbers, national IDs) before they reach the database. Even a DBA or a SQL injection sees ciphertext.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`envelope-encryption`,children:`Envelope encryption`}),`
`,t.jsxs(n.p,{children:[`Encrypting every record directly with a KMS master key does not scale: KMS calls are slow, rate limited, and the master key would see huge volumes. `,t.jsx(n.strong,{children:`Envelope encryption`}),` solves this:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`KMS key`}),` (key encryption key, KEK) never leaves the KMS, which is usually backed by an HSM.`]}),`
`,t.jsxs(n.li,{children:[`For each object or batch, the app asks KMS for a fresh `,t.jsx(n.strong,{children:`data key`}),` (data encryption key, DEK).`]}),`
`,t.jsxs(n.li,{children:[`The app encrypts the data locally with the DEK, then stores the `,t.jsx(n.strong,{children:`encrypted DEK next to the ciphertext`}),` and throws away the plaintext DEK.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The KEK wraps the DEK; the DEK encrypts the data
flowchart LR
  KEK["KMS key (KEK) · never leaves HSM"] -->|"wraps"| DEK["Data key (DEK) · AES-256"]
  DEK -->|"encrypts"| DATA["Customer record"]
  subgraph Stored ["Stored together in DB / S3"]
    CT["Ciphertext"]
    EDEK["Encrypted DEK"]
  end
  DATA --> CT
  DEK -.->|"encrypted copy"| EDEK
`})}),`
`,t.jsx(c,{title:`Envelope encryption with AWS KMS: write then read`,height:320,nodes:[{id:`app`,label:`Orders service`,sub:`AWS Encryption SDK`,x:14,y:50,kind:`service`},{id:`kms`,label:`AWS KMS`,sub:`alias/orders-pii`,x:62,y:16,kind:`external`},{id:`db`,label:`PostgreSQL`,sub:`orders table`,x:62,y:84,kind:`db`}],steps:[{from:`app`,to:`kms`,label:`GenerateDataKey AES_256`,detail:`The service asks KMS for a new data key under the KMS key alias. IAM checks the service role is allowed to use that key.`},{from:`kms`,to:`app`,label:`Plaintext + CiphertextBlob`,tone:`ok`,detail:`KMS returns the same data key twice: once in plaintext and once encrypted (wrapped) by the KMS key. The call is logged in CloudTrail.`},{from:`app`,to:`app`,label:`AES-256-GCM encrypt, wipe key`,detail:`The record is encrypted locally with the plaintext data key and a random nonce. The plaintext key is then cleared from memory.`},{from:`app`,to:`db`,label:`INSERT ciphertext, encrypted_dek`,detail:`Ciphertext and the wrapped data key are stored side by side. A database dump alone is useless without KMS access.`},{from:`app`,to:`db`,label:`SELECT … WHERE id = 42`,detail:`Later, a read request needs the record back.`},{from:`db`,to:`app`,label:`ciphertext + encrypted_dek`,detail:`The database returns both blobs. It never had a usable key.`},{from:`app`,to:`kms`,label:`Decrypt(CiphertextBlob)`,detail:`Only the small wrapped key goes to KMS, never the data. KMS checks IAM and the key policy again, so access can be revoked centrally.`},{from:`kms`,to:`app`,label:`Plaintext data key`,tone:`ok`,detail:`KMS unwraps the data key with the KMS key inside its HSM and returns it.`},{from:`app`,to:`app`,label:`AES-GCM decrypt + verify tag`,tone:`ok`,detail:`The app decrypts locally. The GCM tag check fails loudly if the ciphertext was tampered with. Caching data keys briefly cuts KMS calls.`}]}),`
`,t.jsxs(n.p,{children:[`Benefits: only small keys travel to KMS, `,t.jsx(n.strong,{children:`rotating the KMS key`}),` does not require re-encrypting all data (old key versions still decrypt), and `,t.jsx(n.strong,{children:`disabling a key`}),` instantly cuts off access to everything it protects.`]}),`
`,t.jsx(n.h2,{id:`encryption-in-transit-tls-13`,children:`Encryption in transit: TLS 1.3`}),`
`,t.jsxs(n.p,{children:[`TLS 1.3 (RFC 8446, 2018) removed old ciphers and static RSA key exchange, made `,t.jsx(n.strong,{children:`forward secrecy`}),` mandatory and cut the full handshake to `,t.jsx(n.strong,{children:`one round trip`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant S as Server
  C->>S: ClientHello (versions, cipher suites, key_share X25519, SNI)
  Note over S: Pick cipher, compute shared secret (ECDHE)
  S->>C: ServerHello (key_share)
  Note over C,S: Everything below is encrypted
  S->>C: EncryptedExtensions, Certificate, CertificateVerify, Finished
  Note over C: Validate chain to trusted root, check hostname, verify signature
  C->>S: Finished
  C->>S: HTTP request (application data)
`})}),`
`,t.jsx(n.p,{children:`Key points:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ephemeral key exchange (ECDHE)`}),`: each connection gets fresh keys, so stealing the server's private key later does not decrypt recorded traffic (forward secrecy).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Certificate + CertificateVerify`}),`: the server signs the handshake with its private key, proving it owns the certificate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Session resumption`}),` with pre-shared keys makes repeat connections cheaper. `,t.jsx(n.strong,{children:`0-RTT`}),` early data saves another round trip but can be `,t.jsx(n.strong,{children:`replayed`}),`, so only use it for idempotent requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS 1.0 and 1.1 are deprecated`}),` (RFC 8996). Support 1.2 with modern AEAD suites only where clients need it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`certificates-chains-and-cas`,children:`Certificates, chains and CAs`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`certificate (X.509)`}),` binds a public key to a name (like `,t.jsx(n.code,{children:`api.example.com`}),`) and is signed by a `,t.jsx(n.strong,{children:`certificate authority (CA)`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Clients trust the root; the server sends leaf + intermediate
flowchart TB
  ROOT["Root CA · in OS / browser trust store, kept offline"] -->|"signs"| INT["Intermediate CA · online, issues certs"]
  INT -->|"signs"| LEAF["Leaf cert · api.example.com, valid 90 days"]
  LEAF -.->|"presented in handshake with intermediate"| CL([Client])
  CL -.->|"verifies chain up to"| ROOT
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The server sends its `,t.jsx(n.strong,{children:`leaf`}),` and the `,t.jsx(n.strong,{children:`intermediate`}),`; the client already has the `,t.jsx(n.strong,{children:`root`}),`. A missing intermediate is a classic "works in Chrome, fails in curl" bug.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validation`}),`: signatures up the chain, validity dates, hostname in the Subject Alternative Name, and revocation status (CRLs or OCSP).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Certificate Transparency (CT)`}),`: public CAs log every certificate in public append-only logs, so mis-issued certificates for your domain can be spotted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Private CAs`}),` (AWS Private CA, HashiCorp Vault PKI, step-ca, cert-manager CA issuers) issue internal certificates for service-to-service traffic.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`acme-and-lets-encrypt`,children:`ACME and Let's Encrypt`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`ACME`}),` (RFC 8555) automates certificate issuance: a client (certbot, cert-manager, Caddy) proves control of a domain with an `,t.jsx(n.strong,{children:`HTTP-01`}),` challenge (serve a token at `,t.jsx(n.code,{children:`/.well-known/acme-challenge/`}),`), a `,t.jsx(n.strong,{children:`DNS-01`}),` challenge (publish a TXT record, needed for wildcards) or `,t.jsx(n.strong,{children:`TLS-ALPN-01`}),`, then receives a certificate. `,t.jsx(n.strong,{children:`Let's Encrypt`}),` made free, automated, 90-day certificates the norm.`]}),`
`,t.jsx(n.h3,{id:`certificate-rotation`,children:`Certificate rotation`}),`
`,t.jsx(n.p,{children:`Expired certificates are one of the most common causes of self-inflicted outages. Rules:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automate renewal`}),` well before expiry (for 90-day certs, renew around day 60).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reload without restarts`}),`: proxies like Envoy and Nginx can hot-reload certificates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor expiry`}),` of every certificate you depend on, including partner and internal ones.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`short-lived certificates`}),` (hours to days for internal mTLS) so revocation matters less.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`mtls-for-service-to-service-traffic`,children:`mTLS for service-to-service traffic`}),`
`,t.jsxs(n.p,{children:[`In normal TLS only the server proves its identity. In `,t.jsx(n.strong,{children:`mTLS`}),` the server also sends a `,t.jsx(n.code,{children:`CertificateRequest`}),`, and the client replies with its own certificate and a `,t.jsx(n.code,{children:`CertificateVerify`}),` signature.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant A as orders (Envoy sidecar)
  participant B as payments (Envoy sidecar)
  A->>B: ClientHello
  B->>A: ServerHello, CertificateRequest, Certificate (spiffe://prod/payments)
  A->>B: Certificate (spiffe://prod/orders), CertificateVerify, Finished
  Note over B: Verify client chain against mesh CA, then authorize orders to call POST /charge
  B-->>A: Encrypted application data
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Identity`}),` comes from the certificate, often a SPIFFE ID in the SAN, not from IP addresses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service meshes`}),` (Istio, Linkerd, Cilium) issue and rotate these certificates automatically, often every 24 hours or less, and enforce mTLS without code changes.`]}),`
`,t.jsxs(n.li,{children:[`mTLS `,t.jsx(n.strong,{children:`authenticates`}),` the caller; you still need `,t.jsx(n.strong,{children:`authorization`}),` policy (orders may call payments, the reporting job may not).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`certificate-pinning`,children:`Certificate pinning`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Pinning`}),` means the client only accepts a specific certificate or public key, not any certificate signed by a trusted CA. It defends against rogue or compromised CAs but makes rotation risky: if you rotate to an unpinned key, every pinned client breaks. Browsers dropped HTTP Public Key Pinning (HPKP) for that reason. Today pinning is mostly used in `,t.jsx(n.strong,{children:`mobile apps`}),` and `,t.jsx(n.strong,{children:`internal clients`}),`, ideally pinning to a CA or backup keys rather than a single leaf.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Confidentiality and integrity even if network or disks are compromised`,`TLS 1.3 is fast: 1-RTT handshake, AES-GCM is nearly free on modern CPUs`,`Envelope encryption gives central key control, audit and instant revocation`,`mTLS gives strong workload identity without shared passwords`,`Required by almost every compliance regime (PCI DSS, HIPAA, SOC 2)`],cons:[`Key and certificate lifecycle is operationally hard; expiry causes outages`,`Losing a key means losing the data, so backups of keys matter`,`TLS termination points see plaintext and must be trusted`,`Field-level encryption breaks database search, sorting and indexing`,`mTLS everywhere needs a CA, automation and good debugging tools`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`TLS 1.3`}),` (or 1.2 with AEAD suites) everywhere, including inside the VPC. Add `,t.jsx(n.strong,{children:`HSTS`}),` on public sites.`]}),`
`,t.jsxs(n.li,{children:[`Never write your own crypto. Use vetted libraries (libsodium, Tink, AWS Encryption SDK, Go crypto) and AEAD modes such as `,t.jsx(n.strong,{children:`AES-GCM`}),` or `,t.jsx(n.strong,{children:`ChaCha20-Poly1305`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Keep master keys in a `,t.jsx(n.strong,{children:`KMS or HSM`}),`; use `,t.jsx(n.strong,{children:`envelope encryption`}),` for application data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate keys`}),` per environment, tenant or data class, and scope IAM so each service can use only its keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automate certificates`}),` with ACME or cert-manager; alert on expiry at 30, 14 and 7 days.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`short-lived credentials and certificates`}),` over long-lived ones plus revocation.`]}),`
`,t.jsxs(n.li,{children:[`Encrypt `,t.jsx(n.strong,{children:`backups and snapshots`}),` with keys that are not in the same blast radius as the primary.`]}),`
`,t.jsxs(n.li,{children:[`Plan for `,t.jsx(n.strong,{children:`crypto agility`}),`: be able to swap algorithms (post-quantum) and keys without a rewrite.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS S3 SSE-KMS and DynamoDB`}),` use envelope encryption with KMS keys; S3 Bucket Keys reduce KMS calls by caching a bucket-level key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` encrypts all data at rest by default with a hierarchy of DEKs and KEKs, and encrypts traffic between its data centres.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Istio and Linkerd`}),` turn on mTLS between pods, rotating workload certificates automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Let's Encrypt`}),` issues certificates for hundreds of millions of websites, fully automated through ACME.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Signal and WhatsApp`}),` use end-to-end encryption so the servers relaying messages cannot read them.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post-quantum key exchange in TLS`}),`: Chrome enabled hybrid X25519 plus Kyber by default in 2024, then switched to the standardised `,t.jsx(n.strong,{children:`X25519MLKEM768`}),` after NIST published ML-KEM as FIPS 203 in August 2024. Firefox, Cloudflare, Go 1.24 and OpenSSL 3.5 also support it, and a large share of traffic to Cloudflare now uses it. The goal is to defeat "harvest now, decrypt later" attacks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid`}),` means the shared secret combines classical X25519 and ML-KEM, so the connection stays safe as long as either one holds. Post-quantum `,t.jsx(n.strong,{children:`signatures`}),` (ML-DSA, FIPS 204) in certificates are still at an early stage because their keys and signatures are much larger.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shorter certificate lifetimes`}),`: in 2025 the CA/Browser Forum approved cutting the maximum public TLS certificate lifetime in steps, to 200 days from March 2026, 100 days from 2027 and 47 days from 2029. Manual renewal is no longer realistic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Let's Encrypt`}),` has moved away from OCSP towards CRLs and introduced opt-in short-lived (about six-day) certificates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CA distrust`}),`: Chrome stopped trusting new Entrust-issued TLS certificates from late 2024 after compliance failures, a reminder that your CA choice is a dependency.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`TLS`}),t.jsx(n.th,{children:`mTLS`}),t.jsx(n.th,{children:`IPsec / WireGuard`}),t.jsx(n.th,{children:`End-to-end encryption`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Layer`}),t.jsx(n.td,{children:`Transport / app connection`}),t.jsx(n.td,{children:`Transport / app connection`}),t.jsx(n.td,{children:`Network (IP packets)`}),t.jsx(n.td,{children:`Application payload`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Who is authenticated`}),t.jsx(n.td,{children:`Server`}),t.jsx(n.td,{children:`Server and client`}),t.jsx(n.td,{children:`Both tunnel peers`}),t.jsx(n.td,{children:`The end users`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical use`}),t.jsx(n.td,{children:`Browsers to websites`}),t.jsx(n.td,{children:`Service-to-service, B2B APIs`}),t.jsx(n.td,{children:`Site-to-site VPN, node-to-node`}),t.jsx(n.td,{children:`Messaging apps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Intermediaries see plaintext?`}),t.jsx(n.td,{children:`Yes, at termination points`}),t.jsx(n.td,{children:`Yes, at termination points`}),t.jsx(n.td,{children:`Yes, after tunnel exit`}),t.jsx(n.td,{children:`No`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Envelope encryption is a `,t.jsx(n.strong,{children:`hotel safe`}),`. Your valuables (data) go in a room safe locked with its own code (data key). The code itself is written down and sealed in an envelope that only the front desk master key (KMS key) can open. Steal the safe and the envelope, and you still need the front desk. TLS is a `,t.jsx(n.strong,{children:`sealed armoured courier`}),`: before anything is handed over, the courier shows an ID card (certificate) issued by a trusted agency (CA). mTLS is when the courier also checks `,t.jsx(n.strong,{children:`your`}),` ID before handing over the package.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is the difference between hashing, encryption and signing?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hashing`}),` is one-way: same input, same fixed-size output, no key, cannot be reversed. Used for integrity checks and, with a slow salted algorithm (Argon2id, bcrypt), for passwords. `,t.jsx(n.strong,{children:`HMAC`}),` adds a secret key to prove the sender knows it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Encryption`}),` is reversible with a key and provides `,t.jsx(n.strong,{children:`confidentiality`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Signing`}),` uses a private key to produce a signature anyone can check with the public key. It gives `,t.jsx(n.strong,{children:`integrity and authenticity`}),` but no secrecy. JWTs and certificates are signed, not encrypted.`]}),`
`]})}),`
`,t.jsxs(s,{q:`What is envelope encryption and why do KMS-based systems use it?`,children:[t.jsxs(n.p,{children:[`Data is encrypted locally with a per-object `,t.jsx(n.strong,{children:`data key`}),`; the data key is encrypted (wrapped) by a `,t.jsx(n.strong,{children:`master key`}),` that never leaves the KMS, and the wrapped key is stored next to the ciphertext.`]}),t.jsx(n.p,{children:`Why: bulk encryption is fast and local, only tiny keys go to KMS, access is controlled and audited centrally via IAM, rotating the master key does not require re-encrypting all data, and disabling or deleting the master key cuts off everything at once (useful for crypto-shredding).`})]}),`
`,t.jsxs(s,{q:`Walk me through a TLS 1.3 handshake.`,children:[t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ClientHello`}),`: supported versions and ciphers, SNI hostname and a `,t.jsx(n.strong,{children:`key share`}),` (for example X25519 public value), guessing the server's group.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ServerHello`}),` with the server's key share. Both sides now compute the same secret with ECDHE and derive handshake keys.`]}),`
`,t.jsxs(n.li,{children:[`Encrypted from here: `,t.jsx(n.strong,{children:`EncryptedExtensions`}),`, `,t.jsx(n.strong,{children:`Certificate`}),`, `,t.jsx(n.strong,{children:`CertificateVerify`}),` (signature over the handshake with the cert's private key) and `,t.jsx(n.strong,{children:`Finished`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The client validates the chain, hostname and signature, sends `,t.jsx(n.strong,{children:`Finished`}),`, and starts sending application data.`]}),`
`]}),t.jsx(n.p,{children:`One round trip total. Forward secrecy is mandatory because keys are ephemeral.`})]}),`
`,t.jsxs(s,{q:`How does mTLS work and why use it between services?`,children:[t.jsxs(n.p,{children:[`The server sends a `,t.jsx(n.strong,{children:`CertificateRequest`}),`; the client returns its own certificate and proves possession of the private key with `,t.jsx(n.strong,{children:`CertificateVerify`}),`. Both sides validate each other against a trusted (usually private) CA.`]}),t.jsxs(n.p,{children:[`Benefits: strong cryptographic `,t.jsx(n.strong,{children:`workload identity`}),` instead of IP allow-lists or shared API keys, encryption of east-west traffic, and a basis for authorization policies (service A may call service B). Service meshes automate issuance and rotation so it is practical at scale. It does not replace authorization or user-level auth.`]})]}),`
`,t.jsx(s,{q:`How would you handle certificate rotation for thousands of services without outages?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automate issuance`}),` with ACME, cert-manager or a mesh CA; no human copies files.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`short lifetimes`}),` (hours to days for internal certs) so rotation is routine and revocation matters less.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot reload`}),` certificates in proxies (Envoy SDS) without restarts.`]}),`
`,t.jsxs(n.li,{children:[`When rotating a `,t.jsx(n.strong,{children:`CA`}),`, distribute the new root to trust bundles first, run both roots in parallel, then switch issuance, then remove the old root.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor`}),` expiry and handshake failures, and alert well before deadlines.`]}),`
`]})}),`
`,t.jsxs(s,{q:`What is certificate pinning and what are its risks?`,children:[t.jsx(n.p,{children:`Pinning makes a client accept only a specific certificate or public key (or a specific CA) for a host, instead of any publicly trusted certificate. It protects against compromised or coerced CAs and some interception proxies.`}),t.jsx(n.p,{children:`Risk: if you rotate keys or switch CAs without updating every client, those clients are locked out until they update, which for mobile apps can take weeks. Mitigate by pinning to a CA or intermediate public key, shipping backup pins, and having a remote kill switch. Browsers removed HPKP because of these foot-guns.`})]}),`
`,t.jsxs(s,{q:`What is post-quantum TLS and why are companies deploying it now?`,children:[t.jsxs(n.p,{children:[`A large quantum computer could break today's elliptic-curve and RSA key exchange. Attackers can `,t.jsx(n.strong,{children:`record encrypted traffic now and decrypt it later`}),`, so long-lived secrets are at risk today.`]}),t.jsxs(n.p,{children:[`The response is a `,t.jsx(n.strong,{children:`hybrid key exchange`}),` such as `,t.jsx(n.strong,{children:`X25519MLKEM768`}),`: the client sends both an X25519 share and an ML-KEM-768 share, and the session key mixes both secrets, so it is safe if either holds. Browsers and large CDNs turned it on by default in 2024 and 2025. Cost: larger ClientHello messages (over a kilobyte extra), which exposed some buggy middleboxes. Post-quantum certificate signatures are a later, harder step.`]})]}),`
`,t.jsx(s,{q:`Where should TLS terminate in a typical architecture?`,children:t.jsxs(n.p,{children:[`Commonly at the `,t.jsx(n.strong,{children:`CDN or load balancer`}),` for public traffic (certificate management, WAF inspection, caching). Then either `,t.jsx(n.strong,{children:`re-encrypt`}),` to backends or use `,t.jsx(n.strong,{children:`mTLS`}),` inside the network, because a flat trusted internal network is exactly what attackers exploit after a breach. For highly sensitive flows, terminate as close to the service as possible or use application-level encryption so intermediaries never see plaintext.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Symmetric encrypts data, asymmetric moves and proves keys. Use `,t.jsx(n.strong,{children:`TLS 1.3 in transit`}),`, `,t.jsx(n.strong,{children:`KMS-backed envelope encryption at rest`}),`, and `,t.jsx(n.strong,{children:`mTLS with automated short-lived certificates`}),` between services. In interviews, emphasise key management, rotation and where plaintext is visible, and mention hybrid post-quantum key exchange as the current shift.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};