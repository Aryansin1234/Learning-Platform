import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Case Study: Operational Data Platform for a Manufacturer`,summary:`An end-to-end forward deployed engagement and system design: integrating ERP, MES, IoT sensors and spreadsheets across plants, entity resolution of parts and suppliers, an ontology of plants, lines, orders and parts, a supply-disruption app with write-back actions, an LLM assistant over the ontology, hybrid on-prem deployment, data freshness and adoption by plant managers.`,level:`Advanced`,tags:[`FDE`,`case study`,`manufacturing`,`ontology`,`entity resolution`,`ERP`,`MES`,`IoT`,`write-back`,`hybrid deployment`,`data freshness`,`LLM assistant`],order:11};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An industrial components manufacturer (fictional: "Northfield Industries", 9 plants in 4 countries) loses revenue every time a supplier is late, because nobody can see quickly which customer orders depend on which delayed parts. The forward deployed team builds, in about 16 weeks, an `,t.jsx(n.strong,{children:`operational data platform`}),`: pipelines from two ERPs, three MES products, plant historians and IoT sensors, and dozens of planner spreadsheets; `,t.jsx(n.strong,{children:`entity resolution`}),` that merges the same part and supplier across systems; an `,t.jsx(n.strong,{children:`ontology`}),` of plants, lines, orders, parts, suppliers and shipments; a `,t.jsx(n.strong,{children:`supply-disruption app`}),` where planners see impact and take `,t.jsx(n.strong,{children:`write-back actions`}),` (expedite, re-allocate stock, re-sequence a line) that flow back to the ERP; and an `,t.jsx(n.strong,{children:`LLM assistant`}),` that answers questions by querying the ontology instead of guessing. It runs `,t.jsx(n.strong,{children:`hybrid`}),`: plant connectors on-prem, the platform in the customer's cloud tenancy. Success depended less on the tech than on `,t.jsx(n.strong,{children:`freshness people could trust`}),` and `,t.jsx(n.strong,{children:`plant managers actually using it`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`operational data platform`}),` integrates the systems that run a business into one consistent, live model that people and applications act on, not just report from. The difference from a data warehouse is the direction of travel: a warehouse answers "what happened last quarter", an operational platform answers "what should we do in the next two hours" and lets you `,t.jsx(n.strong,{children:`do it`}),` through governed actions that write back to source systems.`]}),`
`,t.jsxs(n.p,{children:[`The core of it is an `,t.jsx(n.strong,{children:`ontology`}),`: business objects (Part, Supplier, Order, Line), their links, and the actions allowed on them, mapped onto the underlying tables. See `,t.jsx(n.a,{href:`#/forward-deployed/ontologies-semantic-layer`,children:`Ontologies and the semantic layer`}),`.`]}),`
`,t.jsx(n.h2,{id:`the-engagement-at-a-glance`,children:`The engagement at a glance`}),`
`,t.jsx(n.h3,{id:`customer-situation`,children:`Customer situation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Two ERPs after an acquisition (one SAP-based, one a mid-market ERP in the acquired plants), each with its own part numbers and supplier master.`}),`
`,t.jsx(n.li,{children:`Three different MES products across plants, plus paper and spreadsheets on older lines.`}),`
`,t.jsx(n.li,{children:`Machine data in plant historians and newer IoT gateways publishing over MQTT.`}),`
`,t.jsx(n.li,{children:`Planners rebuild a "shortage list" every morning in Excel by exporting from both ERPs and phoning suppliers. It takes 2 to 3 hours and is stale by lunch.`}),`
`,t.jsx(n.li,{children:`A recent supplier fire caused weeks of late shipments; it took days to work out which customer orders were affected.`}),`
`]}),`
`,t.jsx(n.h3,{id:`stakeholder-map`,children:`Stakeholder map`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Stakeholder`}),t.jsx(n.th,{children:`What they care about`}),t.jsx(n.th,{children:`How we worked with them`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`COO (executive sponsor)`}),t.jsx(n.td,{children:`On-time delivery, working capital`}),t.jsx(n.td,{children:`Monthly steering, owns the metrics`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`VP Supply Chain`}),t.jsx(n.td,{children:`Shortage response, supplier performance`}),t.jsx(n.td,{children:`Weekly product owner`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plant managers (9)`}),t.jsx(n.td,{children:`Throughput, not being surprised, their own autonomy`}),t.jsx(n.td,{children:`Site visits, a champion per plant`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Planners and buyers`}),t.jsx(n.td,{children:`Less spreadsheet work, fewer calls`}),t.jsx(n.td,{children:`Daily users, co-designed the app`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Corporate IT and ERP team`}),t.jsx(n.td,{children:`ERP stability, change control`}),t.jsx(n.td,{children:`Approved connectors and write-back BAPIs or APIs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OT and plant engineering`}),t.jsx(n.td,{children:`Safety and network isolation of machines`}),t.jsx(n.td,{children:`Owned the plant network zones and gateways`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CISO`}),t.jsx(n.td,{children:`Data leaving plants, remote access`}),t.jsx(n.td,{children:`Architecture review, network design sign-off`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Finance`}),t.jsx(n.td,{children:`Inventory value, expedite cost`}),t.jsx(n.td,{children:`Defined cost fields for actions`})]})]})]}),`
`,t.jsx(n.h3,{id:`success-metrics-agreed-in-week-2`,children:`Success metrics agreed in week 2`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time to impact`}),`: from supplier delay notice to list of affected customer orders, from days to under 15 minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Planner time`}),` on the daily shortage list: from 2 to 3 hours to under 30 minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`On-time-in-full (OTIF)`}),` for orders affected by shortages: improve by a measurable amount within two quarters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expedite cost`}),` per quarter: no increase while OTIF improves.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adoption`}),`: weekly active use by planners and plant managers in all pilot plants.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`engagement-timeline`,children:`Engagement timeline`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Week`}),t.jsx(n.th,{children:`Focus`}),t.jsx(n.th,{children:`Output`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Discovery: two plant visits, sit with planners, list every system and spreadsheet`}),t.jsx(n.td,{children:`System map, shortage process map`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Pick the wedge: supply disruption for two pilot plants`}),t.jsx(n.td,{children:`Signed metrics and scope`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`Network and access: on-prem connector host per plant, read-only ERP users`}),t.jsx(n.td,{children:`Data flowing from one plant`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`Raw ingestion of ERP orders, BOMs, inventory, POs`}),t.jsx(n.td,{children:`Landing zone with lineage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`Entity resolution v1 for parts and suppliers`}),t.jsx(n.td,{children:`Match report reviewed by buyers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`6`}),t.jsx(n.td,{children:`Ontology v1: Plant, Line, Part, Supplier, PO, Order, Inventory`}),t.jsx(n.td,{children:`Object graph for two plants`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`7`}),t.jsx(n.td,{children:`Disruption app v0: supplier delay to affected orders`}),t.jsx(n.td,{children:`First demo to planners`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`8`}),t.jsx(n.td,{children:`MES and IoT signals: line status, output rates`}),t.jsx(n.td,{children:`Line capacity in the ontology`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`9`}),t.jsx(n.td,{children:`Spreadsheet ingestion with owners and schemas`}),t.jsx(n.td,{children:`Expedite tracker replaced`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`10`}),t.jsx(n.td,{children:`Write-back actions with approval: expedite, reallocate stock`}),t.jsx(n.td,{children:`Actions in ERP test system`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`11`}),t.jsx(n.td,{children:`LLM assistant over the ontology, read-only`}),t.jsx(n.td,{children:`Assistant pilot with 5 planners`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`12`}),t.jsx(n.td,{children:`Freshness SLAs, monitoring, runbooks`}),t.jsx(n.td,{children:`Freshness dashboard`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`13-14`}),t.jsx(n.td,{children:`Pilot in two plants, daily stand-ups with planners`}),t.jsx(n.td,{children:`Usage and impact data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`15-16`}),t.jsx(n.td,{children:`Hardening, handover, rollout plan for 7 more plants`}),t.jsx(n.td,{children:`Plant onboarding playbook`})]})]})]}),`
`,t.jsx(r,{type:`tip`,children:t.jsx(n.p,{children:`Week 7 mattered most. A rough app that answered one real question ("the fastener supplier is two weeks late, which orders ship late?") with real data was worth more than any architecture deck. Planners started asking for features, which is the signal that the wedge is right.`})}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ingest`}),` ERP (orders, BOMs, routings, inventory, purchase orders, supplier master), MES (work orders, line status, scrap), IoT and historian data (machine state, output counts) and governed spreadsheets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resolve entities`}),`: one Part and one Supplier across ERPs and spreadsheets, with traceable source records.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ontology`}),`: typed objects, links and actions for plants, lines, work centres, parts, suppliers, purchase orders, shipments, customer orders and inventory lots.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disruption app`}),`: given a supplier or part delay, show affected work orders and customer orders, available stock across plants, alternate suppliers and options with cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-back actions`}),`: expedite a PO, transfer stock between plants, change line sequence, notify a customer; with approval rules and audit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Assistant`}),`: natural-language questions answered from the ontology with citations to objects.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness`}),`: inventory and PO status within 15 minutes; line status within 1 minute; BOMs daily.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plant autonomy`}),`: a plant keeps running if the cloud link is down; connectors buffer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OT safety`}),`: no inbound connections into machine networks; read-only from the OT side.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Correctness of write-back`}),`: idempotent, validated, auditable, reversible where the ERP allows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Access control`}),`: plant managers see their plant in detail; corporate sees all; suppliers see nothing.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Replacing either ERP or MES.`}),`
`,t.jsx(n.li,{children:`Closed-loop machine control.`}),`
`,t.jsx(n.li,{children:`Full production scheduling optimisation in phase one.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-estimates`,children:`Step 2: Estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 9 plants, 120 lines, 2,000 connected machines, 80K active part numbers per ERP, 6K suppliers across both, 40K open POs, 15K open customer orders.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sensor messages`}),t.jsx(n.td,{children:`2,000 machines x 1 message per second`}),t.jsx(n.td,{children:`about 2,000 per second, about 170M per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Aggregated line signals`}),t.jsx(n.td,{children:`120 lines x 1 per 10 s`}),t.jsx(n.td,{children:`about 1M per day into the ontology`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ERP change records`}),t.jsx(n.td,{children:`orders, POs, inventory movements`}),t.jsx(n.td,{children:`a few hundred thousand per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Part records before resolution`}),t.jsx(n.td,{children:`2 ERPs x 80K plus spreadsheets`}),t.jsx(n.td,{children:`about 170K`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Candidate pairs after blocking`}),t.jsx(n.td,{children:`blocks by normalised description and supplier`}),t.jsx(n.td,{children:`a few million, not 170K squared`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ontology objects`}),t.jsx(n.td,{children:`parts, POs, orders, lots, lines`}),t.jsx(n.td,{children:`low tens of millions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw sensor storage`}),t.jsx(n.td,{children:`170M x 100 B`}),t.jsx(n.td,{children:`about 17 GB per day before compression`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~2K/s`,label:`raw sensor messages across plants`},{value:`15 min`,label:`freshness target for inventory and POs`},{value:`1 min`,label:`freshness target for line status`},{value:`~170K`,label:`part records before entity resolution`},{value:`9`,label:`plants, 2 in the pilot`}]}),`
`,t.jsxs(n.p,{children:[`Sensor data is the only high-volume stream, and most of it should be `,t.jsx(n.strong,{children:`aggregated at the edge`}),`. The ontology needs line state and rates, not every vibration reading.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.p,{children:`Applications and the assistant talk to the ontology, never directly to raw tables.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET /v1/objects/Part/prt_20311?include=suppliers,openPOs,inventory
-> { "id": "prt_20311", "name": "M8 hex bolt zinc", "sourceIds": ["SAP:100-4471", "MX:FB-0088"],
     "inventory": [ { "plant": "PL-03", "onHand": 12000, "freshAsOf": "2026-12-31T08:55:00Z" } ] }

POST /v1/queries/impact
{ "trigger": { "type": "SupplierDelay", "supplierId": "sup_771", "days": 14 } }
-> { "affectedWorkOrders": 38, "affectedCustomerOrders": 12, "revenueAtRisk": 1840000,
     "options": [ "opt_1", "opt_2" ] }

POST /v1/actions/TransferStock
Idempotency-Key: act_5531
{ "partId": "prt_20311", "fromPlant": "PL-05", "toPlant": "PL-03", "quantity": 8000 }
-> 202 { "actionId": "act_5531", "status": "PENDING_APPROVAL" }
`})}),`
`,t.jsx(n.p,{children:`Actions are typed, declared in the ontology with parameters, validation, required approvals and the write-back target.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`action: TransferStock
objectType: InventoryLot
parameters:
  partId: Part
  fromPlant: Plant
  toPlant: Plant
  quantity: integer
validation:
  - quantity > 0
  - quantity <= fromPlant.inventory(partId).unrestricted
approval:
  - when: valueAtCost > 50000
    role: plant_manager_from
writeBack:
  system: erp_sap
  operation: create_stock_transport_order
  idempotencyField: external_reference
audit: true
`})}),`
`,t.jsx(n.h2,{id:`step-4-data-model-the-ontology`,children:`Step 4: Data model: the ontology`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`classDiagram
  class Plant {
    region
    timezone
  }
  class Line {
    status
    ratePerHour
  }
  class Part {
    canonicalName
    sourceIds
  }
  class Supplier {
    canonicalName
    riskScore
  }
  class PurchaseOrder {
    dueDate
    confirmedDate
  }
  class WorkOrder {
    plannedStart
    status
  }
  class CustomerOrder {
    promisedDate
    value
  }
  class InventoryLot {
    quantity
    freshAsOf
  }
  Plant "1" --> "*" Line
  Line "1" --> "*" WorkOrder
  WorkOrder "*" --> "*" Part : consumes
  Part "*" --> "*" Supplier : suppliedBy
  PurchaseOrder "*" --> "1" Supplier
  PurchaseOrder "*" --> "1" Part
  CustomerOrder "1" --> "*" WorkOrder : fulfilledBy
  InventoryLot "*" --> "1" Part
  InventoryLot "*" --> "1" Plant
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`Contents`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw`}),t.jsx(n.td,{children:`Exact copies of source extracts and events`}),t.jsx(n.td,{children:`Immutable, partitioned by source and day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Clean`}),t.jsx(n.td,{children:`Typed, deduplicated, units and time zones normalised`}),t.jsx(n.td,{children:`One pipeline per source table`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Resolved`}),t.jsx(n.td,{children:`Canonical Part and Supplier with crosswalk to source IDs`}),t.jsx(n.td,{children:`Output of entity resolution, versioned`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ontology`}),t.jsx(n.td,{children:`Objects, links, actions backed by resolved datasets`}),t.jsx(n.td,{children:`What apps and the assistant read`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Action log`}),t.jsx(n.td,{children:`Every proposed and executed action`}),t.jsx(n.td,{children:`Source for audit and for closing the loop`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Plant["Each plant (on-prem)"]
    ERPA["ERP instance"]
    MES["MES"]
    HIST["Historian"]
    GW["IoT gateway MQTT"]
    CONN["Edge connector and buffer"]
  end
  subgraph Cloud["Customer cloud tenancy"]
    LAND[("Raw landing zone")]
    PIPE["Pipelines clean and resolve"]
    ER["Entity resolution"]
    ONT[("Ontology store and index")]
    APP["Disruption app"]
    ASST["LLM assistant"]
    ACT["Action service"]
    MON["Freshness and quality monitors"]
  end
  SHEETS["Planner spreadsheets"]
  ERPA --> CONN
  MES --> CONN
  HIST --> CONN
  GW --> CONN
  CONN -- "outbound only" --> LAND
  SHEETS --> LAND
  LAND --> PIPE
  PIPE --> ER
  ER --> ONT
  PIPE --> ONT
  ONT --> APP
  ONT --> ASST
  APP --> ACT
  ASST -- "proposes" --> ACT
  ACT -- "write-back via connector" --> CONN
  CONN --> ERPA
  MON --> PIPE
  MON --> ONT
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge connector per plant`}),`: runs on a hardened VM in the plant DMZ, pulls from ERP, MES and historian, subscribes to the MQTT broker, aggregates sensor data, buffers when the link is down and connects `,t.jsx(n.strong,{children:`outbound only`}),` to the cloud.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Landing zone`}),`: raw, immutable, with lineage from every downstream row to a source extract.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pipelines`}),`: incremental, scheduled or streaming per source; see `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`Batch vs stream`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ontology store`}),`: object tables plus a link index and a search index, served through an API with row and column level permissions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Action service`}),`: validates, routes approvals, writes back through the connector, records outcomes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-integrating-the-sources`,children:`Step 6: Deep dive: integrating the sources`}),`
`,t.jsxs(n.p,{children:[`Each source type has its own failure pattern. See `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-data-integration`,children:`Enterprise data integration`}),`.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Source`}),t.jsx(n.th,{children:`How we read it`}),t.jsx(n.th,{children:`Freshness`}),t.jsx(n.th,{children:`Typical problem`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SAP-based ERP`}),t.jsx(n.td,{children:`Change data via the vendor's extraction tooling or table-level CDC on replicated DB, approved by ERP team`}),t.jsx(n.td,{children:`5 to 15 min`}),t.jsx(n.td,{children:`Custom Z-fields with tribal meaning`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Mid-market ERP`}),t.jsx(n.td,{children:`Database views on a read replica, polled by updated timestamp`}),t.jsx(n.td,{children:`15 min`}),t.jsx(n.td,{children:`Timestamps not updated on some edits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MES (3 products)`}),t.jsx(n.td,{children:`Vendor REST APIs or database views`}),t.jsx(n.td,{children:`1 to 5 min`}),t.jsx(n.td,{children:`Different work order state names`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Historian`}),t.jsx(n.td,{children:`Vendor API, aggregated to 10 s`}),t.jsx(n.td,{children:`1 min`}),t.jsx(n.td,{children:`Tag names differ per plant`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IoT gateways`}),t.jsxs(n.td,{children:[`MQTT subscribe at the edge, see `,t.jsx(n.a,{href:`#/communication/mqtt-iot`,children:`MQTT and IoT`})]}),t.jsx(n.td,{children:`seconds`}),t.jsx(n.td,{children:`Clock drift, duplicate messages`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spreadsheets`}),t.jsx(n.td,{children:`Shared drive folder, schema-checked upload`}),t.jsx(n.td,{children:`as edited`}),t.jsx(n.td,{children:`Merged cells, renamed columns`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Incremental extraction`}),` with watermarks plus a `,t.jsx(n.strong,{children:`nightly full reconciliation`}),` of counts and sums per table, because timestamp-based CDC misses some updates. See `,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`Change data capture`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Units and time zones`}),` normalised in the clean layer: every quantity has a unit of measure, every timestamp is UTC with plant timezone kept for display.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sensor aggregation at the edge`}),`: raw readings stay in the plant historian; the connector sends line state changes and rates, which cuts volume by orders of magnitude. See `,t.jsx(n.a,{href:`#/data-storage/time-series-databases`,children:`Time-series databases`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spreadsheets as governed sources`}),`: each sheet gets an owner, a schema and a validation report on upload. The expedite tracker became an app form within a month; the rest stayed as sheets with validation.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-entity-resolution-of-parts-and-suppliers`,children:`Step 7: Deep dive: entity resolution of parts and suppliers`}),`
`,t.jsxs(n.p,{children:[`The same bolt exists as `,t.jsx(n.code,{children:`100-4471`}),` in one ERP and `,t.jsx(n.code,{children:`FB-0088`}),` in the other, with descriptions "HEX BOLT M8X30 ZN" and "Bolt, hex, M8 x 30mm, zinc plated". Without resolution, the impact query misses half the stock.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TD
  SRC["Part records from all sources"] --> NORM["Normalise text, units, codes"]
  NORM --> BLOCK["Blocking by key attributes"]
  BLOCK --> PAIRS["Candidate pairs"]
  PAIRS --> SCORE["Pairwise match score"]
  SCORE --> HIGH{"Score band"}
  HIGH -- "high" --> AUTO["Auto merge"]
  HIGH -- "middle" --> REV["Buyer review queue"]
  HIGH -- "low" --> NOM["No match"]
  AUTO --> CLUSTER["Cluster into canonical entities"]
  REV --> CLUSTER
  CLUSTER --> XW[("Crosswalk table")]
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Normalise`}),`: uppercase, expand abbreviations (ZN to zinc), parse dimensions (M8X30 to thread M8, length 30 mm), standardise manufacturer part numbers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blocking`}),`: only compare records sharing a block key (manufacturer part number, or thread size plus length plus material), turning an impossible all-pairs comparison into a few million pairs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scoring`}),`: exact matches on strong identifiers (manufacturer part number, supplier tax ID, DUNS number where present) decide immediately; otherwise a model combines string similarity, parsed attribute agreement and embedding similarity of descriptions. See `,t.jsx(n.a,{href:`#/ai-llm/embeddings`,children:`Embeddings`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bands`}),`: high scores auto-merge; the middle band goes to buyers in a review UI, whose decisions become training labels; low scores stay separate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clustering`}),`: matches are transitive, so build connected components with guards against giant clusters (one bad match can chain thousands of parts).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Crosswalk`}),`: canonical ID to every source ID, versioned. Never overwrite source IDs; write-back always uses the source ID of the target system.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`SELECT a.source_id AS left_id, b.source_id AS right_id
FROM parts_clean a
JOIN parts_clean b
  ON a.block_key = b.block_key
 AND a.source_system < b.source_system
WHERE a.uom_class = b.uom_class;
`})}),`
`,t.jsx(r,{type:`warning`,children:t.jsxs(n.p,{children:[`Suppliers were harder than parts: one supplier group appeared as 14 records (subsidiaries, old names, different remit-to addresses). Merging them for `,t.jsx(n.strong,{children:`risk`}),` (one fire affects all) but not for `,t.jsx(n.strong,{children:`payment`}),` (different legal entities) required two link types, `,t.jsx(n.code,{children:`sameLegalEntity`}),` and `,t.jsx(n.code,{children:`sameParentGroup`}),`, rather than one merge.`]})}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-the-supply-disruption-app`,children:`Step 8: Deep dive: the supply-disruption app`}),`
`,t.jsx(n.p,{children:`The core query walks the ontology graph: supplier, to parts supplied, to open POs and inventory, to work orders consuming those parts, to customer orders fulfilled by those work orders, then nets available stock over time.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time-phased netting`}),`: for each affected part and plant, compute projected stock by day: on hand plus confirmed receipts minus planned consumption. The first day it goes negative is the shortage date.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Allocation`}),`: when stock is short, allocate by customer order priority and promised date, so the app shows which orders actually slip, not just that a part is short.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Options`}),`: transfer stock from another plant (now visible because parts are resolved), expedite from an alternate supplier, re-sequence a line to build unaffected orders first, or split a shipment. Each option shows cost and orders recovered.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scenario mode`}),`: planners can model "supplier 14 days late" before acting; scenarios are branches of the ontology state that are never written back.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-key-flow-from-delay-notice-to-write-back`,children:`Step 9: Key flow: from delay notice to write-back`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  participant B as Buyer
  participant APP as Disruption app
  participant ONT as Ontology
  participant ACT as Action service
  participant PM as Plant manager
  participant CON as Edge connector
  participant ERP as ERP
  B->>APP: supplier sup_771 delayed 14 days
  APP->>ONT: impact query
  ONT-->>APP: 12 customer orders, 2 options
  B->>APP: choose transfer from PL-05
  APP->>ACT: TransferStock act_5531
  ACT->>ACT: validate quantity and freshness
  ACT->>PM: approval request over threshold
  PM-->>ACT: approve
  ACT->>CON: create transport order, ref act_5531
  CON->>ERP: create stock transport order
  ERP-->>CON: document number
  CON-->>ACT: executed
  ACT->>ONT: record action, refresh lots
`})}),`
`,t.jsx(n.h2,{id:`step-10-walkthrough-a-supplier-fire`,children:`Step 10: Walkthrough: a supplier fire`}),`
`,t.jsx(c,{title:`Supplier delay to resolved shortage`,height:420,nodes:[{id:`buyer`,label:`Buyer`,sub:`supply chain`,x:8,y:50,kind:`user`},{id:`app`,label:`Disruption app`,sub:`impact + options`,x:30,y:22,kind:`client`},{id:`ont`,label:`Ontology`,sub:`objects + links`,x:30,y:80,kind:`db`},{id:`act`,label:`Action service`,sub:`validate + approve`,x:56,y:50,kind:`service`},{id:`pm`,label:`Plant manager`,sub:`PL-05`,x:80,y:18,kind:`user`},{id:`conn`,label:`Edge connector`,sub:`plant DMZ`,x:80,y:82,kind:`worker`},{id:`erp`,label:`ERP`,sub:`on-prem`,x:95,y:50,kind:`external`}],steps:[{from:`buyer`,to:`app`,label:`sup_771 delayed 14 days`,detail:`A fire at a fastener supplier. The buyer records the delay against the supplier group, which links all 14 supplier records through sameParentGroup.`},{from:`app`,to:`ont`,label:`impact query`,detail:`The ontology walks supplier to parts, POs, work orders and customer orders, and runs time-phased netting per plant.`},{from:`ont`,to:`app`,label:`12 orders slip, 1.84M at risk`,tone:`warn`,detail:`Results return in seconds. Every number links to its objects, and each inventory figure shows its freshAsOf time.`},{from:`buyer`,to:`act`,label:`TransferStock 8000 from PL-05`,detail:`Plant PL-05 holds the same bolt under a different part number. Entity resolution made it visible. The buyer picks the transfer option.`},{from:`act`,to:`pm`,label:`approval over threshold`,detail:`Validation passes: quantity is below unrestricted stock and the inventory data is 6 minutes old, inside the freshness SLA. Value exceeds the limit, so the sending plant manager must approve.`},{from:`pm`,to:`act`,label:`approve`,tone:`ok`,detail:`The plant manager checks their own upcoming demand in the app and approves. Plant autonomy is respected: no one moves their stock without them.`},{from:`act`,to:`conn`,label:`write-back ref act_5531`,detail:`The action is sent through the outbound connector channel with the action ID as the ERP external reference, so a retry finds the existing document instead of creating a second one.`},{from:`conn`,to:`erp`,label:`stock transport order created`,tone:`ok`,detail:`The ERP returns a document number. The action is marked executed and the next incremental sync refreshes the inventory lots in the ontology.`}]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-write-back-actions-done-safely`,children:`Step 11: Deep dive: write-back actions done safely`}),`
`,t.jsx(n.p,{children:`Write-back is what turns a dashboard into an operational system, and what makes ERP teams nervous.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Only typed actions`}),`, declared in the ontology with parameters, validation, approvals and a single write-back operation. No generic "update any field".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use the ERP's business APIs`}),` (for example SAP BAPIs or OData services, or the vendor's documented APIs), never direct table writes, so ERP business logic and authorisations apply.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validate against fresh data`}),`: the action service re-reads the critical fields from the source through the connector before executing, and refuses if the ontology view is older than the freshness SLA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency`}),` via an external reference field on the ERP document; retries look it up first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unknown outcomes`}),` are resolved by query, never by blind retry; see `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run as a technical user with narrow ERP authorisations`}),`, recording the approving human in the ERP document text and in our action log.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Close the loop`}),`: an action is complete only when the next sync shows the expected change in source data. Mismatches go to a review queue.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-the-llm-assistant-over-the-ontology`,children:`Step 12: Deep dive: the LLM assistant over the ontology`}),`
`,t.jsx(n.p,{children:`Planners asked questions like "which orders for customer Acme ship late next week and why". A plain RAG chatbot over documents cannot answer that; the answer lives in live data.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools, not text`}),`: the assistant has tools generated from the ontology: `,t.jsx(n.code,{children:`search_objects`}),`, `,t.jsx(n.code,{children:`get_object`}),`, `,t.jsx(n.code,{children:`traverse_links`}),`, `,t.jsx(n.code,{children:`run_impact_query`}),`, `,t.jsx(n.code,{children:`propose_action`}),`. See `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool calling and MCP`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema in context`}),`: the object types, properties and link names are given to the model compactly, so it can plan traversals. This is the main benefit of having an ontology: the model reasons over business concepts, not hundreds of cryptic ERP tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Permissions inherited`}),`: tools run as the user, so a plant manager's assistant cannot see other plants' details.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Answers cite objects`}),`: every claim in the answer links to the objects it came from, with freshness timestamps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Actions are proposals`}),`: the assistant can prepare a TransferStock action, but the user confirms it in the app, and approval rules still apply.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evals`}),`: 150 real planner questions with expected objects and numbers, checked automatically against the ontology. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Documents too`}),`: supplier contracts and quality specs are indexed for RAG, linked to the Supplier and Part objects, so "what is the contractual lead time for this supplier" retrieves the right contract. See `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-hybrid-deployment-and-plant-networks`,children:`Step 13: Hybrid deployment and plant networks`}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/forward-deployed/customer-environment-deployments`,children:`Customer environment deployments`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/hybrid-multi-cloud`,children:`Hybrid and multi-cloud`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Purdue-style zoning`}),`: machines and PLCs stay in the OT zones; the historian and MES sit in a site operations zone; the edge connector lives in the plant DMZ and only pulls from the operations zone. Nothing initiates connections into OT.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outbound-only`}),` from connector to cloud over TLS with mutual authentication; write-back commands are fetched by the connector, not pushed in. See `,t.jsx(n.a,{href:`#/security/encryption-tls-mtls`,children:`Encryption, TLS and mTLS`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store and forward`}),`: the connector buffers to local disk for at least 72 hours of plant link outage and replays in order with sequence numbers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fleet management`}),`: connectors are deployed and updated from a central control plane with signed images and staged rollout, one plant at a time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data residency`}),`: one plant's region requires HR-related line data to stay in country; those fields are aggregated or excluded at the edge.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-14-data-freshness-people-can-trust`,children:`Step 14: Data freshness people can trust`}),`
`,t.jsx(n.p,{children:`Planners stopped trusting the first version after one morning when inventory was 9 hours stale and nobody noticed.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness as a first-class property`}),`: every object carries `,t.jsx(n.code,{children:`freshAsOf`}),`, and the UI shows it next to every number, turning amber or red outside the SLA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLA per dataset`}),` (line status 1 min, inventory 15 min, BOM 24 h), monitored with alerts to the data on-call, not only to the FDE team. See `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs and error budgets`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quality checks`}),` in pipelines: row count deltas, null rates, referential integrity between orders and parts, and reconciliation of totals with ERP reports.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Actions blocked`}),` when inputs are stale, with a clear message rather than silent risk.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lineage`}),` from any displayed number back to the source extract, which also made debugging with the customer's ERP team much faster. See `,t.jsx(n.a,{href:`#/forward-deployed/debugging-customer-environments`,children:`Debugging customer environments`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-15-adoption-by-plant-managers`,children:`Step 15: Adoption by plant managers`}),`
`,t.jsx(n.p,{children:`Technology was ready in week 10; adoption took the rest of the engagement.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Champion per plant`}),`: a planner or supervisor who saw value early, got features first and trained peers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replace a ritual, not add a screen`}),`: the morning shortage meeting ran on the app from week 13; the Excel list stopped being produced.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Respect plant autonomy`}),`: approvals for stock leaving a plant go to that plant's manager. This one rule changed plant managers from sceptics to users.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fix trust breakers fast`}),`: every "the number is wrong" report got a same-day answer with lineage, even when the cause was source data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure usage honestly`}),`: weekly active users per plant, actions taken, meetings run in the app; low-usage plants got a site visit, not an email.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`impact-after-two-quarters-fictional-but-typical`,children:`Impact after two quarters (fictional but typical)`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Before`}),t.jsx(n.th,{children:`After`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Supplier delay to affected-order list`}),t.jsx(n.td,{children:`1 to 3 days`}),t.jsx(n.td,{children:`about 10 minutes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Planner time on daily shortage list`}),t.jsx(n.td,{children:`2 to 3 hours`}),t.jsx(n.td,{children:`about 20 minutes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OTIF on shortage-affected orders`}),t.jsx(n.td,{children:`baseline`}),t.jsx(n.td,{children:`up several points`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Expedite spend`}),t.jsx(n.td,{children:`baseline`}),t.jsx(n.td,{children:`slightly down, more transfers instead`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Weekly active users, pilot plants`}),t.jsx(n.td,{children:`n/a`}),t.jsx(n.td,{children:`most planners and all plant managers`})]})]})]}),`
`,t.jsx(n.h2,{id:`what-was-productized-afterwards`,children:`What was productized afterwards`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plant edge connector`}),` with store-and-forward, outbound-only channel and fleet updates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Manufacturing ontology template`}),`: Plant, Line, Part, Supplier, PO, WorkOrder, CustomerOrder, InventoryLot with standard links and actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Entity resolution workbench`}),` with blocking, scoring bands and a reviewer UI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness metadata and UI pattern`}),` applied to every object.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ontology-generated assistant tools`}),` reused across customers.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plant link down`}),t.jsx(n.td,{children:`Stale data in cloud`}),t.jsx(n.td,{children:`Store and forward, freshness badges, actions blocked when stale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bad entity merge`}),t.jsx(n.td,{children:`Wrong stock shown as available`}),t.jsx(n.td,{children:`Review bands, cluster size guards, split tool, crosswalk versions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Timestamp CDC misses updates`}),t.jsx(n.td,{children:`Silent drift`}),t.jsx(n.td,{children:`Nightly reconciliation of counts and totals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spreadsheet schema changes`}),t.jsx(n.td,{children:`Pipeline breaks`}),t.jsx(n.td,{children:`Schema check on upload, owner notified, last good version kept`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write-back timeout`}),t.jsx(n.td,{children:`Unknown ERP state, duplicate documents`}),t.jsx(n.td,{children:`External reference lookup before retry, loop-closing check`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ERP upgrade changes API`}),t.jsx(n.td,{children:`Write-back fails`}),t.jsx(n.td,{children:`Contract tests, ERP change calendar, action feature flags`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Assistant gives wrong number`}),t.jsx(n.td,{children:`Bad decision`}),t.jsx(n.td,{children:`Tool-only answers, object citations, evals on real questions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Over-centralisation`}),t.jsx(n.td,{children:`Plant managers reject the tool`}),t.jsx(n.td,{children:`Plant-level approvals and views`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Integration model`}),t.jsx(n.td,{children:`Ontology over resolved data`}),t.jsx(n.td,{children:`Point-to-point app integrations: every new app redoes mapping`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sensor data`}),t.jsx(n.td,{children:`Aggregate at the edge`}),t.jsx(n.td,{children:`Ship all raw data: cost and network load for little decision value`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write-back`}),t.jsx(n.td,{children:`Typed actions through ERP APIs`}),t.jsx(n.td,{children:`Direct DB writes: bypass business rules, ERP team veto`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Entity resolution`}),t.jsx(n.td,{children:`Rules plus model plus human review`}),t.jsx(n.td,{children:`Fully automatic: bad merges destroy trust`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Deployment`}),t.jsx(n.td,{children:`Edge connectors plus customer cloud`}),t.jsx(n.td,{children:`Fully on-prem: harder to operate across 9 plants`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Assistant`}),t.jsx(n.td,{children:`Tools over the ontology`}),t.jsx(n.td,{children:`RAG over exports: cannot answer live data questions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`First wedge`}),t.jsx(n.td,{children:`Supply disruption in two plants`}),t.jsx(n.td,{children:`Enterprise-wide data lake first: no visible value for months`})]})]})]}),`
`,t.jsx(o,{pros:[`One model of the business that apps, analysts and the assistant share`,`Write-back actions turn insight into action with approvals and audit`,`Entity resolution exposes stock and suppliers that were invisible across ERPs`,`Edge connectors keep OT networks safe and plants autonomous`,`Freshness and lineage visible everywhere, which builds trust`],cons:[`Ontology design needs ongoing ownership as the business changes`,`Entity resolution needs human review effort that never fully ends`,`Many source systems mean many brittle connectors to maintain`,`Write-back raises the stakes of bugs and needs ERP team buy-in`,`Adoption work is slow and cannot be automated`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Palantir`}),` has publicly described its Foundry ontology as objects, links and actions mapped onto data, with write-back to operational systems, and its forward deployed engineering model is widely discussed as the origin of the FDE role.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Industrial IoT`}),` stacks commonly use MQTT, often with conventions such as Sparkplug B, to move machine data from plant gateways, and plant historians remain the system of record for high-frequency sensor data.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`Purdue model`}),` and the IEC 62443 standards are widely used references for segmenting industrial networks, which is why outbound-only connectors in a DMZ are a common pattern.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SAP`}),` exposes business operations through BAPIs and OData services, which integration teams typically prefer over direct table access for write operations.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`LLM assistants over semantic layers and ontologies are becoming a common pattern, because a well-named schema of business objects gives models far better grounding than raw tables.`}),`
`,t.jsx(n.li,{children:`Tool protocols such as the Model Context Protocol make it easier to expose ontology queries and actions to assistants with consistent permissions.`}),`
`,t.jsx(n.li,{children:`Embeddings and LLMs are increasingly used to assist entity resolution, mostly for scoring and explaining candidate matches, with humans still deciding the ambiguous ones.`}),`
`,t.jsx(n.li,{children:`Unified namespace ideas in manufacturing, built on MQTT brokers, are spreading as a way to organise plant data by site, area and line.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Before, each plant spoke a different dialect and kept its own notebook, and the morning meeting was people reading out loud from their notebooks. The platform is a `,t.jsx(n.strong,{children:`shared map of the whole company`}),` where every road (link) and town (object) has one name, every sign shows when it was last checked (freshness), and you can pull a lever on the map that actually moves trucks in the real world (write-back), but only after the town mayor (plant manager) agrees.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`How would you approach entity resolution for parts across two ERPs?`,children:t.jsx(n.p,{children:`Normalise first (text, units, parsed attributes, manufacturer part numbers). Use blocking to limit comparisons to plausible pairs. Score pairs with strong identifiers first, then a model over string similarity, attribute agreement and description embeddings. Split into bands: auto-merge high, human review middle, reject low. Cluster with guards against chaining, keep a versioned crosswalk to all source IDs, and use reviewer decisions as training labels. Measure precision more than recall at first, because a bad merge shows stock that does not exist.`})}),`
`,t.jsx(s,{q:`Why build an ontology instead of just a data warehouse?`,children:t.jsx(n.p,{children:`A warehouse is organised for analysis of the past; an ontology is organised around the business objects people act on, with links and typed actions. Apps, analysts and LLM tools share one definition of Part or Order, so mapping work is done once. Actions with validation and approvals live next to the objects they change. And it gives an LLM a compact, meaningful schema to reason over instead of hundreds of cryptic tables.`})}),`
`,t.jsx(s,{q:`How do you design write-back to an ERP safely?`,children:t.jsx(n.p,{children:`Only typed actions with declared parameters, validation and approvals. Execute through the ERP's business APIs with a narrowly authorised technical user, never direct table writes. Re-validate against fresh source data before executing, use an external reference for idempotency, resolve timeouts by lookup, and close the loop by checking the next sync shows the expected change. Feature-flag each action and contract-test against the ERP test system.`})}),`
`,t.jsx(s,{q:`How do you connect to plant systems without compromising OT security?`,children:t.jsx(n.p,{children:`Follow the plant's network zoning. Put a connector in the plant DMZ that pulls from the operations zone (MES, historian, MQTT broker), never reaches into control networks, and connects outbound only to the cloud with mutual TLS. Write-back commands are fetched by the connector, not pushed in. Aggregate sensor data at the edge, buffer during outages, manage connectors as a signed, staged fleet, and get OT engineering to own the network rules.`})}),`
`,t.jsx(s,{q:`How do you make data freshness visible and enforceable?`,children:t.jsxs(n.p,{children:[`Define an SLA per dataset based on decision needs. Attach `,t.jsx(n.code,{children:`freshAsOf`}),` to every object and show it in the UI next to the numbers. Monitor freshness and quality checks with alerts routed to an on-call team. Block actions whose inputs are outside the SLA. Reconcile counts and totals nightly against source reports to catch drift that incremental CDC misses.`]})}),`
`,t.jsx(s,{q:`How would the LLM assistant avoid making up numbers?`,children:t.jsx(n.p,{children:`It does not answer from its own knowledge. It calls tools generated from the ontology (search, get, traverse, impact query) as the user, with the user's permissions, and composes the answer from tool results with citations to objects and freshness times. Arithmetic is done by queries, not the model. Evaluate with real planner questions that have known answers, and treat any uncited number as a failure.`})}),`
`,t.jsx(s,{q:`The pilot works technically but plant managers do not use it. What do you do?`,children:t.jsx(n.p,{children:`Go to the plants and watch. Usually the tool adds work instead of replacing a ritual, or threatens autonomy. Run the existing morning meeting from the app so the spreadsheet can stop, give each plant a champion, route approvals for their stock to them, and fix every trust breaker the same day with lineage. Measure weekly active use per plant and visit the laggards.`})}),`
`,t.jsx(s,{q:`How do you handle spreadsheets that are critical but messy?`,children:t.jsx(n.p,{children:`Treat them as governed sources: an owner, a schema, validation on upload, a last-good version kept if validation fails. Replace the most important ones with small app forms that write to the ontology, starting with the sheets that drive decisions (the expedite tracker). Do not try to ban spreadsheets on day one; make the governed path easier.`})}),`
`,t.jsx(s,{q:`What did you productize, and how did you decide?`,children:t.jsx(n.p,{children:`Things built for this customer that the next manufacturing customer would also need: the edge connector, the manufacturing ontology template, the entity resolution workbench, the freshness pattern and ontology-generated assistant tools. The test is repeated demand across engagements and how much was generic versus customer-specific. Customer-specific mappings and rules stay as configuration.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`An operational data platform wins by turning many inconsistent systems into `,t.jsx(n.strong,{children:`one trusted, live model people act on`}),`. Pull data safely from plants with outbound-only edge connectors, resolve parts and suppliers with human review, model the business as an ontology of objects, links and typed actions, write back through ERP APIs with approvals and idempotency, show freshness everywhere and ground the LLM assistant in ontology tools. Start with one painful decision in two plants, and treat adoption by plant managers as part of the system design.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};