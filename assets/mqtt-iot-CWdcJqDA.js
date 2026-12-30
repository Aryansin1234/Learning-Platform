import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`MQTT & IoT Messaging`,summary:`A tiny publish/subscribe protocol built for unreliable networks and small devices: topics, QoS levels, retained messages, last will and persistent sessions.`,level:`Intermediate`,tags:[`MQTT`,`IoT`,`pub/sub`,`QoS`,`broker`,`Mosquitto`,`EMQX`,`HiveMQ`,`AWS IoT Core`,`Sparkplug`],order:12};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`MQTT`}),` is a lightweight publish/subscribe protocol where devices connect over a long-lived TCP connection to a `,t.jsx(n.strong,{children:`broker`}),`, `,t.jsx(n.strong,{children:`publish`}),` messages to hierarchical `,t.jsx(n.strong,{children:`topics`}),` and `,t.jsx(n.strong,{children:`subscribe`}),` with wildcards. It was designed for flaky, low-bandwidth links and tiny devices: a 2-byte minimum header, three `,t.jsx(n.strong,{children:`QoS`}),` levels (at most once, at least once, exactly once), `,t.jsx(n.strong,{children:`retained`}),` messages for "last known value", a `,t.jsx(n.strong,{children:`last will`}),` that announces unexpected disconnects, and `,t.jsx(n.strong,{children:`persistent sessions`}),` that queue messages while a device is offline. It is the default protocol for IoT telemetry and device control.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`MQTT`}),` (originally MQ Telemetry Transport) is an OASIS standard messaging protocol for the Internet of Things. Clients never talk to each other directly. Every client keeps one connection to a `,t.jsx(n.strong,{children:`broker`}),`, and the broker routes each published message to every client whose subscription matches the message's topic.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Publisher`}),`: sends a message to a topic, such as `,t.jsx(n.code,{children:`factory/line1/press4/temperature`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Subscriber`}),`: registers interest in a topic filter, such as `,t.jsx(n.code,{children:`factory/+/+/temperature`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Broker`}),`: authenticates clients, matches topics, delivers messages, stores sessions and retained messages.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Versions in use today are `,t.jsx(n.strong,{children:`MQTT 3.1.1`}),` (OASIS 2014, also ISO/IEC 20922) and `,t.jsx(n.strong,{children:`MQTT 5.0`}),` (OASIS 2019). Version 5 adds reason codes, user properties, shared subscriptions, message expiry and more.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`IoT devices are not like web servers:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`They sit on `,t.jsx(n.strong,{children:`cellular, satellite, LoRa gateways or weak Wi-Fi`}),`, with high latency and frequent drops.`]}),`
`,t.jsxs(n.li,{children:[`They have `,t.jsx(n.strong,{children:`kilobytes of RAM`}),` and run on `,t.jsx(n.strong,{children:`batteries`}),`, so every byte and every radio wake-up costs energy.`]}),`
`,t.jsxs(n.li,{children:[`They are usually `,t.jsx(n.strong,{children:`behind NAT`}),` or carrier firewalls, so the cloud cannot open a connection to them.`]}),`
`,t.jsxs(n.li,{children:[`There can be `,t.jsx(n.strong,{children:`millions`}),` of them, each sending a small message every few seconds.`]}),`
`]}),`
`,t.jsx(n.p,{children:`HTTP request/response is a poor fit: large text headers, a new request per reading, and no way for the server to push a command to a device that is not listening. MQTT inverts this. The device dials out once, keeps the connection open with tiny keep-alive pings, and the broker can push commands down the same connection.`}),`
`,t.jsx(o,{items:[{value:`2 bytes`,label:`Minimum MQTT fixed header (PINGREQ is 2 bytes in total)`},{value:`1883 / 8883`,label:`Standard ports: plain TCP and MQTT over TLS`},{value:`1.5x`,label:`Broker drops a client silent for 1.5 times its keep-alive interval`},{value:`256 MB`,label:`Maximum payload size allowed by the protocol`},{value:`3`,label:`QoS levels: 0, 1 and 2`},{value:`millions`,label:`Concurrent connections a clustered broker can hold`}]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`architecture`,children:`Architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Devices publish telemetry up and receive commands down through one broker
flowchart LR
  S1["Sensor: temperature"] -->|"PUBLISH plant/a/temp"| B{{"MQTT broker"}}
  S2["Sensor: vibration"] -->|"PUBLISH plant/a/vib"| B
  G["Edge gateway"] -->|"PUBLISH plant/b/#"| B
  B -->|"SUB plant/+/temp"| D["Dashboard"]
  B -->|"SUB plant/#"| R["Rules engine"]
  R -->|"PUBLISH plant/a/cmd"| B
  B -->|"SUB plant/a/cmd"| S1
  R --> K[("Kafka / time-series DB")]
`})}),`
`,t.jsx(n.p,{children:`The broker decouples publishers and subscribers in three ways:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Space`}),`: they do not know each other's addresses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time`}),`: with persistent sessions and retained messages, they need not be online at the same moment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synchronization`}),`: publishing does not block on subscribers.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`connection-lifecycle`,children:`Connection lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Connect, subscribe, publish, keep alive, disconnect
sequenceDiagram
  autonumber
  participant D as Device
  participant B as Broker
  participant A as App
  D->>B: CONNECT clientId=press4, keepAlive=60, will=plant/a/press4/status offline
  B-->>D: CONNACK sessionPresent=0
  A->>B: SUBSCRIBE plant/a/+/temp QoS 1
  B-->>A: SUBACK granted QoS 1
  D->>B: PUBLISH plant/a/press4/temp 71.5 QoS 1, packetId 7
  B-->>D: PUBACK 7
  B->>A: PUBLISH plant/a/press4/temp 71.5
  A-->>B: PUBACK
  D->>B: PINGREQ
  B-->>D: PINGRESP
  Note over D,B: connection drops without DISCONNECT
  B->>A: PUBLISH plant/a/press4/status offline (last will)
`})}),`
`,t.jsxs(n.p,{children:[`Key packets: `,t.jsx(n.code,{children:`CONNECT`}),`, `,t.jsx(n.code,{children:`CONNACK`}),`, `,t.jsx(n.code,{children:`PUBLISH`}),`, `,t.jsx(n.code,{children:`PUBACK`}),`, `,t.jsx(n.code,{children:`PUBREC`}),`, `,t.jsx(n.code,{children:`PUBREL`}),`, `,t.jsx(n.code,{children:`PUBCOMP`}),`, `,t.jsx(n.code,{children:`SUBSCRIBE`}),`, `,t.jsx(n.code,{children:`SUBACK`}),`, `,t.jsx(n.code,{children:`UNSUBSCRIBE`}),`, `,t.jsx(n.code,{children:`PINGREQ`}),`, `,t.jsx(n.code,{children:`PINGRESP`}),`, `,t.jsx(n.code,{children:`DISCONNECT`}),`, and in MQTT 5 `,t.jsx(n.code,{children:`AUTH`}),`.`]}),`
`,t.jsx(n.h3,{id:`topics-and-wildcards`,children:`Topics and wildcards`}),`
`,t.jsxs(n.p,{children:[`Topics are UTF-8 strings split by `,t.jsx(n.code,{children:`/`}),`. They are not created in advance; a topic exists the moment someone publishes to it.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Filter`}),t.jsx(n.th,{children:`Matches`}),t.jsx(n.th,{children:`Does not match`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`plant/a/press4/temp`})}),t.jsx(n.td,{children:`Exactly that topic`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`plant/a/press4/temp/raw`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`plant/+/press4/temp`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`plant/a/press4/temp`}),`, `,t.jsx(n.code,{children:`plant/b/press4/temp`})]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`plant/a/b/press4/temp`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`plant/a/#`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`plant/a`}),`, `,t.jsx(n.code,{children:`plant/a/press4/temp`}),`, anything below`]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`plant/b/press4`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`#`})}),t.jsxs(n.td,{children:[`Every topic except those starting with `,t.jsx(n.code,{children:`$`})]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`$SYS/broker/uptime`})})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`+`}),` matches exactly `,t.jsx(n.strong,{children:`one level`}),`. `,t.jsx(n.code,{children:`#`}),` matches `,t.jsx(n.strong,{children:`any number of levels`}),` and must be last.`]}),`
`,t.jsxs(n.li,{children:[`Topics starting with `,t.jsx(n.code,{children:`$`}),` are reserved. `,t.jsx(n.code,{children:`$SYS/...`}),` exposes broker statistics on many brokers.`]}),`
`,t.jsxs(n.li,{children:[`Wildcards are only for `,t.jsx(n.strong,{children:`subscribing`}),`, never for publishing.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Good topic design:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Go from general to specific: `,t.jsx(n.code,{children:`org/site/area/device/metric`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Put the `,t.jsx(n.strong,{children:`device ID`}),` in the topic so ACLs can be written per device: `,t.jsx(n.code,{children:`devices/press4/telemetry`}),`, `,t.jsx(n.code,{children:`devices/press4/commands`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Avoid a leading `,t.jsx(n.code,{children:`/`}),`, spaces and very deep hierarchies. Keep topics short, since they are sent with every message unless MQTT 5 topic aliases are used.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`quality-of-service`,children:`Quality of Service`}),`
`,t.jsxs(n.p,{children:[`QoS is agreed `,t.jsx(n.strong,{children:`per hop`}),`: publisher to broker, and broker to each subscriber. The subscriber's granted QoS caps what it receives, so a QoS 2 publish to a QoS 0 subscription is delivered at QoS 0.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Packet exchanges for each QoS level between sender and receiver
sequenceDiagram
  participant S as Sender
  participant R as Receiver
  rect rgba(120,120,120,0.08)
  Note over S,R: QoS 0 - at most once
  S->>R: PUBLISH
  end
  rect rgba(120,120,120,0.08)
  Note over S,R: QoS 1 - at least once
  S->>R: PUBLISH packetId 7
  R-->>S: PUBACK 7
  Note over S: no PUBACK? resend with DUP flag
  end
  rect rgba(120,120,120,0.08)
  Note over S,R: QoS 2 - exactly once
  S->>R: PUBLISH packetId 8
  R-->>S: PUBREC 8
  S->>R: PUBREL 8
  R-->>S: PUBCOMP 8
  end
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`QoS`}),t.jsx(n.th,{children:`Guarantee`}),t.jsx(n.th,{children:`Packets`}),t.jsx(n.th,{children:`Cost`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`At most once, may be lost`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Lowest`}),t.jsx(n.td,{children:`Frequent sensor readings where the next one replaces a lost one`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`At least once, may duplicate`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Most telemetry and commands, with idempotent handlers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Exactly once between two hops`}),t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`Highest, extra round trip and state`}),t.jsx(n.td,{children:`Billing counters, commands that must not repeat and cannot be made idempotent`})]})]})]}),`
`,t.jsxs(n.p,{children:[`QoS 2 gives exactly-once `,t.jsx(n.strong,{children:`between client and broker`}),`, not end to end into your database. The moment a bridge or app writes the message elsewhere, you are back to needing idempotency. In practice most systems use `,t.jsx(n.strong,{children:`QoS 1 plus idempotent consumers`}),`.`]}),`
`,t.jsx(n.h3,{id:`retained-messages`,children:`Retained messages`}),`
`,t.jsxs(n.p,{children:[`A publish with the `,t.jsx(n.strong,{children:`retain flag`}),` is stored by the broker as the last known value for that topic. Any new subscriber immediately receives it. This is how a dashboard that opens at 3 a.m. instantly shows the current state of every device instead of waiting for the next reading.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Only `,t.jsx(n.strong,{children:`one`}),` retained message per topic; a new one replaces it.`]}),`
`,t.jsxs(n.li,{children:[`Publishing an `,t.jsx(n.strong,{children:`empty retained payload`}),` deletes it.`]}),`
`,t.jsxs(n.li,{children:[`Use for `,t.jsx(n.strong,{children:`state`}),` (`,t.jsx(n.code,{children:`devices/press4/status online`}),`, current config), not for event streams.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`last-will-and-testament`,children:`Last will and testament`}),`
`,t.jsxs(n.p,{children:[`At `,t.jsx(n.code,{children:`CONNECT`}),` the client may register a `,t.jsx(n.strong,{children:`will message`}),`: a topic, payload, QoS and retain flag. If the connection ends `,t.jsxs(n.strong,{children:[`without a clean `,t.jsx(n.code,{children:`DISCONNECT`})]}),` (power loss, network drop, keep-alive timeout), the broker publishes the will.`]}),`
`,t.jsx(n.p,{children:`A standard presence pattern:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`CONNECT`}),` with will `,t.jsx(n.code,{children:`devices/press4/status`}),` = `,t.jsx(n.code,{children:`offline`}),`, retained.`]}),`
`,t.jsxs(n.li,{children:[`Right after connecting, publish `,t.jsx(n.code,{children:`devices/press4/status`}),` = `,t.jsx(n.code,{children:`online`}),`, retained.`]}),`
`,t.jsxs(n.li,{children:[`Before a planned shutdown, publish `,t.jsx(n.code,{children:`offline`}),` and send `,t.jsx(n.code,{children:`DISCONNECT`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Anyone subscribing to `,t.jsx(n.code,{children:`devices/+/status`}),` always sees an accurate online map. MQTT 5 adds a `,t.jsx(n.strong,{children:`will delay interval`}),`, so a quick reconnect cancels the will and avoids flapping.`]}),`
`,t.jsx(n.h3,{id:`keep-alive`,children:`Keep-alive`}),`
`,t.jsxs(n.p,{children:[`The client declares a keep-alive interval in seconds. If it has nothing to send for that long, it sends `,t.jsx(n.code,{children:`PINGREQ`}),`; the broker answers `,t.jsx(n.code,{children:`PINGRESP`}),`. If the broker hears nothing for 1.5 times the interval, it closes the connection and fires the will. Choosing the interval is a battery versus detection-speed trade-off, and it must be shorter than the idle timeout of any NAT or carrier middlebox on the path.`]}),`
`,t.jsx(n.h3,{id:`sessions-and-offline-queuing`,children:`Sessions and offline queuing`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`session`}),` is the state the broker keeps per client ID: its subscriptions, QoS 1 and 2 messages not yet acknowledged, and messages that arrived while it was offline.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Setting`}),t.jsx(n.th,{children:`MQTT 3.1.1`}),t.jsx(n.th,{children:`MQTT 5.0`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Start fresh`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`cleanSession = true`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`cleanStart = true`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Keep state after disconnect`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`cleanSession = false`}),` (kept until the broker discards it)`]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`sessionExpiryInterval`}),` in seconds`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Broker tells client state exists`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`sessionPresent`}),` in `,t.jsx(n.code,{children:`CONNACK`})]}),t.jsx(n.td,{children:`Same`})]})]})]}),`
`,t.jsx(n.p,{children:`Persistent sessions let a vehicle drive through a tunnel and still receive the commands sent while it was offline, as long as they were QoS 1 or 2. They also cost broker memory, so set expiry limits and queue caps.`}),`
`,t.jsx(l,{title:`Device presence and a command with QoS 1`,height:320,nodes:[{id:`dev`,label:`Press 4`,sub:`device, cellular`,x:10,y:50,kind:`client`},{id:`brk`,label:`MQTT broker`,sub:`EMQX cluster`,x:45,y:50,kind:`queue`},{id:`dash`,label:`Dashboard`,sub:`SUB devices/+/status`,x:82,y:18,kind:`service`},{id:`ctl`,label:`Control service`,sub:`sends commands`,x:82,y:82,kind:`service`}],steps:[{from:`dev`,to:`brk`,label:`CONNECT will=offline (retained)`,detail:`The device dials out over TLS on port 8883, authenticates with its X.509 certificate, sets keep-alive to 60 s and registers a last will: publish offline to devices/press4/status, retained, if it vanishes.`},{from:`dev`,to:`brk`,label:`PUBLISH status online (retain)`,detail:`Immediately after CONNACK the device overwrites the retained status with online.`},{from:`brk`,to:`dash`,label:`status online`,tone:`ok`,detail:`The dashboard, subscribed to devices/+/status, receives the update. A dashboard that connects later would get the retained value at once.`},{from:`ctl`,to:`brk`,label:`PUBLISH cmd/set-speed QoS 1`,detail:`An operator lowers the press speed. The control service publishes to devices/press4/cmd with QoS 1 and a command ID in the payload.`},{from:`brk`,to:`dev`,label:`PUBLISH set-speed packetId 12`,detail:`The broker pushes the command down the existing connection. No inbound port on the device is needed, which is why this works behind carrier NAT.`},{from:`dev`,to:`brk`,label:`PUBACK 12`,tone:`ok`,detail:`The device acknowledges. Had the ack been lost, the broker would resend with the DUP flag, so the device deduplicates by command ID.`},{from:`dev`,to:`dev`,label:`signal lost, no PINGREQ`,tone:`warn`,detail:`The truck carrying a sensor or the factory network drops. The device sends nothing, not even a ping.`},{from:`brk`,to:`dash`,label:`will: status offline`,tone:`warn`,detail:`After 90 s (1.5 times keep-alive) the broker gives up on the connection and publishes the will. The retained status flips to offline for everyone.`}]}),`
`,t.jsx(n.h3,{id:`client-state-machine`,children:`Client state machine`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Disconnected
  Disconnected --> Connecting: dial TLS + CONNECT
  Connecting --> Connected: CONNACK success
  Connecting --> Backoff: refused or timeout
  Connected --> Connected: PUBLISH / PINGREQ
  Connected --> Backoff: socket error or missed PINGRESP
  Connected --> Disconnected: clean DISCONNECT
  Backoff --> Connecting: wait with jitter
`})}),`
`,t.jsxs(n.p,{children:[`Reconnect with `,t.jsx(n.strong,{children:`exponential backoff and jitter`}),`. After a broker restart, a million devices reconnecting at once is a self-inflicted DDoS.`]}),`
`,t.jsx(n.h2,{id:`mqtt-50-features`,children:`MQTT 5.0 features`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Feature`}),t.jsx(n.th,{children:`What it does`}),t.jsx(n.th,{children:`Why it helps`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Reason codes`}),t.jsx(n.td,{children:`Every ack carries a specific success or error code`}),t.jsx(n.td,{children:`Debugging: know why a publish or connect failed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`User properties`}),t.jsx(n.td,{children:`Key-value metadata on messages, like HTTP headers`}),t.jsx(n.td,{children:`Tracing IDs, content types, schema versions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shared subscriptions`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`$share/group/topic`}),`: messages are spread across group members`]}),t.jsx(n.td,{children:`Load-balance consumers like a work queue`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Message expiry`}),t.jsx(n.td,{children:`Message is dropped if not delivered in time`}),t.jsx(n.td,{children:`Stale commands do not execute hours later`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Session expiry`}),t.jsx(n.td,{children:`Session lifetime in seconds`}),t.jsx(n.td,{children:`Bounded broker memory for offline clients`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Topic aliases`}),t.jsx(n.td,{children:`Replace a long topic with a small integer per connection`}),t.jsx(n.td,{children:`Saves bandwidth on chatty links`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Request/response`}),t.jsx(n.td,{children:`Response topic and correlation data properties`}),t.jsx(n.td,{children:`RPC-like commands without custom conventions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flow control`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Receive Maximum`}),` limits in-flight QoS 1 and 2 messages`]}),t.jsx(n.td,{children:`Protects slow devices and brokers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Enhanced auth`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`AUTH`}),` packet for challenge-response methods`]}),t.jsx(n.td,{children:`SCRAM, Kerberos, token refresh`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Server disconnect`}),t.jsxs(n.td,{children:[`Broker can send `,t.jsx(n.code,{children:`DISCONNECT`}),` with a reason`]}),t.jsx(n.td,{children:`Graceful redirects and maintenance`})]})]})]}),`
`,t.jsx(n.h2,{id:`security`,children:`Security`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always use TLS`}),` (port 8883, or WebSockets over 443 for browsers and restrictive networks).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authenticate each device`}),` individually: X.509 client certificates (mutual TLS) are standard in cloud IoT; username plus token or password is common elsewhere. Never share one credential across a fleet.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authorize per topic`}),` with ACLs: a device may only publish to `,t.jsx(n.code,{children:`devices/ID/telemetry`}),` and subscribe to `,t.jsx(n.code,{children:`devices/ID/cmd`}),`, where ID is its own identity. Without this, one compromised device can command every other device.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disable anonymous access`}),`. Internet scans regularly find open brokers leaking data and accepting commands.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provision and rotate`}),` credentials at scale with a device registry and just-in-time provisioning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validate payloads`}),` in consumers; a device is an untrusted input source.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/security/encryption-tls-mtls`,children:`Encryption, TLS and mTLS`}),` and `,t.jsx(n.a,{href:`#/security/zero-trust`,children:`Zero Trust`}),`.`]}),`
`,t.jsx(n.h2,{id:`scaling-brokers`,children:`Scaling brokers`}),`
`,t.jsx(n.p,{children:`A single Mosquitto process handles tens of thousands of connections comfortably. Large fleets need clustered brokers:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection layer`}),`: TLS termination and long-lived connections spread across nodes behind an L4 `,t.jsx(n.a,{href:`#/traffic-edge/load-balancers`,children:`load balancer`}),`. Sticky routing by client ID helps session locality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing`}),`: the cluster replicates the subscription table so any node knows which node holds each subscriber.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sessions and retained messages`}),`: stored in memory with replication or in a backing store for durability.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bridging out`}),`: brokers forward topics to `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka`}),`, a `,t.jsx(n.a,{href:`#/data-storage/time-series-databases`,children:`time-series database`}),` or a stream processor. MQTT handles the device edge; Kafka handles durable, replayable backend streams.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge brokers`}),`: a small broker on a factory gateway buffers data during WAN outages and bridges upstream, an example of `,t.jsx(n.a,{href:`#/traffic-edge/edge-computing`,children:`edge computing`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Common bottlenecks: fan-out to huge wildcard subscriptions, many persistent sessions with deep offline queues, TLS handshake storms on reconnect, and slow subscribers. Use MQTT 5 flow control, shared subscriptions and queue limits, and protect the backend with `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`backpressure`}),`.`]}),`
`,t.jsx(n.h2,{id:`code-example`,children:`Code example`}),`
`,t.jsx(n.p,{children:`Python with the Eclipse Paho client (2.x API):`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import json, ssl, time
import paho.mqtt.client as mqtt

DEVICE = "press4"

def on_connect(client, userdata, flags, reason_code, properties):
    client.publish(f"devices/{DEVICE}/status", "online", qos=1, retain=True)
    client.subscribe(f"devices/{DEVICE}/cmd", qos=1)

seen = set()

def on_message(client, userdata, msg):
    cmd = json.loads(msg.payload)
    if cmd["id"] in seen:          # QoS 1 may redeliver
        return
    seen.add(cmd["id"])
    apply_command(cmd)

client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=DEVICE, protocol=mqtt.MQTTv5)
client.tls_set(ca_certs="ca.pem", certfile="press4.crt", keyfile="press4.key", tls_version=ssl.PROTOCOL_TLS_CLIENT)
client.will_set(f"devices/{DEVICE}/status", "offline", qos=1, retain=True)
client.on_connect = on_connect
client.on_message = on_message
client.reconnect_delay_set(min_delay=1, max_delay=120)
client.connect("mqtt.example.com", 8883, keepalive=60)
client.loop_start()

while True:
    reading = {"ts": time.time(), "temp_c": read_sensor()}
    client.publish(f"devices/{DEVICE}/telemetry", json.dumps(reading), qos=0)
    time.sleep(5)
`})}),`
`,t.jsx(n.p,{children:`Testing from a terminal with Mosquitto's command-line tools:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`mosquitto_sub -h localhost -t 'devices/+/status' -v
mosquitto_pub -h localhost -t 'devices/press4/cmd' -q 1 -m '{"id":"c-91","speed":40}'
`})}),`
`,t.jsx(n.h2,{id:`related-iot-protocols`,children:`Related IoT protocols`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Protocol`}),t.jsx(n.th,{children:`Transport`}),t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`Best for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MQTT`}),t.jsx(n.td,{children:`TCP (TLS, WebSockets)`}),t.jsx(n.td,{children:`Pub/sub via broker`}),t.jsx(n.td,{children:`Telemetry and commands from many devices`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MQTT-SN`}),t.jsx(n.td,{children:`UDP, Zigbee and similar`}),t.jsx(n.td,{children:`Pub/sub via gateway`}),t.jsx(n.td,{children:`Very constrained sensors that cannot run TCP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CoAP`}),t.jsx(n.td,{children:`UDP (DTLS)`}),t.jsx(n.td,{children:`REST-like request/response, observe`}),t.jsx(n.td,{children:`Constrained devices that want REST semantics`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AMQP 0-9-1 / 1.0`}),t.jsx(n.td,{children:`TCP`}),t.jsx(n.td,{children:`Queues, exchanges, routing`}),t.jsx(n.td,{children:`Enterprise messaging, richer routing and transactions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HTTP`}),t.jsx(n.td,{children:`TCP`}),t.jsx(n.td,{children:`Request/response`}),t.jsx(n.td,{children:`Infrequent uploads, firmware download, simple devices`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LwM2M`}),t.jsx(n.td,{children:`CoAP`}),t.jsx(n.td,{children:`Device management model`}),t.jsx(n.td,{children:`Remote config and firmware updates for cellular IoT`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OPC UA`}),t.jsx(n.td,{children:`TCP, also pub/sub over MQTT`}),t.jsx(n.td,{children:`Industrial information model`}),t.jsx(n.td,{children:`Factory equipment interoperability`})]})]})]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook Messenger`}),` used MQTT for its mobile app to keep a persistent, battery-friendly connection for message delivery, a well-known early large-scale use outside classic IoT.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS IoT Core`}),` and `,t.jsx(n.strong,{children:`Azure IoT Hub`}),` expose MQTT endpoints with X.509 device authentication, per-device policies, device shadows or twins (retained desired and reported state) and rules that route messages to cloud services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automotive`}),`: connected-car platforms use MQTT to stream vehicle telemetry and push remote commands such as unlocking doors, relying on persistent sessions to cope with tunnels and parking garages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Industrial IoT`}),`: factories use `,t.jsx(n.strong,{children:`Sparkplug B`}),` on top of MQTT to standardize topic names, payload encoding and birth and death certificates so SCADA systems can discover devices automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smart home`}),`: Home Assistant and Zigbee2MQTT use a local Mosquitto broker as the hub between sensors, switches and automations.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Tiny overhead: small headers, one long-lived connection, cheap keep-alive`,`Works behind NAT: devices dial out, the broker pushes down`,`Built-in delivery levels, retained state, last will and offline queuing`,`Decouples producers and consumers in space and time`,`Huge ecosystem of clients, brokers and managed cloud services`],cons:[`Broker is a central dependency that must be clustered and scaled`,`No message replay or long retention like Kafka; it is a router, not a log`,`Topic ACL design and per-device credentials are easy to get wrong`,`Payload format is not defined, so schemas must be agreed separately`,`QoS 2 is expensive and still not end-to-end exactly once`,`Ordering is only guaranteed per topic per QoS on one connection`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Use MQTT when`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Many devices send small, frequent messages over unreliable or metered networks.`}),`
`,t.jsx(n.li,{children:`You need to push commands to devices that cannot accept inbound connections.`}),`
`,t.jsx(n.li,{children:`You need presence detection, last known values and offline delivery.`}),`
`,t.jsx(n.li,{children:`Mobile or browser clients need a lightweight push channel (MQTT over WebSockets).`}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Prefer something else when`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Backend services need durable, replayable streams: use `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka`}),` behind the broker.`]}),`
`,t.jsxs(n.li,{children:[`You need complex routing, priorities or transactional work queues between services: use a `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`message queue`}),` such as RabbitMQ.`]}),`
`,t.jsx(n.li,{children:`Devices upload rarely and need nothing pushed: plain HTTPS is simpler.`}),`
`,t.jsx(n.li,{children:`Very constrained UDP-only sensors: CoAP or MQTT-SN.`}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`QoS 0`}),` for high-rate readings, `,t.jsx(n.strong,{children:`QoS 1`}),` with idempotent handlers for anything that matters, and QoS 2 rarely.`]}),`
`,t.jsxs(n.li,{children:[`Put `,t.jsx(n.strong,{children:`device identity in the topic`}),` and enforce ACLs so each device can only touch its own topics.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`retained messages for state`}),` and the `,t.jsx(n.strong,{children:`last will for presence`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`unique, stable client IDs`}),`. Two clients with the same ID kick each other off in a loop.`]}),`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.strong,{children:`session expiry`}),` and `,t.jsx(n.strong,{children:`message expiry`}),` (MQTT 5) so offline queues and stale commands do not grow forever.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconnect with exponential backoff and jitter`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Pick a compact, versioned `,t.jsx(n.strong,{children:`payload format`}),` (JSON for simplicity, Protobuf or CBOR for constrained links) and include a timestamp and message ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bridge to Kafka or a stream processor`}),` for storage and analytics rather than making the broker hold history.`]}),`
`,t.jsxs(n.li,{children:[`Monitor connection counts, message rates, dropped messages, session queue depth and `,t.jsx(n.code,{children:`$SYS`}),` metrics.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Subscribing a backend to `,t.jsx(n.code,{children:`#`}),` and drowning it in every message on the broker.`]}),`
`,t.jsx(n.li,{children:`Retaining event messages, so every new subscriber replays a stale event as if it just happened.`}),`
`,t.jsxs(n.li,{children:[`Using `,t.jsx(n.code,{children:`cleanSession = false`}),` with random client IDs, leaking thousands of orphan sessions.`]}),`
`,t.jsx(n.li,{children:`Keep-alive longer than the NAT timeout, causing silent half-open connections.`}),`
`,t.jsx(n.li,{children:`Assuming QoS 2 makes database writes exactly once.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MQTT 5 is now widely supported`}),` by major brokers (Mosquitto, EMQX, HiveMQ, VerneMQ) and by AWS IoT Core, which added MQTT 5 support in 2022. New projects should default to version 5 for reason codes, expiry and shared subscriptions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Cloud IoT Core was retired in August 2023`}),`, pushing many fleets to self-managed or third-party brokers such as EMQX or HiveMQ, or to other clouds. Azure added an MQTT broker capability to `,t.jsx(n.strong,{children:`Azure Event Grid`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MQTT over QUIC`}),` is offered experimentally by EMQX and NanoMQ, aiming at faster reconnects and better behavior on lossy mobile networks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sparkplug`}),` for industrial MQTT has been published as an international standard, ISO/IEC 20237, strengthening MQTT's role in factory systems alongside OPC UA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unified Namespace`}),`: an industrial architecture pattern in which a central MQTT broker holds the live, hierarchical state of the whole enterprise, replacing point-to-point integrations.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`MQTT`,tagline:`Device edge pub/sub`,points:[`Millions of small, intermittent clients`,`Broker routes and forgets, except retained and session state`,`QoS per hop, last will, keep-alive`,`Topics are dynamic and hierarchical`]},{title:`Kafka`,tagline:`Durable event log`,points:[`Hundreds of backend producers and consumers`,`Messages retained for days, replayable by offset`,`Ordering per partition, consumer groups`,`Heavy clients, not designed for constrained devices`]},{title:`AMQP / RabbitMQ`,tagline:`Enterprise message broker`,points:[`Exchanges and queues with rich routing`,`Per-message acks, dead letters, priorities`,`Heavier protocol than MQTT`,`RabbitMQ also offers an MQTT plugin`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`MQTT is a `,t.jsx(n.strong,{children:`radio dispatch room`}),`. Each truck has one open radio channel to dispatch (the broker). Trucks announce on named channels like "north/truck7/location", and anyone tuned to "north/+" hears it. The board on the wall shows each truck's last reported position (retained messages). Every driver has told dispatch in advance "if you lose me, tell everyone I am off the air" (last will). Important orders are repeated until the driver says "copy" (QoS 1).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`Explain the three MQTT QoS levels and when you would use each.`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`QoS 0, at most once`}),`: a single `,t.jsx(n.code,{children:`PUBLISH`}),`, no ack. Lost messages are not resent. Use for frequent sensor readings where the next value supersedes a lost one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`QoS 1, at least once`}),`: `,t.jsx(n.code,{children:`PUBLISH`}),` then `,t.jsx(n.code,{children:`PUBACK`}),`. The sender resends until acked, so duplicates are possible. Use for most telemetry and commands, with idempotent handlers (dedupe by message ID).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`QoS 2, exactly once`}),`: four-step `,t.jsx(n.code,{children:`PUBLISH`}),`, `,t.jsx(n.code,{children:`PUBREC`}),`, `,t.jsx(n.code,{children:`PUBREL`}),`, `,t.jsx(n.code,{children:`PUBCOMP`}),`. Highest overhead. Use rarely, when duplicates are harmful and the handler cannot be made idempotent.`]}),`
`]}),t.jsx(n.p,{children:`QoS applies per hop, and a subscriber's granted QoS caps delivery. QoS 2 is exactly once only between client and broker, not into downstream databases.`})]}),`
`,t.jsxs(c,{q:`What are retained messages and the last will, and how do they work together?`,children:[t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`retained message`}),` is the last message on a topic published with the retain flag; the broker stores it and sends it immediately to new subscribers. It represents current state.`]}),t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`last will`}),` is a message registered at connect time that the broker publishes if the client disconnects ungracefully (network loss, keep-alive timeout).`]}),t.jsxs(n.p,{children:[`Together they implement presence: connect with a retained will of `,t.jsx(n.code,{children:`offline`}),` on `,t.jsx(n.code,{children:`devices/ID/status`}),`, publish retained `,t.jsx(n.code,{children:`online`}),` after connecting. Any subscriber, even one joining later, sees the correct status, and it flips to `,t.jsx(n.code,{children:`offline`}),` automatically when the device drops.`]})]}),`
`,t.jsxs(c,{q:`How does MQTT handle devices that go offline and come back?`,children:[t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`persistent sessions`}),`. The client connects with `,t.jsx(n.code,{children:`cleanSession = false`}),` (3.1.1) or a non-zero `,t.jsx(n.code,{children:`sessionExpiryInterval`}),` (5.0) and a stable client ID. The broker keeps its subscriptions and queues QoS 1 and 2 messages that arrive while it is away. On reconnect, `,t.jsx(n.code,{children:`CONNACK`}),` reports `,t.jsx(n.code,{children:`sessionPresent`}),`, and the broker delivers the queued messages and resumes in-flight acknowledgments.`]}),t.jsx(n.p,{children:`Limits to set: session expiry, maximum queue length per client, and MQTT 5 message expiry so stale commands are dropped rather than executed late. QoS 0 messages are generally not queued.`})]}),`
`,t.jsxs(c,{q:`How do MQTT topic wildcards work, and how should you design topics?`,children:[t.jsxs(n.p,{children:[t.jsx(n.code,{children:`+`}),` matches exactly one level (`,t.jsx(n.code,{children:`site/+/temp`}),` matches `,t.jsx(n.code,{children:`site/a/temp`}),`). `,t.jsx(n.code,{children:`#`}),` matches zero or more levels and must be last (`,t.jsx(n.code,{children:`site/#`}),` matches everything under `,t.jsx(n.code,{children:`site`}),`). Wildcards are only valid in subscriptions. Topics beginning with `,t.jsx(n.code,{children:`$`}),` such as `,t.jsx(n.code,{children:`$SYS`}),` are excluded from `,t.jsx(n.code,{children:`#`}),`.`]}),t.jsxs(n.p,{children:[`Design topics from general to specific, include the device ID so ACLs can restrict each device to its own subtree, separate directions (`,t.jsx(n.code,{children:`telemetry`}),` vs `,t.jsx(n.code,{children:`cmd`}),`), avoid leading slashes and keep names short. Version the payload schema rather than encoding versions into every topic.`]})]}),`
`,t.jsxs(c,{q:`MQTT vs Kafka: why not just connect devices directly to Kafka?`,children:[t.jsx(n.p,{children:`Kafka clients are heavy, assume reliable data-centre networks, and Kafka is designed for a modest number of long-lived producers, not millions of intermittently connected devices behind NAT, each needing per-device auth and command push. It also lacks MQTT features like last will, retained state, per-message QoS on flaky links and tiny keep-alives.`}),t.jsx(n.p,{children:`The common architecture uses both: devices speak MQTT to a clustered broker at the edge, and the broker (or a connector) bridges topics into Kafka, where messages are retained, replayed and processed by backend services.`})]}),`
`,t.jsx(c,{q:`How do you secure an MQTT deployment with a million devices?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS everywhere`}),`, port 8883 or WebSockets over 443.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-device identity`}),`: X.509 certificates issued at manufacturing or via just-in-time provisioning, with a registry to revoke them. No shared credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Topic ACLs`}),` bound to identity: a device publishes only to `,t.jsx(n.code,{children:`devices/ID/telemetry`}),` and subscribes only to `,t.jsx(n.code,{children:`devices/ID/cmd`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No anonymous access`}),`, and separate credentials for backend services with broader permissions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payload validation`}),` and rate limits per client to contain a compromised device.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rotation`}),` and monitoring: certificate expiry tracking, anomaly detection on connection patterns, audit logs.`]}),`
`]})}),`
`,t.jsxs(c,{q:`What happens when a broker restarts and a million devices reconnect at once?`,children:[t.jsx(n.p,{children:`A reconnect storm: TLS handshakes saturate CPU, authentication backends get overwhelmed, and sessions are restored simultaneously. Devices that fail retry immediately, making it worse.`}),t.jsxs(n.p,{children:[`Mitigations: clients reconnect with `,t.jsx(n.strong,{children:`exponential backoff and jitter`}),`; brokers are `,t.jsx(n.strong,{children:`clustered`}),` so one node restart moves only its share of clients; `,t.jsx(n.strong,{children:`rolling restarts`}),`; TLS session resumption; connection rate limits at the load balancer and broker; caching auth decisions; and capacity headroom sized for reconnect peaks rather than steady state.`]})]}),`
`,t.jsxs(c,{q:`What do MQTT 5 shared subscriptions solve?`,children:[t.jsx(n.p,{children:`In plain MQTT every subscriber to a topic gets every message, which is fan-out, not load balancing. If you run three instances of a backend consumer, each processes every message.`}),t.jsxs(n.p,{children:[`Shared subscriptions (`,t.jsx(n.code,{children:`$share/groupName/topic/filter`}),`) put subscribers in a group, and the broker delivers each message to `,t.jsx(n.strong,{children:`one`}),` member of the group. That turns a topic into a work queue, letting you scale consumers horizontally and survive one instance failing. Ordering across the group is not guaranteed.`]})]}),`
`,t.jsxs(c,{q:`How does keep-alive work and how do you choose its value?`,children:[t.jsxs(n.p,{children:[`The client declares an interval in `,t.jsx(n.code,{children:`CONNECT`}),`. If it sends nothing for that long, it sends `,t.jsx(n.code,{children:`PINGREQ`}),` and expects `,t.jsx(n.code,{children:`PINGRESP`}),`. The broker closes the connection after 1.5 times the interval of silence and publishes the last will.`]}),t.jsx(n.p,{children:`Shorter intervals detect dead devices faster but wake the radio more often, costing battery and data. The interval must also be below the idle timeout of NATs and carrier gateways, or connections silently die. Typical values range from 30 seconds to a few minutes; battery devices may prefer longer intervals or connect, publish and disconnect.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`MQTT = `,t.jsx(n.strong,{children:`broker-based pub/sub for constrained, unreliable devices`}),`. In interviews cover topics and wildcards, `,t.jsx(n.strong,{children:`QoS 0/1/2`}),` (and that QoS 1 plus idempotency is the usual choice), `,t.jsx(n.strong,{children:`retained messages`}),` for state, `,t.jsx(n.strong,{children:`last will`}),` for presence, `,t.jsx(n.strong,{children:`persistent sessions`}),` for offline devices, per-device `,t.jsx(n.strong,{children:`TLS identity and topic ACLs`}),`, clustered brokers with backoff on reconnect, and bridging to `,t.jsx(n.strong,{children:`Kafka`}),` for durable backend processing.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};