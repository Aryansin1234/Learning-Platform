import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Enterprise Data Integration`,summary:`Getting data out of ERP, CRM, mainframes, SharePoint, warehouses, spreadsheets and SFTP drops: ingestion patterns, data contracts, quality checks, entity resolution, idempotent incremental loads, lineage, orchestration and PII handling.`,level:`Intermediate`,tags:[`data integration`,`ETL`,`ELT`,`CDC`,`SAP`,`Salesforce`,`SFTP`,`data contracts`,`data quality`,`entity resolution`,`Airflow`,`Dagster`,`lineage`,`PII`],order:4};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`In most forward deployed engagements the `,t.jsx(n.strong,{children:`hardest part is not the model or the app, it is the data`}),`. Enterprise data lives in a dozen systems (SAP, Salesforce, a mainframe, SharePoint, a warehouse, Excel files mailed every Monday) with different keys, formats and owners. A solid integration lands raw data `,t.jsx(n.strong,{children:`unchanged`}),`, loads `,t.jsx(n.strong,{children:`incrementally and idempotently`}),`, checks `,t.jsx(n.strong,{children:`quality`}),` at the boundary with explicit `,t.jsx(n.strong,{children:`data contracts`}),`, `,t.jsx(n.strong,{children:`resolves entities`}),` across systems, records `,t.jsx(n.strong,{children:`lineage`}),`, and treats `,t.jsx(n.strong,{children:`PII`}),` as a first-class concern. Orchestrators such as Airflow or Dagster tie it together.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data integration`}),`: moving data from source systems into a place where it can be combined and used (a warehouse, lakehouse, operational store or search index), and keeping it current.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Source system`}),`: the system of record that owns a piece of data, for example SAP for purchase orders or Salesforce for accounts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ingestion`}),`: the extract and land step. `,t.jsx(n.strong,{children:`Transformation`}),`: cleaning, mapping and joining into usable models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data contract`}),`: an agreed, versioned description of what a dataset contains (schema, semantics, freshness, quality rules, owner) that producers promise and consumers can rely on.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Entity resolution`}),` (record linkage): deciding which records across or within systems refer to the same real-world thing, such as the same customer or supplier.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lineage`}),`: a record of which inputs and jobs produced each dataset, so you can trace a number back to its sources.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters-for-a-forward-deployed-engineer`,children:`Why it matters for a forward deployed engineer`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The demo dies on real data.`}),` A prototype on a clean CSV looks great; the customer's actual table has 40% null region codes, three date formats and duplicate suppliers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Access is the critical path.`}),` Getting a service account, a firewall rule and approval to read from SAP often takes longer than writing the pipeline. Start these requests in week one (see `,t.jsx(n.a,{href:`#/forward-deployed/customer-discovery`,children:`Customer Discovery`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trust is earned by reconciliation.`}),` If your dashboard says 1,204 open orders and the customer's SAP report says 1,198, nobody will use your product until you explain the difference.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI systems inherit data problems.`}),` A RAG assistant or agent built on stale or duplicated data gives confident wrong answers (see `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),` and `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-ai-solutions`,children:`Enterprise AI Solutions`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You will be judged on reliability.`}),` A pipeline that silently double counts or stops on a Sunday night becomes the customer's incident, and your name is on it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-enterprise-source-landscape`,children:`The enterprise source landscape`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Source`}),t.jsx(n.th,{children:`Typical examples`}),t.jsx(n.th,{children:`How you usually get data`}),t.jsx(n.th,{children:`Watch out for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ERP`}),t.jsx(n.td,{children:`SAP ECC or S/4HANA, Oracle E-Business Suite, Microsoft Dynamics`}),t.jsx(n.td,{children:`OData services, BAPIs or RFCs, SAP extractors, replication tools, database-level CDC where licensing allows`}),t.jsxs(n.td,{children:[`Cryptic table and field names (`,t.jsx(n.code,{children:`VBAK`}),`, `,t.jsx(n.code,{children:`MATNR`}),`), licence terms on direct DB access, leading zeros in keys`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CRM`}),t.jsx(n.td,{children:`Salesforce, Microsoft Dynamics 365, HubSpot`}),t.jsx(n.td,{children:`REST and Bulk APIs, change events, managed connectors`}),t.jsx(n.td,{children:`API call limits per day, custom objects and fields per customer, soft deletes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Mainframe`}),t.jsx(n.td,{children:`IBM z/OS with DB2, VSAM, IMS`}),t.jsx(n.td,{children:`Nightly fixed-width file exports, COBOL copybooks, vendor CDC for DB2`}),t.jsx(n.td,{children:`EBCDIC encoding, packed decimal (COMP-3) fields, batch windows nobody may touch`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Documents`}),t.jsx(n.td,{children:`SharePoint, OneDrive, network file shares, Confluence`}),t.jsx(n.td,{children:`Microsoft Graph API, file share mounts, exports`}),t.jsx(n.td,{children:`Permissions per document, versions, Word and PDF parsing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data warehouse`}),t.jsx(n.td,{children:`Snowflake, BigQuery, Redshift, Databricks, Teradata`}),t.jsx(n.td,{children:`SQL, data sharing, unload to object storage`}),t.jsx(n.td,{children:`Already transformed data with undocumented business logic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spreadsheets`}),t.jsx(n.td,{children:`Excel workbooks on email, Teams or SharePoint`}),t.jsx(n.td,{children:`File upload, Graph API, a watched folder`}),t.jsx(n.td,{children:`Merged cells, totals rows, renamed columns, manual edits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SaaS APIs`}),t.jsx(n.td,{children:`Workday, ServiceNow, Zendesk, Coupa`}),t.jsx(n.td,{children:`REST with pagination and rate limits, webhooks`}),t.jsx(n.td,{children:`Inconsistent pagination, partial outages, schema drift on vendor upgrades`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flat files`}),t.jsx(n.td,{children:`CSV, fixed-width or XML dropped on SFTP`}),t.jsx(n.td,{children:`Poll the SFTP server, move processed files`}),t.jsx(n.td,{children:`Partial uploads, missing files, duplicate drops, wrong delimiters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Operational DBs`}),t.jsx(n.td,{children:`Oracle, SQL Server, PostgreSQL behind internal apps`}),t.jsx(n.td,{children:`Read replica queries, log-based CDC`}),t.jsxs(n.td,{children:[`Load on production, missing `,t.jsx(n.code,{children:`updated_at`}),`, hard deletes`]})]})]})]}),`
`,t.jsxs(n.p,{children:[`A good habit in discovery is to build a `,t.jsx(n.strong,{children:`source inventory`}),`: for each dataset, the system, owner, access method, volume, update frequency, keys, and whether deletes happen. It turns vague "we have data in SAP" into a plan.`]}),`
`,t.jsx(n.h2,{id:`ingestion-patterns`,children:`Ingestion patterns`}),`
`,t.jsx(n.h3,{id:`batch-etl-and-elt`,children:`Batch ETL and ELT`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ETL`}),` (extract, transform, load): transform before loading. Common in older integration tools and when the target cannot run heavy transforms, or when sensitive fields must be removed before data leaves the network.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ELT`}),` (extract, load, transform): land raw data first, then transform inside the warehouse with SQL, often with dbt. This is the default today because warehouses are cheap to scale and raw data lets you `,t.jsx(n.strong,{children:`replay`}),` transforms when the logic changes.`]}),`
`]}),`
`,t.jsx(n.p,{children:`A typical layered layout (often called bronze, silver, gold, or raw, staging, marts):`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Sources
    SAP["SAP ERP"]
    SF["Salesforce"]
    MF["Mainframe files"]
    XL["Excel on SharePoint"]
  end
  subgraph Ingest["Ingestion"]
    CON["Connectors and CDC"]
    SFTP["SFTP poller"]
  end
  subgraph Lake["Warehouse or lakehouse"]
    RAW[("Raw: as received")]
    STG[("Staging: typed, deduped")]
    CORE[("Core: entities and facts")]
  end
  subgraph Use["Consumers"]
    APP["Operational app"]
    BI["Dashboards"]
    AI["AI agents and RAG"]
  end
  SAP --> CON
  SF --> CON
  MF --> SFTP
  XL --> CON
  CON --> RAW
  SFTP --> RAW
  RAW --> STG
  STG --> CORE
  CORE --> APP
  CORE --> BI
  CORE --> AI
`})}),`
`,t.jsxs(n.p,{children:[`Rules for the raw layer: keep it `,t.jsx(n.strong,{children:`append-only`}),`, store data `,t.jsx(n.strong,{children:`as received`}),` with load metadata (`,t.jsx(n.code,{children:`_source`}),`, `,t.jsx(n.code,{children:`_loaded_at`}),`, `,t.jsx(n.code,{children:`_batch_id`}),`, file name or API cursor), and never fix data there. All cleaning happens downstream where it is versioned and repeatable.`]}),`
`,t.jsx(n.h3,{id:`change-data-capture`,children:`Change data capture`}),`
`,t.jsxs(n.p,{children:[`When the source is a relational database and you need low latency or must capture `,t.jsx(n.strong,{children:`deletes`}),`, read the database's transaction log instead of polling tables. Log-based CDC (for example Debezium for PostgreSQL, MySQL, SQL Server, Oracle and DB2) emits every insert, update and delete as an event, usually into Kafka. It puts little load on the source and does not depend on a reliable `,t.jsx(n.code,{children:`updated_at`}),` column. The mechanics, snapshots and ordering issues are covered in `,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`Change Data Capture`}),`.`]}),`
`,t.jsxs(n.p,{children:[`In enterprises the barrier is usually `,t.jsx(n.strong,{children:`organisational`}),`: the DBA team must enable logging (for example supplemental logging on Oracle) and grant replication privileges. Some ERP vendors restrict or license database-level access, so check before assuming you can tap SAP's database directly.`]}),`
`,t.jsx(n.h3,{id:`apis-with-pagination-and-rate-limits`,children:`APIs with pagination and rate limits`}),`
`,t.jsx(n.p,{children:`SaaS sources expose REST APIs that return pages of results and enforce quotas. A robust extractor:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Uses `,t.jsx(n.strong,{children:`cursor`}),` pagination where available instead of offsets, because offsets skip or repeat rows when data changes during the read.`]}),`
`,t.jsxs(n.li,{children:[`Filters by a `,t.jsx(n.strong,{children:`high-water mark`}),` (`,t.jsx(n.code,{children:`LastModifiedDate greater than last_run`}),`) and overlaps the window slightly to cover clock skew and late commits.`]}),`
`,t.jsxs(n.li,{children:[`Honours `,t.jsx(n.code,{children:`429`}),` and `,t.jsx(n.code,{children:`Retry-After`}),`, uses exponential backoff with jitter, and caps concurrency to stay under daily limits.`]}),`
`,t.jsxs(n.li,{children:[`Uses `,t.jsx(n.strong,{children:`bulk APIs`}),` for large backfills (Salesforce Bulk API, for example) rather than millions of small calls.`]}),`
`,t.jsxs(n.li,{children:[`Persists the cursor only `,t.jsx(n.strong,{children:`after`}),` the page is durably written, so a crash resumes without gaps.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import time, random, requests

def fetch_all(session: requests.Session, url: str, since: str, state_store):
    """Incrementally pull records modified since \`since\`, resuming from a saved cursor."""
    cursor = state_store.get("cursor")
    params = {"modified_since": since, "limit": 500}
    attempt = 0
    while True:
        if cursor:
            params["cursor"] = cursor
        resp = session.get(url, params=params, timeout=30)
        if resp.status_code == 429 or resp.status_code >= 500:
            wait = float(resp.headers.get("Retry-After", 0)) or min(60, 2 ** attempt)
            time.sleep(wait + random.uniform(0, 1))
            attempt += 1
            if attempt > 8:
                raise RuntimeError(f"giving up after {attempt} retries")
            continue
        resp.raise_for_status()
        attempt = 0
        body = resp.json()
        write_raw(body["records"], batch_meta={"cursor": cursor})  # durable write first
        cursor = body.get("next_cursor")
        state_store.set("cursor", cursor)                          # then advance state
        if not cursor:
            state_store.delete("cursor")
            return
`})}),`
`,t.jsx(n.h3,{id:`webhooks`,children:`Webhooks`}),`
`,t.jsxs(n.p,{children:[`Webhooks push changes to you, which is lower latency and cheaper than polling, but they are `,t.jsx(n.strong,{children:`not a complete source of truth`}),`: deliveries can be lost, duplicated or arrive out of order, and your endpoint may be down. The standard pattern is to verify the signature, store the event, acknowledge fast, process asynchronously, and run a periodic `,t.jsx(n.strong,{children:`reconciliation poll`}),` to catch anything missed.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant S as SaaS source
  participant W as Webhook receiver
  participant Q as Queue
  participant P as Processor
  participant R as Reconciler
  S->>W: POST event account.updated id evt_91
  W->>W: verify signature
  W->>Q: enqueue raw event
  W-->>S: 200 OK
  Q->>P: deliver evt_91
  P->>S: GET account 4411 for full record
  P->>P: upsert if version is newer
  R->>S: hourly list modified in last 2 hours
  R->>P: enqueue records missing or stale
`})}),`
`,t.jsxs(n.p,{children:[`Details in `,t.jsx(n.a,{href:`#/communication/webhooks`,children:`Webhooks`}),` and `,t.jsx(n.a,{href:`#/traffic-edge/webhooks-at-scale`,children:`Webhooks at Scale`}),`.`]}),`
`,t.jsx(n.h3,{id:`flat-file-drops-over-sftp`,children:`Flat-file drops over SFTP`}),`
`,t.jsx(n.p,{children:`Still extremely common, especially with mainframes, banks, insurers and logistics partners. A sensible design:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The partner writes to an `,t.jsx(n.code,{children:`incoming`}),` folder, ideally with a temporary name and a rename when complete, or with a companion `,t.jsx(n.code,{children:`.done`}),` or manifest file listing expected row counts and checksums.`]}),`
`,t.jsx(n.li,{children:`A poller lists new files, waits until the size is stable or the manifest exists, and copies them to object storage under a dated path.`}),`
`,t.jsxs(n.li,{children:[`Record the file name and a `,t.jsx(n.strong,{children:`content hash`}),` in a load ledger. If the same hash arrives again, skip it.`]}),`
`,t.jsxs(n.li,{children:[`Move the original to `,t.jsx(n.code,{children:`processed`}),` or `,t.jsx(n.code,{children:`failed`}),`, never delete before the copy is verified.`]}),`
`,t.jsxs(n.li,{children:[`Alert when an `,t.jsx(n.strong,{children:`expected`}),` file did not arrive by its deadline. Missing files are a more common failure than broken ones.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Mainframe exports often need a decoding step: fixed-width layouts defined by `,t.jsx(n.strong,{children:`COBOL copybooks`}),`, EBCDIC character sets and packed decimal numbers. Libraries exist for this (for example Cobrix for Spark), and it is worth testing on a sample with the mainframe team in the room.`]}),`
`,t.jsx(n.h2,{id:`schema-mapping-and-data-contracts`,children:`Schema mapping and data contracts`}),`
`,t.jsxs(n.p,{children:[`Every source names things differently. Mapping turns source fields (`,t.jsx(n.code,{children:`KNA1.KUNNR`}),`, `,t.jsx(n.code,{children:`NAME1`}),`, `,t.jsx(n.code,{children:`LAND1`}),` in SAP) into your canonical model (`,t.jsx(n.code,{children:`customer.source_id`}),`, `,t.jsx(n.code,{children:`name`}),`, `,t.jsx(n.code,{children:`country`}),`), and the mapping itself should be `,t.jsx(n.strong,{children:`code`}),`, reviewed and versioned, not tribal knowledge.`]}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`data contract`}),` goes further: it is what the producing team commits to. A practical contract includes:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema`}),`: column names, types, nullability, allowed values.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantics`}),`: what each field means ("`,t.jsx(n.code,{children:`amount`}),` is net of tax, in document currency").`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keys and grain`}),`: one row per order line, keyed by `,t.jsx(n.code,{children:`order_id, line_no`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness`}),`: data available by 06:00 local time on business days.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quality rules`}),`: `,t.jsx(n.code,{children:`order_id`}),` unique, `,t.jsx(n.code,{children:`amount`}),` non-negative, at least 1,000 rows on a weekday.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Owner and change process`}),`: who to call, and how breaking changes are announced.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# contracts/orders.v2.yaml
dataset: erp.sales_order_lines
version: 2.1.0
owner: erp-integration-team@customer.example
grain: [order_id, line_no]
freshness: { max_delay: 6h, schedule: "daily 05:00 Europe/Berlin" }
columns:
  - { name: order_id,  type: string,  required: true }
  - { name: line_no,   type: integer, required: true }
  - { name: material,  type: string,  required: true }
  - { name: qty,       type: decimal(15,3), required: true, checks: [">= 0"] }
  - { name: currency,  type: string,  required: true, allowed: [EUR, USD, GBP] }
  - { name: plant,     type: string,  required: false }
compatibility: backward    # adding optional columns is fine, removing or renaming is breaking
`})}),`
`,t.jsxs(n.p,{children:[`Enforce contracts at the `,t.jsx(n.strong,{children:`boundary`}),`: validate on ingest and fail loudly or quarantine bad batches, rather than discovering the problem in a dashboard a week later. Treat schema evolution like API versioning (see `,t.jsx(n.a,{href:`#/communication/api-versioning`,children:`API Versioning`}),`): additive changes are safe, renames and type changes need a new version and a migration window.`]}),`
`,t.jsx(n.h2,{id:`data-quality-checks`,children:`Data quality checks`}),`
`,t.jsxs(n.p,{children:[`Classic dimensions: `,t.jsx(n.strong,{children:`completeness`}),` (nulls, row counts), `,t.jsx(n.strong,{children:`validity`}),` (types, ranges, allowed values), `,t.jsx(n.strong,{children:`uniqueness`}),` (no duplicate keys), `,t.jsx(n.strong,{children:`consistency`}),` (totals match across systems), `,t.jsx(n.strong,{children:`timeliness`}),` (freshness) and `,t.jsx(n.strong,{children:`accuracy`}),` (agrees with reality, hardest to check).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Checks that run after each load; any row returned is a failure
SELECT 'duplicate_key' AS check_name, order_id, line_no, COUNT(*) AS n
FROM staging.sales_order_lines
GROUP BY order_id, line_no HAVING COUNT(*) > 1
UNION ALL
SELECT 'negative_qty', order_id, line_no, 1
FROM staging.sales_order_lines WHERE qty < 0
UNION ALL
SELECT 'stale_data', NULL, NULL, 1
FROM (SELECT MAX(_loaded_at) AS last FROM staging.sales_order_lines) t
WHERE t.last < CURRENT_TIMESTAMP - INTERVAL '6 hours';
`})}),`
`,t.jsxs(n.p,{children:[`Tools such as dbt tests, Great Expectations, Soda and Dagster asset checks express these declaratively. Beyond fixed rules, watch for `,t.jsx(n.strong,{children:`anomalies`}),` in volume and distributions: a load that is 30% smaller than the same weekday last week usually means an upstream problem even if every row is valid.`]}),`
`,t.jsxs(n.p,{children:[`Decide per check whether failure `,t.jsx(n.strong,{children:`blocks`}),` downstream (a duplicate primary key in invoices) or `,t.jsx(n.strong,{children:`warns`}),` (an optional field is more often null). Blocking everything makes the pipeline fragile; warning on everything means nobody looks.`]}),`
`,t.jsxs(n.p,{children:[`Finally, `,t.jsx(n.strong,{children:`reconcile`}),` with the source's own reports. A daily job that compares your count and sum of open orders with an SAP report, and posts the difference, builds more trust than any number of unit tests.`]}),`
`,t.jsx(n.h2,{id:`entity-resolution-and-record-linkage`,children:`Entity resolution and record linkage`}),`
`,t.jsx(n.p,{children:`The same customer appears as "ACME Corp" in Salesforce, "ACME CORPORATION GMBH" in SAP, and "Acme" in an Excel file, with different IDs and slightly different addresses. Entity resolution links them so you can see one customer.`}),`
`,t.jsx(n.p,{children:`The standard pipeline:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Standardise`}),`: lowercase, strip punctuation and legal suffixes (`,t.jsx(n.code,{children:`gmbh`}),`, `,t.jsx(n.code,{children:`inc`}),`, `,t.jsx(n.code,{children:`ltd`}),`), normalise addresses, phone numbers and tax IDs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Block`}),`: only compare records that share a cheap key (same country and first three letters of the name, or same postcode), because comparing every pair is quadratic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compare`}),`: compute similarity per field (exact tax ID, Jaro-Winkler on names, token overlap on addresses).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Score and classify`}),`: combine into a score with rules, a weighted model (the Fellegi-Sunter approach) or a trained classifier. Above a high threshold is a match, below a low threshold is not, between goes to `,t.jsx(n.strong,{children:`human review`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cluster`}),`: take the transitive closure of matches (connected components) to form entities, and assign a stable `,t.jsx(n.strong,{children:`golden ID`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Survivorship`}),`: decide which source wins for each attribute (legal name from SAP, email from Salesforce, latest phone number).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import re
from collections import defaultdict
from rapidfuzz import fuzz
from rapidfuzz.distance import JaroWinkler

LEGAL = r"\\b(inc|incorporated|corp|corporation|ltd|limited|llc|gmbh|ag|sa|plc|co)\\b"

def norm_name(s: str) -> str:
    s = re.sub(r"[^\\w\\s]", " ", s.lower())
    s = re.sub(LEGAL, " ", s)
    return " ".join(s.split())

def block_key(r: dict) -> str:
    return f"{r['country']}|{norm_name(r['name'])[:3]}"

def score(a: dict, b: dict) -> float:
    if a.get("vat") and a.get("vat") == b.get("vat"):
        return 1.0                                   # strong identifier wins
    name = JaroWinkler.similarity(norm_name(a["name"]), norm_name(b["name"]))
    addr = fuzz.token_set_ratio(a.get("street", ""), b.get("street", "")) / 100
    city = 1.0 if a.get("city", "").lower() == b.get("city", "").lower() else 0.0
    return 0.6 * name + 0.25 * addr + 0.15 * city

def resolve(records: list[dict], match=0.92, review=0.80):
    blocks = defaultdict(list)
    for r in records:
        blocks[block_key(r)].append(r)
    parent = {r["id"]: r["id"] for r in records}
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    to_review = []
    for group in blocks.values():
        for i in range(len(group)):
            for j in range(i + 1, len(group)):
                s = score(group[i], group[j])
                if s >= match:
                    parent[find(group[i]["id"])] = find(group[j]["id"])
                elif s >= review:
                    to_review.append((group[i]["id"], group[j]["id"], round(s, 3)))
    clusters = defaultdict(list)
    for r in records:
        clusters[find(r["id"])].append(r["id"])
    return list(clusters.values()), to_review
`})}),`
`,t.jsx(n.p,{children:`What interviewers push on:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blocking recall`}),`: a strict block key misses matches (a typo in the first letters). Use several block keys and union the candidates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transitive errors`}),`: A matches B, B matches C, but A and C are different companies. Cap cluster sizes, flag large clusters for review, and prefer strong identifiers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stable IDs`}),`: when clusters merge or split on re-runs, downstream systems must not lose history. Keep a mapping table from source IDs to golden IDs and record merges as events.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Human feedback`}),`: reviewers' decisions become labelled pairs, used to tune thresholds or train a model, and stored as overrides that always win.`]}),`
`,t.jsx(n.li,{children:`For scale, open-source tools such as Splink (probabilistic linkage on Spark or DuckDB) and dedupe exist; LLMs can help with hard review cases but are expensive to run on every pair.`}),`
`]}),`
`,t.jsx(n.h2,{id:`incremental-loads-and-idempotency`,children:`Incremental loads and idempotency`}),`
`,t.jsxs(n.p,{children:[`Full reloads are simple but get slow and expensive. Incremental loads only move what changed, but they must be safe to `,t.jsx(n.strong,{children:`re-run`}),`: retries, backfills and orchestrator restarts all replay work. The key idea is that running a job twice for the same input produces the same result (see `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`).`]}),`
`,t.jsx(n.p,{children:`Techniques:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High-water marks`}),` on a reliable modification timestamp or monotonically increasing ID, with overlap to cover late commits, and dedupe on the key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partition overwrite`}),`: each run owns a partition (for example `,t.jsx(n.code,{children:`load_date = 2026-12-30`}),`) and replaces it completely, so a re-run overwrites rather than appends.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MERGE on business key`}),` for upserts into current-state tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load ledger`}),`: record each processed file or batch with its hash; skip duplicates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deletes`}),`: CDC gives them for free; with APIs, use soft-delete flags, deleted-records endpoints or periodic full key comparisons.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`History`}),`: keep slowly changing dimension type 2 tables (valid_from, valid_to) when users need "what did we know at the time".`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Idempotent upsert from a deduplicated staging batch
MERGE INTO core.customer AS t
USING (
  SELECT * FROM (
    SELECT s.*, ROW_NUMBER() OVER (
      PARTITION BY source_system, source_id ORDER BY source_updated_at DESC
    ) AS rn
    FROM staging.customer s
    WHERE _batch_id = :batch_id
  ) WHERE rn = 1
) AS s
ON t.source_system = s.source_system AND t.source_id = s.source_id
WHEN MATCHED AND s.source_updated_at > t.source_updated_at THEN UPDATE SET
  name = s.name, country = s.country, vat_number = s.vat_number,
  is_deleted = s.is_deleted, source_updated_at = s.source_updated_at
WHEN NOT MATCHED THEN INSERT
  (source_system, source_id, name, country, vat_number, is_deleted, source_updated_at)
  VALUES (s.source_system, s.source_id, s.name, s.country, s.vat_number, s.is_deleted, s.source_updated_at);
`})}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.code,{children:`source_updated_at greater than`}),` guard makes out-of-order or replayed batches harmless: an older version never overwrites a newer one.`]}),`
`,t.jsx(n.h3,{id:`life-of-a-batch`,children:`Life of a batch`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Discovered
  Discovered --> Landed: copy to raw storage
  Landed --> Skipped: hash already in ledger
  Landed --> Validated: contract checks pass
  Landed --> Quarantined: contract checks fail
  Quarantined --> Landed: source resends fixed file
  Validated --> Merged: idempotent merge
  Merged --> Published: downstream assets refreshed
  Skipped --> [*]
  Published --> [*]
`})}),`
`,t.jsx(n.h2,{id:`orchestration`,children:`Orchestration`}),`
`,t.jsx(n.p,{children:`An orchestrator schedules jobs, tracks dependencies, retries failures, and gives you a UI with history. Two common open-source choices:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Airflow`}),`: task-based DAGs in Python, a very large ecosystem of operators and providers, and managed offerings on the major clouds. Many enterprises already run it, which matters when you deploy inside their environment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dagster`}),`: asset-based. You declare the `,t.jsx(n.strong,{children:`datasets`}),` you want to exist and their dependencies; the orchestrator knows lineage, freshness and partitions natively, and attaches checks to assets.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Others include Prefect, Azure Data Factory, AWS Step Functions and the scheduling built into dbt Cloud or Databricks Workflows. In customer environments the best choice is often `,t.jsx(n.strong,{children:`whatever the customer's platform team already supports`}),`.`]}),`
`,t.jsxs(n.p,{children:[`A Dagster version of the nightly feed would declare `,t.jsx(n.code,{children:`raw_claims_file`}),` and `,t.jsx(n.code,{children:`stg_claims`}),` as daily-partitioned assets, with an asset check for duplicate claim IDs. Orchestration practices: make every task idempotent and partition-aware, so backfills are just "run these dates"; keep heavy compute out of the scheduler process; set SLAs and freshness alerts; and keep secrets in the customer's vault, not in DAG code (see `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets Management`}),`).`]}),`
`,t.jsx(n.h2,{id:`a-nightly-integration-run`,children:`A nightly integration run`}),`
`,t.jsx(l,{title:`Nightly claims integration with SFTP, Salesforce and quality gates`,height:400,nodes:[{id:`orch`,label:`Orchestrator`,sub:`Dagster or Airflow`,x:10,y:50,kind:`worker`},{id:`sftp`,label:`SFTP server`,sub:`mainframe drop`,x:34,y:14,kind:`external`},{id:`sf`,label:`Salesforce API`,sub:`cases, accounts`,x:34,y:86,kind:`external`},{id:`raw`,label:`Raw zone`,sub:`object storage`,x:58,y:50,kind:`db`},{id:`wh`,label:`Warehouse`,sub:`staging and core`,x:82,y:22,kind:`db`},{id:`er`,label:`Entity resolution`,sub:`golden customer IDs`,x:82,y:78,kind:`service`}],steps:[{from:`orch`,to:`sftp`,label:`wait for claims_2026-12-30.csv + manifest`,detail:`The sensor waits for the manifest file that lists row count and checksum. Without it, the poller could read a half-written file.`},{from:`sftp`,to:`raw`,label:`copy file, record hash in ledger`,tone:`ok`,detail:`The file is copied unchanged to a dated raw path. Its SHA-256 goes into the load ledger, so a duplicate drop tomorrow will be skipped.`},{from:`orch`,to:`sf`,label:`GET cases modified since last cursor`,detail:`The extractor reads from the saved high-water mark minus a 15 minute overlap, pages with a cursor and backs off on 429 responses.`},{from:`sf`,to:`raw`,label:`48,210 changed records landed`,tone:`ok`,detail:`Each page is written before the cursor advances. A crash halfway resumes from the last durable page.`},{from:`raw`,to:`wh`,label:`decode, type, dedupe into staging`,detail:`Fixed-width mainframe fields are decoded with the copybook, dates parsed, and the latest version per key kept.`},{from:`wh`,to:`orch`,label:`contract check: 312 rows invalid policy_id`,tone:`warn`,detail:`Validity is below the blocking threshold, so the bad rows go to a quarantine table and a ticket is raised with the source owner. The rest continue.`},{from:`wh`,to:`er`,label:`new and changed customers`,detail:`Only changed customer records are re-scored against their blocks. Matches above 0.92 merge, borderline pairs go to a review queue.`},{from:`er`,to:`wh`,label:`MERGE into core tables, publish lineage`,tone:`ok`,detail:`The idempotent MERGE updates core tables. Lineage events record which files and API batches produced this version, and a reconciliation report compares totals with the source.`}]}),`
`,t.jsx(n.h2,{id:`lineage`,children:`Lineage`}),`
`,t.jsx(n.p,{children:`Lineage answers "where did this number come from?" and "what breaks if I change this column?". It is essential for debugging, audits and impact analysis, and regulated customers often require it.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Table-level`}),` lineage comes almost free from orchestrators and dbt; `,t.jsx(n.strong,{children:`column-level`}),` lineage is harder and usually derived by parsing SQL. `,t.jsx(n.strong,{children:`OpenLineage`}),` is an open standard for emitting lineage events from jobs (Airflow, Spark, dbt and others integrate with it), collected by backends such as Marquez or commercial catalogues. Also keep `,t.jsx(n.strong,{children:`row-level provenance`}),` columns (`,t.jsx(n.code,{children:`_source`}),`, `,t.jsx(n.code,{children:`_batch_id`}),`, `,t.jsx(n.code,{children:`_source_file`}),`) so a single bad record can be traced to its file and line.`]}),`
`,t.jsx(n.h2,{id:`handling-pii`,children:`Handling PII`}),`
`,t.jsxs(n.p,{children:[`Enterprise data is full of personal data: names, emails, addresses, national IDs, health or financial details. Getting this wrong is a legal and trust failure, not just a bug (see `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy and Compliance`}),`).`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Minimise`}),`: do not ingest columns you do not need. The safest PII is the PII you never copied.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classify`}),` columns on ingest (manually in the contract, plus automated scanners) and tag them in the catalogue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protect in place`}),`: encrypt at rest, restrict raw zones to the pipeline service accounts, use column masking and row-level security in the warehouse for analysts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pseudonymise`}),` with keyed hashing (HMAC) or tokenisation when you need joins without identities. Plain unsalted hashes of emails or phone numbers are easy to reverse by brute force.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Residency`}),`: keep data in the region the contract specifies; this often decides where your pipeline runs (see `,t.jsx(n.a,{href:`#/forward-deployed/customer-environment-deployments`,children:`Deploying into Customer Environments`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deletion`}),`: support erasure requests end to end, including raw zones, backups policy and derived datasets, which is much easier if you keep lineage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM use`}),`: before sending records to a model API, check the customer's policy and redact or tokenise identifiers where required (see `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`key-numbers`,children:`Key numbers`}),`
`,t.jsx(o,{items:[{value:`60-80%`,label:`commonly cited share of data project effort spent on finding and preparing data`},{value:`1-4 weeks`,label:`typical wait for source access approvals at a large enterprise`},{value:`Minutes`,label:`tolerable delay for most operational dashboards, not seconds`},{value:`10-15 min`,label:`reasonable overlap window on high-water mark extracts`},{value:`O(n^2)`,label:`naive pairwise matching cost that blocking avoids`}]}),`
`,t.jsx(n.p,{children:`These are field rules of thumb, not standards. Confirm them against the customer's own numbers.`}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Insurance claims`}),`: a nightly mainframe extract of policies over SFTP, claims notes from a CRM, and adjuster spreadsheets are joined so an AI triage model sees the full claim history (see `,t.jsx(n.a,{href:`#/forward-deployed/case-insurance-claims-ai`,children:`Case: Insurance Claims AI`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Manufacturing supply chain`}),`: SAP purchase orders and material masters are combined with supplier portals and shipping APIs to predict late deliveries; supplier entity resolution across plants is usually the first big win.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Commercial banking`}),`: customer records from several acquired banks are linked into one view for know-your-customer checks, with human review for borderline matches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Common tools`}),`: Fivetran and Airbyte for managed connectors, Debezium for CDC, dbt for transforms, Airflow and Dagster for orchestration, Great Expectations and Soda for quality, Splink for record linkage, OpenLineage for lineage.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{prosTitle:`ELT with a raw layer and contracts`,pros:[`Raw data kept unchanged lets you replay transforms when logic changes`,`Contracts catch breaking changes at the boundary, not in dashboards`,`Idempotent incremental loads make retries and backfills safe`,`Lineage makes audits and debugging fast`,`One canonical model serves apps, BI and AI agents`],cons:[`Copying raw data creates more PII exposure and storage cost`,`Contracts need buy-in from source owners who may not report to your sponsor`,`Entity resolution needs ongoing human review and tuning`,`More moving parts to operate than a single script`,`Batch latency may not fit truly real-time use cases without CDC`]}),`
`,t.jsx(n.h2,{id:`when-to-use-which-pattern`,children:`When to use which pattern`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch ELT`}),` for most analytics and AI context data where hours of delay are fine.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDC`}),` when you need minutes or seconds of latency, must capture deletes, or cannot add load to the source with frequent full queries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`APIs`}),` for SaaS systems where you have no database access; combine with webhooks for low latency plus a reconciliation poll for completeness.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SFTP files`}),` when the source team can only export, which is common for mainframes and external partners. Do not fight it; make it robust.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Federated queries or virtualisation`}),` (query the source in place) when copying is forbidden or data is small, accepting worse performance and coupling (see `,t.jsx(n.a,{href:`#/data-storage/database-federation`,children:`Database Federation`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inventory sources early`}),` and request access in the first week.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Land raw, transform later`}),`, with load metadata on every row.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Make every job idempotent`}),` and partition-aware; test by running it twice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write contracts`}),` with named owners; check quality at the boundary and quarantine rather than drop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconcile with the source's own reports`}),` and publish the difference daily.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep mappings and business rules in version control`}),`, reviewed like application code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alert on missing data`}),`, not only on failed jobs, and `,t.jsx(n.strong,{children:`minimise PII`}),` from the first commit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Document assumptions`}),` for the customer's team, who will own this after you leave.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Trusting `,t.jsx(n.code,{children:`updated_at`})]}),`: some applications or bulk jobs do not update it. Verify, or use CDC.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offset pagination on changing data`}),`, or advancing the cursor before the data is written.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leading zeros and type coercion`}),`: SAP material `,t.jsx(n.code,{children:`000000000000012345`}),` becomes the number 12345 and stops joining.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timezones`}),`: local time without offset, daylight saving gaps, end-of-day cut-offs that differ per plant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Excel surprises`}),`: dates as numbers, IDs in scientific notation, hidden rows, a totals line at the bottom.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silent schema drift`}),` after a vendor upgrade, and `,t.jsx(n.strong,{children:`over-merging`}),` in entity resolution.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Heavy extracts against production`}),` during business hours, getting your access revoked.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data contracts`}),` have moved from blog posts to tooling: open specifications such as the Open Data Contract Standard and contract checks in dbt and quality tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero-copy sharing`}),`: warehouses and lakehouses increasingly let customers share live tables (Snowflake data sharing, Delta Sharing, BigQuery sharing), reducing the need to copy data at all.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open table formats`}),` such as Apache Iceberg and Delta Lake let several engines read the same tables, which helps when the customer has a different warehouse than your product expects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM-assisted integration`}),`: models are used to propose schema mappings, explain cryptic ERP field names, extract fields from documents and adjudicate borderline entity matches, with human review and tests around them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asset-based orchestration`}),` and native freshness checks make "is this data current?" a first-class question.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-approaches`,children:`Comparison with related approaches`}),`
`,t.jsx(i,{items:[{title:`Batch ELT`,tagline:`Scheduled extracts into a warehouse`,points:[`Simple and cheap`,`Hours of latency`,`Deletes need extra work`,`Best default for analytics and AI context`]},{title:`Log-based CDC`,tagline:`Stream changes from the database log`,points:[`Seconds of latency`,`Captures deletes`,`Needs DBA access and log settings`,`More infrastructure, usually Kafka`]},{title:`Federation`,tagline:`Query sources in place`,points:[`No copy, no sync lag`,`Slow and couples you to source uptime`,`Limited by source permissions`,`Good for small or restricted data`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Enterprise data integration is like `,t.jsx(n.strong,{children:`running the kitchen of a restaurant that buys from twenty suppliers`}),`. Deliveries arrive in different crates, some late, some twice, a few spoiled. You keep a `,t.jsx(n.strong,{children:`receiving log`}),` (the load ledger), inspect deliveries at the back door (contract checks), store raw ingredients unopened in the cold room (the raw zone), and prepare them into standard portions (staging and core). You know that "tomatoes from Farm A" and "Roma tomatoes, A Farms Ltd" are the same supplier (entity resolution), and for every dish you can say which crates went into it (lineage).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`A customer wants their SAP, Salesforce and a weekly Excel file combined into one operational view. How do you approach it?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Discovery first`}),`: which decisions the view supports, which fields are needed, freshness requirements, and who owns each source.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Source inventory and access`}),`: SAP via OData or an approved extractor, Salesforce via the REST or Bulk API with incremental filters, Excel via a watched SharePoint folder. Start access requests immediately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Land raw`}),` with load metadata, then build staging models that type and dedupe each source.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Canonical model`}),` and mapping files per source, plus `,t.jsx(n.strong,{children:`entity resolution`}),` to link SAP customers to Salesforce accounts, with a review queue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contracts and checks`}),` at each boundary, with the Excel file validated hardest because humans edit it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Orchestrate`}),` with whatever the customer runs, make everything idempotent, and `,t.jsx(n.strong,{children:`reconcile`}),` daily against SAP and Salesforce reports.`]}),`
`,t.jsx(n.li,{children:`Ship the first workflow end to end in a couple of weeks, then widen.`}),`
`]})}),`
`,t.jsx(c,{q:`How do you make an incremental load idempotent?`,children:t.jsxs(n.p,{children:[`Make running the same input twice produce the same state. Common tools: each run `,t.jsx(n.strong,{children:`owns a partition`}),` and overwrites it; upserts use `,t.jsx(n.strong,{children:`MERGE on a business key`}),` with a guard so an older version never overwrites a newer one; files and batches are recorded in a `,t.jsx(n.strong,{children:`load ledger`}),` with content hashes so duplicates are skipped; cursors advance only `,t.jsx(n.strong,{children:`after`}),` data is durably written; and staging is deduplicated with a window function keeping the latest version per key. Test by deliberately running the job twice and by replaying an old batch.`]})}),`
`,t.jsxs(c,{q:`The source table has an updated_at column. Why might a high-water mark extract still miss data?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Late commits`}),`: a transaction that started before your extract but committed after it has an `,t.jsx(n.code,{children:`updated_at`}),` older than your new mark.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clock skew`}),` between application servers writing the timestamp.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bulk updates or triggers`}),` that bypass the application and do not touch `,t.jsx(n.code,{children:`updated_at`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hard deletes`}),`, which leave no row to find.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timestamp precision`}),` collisions at the boundary.`]}),`
`]}),t.jsxs(n.p,{children:[`Mitigate with an `,t.jsx(n.strong,{children:`overlap window`}),` and dedupe, periodic full key comparisons for deletes, or switch to `,t.jsx(n.strong,{children:`log-based CDC`}),`, which reads committed changes in order from the transaction log.`]})]}),`
`,t.jsx(c,{q:`How would you design entity resolution for 20 million customer records from five systems?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Standardise`}),` names, addresses, phone numbers and identifiers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blocking`}),` with several keys (postcode plus name prefix, phonetic name code, tax ID) to cut comparisons from quadratic to manageable, unioning candidate pairs for recall.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pairwise scoring`}),` with field similarities combined by a probabilistic model (Fellegi-Sunter, for example with Splink on Spark) or a classifier trained on labelled pairs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Thresholds`}),`: auto-match, auto-reject, and a `,t.jsx(n.strong,{children:`human review band`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clustering`}),` via connected components, with checks on oversized clusters to catch transitive errors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stable golden IDs`}),` with a source-to-golden mapping table and merge events, `,t.jsx(n.strong,{children:`survivorship rules`}),` per attribute, and `,t.jsx(n.strong,{children:`incremental`}),` re-scoring of only changed records.`]}),`
`,t.jsx(n.li,{children:`Measure precision and recall on a labelled sample and report them to the customer.`}),`
`]})}),`
`,t.jsx(c,{q:`What belongs in a data contract and how do you enforce it?`,children:t.jsxs(n.p,{children:[`Schema (names, types, nullability, allowed values), semantics, grain and keys, freshness SLA, quality rules, owner, and a compatibility policy for changes. Enforce it `,t.jsx(n.strong,{children:`at ingest`}),`: validate each batch, block or quarantine on violations depending on severity, and notify the owner automatically. Store contracts in version control, run contract checks in the producer's CI where possible so breaking changes are caught before release, and treat removals and renames as major versions with a deprecation window.`]})}),`
`,t.jsx(c,{q:`How do you handle PII when integrating customer data for an AI use case?`,children:t.jsx(n.p,{children:`Minimise columns, classify and tag PII on ingest, restrict raw zones, apply masking and row-level security for human access, pseudonymise with keyed HMAC or tokenisation when joins are needed, keep data in the contracted region, and support deletion end to end using lineage. Before sending text to an LLM, check the customer's policy and the model provider's data terms, redact identifiers when required, prefer models deployed in the customer's environment for sensitive data, and log what was sent for audit.`})}),`
`,t.jsx(c,{q:`A dashboard number does not match the customer's SAP report. How do you debug it?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agree on the definition`}),` first: filters, status codes, date basis (document date versus posting date), currency and timezone. Many mismatches are definitional.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Check freshness`}),`: when did each side last update?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace lineage`}),` from the dashboard metric back through core and staging to the raw batch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compare at the lowest grain`}),`: export both sides by key and diff to find missing, extra or different rows.`]}),`
`,t.jsxs(n.li,{children:[`Typical causes: dropped rows in a quality filter, duplicates, missed deletes, leading-zero keys, timezone cut-offs. Fix, add a `,t.jsx(n.strong,{children:`reconciliation check`}),`, explain the root cause.`]}),`
`]})}),`
`,t.jsx(c,{q:`Airflow or Dagster for a new customer integration?`,children:t.jsxs(n.p,{children:[`Prefer what the customer's platform team `,t.jsx(n.strong,{children:`already operates`}),` and will support after you leave, because an unowned orchestrator becomes a liability. If you are choosing fresh: Airflow has the largest ecosystem and many managed offerings, and models work as tasks. Dagster models work as `,t.jsx(n.strong,{children:`assets`}),` with built-in lineage, partitions, freshness and checks, which fits data products well. Either way, keep logic in plain, testable code so the orchestrator is replaceable, and make all tasks idempotent and partitioned.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Enterprise integration succeeds on discipline, not clever tools: `,t.jsx(n.strong,{children:`inventory sources and request access early`}),`, `,t.jsx(n.strong,{children:`land raw data unchanged`}),`, load `,t.jsx(n.strong,{children:`incrementally and idempotently`}),`, guard boundaries with `,t.jsx(n.strong,{children:`data contracts and quality checks`}),`, `,t.jsx(n.strong,{children:`resolve entities`}),` with a human review loop, record `,t.jsx(n.strong,{children:`lineage`}),`, `,t.jsx(n.strong,{children:`reconcile`}),` against the customer's own reports, and treat `,t.jsx(n.strong,{children:`PII`}),` carefully from day one. That foundation is what makes the ontology, apps and AI agents on top trustworthy.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};