import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Ontologies & Semantic Layers`,summary:`Modelling a business as objects, links and actions, semantic and metrics layers, mapping raw tables to objects, permissioned write-back, versioning the model, and using an ontology as the tool layer for AI agents.`,level:`Intermediate`,tags:[`ontology`,`semantic layer`,`metrics layer`,`object model`,`actions`,`write-back`,`knowledge graph`,`dbt`,`Cube`,`AI agents`,`tool calling`],order:5};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`ontology`}),` is a shared, typed model of a business: `,t.jsx(n.strong,{children:`objects`}),` (Customer, Order, Plant), `,t.jsx(n.strong,{children:`links`}),` between them (Order placed by Customer), `,t.jsx(n.strong,{children:`properties`}),`, and `,t.jsx(n.strong,{children:`actions`}),` that change them (Reassign Order, Approve Claim) with permissions and validation. A `,t.jsx(n.strong,{children:`semantic layer`}),` maps raw tables onto those concepts and defines `,t.jsx(n.strong,{children:`metrics`}),` once, so every dashboard, app and AI agent means the same thing by "active customer" or "net revenue". For AI, the ontology becomes the `,t.jsx(n.strong,{children:`tool layer`}),`: agents read objects and invoke governed actions instead of writing raw SQL against fifty tables.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ontology`}),` (in enterprise software): a model of the business domain expressed as object types, their properties, the link types between them, and the actions allowed on them. The term comes from philosophy and knowledge representation (OWL, RDF); in operational platforms it means a practical, typed business model backed by data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Object type`}),`: a business concept with an identity, such as `,t.jsx(n.code,{children:`Customer`}),`, `,t.jsx(n.code,{children:`Shipment`}),`, `,t.jsx(n.code,{children:`Claim`}),`, `,t.jsx(n.code,{children:`Machine`}),`. `,t.jsx(n.strong,{children:`Objects`}),` are instances.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Link type`}),`: a typed relationship, such as `,t.jsx(n.code,{children:`Shipment -> contains -> Order`}),` or `,t.jsx(n.code,{children:`Machine -> located_in -> Plant`}),`, with cardinality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Action type`}),`: a named, validated change to objects (create, edit, link, call an external system), with parameters, rules, permissions and side effects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic layer`}),`: a layer between storage and consumers that defines business entities, dimensions, joins and `,t.jsx(n.strong,{children:`metrics`}),` in one place and translates queries into SQL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metrics layer`}),`: the part of a semantic layer focused on metric definitions (measures, filters, time grains, allowed dimensions).`]}),`
`]}),`
`,t.jsx(n.p,{children:`The ontology approach was popularised in operational software by Palantir, whose Foundry platform centres on an ontology of objects, links and actions that applications and AI features build on. This page describes the idea generally; you can build the same pattern with open tools.`}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tables are not the business.`}),` A customer's SAP has `,t.jsx(n.code,{children:`KNA1`}),`, `,t.jsx(n.code,{children:`VBAK`}),` and `,t.jsx(n.code,{children:`VBAP`}),`. Users think in "customer", "order" and "order line". Someone has to translate, and it should happen once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One definition per concept.`}),` Without a shared model, three teams compute "open order" three ways and meetings become arguments about numbers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operational apps need writes.`}),` Dashboards only read. An operational app lets a planner reassign a shipment or approve a claim; that needs a governed way to `,t.jsx(n.strong,{children:`change`}),` data, not just query it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI agents need a vocabulary and safe levers.`}),` An LLM given raw schema guesses joins and meanings. Given typed objects, documented properties and a small set of permissioned actions, it can reason and act reliably (see `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI Agents`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Change is constant.`}),` Source systems migrate (SAP ECC to S/4HANA), tables get renamed. If apps depend on the ontology rather than raw tables, you change the mapping once.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-layers`,children:`The layers`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph Sources["Source systems"]
    ERP["ERP tables"]
    CRM["CRM objects"]
    IOT["Sensor streams"]
  end
  subgraph Data["Integrated data"]
    CORE[("Core tables in warehouse")]
  end
  subgraph Sem["Semantic layer and ontology"]
    OBJ["Object types and links"]
    MET["Metric definitions"]
    ACT["Action types and rules"]
    PERM["Permissions and policies"]
  end
  subgraph Consumers
    APP["Operational apps"]
    BI["BI and dashboards"]
    AGT["AI agents"]
    API["APIs and SDKs"]
  end
  ERP --> CORE
  CRM --> CORE
  IOT --> CORE
  CORE --> OBJ
  CORE --> MET
  OBJ --> APP
  OBJ --> AGT
  MET --> BI
  MET --> AGT
  ACT --> APP
  ACT --> AGT
  PERM --> OBJ
  PERM --> ACT
  OBJ --> API
  ACT -.->|"write-back"| ERP
`})}),`
`,t.jsxs(n.p,{children:[`The ontology sits `,t.jsx(n.strong,{children:`on top of`}),` integrated data (see `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-data-integration`,children:`Enterprise Data Integration`}),`). It does not replace the warehouse; it gives it business meaning and adds a governed write path.`]}),`
`,t.jsx(n.h3,{id:`objects-links-and-properties`,children:`Objects, links and properties`}),`
`,t.jsxs(n.p,{children:[`Start from the `,t.jsx(n.strong,{children:`decisions`}),` users make, not from the tables. In discovery, listen for nouns (things they track) and verbs (things they do). A logistics planner says: "When a `,t.jsx(n.strong,{children:`shipment`}),` is late, I check which `,t.jsx(n.strong,{children:`orders`}),` are on it, which `,t.jsx(n.strong,{children:`customers`}),` are affected, and I `,t.jsx(n.strong,{children:`reroute`}),` it or `,t.jsx(n.strong,{children:`notify`}),` the account manager." That sentence already contains three object types, two link types and two actions.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`classDiagram
  class Customer {
    +string customer_id
    +string name
    +string segment
    +string region
  }
  class Order {
    +string order_id
    +date promised_date
    +decimal net_value
    +string status
  }
  class Shipment {
    +string shipment_id
    +string carrier
    +datetime eta
    +string status
    +reroute(new_carrier)
    +markDelayed(reason)
  }
  class Plant {
    +string plant_code
    +string country
  }
  Customer "1" --> "*" Order : places
  Order "*" --> "*" Shipment : shipped_in
  Shipment "*" --> "1" Plant : departs_from
`})}),`
`,t.jsx(n.p,{children:`Modelling guidelines:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stable primary keys`}),` for every object type. Use the golden ID from entity resolution, not a source system ID that changes on migration.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business names`}),`, with descriptions written for humans and for LLMs: "`,t.jsx(n.code,{children:`net_value`}),`: order value after discounts, excluding tax, in EUR".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Typed properties`}),` with units and enumerations, not free-text strings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Links with cardinality and direction`}),` explicit. Many-to-many links are usually backed by a join table.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Derived properties`}),` (such as `,t.jsx(n.code,{children:`is_late = eta greater than promised_date`}),`) defined once in the model, not in each app.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time`}),`: decide whether objects show current state only or also history, and expose history as its own object type or time series where needed.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`mapping-raw-tables-to-objects`,children:`Mapping raw tables to objects`}),`
`,t.jsxs(n.p,{children:[`Each object type is `,t.jsx(n.strong,{children:`backed`}),` by one or more datasets. The mapping declares which table, which column is the key, how columns map to properties, and how links are derived from foreign keys.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# ontology/objects/shipment.yaml
object_type: Shipment
description: A physical movement of goods from a plant to a customer site.
primary_key: shipment_id
title_property: shipment_id
backing_dataset: core.shipments          # built by the integration pipeline
properties:
  shipment_id:   { column: shipment_id, type: string }
  carrier:       { column: carrier_code, type: string, description: "SCAC code of the carrier" }
  eta:           { column: eta_utc, type: timestamp }
  status:        { column: status, type: enum, values: [planned, in_transit, delivered, delayed, cancelled] }
  plant_code:    { column: plant_code, type: string }
  is_late:
    type: boolean
    expression: "eta_utc > max_promised_date"
    description: "True when the ETA is after the latest promised date of any order on this shipment"
links:
  departs_from:  { to: Plant, cardinality: many_to_one, foreign_key: plant_code }
  orders:        { to: Order, cardinality: many_to_many, via: core.shipment_orders, keys: [shipment_id, order_id] }
security:
  row_filter: "region IN user.regions"    # planners only see their regions
  restricted_properties:
    - { property: carrier_rate, requires_role: logistics_finance }
`})}),`
`,t.jsx(n.p,{children:`In practice the "objects" may be served from the warehouse directly, from an indexed object store for fast lookups and search, or from both. The ontology service keeps the mapping and routes reads appropriately.`}),`
`,t.jsx(n.h3,{id:`semantic-and-metrics-layers`,children:`Semantic and metrics layers`}),`
`,t.jsxs(n.p,{children:[`A semantic layer focuses on `,t.jsx(n.strong,{children:`analytical`}),` consistency: define entities, joins and metrics once and compile queries to SQL. Examples include the dbt Semantic Layer (built on MetricFlow), Cube, LookML in Looker, AtScale, and the semantic models in Power BI. Snowflake and Databricks have also added native semantic and metric definitions.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# dbt-style semantic model and metric (MetricFlow syntax, simplified)
semantic_models:
  - name: orders
    model: ref('fct_orders')
    defaults: { agg_time_dimension: order_date }
    entities:
      - { name: order, type: primary, expr: order_id }
      - { name: customer, type: foreign, expr: customer_id }
    dimensions:
      - { name: order_date, type: time, type_params: { time_granularity: day } }
      - { name: status, type: categorical }
    measures:
      - { name: net_revenue, agg: sum, expr: net_value_eur }
      - { name: order_count, agg: count, expr: order_id }

metrics:
  - name: net_revenue
    label: Net revenue (EUR)
    type: simple
    type_params: { measure: net_revenue }
    filter: "{{ Dimension('order__status') }} != 'cancelled'"
`})}),`
`,t.jsx(n.p,{children:`When someone asks for "net revenue by region last quarter", the semantic layer knows the join path from orders to customers to region, applies the cancelled filter, and generates the SQL. The same definition serves BI tools, notebooks and LLM agents through an API.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Concern`}),t.jsx(n.th,{children:`Semantic or metrics layer`}),t.jsx(n.th,{children:`Operational ontology`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Primary question`}),t.jsx(n.td,{children:`"What is the number?"`}),t.jsx(n.td,{children:`"What is this thing and what can I do with it?"`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main consumers`}),t.jsx(n.td,{children:`BI, analysts, finance`}),t.jsx(n.td,{children:`Operational apps, workflows, agents`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Core constructs`}),t.jsx(n.td,{children:`Entities, dimensions, measures, metrics`}),t.jsx(n.td,{children:`Objects, links, properties, actions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Reads`}),t.jsx(n.td,{children:`Aggregations over large data`}),t.jsx(n.td,{children:`Lookups, traversals, search, plus aggregations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Writes`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Governed actions with validation and audit`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency`}),t.jsx(n.td,{children:`Seconds is fine`}),t.jsx(n.td,{children:`Interactive, sub-second for object views`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical tools`}),t.jsx(n.td,{children:`dbt Semantic Layer, Cube, LookML`}),t.jsx(n.td,{children:`Palantir Foundry Ontology, custom services over a graph or relational store`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Many real systems need `,t.jsx(n.strong,{children:`both`}),`: metrics for "how are we doing" and objects plus actions for "what do I do next". They should share the same keys and definitions.`]}),`
`,t.jsx(n.h3,{id:`actions-and-write-back`,children:`Actions and write-back`}),`
`,t.jsxs(n.p,{children:[`Actions are what turn a read-only model into an `,t.jsx(n.strong,{children:`operational`}),` system. An action type declares:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parameters`}),` with types and validation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Preconditions`}),` ("shipment status must be `,t.jsx(n.code,{children:`in_transit`}),` or `,t.jsx(n.code,{children:`delayed`}),`").`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Permissions`}),`: who may run it, often depending on object attributes ("planners in the shipment's region").`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Effects`}),`: edits to object properties, new links, and `,t.jsx(n.strong,{children:`side effects`}),` such as calling the source system's API.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audit`}),`: who did what, when, with which parameters, and why.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// An action type definition in an ontology service
import { z } from 'zod';

export const rerouteShipment = defineAction({
  name: 'reroute_shipment',
  description: 'Move a delayed shipment to a different carrier. Updates the TMS and notifies affected account managers.',
  objectType: 'Shipment',
  params: z.object({
    shipmentId: z.string(),
    newCarrier: z.string().regex(/^[A-Z]{2,4}$/),
    reason: z.string().min(10),
  }),
  async authorize(user, shipment) {
    return user.roles.includes('planner') && user.regions.includes(shipment.region);
  },
  async validate(shipment, p) {
    if (!['in_transit', 'delayed'].includes(shipment.status)) return 'Only in-transit or delayed shipments can be rerouted';
    if (p.newCarrier === shipment.carrier) return 'New carrier must differ from current carrier';
    return null;
  },
  async apply(ctx, shipment, p) {
    const result = await ctx.integrations.tms.rerouteShipment({   // write-back to the system of record
      shipmentId: shipment.id, carrier: p.newCarrier, idempotencyKey: ctx.actionId,
    });
    await ctx.edit(shipment, { carrier: p.newCarrier, status: 'planned', tmsRef: result.reference });
    await ctx.notify('account_manager', { shipmentId: shipment.id, reason: p.reason });
  },
});
`})}),`
`,t.jsx(n.p,{children:`Write-back design choices:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`System of record wins.`}),` If SAP or the TMS owns the field, the action should call its API, then update the ontology from the response or the next sync. Otherwise the two diverge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ontology-native edits`}),` are fine for data the ontology owns (a planner's comment, a triage label, an override flag), stored in an edits table merged over the backing data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency keys`}),` on external calls, because actions are retried (see `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conflict handling`}),`: if the next sync brings a different value from the source, decide which wins and surface conflicts to users.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Approval flows`}),` for high-impact actions: the action creates a proposal object that a second user approves.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`an-action-through-the-stack`,children:`An action through the stack`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as Planner app
  participant O as Ontology service
  participant P as Policy engine
  participant T as TMS API
  participant A as Audit log
  U->>O: run reroute_shipment SH-4471 carrier DHLX
  O->>P: can user ana run reroute on SH-4471
  P-->>O: allow, region EU matches
  O->>O: validate status delayed and carrier differs
  O->>T: POST reroute with idempotency key
  T-->>O: 200 reference TMS-99812
  O->>O: apply edits to Shipment SH-4471
  O->>A: record actor, params, before and after
  O-->>U: success, shipment now planned with DHLX
`})}),`
`,t.jsx(n.h3,{id:`permissions`,children:`Permissions`}),`
`,t.jsxs(n.p,{children:[`Permissions in an ontology are usually `,t.jsx(n.strong,{children:`richer than table grants`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Object-level and row-level`}),`: a planner sees shipments in their regions; a claims handler sees claims assigned to their team.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Property-level`}),`: margin and carrier rates hidden from most roles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Action-level`}),`: who can run which action, possibly conditional on object state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Propagation`}),`: permissions often follow links and lineage; if the source dataset is restricted, derived objects inherit the restriction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enforcement for agents`}),`: an AI agent must act `,t.jsx(n.strong,{children:`on behalf of`}),` a user with that user's permissions, never with a superuser service account. See `,t.jsx(n.a,{href:`#/security/authn-authz`,children:`Authentication and Authorization`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`versioning-the-model`,children:`Versioning the model`}),`
`,t.jsxs(n.p,{children:[`The ontology is an API that many apps and agents depend on, so treat changes like API changes (see `,t.jsx(n.a,{href:`#/communication/api-versioning`,children:`API Versioning`}),`):`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model as code`}),`: object, link and action definitions live in Git, reviewed and deployed through CI (see `,t.jsx(n.a,{href:`#/delivery/ci-cd-pipelines`,children:`CI/CD Pipelines`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Additive changes`}),` (new optional property, new link, new action) are backward compatible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Breaking changes`}),` (rename, type change, removal, changed action semantics) go through `,t.jsx(n.strong,{children:`expand and contract`}),`: add the new field, migrate consumers, then remove the old one (the same idea as `,t.jsx(n.a,{href:`#/delivery/zero-downtime-db-migrations`,children:`Zero-Downtime DB Migrations`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Branches or staging environments`}),` let you test a model change against real data before promoting it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Usage tracking`}),`: know which apps, dashboards and agent tools use each property before you change it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version actions explicitly`}),`: an agent prompt or workflow that calls `,t.jsx(n.code,{children:`reroute_shipment`}),` v1 should not silently get different side effects.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Draft
  Draft --> Review: pull request
  Review --> Draft: changes requested
  Review --> Staging: merged
  Staging --> Production: checks and impact report pass
  Production --> Deprecated: replacement released
  Deprecated --> Removed: no remaining consumers
  Removed --> [*]
`})}),`
`,t.jsx(n.h2,{id:`the-ontology-as-the-tool-layer-for-ai-agents`,children:`The ontology as the tool layer for AI agents`}),`
`,t.jsxs(n.p,{children:[`This is where the idea has become especially valuable. Agents need `,t.jsx(n.strong,{children:`tools`}),` (see `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`}),`). Options:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Raw SQL over the warehouse`}),`: maximally flexible, but the model must guess joins and meanings, may produce expensive or wrong queries, and permissions are coarse.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hand-written tools per use case`}),`: safe but slow to build, and each team builds overlapping tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools generated from the ontology`}),`: every object type gives search and get tools, every link gives a traversal, every metric gives a query tool, and every action type gives a write tool, all with typed schemas and descriptions taken from the model and all enforcing the `,t.jsx(n.strong,{children:`calling user's`}),` permissions.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Option 3 scales: add an action to the model and every agent can use it, with the same validation and audit as the human app.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Generating agent tools from ontology definitions
def tools_from_ontology(ontology, user):
    tools = []
    for ot in ontology.object_types(visible_to=user):
        tools.append({
            "name": f"search_{ot.api_name}",
            "description": f"Search {ot.display_name} objects. {ot.description}",
            "input_schema": ot.filter_schema(),       # typed filters on visible properties
        })
        for link in ot.links:
            tools.append({
                "name": f"get_{ot.api_name}_{link.name}",
                "description": f"Follow '{link.name}' from a {ot.display_name} to {link.target.display_name}.",
                "input_schema": {"type": "object", "properties": {"id": {"type": "string"}}, "required": ["id"]},
            })
    for metric in ontology.metrics(visible_to=user):
        tools.append({"name": f"metric_{metric.name}", "description": metric.description,
                      "input_schema": metric.query_schema()})   # allowed dimensions, time range
    for action in ontology.actions(executable_by=user):
        tools.append({"name": action.name, "description": action.description,
                      "input_schema": action.param_schema(),
                      "annotations": {"destructive": action.is_destructive, "requires_confirmation": action.high_impact}})
    return tools
`})}),`
`,t.jsx(n.p,{children:`These tools can be exposed over MCP so any compliant agent framework can use them. Key design points:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Descriptions are prompts.`}),` Clear property and action descriptions in the model directly improve agent accuracy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read freely, write carefully.`}),` Reads can run autonomously; high-impact actions should require human confirmation or go through an approval flow (see `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bounded results`}),`: search tools return a page of objects with key properties, not whole tables, to protect context windows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metrics through the semantic layer`}),`, so "revenue" from an agent equals "revenue" on the CFO's dashboard. This is often more reliable than letting the model write SQL from scratch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Same audit trail`}),` for agent actions and human actions, tagged with the agent and the user it acted for.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluate`}),` the agent on realistic tasks against a staging copy of the ontology (see `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`).`]}),`
`]}),`
`,t.jsx(c,{title:`An AI agent handling a late shipment through the ontology`,height:400,nodes:[{id:`user`,label:`Planner`,sub:`chat in ops app`,x:8,y:50,kind:`user`},{id:`agent`,label:`Agent`,sub:`LLM with tools`,x:32,y:50,kind:`service`},{id:`onto`,label:`Ontology service`,sub:`objects, actions`,x:58,y:20,kind:`service`},{id:`sem`,label:`Semantic layer`,sub:`metrics`,x:58,y:80,kind:`service`},{id:`wh`,label:`Warehouse`,sub:`backing data`,x:85,y:50,kind:`db`},{id:`tms`,label:`TMS`,sub:`system of record`,x:85,y:15,kind:`external`}],steps:[{from:`user`,to:`agent`,label:`Which late shipments hurt key accounts this week?`,detail:`The agent receives tools generated from the ontology, filtered to what this planner is allowed to see and do.`},{from:`agent`,to:`onto`,label:`search_shipment is_late=true region=EU`,detail:`A typed search on the derived is_late property. The ontology applies the planner row filter automatically.`},{from:`onto`,to:`wh`,label:`query backing dataset`,detail:`The ontology compiles the filter into SQL on core.shipments and returns the first 20 matches with key properties.`},{from:`agent`,to:`onto`,label:`get_shipment_orders, get_order_customer`,detail:`The agent follows links to find affected orders and customers instead of guessing joins.`},{from:`agent`,to:`sem`,label:`metric_net_revenue by customer, trailing 12 months`,detail:`Account importance comes from the governed revenue metric, so it matches the finance dashboard.`},{from:`agent`,to:`user`,label:`Proposes rerouting SH-4471 to DHLX`,tone:`warn`,detail:`reroute_shipment is marked high impact, so the agent proposes it with reasoning and waits for confirmation.`},{from:`user`,to:`agent`,label:`Approve`,tone:`ok`,detail:`The planner confirms. The agent calls the action as the planner, not as a service account.`},{from:`onto`,to:`tms`,label:`reroute via TMS API, audit logged`,tone:`ok`,detail:`The same action code the app uses validates, writes back to the TMS with an idempotency key, updates the object and records an audit entry tagged with agent and user.`}]}),`
`,t.jsx(n.h2,{id:`building-one-in-practice`,children:`Building one in practice`}),`
`,t.jsx(n.p,{children:`You do not need a specific platform to apply these ideas. A pragmatic stack inside a customer environment:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integrated data`}),` in the customer's warehouse or lakehouse.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model definitions`}),` in YAML or code in a Git repo: object types, links, actions, permissions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A semantic layer`}),` (dbt Semantic Layer, Cube or the warehouse's own) for metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`An ontology service`}),` that reads the definitions, serves typed object APIs (REST or GraphQL), executes actions, enforces policy (for example with OPA or Cedar), and writes audit logs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`An object index`}),` (PostgreSQL, a search engine, or a graph database when traversals dominate; see `,t.jsx(n.a,{href:`#/data-storage/graph-databases`,children:`Graph Databases`}),`) for fast object lookups.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Generated SDKs and MCP tools`}),` for apps and agents.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Start with the `,t.jsx(n.strong,{children:`three to five object types`}),` the first workflow needs. Ontologies that try to model the whole enterprise up front tend to stall in committee.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Palantir Foundry and AIP`}),` centre operational apps and AI features on an ontology of objects, links and actions, with permissions applied to both data and actions. This is the best-known example of the pattern.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic layers in analytics`}),`: Looker's LookML, the dbt Semantic Layer with MetricFlow, Cube and Power BI semantic models are widely used to give consistent metrics across tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Knowledge graphs`}),`: many large companies run enterprise knowledge graphs, often on RDF or property graph databases, to link products, customers and documents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Industry models`}),`: standards such as FIBO in finance and HL7 FHIR resources in healthcare provide shared object definitions that teams map their data onto.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Text to SQL with semantic grounding`}),`: teams commonly report that giving LLMs a semantic model or curated metrics improves answer accuracy compared to raw schemas.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`One shared definition of business concepts and metrics across apps, BI and agents`,`Apps and agents insulated from source system changes`,`Governed write-back with validation, permissions and audit`,`Generated, typed tools make agents safer and faster to build`,`Users and LLMs both reason in business language`],cons:[`Modelling takes real time and domain access to get right`,`Another layer to operate, secure and version`,`Write-back introduces sync conflicts with systems of record`,`Risk of over-modelling the whole enterprise before delivering value`,`Platform lock-in if the model lives only in a proprietary tool`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` when several apps, teams or agents need the same concepts, when users need to take actions and not only read, or when an AI agent must act on enterprise data safely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a semantic layer`}),` whenever multiple tools compute the same metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` a full ontology for a single dashboard or a one-off analysis; a few well-named views are enough.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` modelling concepts nobody has a workflow for yet.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model from decisions and workflows`}),`, using the customer's words.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep the model in Git`}),`, deployed via CI, with owners per object type.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write descriptions for humans and models`}),`, including units, edge cases and examples.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use golden IDs`}),` from entity resolution as primary keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Define metrics once`}),` in the semantic layer and reference them everywhere.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Route writes to the system of record`}),` when it owns the data, with idempotency and conflict handling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enforce permissions in the ontology service`}),`, and make agents act as the user.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version and deprecate`}),` with expand and contract and usage tracking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start small`}),` and grow with each new workflow.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mirroring source tables`}),` one to one, which adds a layer without adding meaning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ambiguous names`}),`: "status" on five object types with different value sets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hidden business logic in apps`}),`: derived properties computed differently in each front end.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent tools with superuser credentials`}),`, bypassing row-level permissions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-back that only updates the ontology`}),`, so SAP and the app disagree after the next sync.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silent breaking changes`}),` that break dashboards and agent prompts overnight.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Committee modelling`}),`: months of workshops before the first app ships.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ontologies as agent tool layers`}),`: platforms increasingly expose objects, metrics and actions as typed tools for LLM agents, often over the Model Context Protocol, instead of raw database access.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic layers for LLMs`}),`: semantic layer vendors and warehouses now offer APIs aimed at AI assistants so natural language questions compile into governed metric queries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open semantic interchange`}),`: there are industry efforts to standardise semantic model definitions across tools so metrics are portable between BI products, warehouses and AI systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Knowledge graphs plus retrieval`}),`: graph-based retrieval (GraphRAG style approaches) uses entity and relationship structure to improve answers over enterprise documents (see `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`}),`).`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Semantic layer`,tagline:`Consistent metrics and dimensions`,points:[`Read only, analytical`,`Compiles queries to SQL`,`Serves BI and agents asking for numbers`,`Examples: dbt Semantic Layer, Cube, LookML`]},{title:`Operational ontology`,tagline:`Objects, links and actions`,points:[`Reads and governed writes`,`Interactive object views and workflows`,`Permissions on data and actions`,`Natural tool layer for agents`]},{title:`Knowledge graph`,tagline:`Entities and relationships as a graph`,points:[`Flexible schema, RDF or property graph`,`Strong at traversal and inference`,`Often read-focused`,`Can back an ontology service`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Raw tables are like the `,t.jsx(n.strong,{children:`wiring and plumbing behind the walls`}),` of a building. An ontology is the `,t.jsx(n.strong,{children:`floor plan and the labelled controls`}),`: rooms (objects), doors between them (links), and switches, thermostats and locks (actions), each with rules about who may use them. Visitors and staff navigate by the floor plan, not by tracing pipes. A semantic layer is the `,t.jsx(n.strong,{children:`building's meter panel`}),`: everyone reads electricity and water usage from the same calibrated meters instead of estimating it themselves. An AI agent is a new staff member: hand it the floor plan and a keycard with the right access, not a wrench and the blueprints of the pipes.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is an ontology in the context of enterprise software, and how is it different from a database schema?`,children:t.jsxs(n.p,{children:[`A schema describes how data is `,t.jsx(n.strong,{children:`stored`}),`: tables, columns, keys, optimised for the storage engine and often for one source system. An ontology describes the `,t.jsx(n.strong,{children:`business`}),`: object types, properties with business meaning, typed links between objects, and actions that may change them, with permissions. One object type can be backed by several tables from several systems, and the same table can feed several objects. The ontology is a stable contract for apps and agents that survives source system changes, and it includes the `,t.jsx(n.strong,{children:`write path`}),` (actions), which a schema does not.`]})}),`
`,t.jsx(s,{q:`How would you design the ontology for a logistics customer starting from scratch?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Discovery`}),`: shadow planners and dispatchers, collect nouns and verbs from their workflows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`First slice`}),`: the objects and actions for one high-value workflow, for example late shipment handling: Shipment, Order, Customer, Carrier, Plant, with actions reroute_shipment and notify_customer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Back each object`}),` with integrated datasets, golden IDs, typed properties and derived properties such as is_late.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Links`}),` with cardinality from foreign keys and join tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Permissions`}),`: region-based row filters, restricted cost properties, role-based actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-back`}),` to the TMS through its API with idempotency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ship an app`}),` on it within weeks, then grow the model with each new workflow and keep it versioned in Git.`]}),`
`]})}),`
`,t.jsxs(s,{q:`Why give an AI agent ontology tools instead of SQL access to the warehouse?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meaning`}),`: typed objects with descriptions remove guesswork about joins, units and status codes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistency`}),`: metrics come from the semantic layer, so answers match official numbers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safety`}),`: permissions are enforced per user at object, property and action level; raw SQL usually runs as a broad service account.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Writes`}),`: actions include validation, approvals, idempotent write-back and audit. Free-form SQL writes would bypass all of that.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and reliability`}),`: bounded searches avoid runaway queries and context overflow.`]}),`
`]}),t.jsx(n.p,{children:`SQL access can still be useful for exploratory analysis by trusted users, ideally read-only and sandboxed.`})]}),`
`,t.jsx(s,{q:`How do you handle write-back when the source system of record also changes the same data?`,children:t.jsxs(n.p,{children:[`Decide `,t.jsx(n.strong,{children:`ownership per field`}),`. If the ERP or TMS owns it, the action calls the source API first and the ontology reflects the result, so the next sync agrees. If the ontology owns it (comments, triage labels, overrides), store edits in an edits layer merged over backing data. Use `,t.jsx(n.strong,{children:`idempotency keys`}),` on external calls, record the source version you edited, and on sync detect conflicts where the source changed the field after your edit; surface them to users or apply a documented rule. Never let the app silently show a value the system of record does not have.`]})}),`
`,t.jsx(s,{q:`What is the difference between a semantic layer and an ontology, and do you need both?`,children:t.jsxs(n.p,{children:[`A semantic layer standardises `,t.jsx(n.strong,{children:`analytical`}),` definitions: entities, dimensions, joins and metrics, compiled to SQL for BI and analytics. An ontology models `,t.jsx(n.strong,{children:`operational`}),` objects, links and actions with governed writes, for apps, workflows and agents. Many deployments need both: metrics to see how the business is doing, objects and actions to decide and act. They should share keys and definitions, for example the Customer object and the customer entity in the metric model should use the same golden ID and the same definition of active.`]})}),`
`,t.jsx(s,{q:`How do you version an ontology that dozens of apps and agents depend on?`,children:t.jsxs(n.p,{children:[`Keep definitions in Git and deploy through CI with validation. Additive changes ship freely. Breaking changes use `,t.jsx(n.strong,{children:`expand and contract`}),`: add the new property or action version, migrate consumers using usage tracking to find them, then deprecate and remove the old one after a window. Test model changes on a branch or staging environment against real data, publish changelogs, and version actions explicitly so agent workflows do not silently change behaviour. Generated SDKs and tool schemas should be versioned along with the model.`]})}),`
`,t.jsx(s,{q:`How do permissions work when an agent acts through the ontology?`,children:t.jsxs(n.p,{children:[`The agent runs `,t.jsx(n.strong,{children:`on behalf of a user`}),` with a delegated, scoped token. The ontology service evaluates every read and action against that user's permissions: row filters, restricted properties and action rules. Tools offered to the agent are filtered to what the user can do. High-impact actions require explicit user confirmation or a second approver. Audit records include both the user and the agent identity. This prevents the confused deputy problem where an agent with broad credentials does something the user could not.`]})}),`
`,t.jsxs(s,{q:`What are signs an ontology project is going wrong?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Months of modelling workshops and no app in production.`}),`
`,t.jsx(n.li,{children:`Object types that mirror source tables one to one.`}),`
`,t.jsx(n.li,{children:`Multiple definitions of the same concept, or descriptions left empty.`}),`
`,t.jsx(n.li,{children:`Apps recomputing derived properties themselves.`}),`
`,t.jsx(n.li,{children:`Writes going around the ontology directly to sources.`}),`
`,t.jsx(n.li,{children:`Breaking changes discovered by users the next morning.`}),`
`,t.jsx(n.li,{children:`Agents given admin credentials "for now".`}),`
`]}),t.jsx(n.p,{children:`The fix is usually to refocus on one workflow, ship it, and grow the model from real use.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`An ontology turns integrated data into a `,t.jsx(n.strong,{children:`shared model of the business`}),`: objects, links and properties with clear meaning, plus `,t.jsx(n.strong,{children:`actions`}),` that change the world with validation, permissions, write-back and audit. A semantic layer makes `,t.jsx(n.strong,{children:`metrics`}),` consistent. Together they let operational apps and `,t.jsx(n.strong,{children:`AI agents`}),` work in business language through generated, permissioned tools. Model from workflows, start small, keep the model in Git, version it like an API, and always enforce the calling user's permissions.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};