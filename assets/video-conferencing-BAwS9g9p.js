import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Zoom (Video Conferencing)`,summary:`A full system design walkthrough for a video conferencing service like Zoom or Google Meet: WebRTC, signalling, STUN, TURN and ICE, mesh versus MCU versus SFU, simulcast and SVC, bandwidth adaptation, global media server placement and routing, recording, large meetings and webinars, chat and screen share.`,level:`Advanced`,tags:[`HLD`,`video conferencing`,`Zoom`,`WebRTC`,`SFU`,`simulcast`,`SVC`,`STUN`,`TURN`,`ICE`,`congestion control`,`real-time media`],order:28};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A video call has two separate planes. The `,t.jsx(n.strong,{children:`signalling plane`}),` is ordinary web backend work: join a meeting, exchange session descriptions and network candidates over a WebSocket, manage participants, chat and permissions. The `,t.jsx(n.strong,{children:`media plane`}),` is real-time UDP traffic that must arrive within a few hundred milliseconds or not at all. Clients find a path with `,t.jsx(n.strong,{children:`ICE`}),`, using `,t.jsx(n.strong,{children:`STUN`}),` to learn their public address and `,t.jsx(n.strong,{children:`TURN`}),` to relay when direct paths are blocked. Media goes through a `,t.jsx(n.strong,{children:`Selective Forwarding Unit (SFU)`}),`: each client uploads once, and the SFU forwards packets to everyone else without decoding them. To serve receivers with different bandwidth and screens, senders publish several qualities with `,t.jsx(n.strong,{children:`simulcast`}),` or layered `,t.jsx(n.strong,{children:`SVC`}),`, and the SFU picks a layer per receiver based on `,t.jsx(n.strong,{children:`bandwidth estimation`}),`. Media servers sit in many regions, each participant connects to the nearest one, and servers `,t.jsx(n.strong,{children:`cascade`}),` over a backbone for global meetings. Recording, webinars and live streaming are bots that join as receivers.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`video conferencing system`}),` lets a group of people exchange live audio, video and screen content with low enough delay to hold a natural conversation, plus side features such as chat, reactions, recording and transcription. Zoom, Google Meet, Microsoft Teams and Webex are the reference products. The defining constraint is `,t.jsx(n.strong,{children:`latency`}),`: a conversation starts to feel awkward when mouth-to-ear delay goes much beyond about 150 to 200 ms one way, and it breaks down well before a second. That rules out the buffering and retransmission tricks that make `,t.jsx(n.a,{href:`#/hld-case-studies/video-streaming`,children:`video streaming`}),` easy, and pushes everything toward UDP, loss tolerance and adaptation.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meetings`}),`: create, schedule, join by link or ID, waiting room, passcode, host controls (mute, remove, lock).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audio and video`}),` for 2 to a few hundred interactive participants, with a gallery view and active speaker view.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Screen sharing`}),`, possibly alongside a camera.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In-meeting chat`}),`, reactions, raised hands.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recording`}),` to the cloud, plus optional transcription.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Webinars and large events`}),`: a few panelists, thousands of view-only attendees; optional live streaming to external platforms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clients`}),`: desktop, mobile, browser, and phone dial-in.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: one-way media delay ideally under 150 ms within a region, a few hundred ms globally.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quality under bad networks`}),`: graceful degradation on loss, jitter and low bandwidth; audio is protected first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: joining and in-progress calls survive server failures with at most a brief glitch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: millions of concurrent participants across hundreds of thousands of meetings, with sharp peaks at the top of each hour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: encryption in transit always, optional end-to-end encryption, authentication and meeting access control.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Codec internals and video processing algorithms (background blur, noise suppression) in depth.`}),`
`,t.jsx(n.li,{children:`Calendar integrations, billing and admin portals.`}),`
`,t.jsx(n.li,{children:`The PSTN telephony stack beyond a gateway box.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 10M concurrent participants at peak, average meeting of 5 people, video sent at up to 1.5 Mbps for a 720p stream and audio at about 40 kbps with Opus, each receiver getting on average 4 video streams at mixed qualities totalling about 2 Mbps.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrent meetings`}),t.jsx(n.td,{children:`10M / 5`}),t.jsx(n.td,{children:`about 2M`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload into SFUs`}),t.jsx(n.td,{children:`10M x about 1.5 Mbps (simulcast layers)`}),t.jsx(n.td,{children:`about 15 Tbps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Download from SFUs`}),t.jsx(n.td,{children:`10M x about 2 Mbps`}),t.jsx(n.td,{children:`about 20 Tbps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SFU capacity`}),t.jsx(n.td,{children:`one server forwards a few Gbps of media`}),t.jsx(n.td,{children:`thousands of media servers worldwide`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Signalling`}),t.jsx(n.td,{children:`join, leave, mute, layer changes`}),t.jsx(n.td,{children:`tens of thousands of messages per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Peak join rate`}),t.jsx(n.td,{children:`many meetings start on the hour`}),t.jsx(n.td,{children:`10x normal for a few minutes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recording`}),t.jsx(n.td,{children:`5% of meetings, about 1 GB per hour composite`}),t.jsx(n.td,{children:`hundreds of TB per day`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~150 ms`,label:`one-way delay target`},{value:`~1.5 Mbps`,label:`720p camera upload`},{value:`~40 kbps`,label:`Opus voice`},{value:`20+ Tbps`,label:`peak media egress`},{value:`3 layers`,label:`typical simulcast`}]}),`
`,t.jsxs(n.p,{children:[`Signalling is a modest web workload. `,t.jsx(n.strong,{children:`Media bandwidth and its geography`}),` are the real cost and design driver.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/meetings                       { "topic": "Design review", "start": "2027-01-04T10:00:00Z", "settings": { "waitingRoom": true } }
201  { "meetingId": "834 2210 9921", "joinUrl": "https://meet.example/j/83422109921?pwd=..." }

POST /v1/meetings/83422109921/join      { "displayName": "Asha", "passcode": "..." }
200  { "participantId": "p_17", "token": "eyJ...", "signalingUrl": "wss://sig-eu-west.example/ws",
       "iceServers": [ { "urls": "stun:stun.example:3478" },
                       { "urls": ["turn:turn-eu.example:3478?transport=udp", "turns:turn-eu.example:443?transport=tcp"],
                         "username": "1735689600:p_17", "credential": "..." } ] }
`})}),`
`,t.jsx(n.p,{children:`Signalling messages over the WebSocket (JSON):`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{ "type": "publish",   "sdp": "v=0 ... offer with simulcast rids f, h, q" }
{ "type": "answer",    "sdp": "v=0 ... answer from SFU" }
{ "type": "candidate", "candidate": "candidate:1 1 udp 2122260223 192.0.2.10 54400 typ host" }
{ "type": "subscribe", "tracks": [ { "participant": "p_9", "kind": "video", "maxHeight": 360 } ] }
{ "type": "participant-joined", "participant": { "id": "p_9", "name": "Ravi" } }
{ "type": "active-speaker", "participant": "p_9" }
{ "type": "chat", "text": "Slides here", "to": "everyone" }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TURN credentials`}),` are short-lived, derived from a shared secret (the common TURN REST API approach), so they cannot be reused by strangers.`]}),`
`,t.jsxs(n.li,{children:[`The client subscribes with `,t.jsx(n.strong,{children:`constraints`}),` (tile size, visible or not) so the SFU sends only what is needed.`]}),`
`,t.jsxs(n.li,{children:[`Media itself is not in this API: it flows as `,t.jsx(n.strong,{children:`SRTP over UDP`}),`, set up by the SDP and ICE exchange.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Key fields`}),t.jsx(n.th,{children:`Store`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Meeting`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`meeting_id`}),`, `,t.jsx(n.code,{children:`host_id`}),`, `,t.jsx(n.code,{children:`settings`}),`, `,t.jsx(n.code,{children:`scheduled_at`}),`, `,t.jsx(n.code,{children:`passcode_hash`})]}),t.jsx(n.td,{children:`SQL, durable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`MeetingSession`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`session_id`}),`, `,t.jsx(n.code,{children:`meeting_id`}),`, `,t.jsx(n.code,{children:`started_at`}),`, `,t.jsx(n.code,{children:`home_region`}),`, `,t.jsx(n.code,{children:`sfu_nodes`})]}),t.jsx(n.td,{children:`Meeting state service (memory plus Redis), short-lived`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Participant`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`participant_id`}),`, `,t.jsx(n.code,{children:`session_id`}),`, `,t.jsx(n.code,{children:`user_id`}),`, `,t.jsx(n.code,{children:`role`}),`, `,t.jsx(n.code,{children:`sfu_node`}),`, `,t.jsx(n.code,{children:`tracks`}),`, `,t.jsx(n.code,{children:`muted`})]}),t.jsx(n.td,{children:`Meeting state service`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Track`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`track_id`}),`, `,t.jsx(n.code,{children:`participant_id`}),`, `,t.jsx(n.code,{children:`kind`}),`, `,t.jsx(n.code,{children:`layers`}),`, `,t.jsx(n.code,{children:`ssrc`})]}),t.jsx(n.td,{children:`SFU memory`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ChatMessage`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`session_id`}),`, `,t.jsx(n.code,{children:`seq`}),`, `,t.jsx(n.code,{children:`from`}),`, `,t.jsx(n.code,{children:`to`}),`, `,t.jsx(n.code,{children:`text`})]}),t.jsx(n.td,{children:`Append log, persisted if enabled`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Recording`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`recording_id`}),`, `,t.jsx(n.code,{children:`session_id`}),`, `,t.jsx(n.code,{children:`status`}),`, `,t.jsx(n.code,{children:`object_key`}),`, `,t.jsx(n.code,{children:`duration`})]}),t.jsx(n.td,{children:`SQL plus object storage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`MediaNode`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`node_id`}),`, `,t.jsx(n.code,{children:`region`}),`, `,t.jsx(n.code,{children:`load`}),`, `,t.jsx(n.code,{children:`capacity`}),`, `,t.jsx(n.code,{children:`health`})]}),t.jsx(n.td,{children:`Service registry`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  MEETING ||--o{ MEETING_SESSION : "runs as"
  MEETING_SESSION ||--|{ PARTICIPANT : "has"
  PARTICIPANT ||--o{ TRACK : "publishes"
  MEETING_SESSION ||--o{ CHAT_MESSAGE : "contains"
  MEETING_SESSION ||--o{ RECORDING : "produces"
  MEDIA_NODE ||--o{ PARTICIPANT : "serves"
  MEETING {
    string meeting_id
    string host_id
    string settings
  }
  MEETING_SESSION {
    string session_id
    string home_region
    datetime started_at
  }
  PARTICIPANT {
    string participant_id
    string role
    string sfu_node
  }
  TRACK {
    string track_id
    string kind
    string layers
  }
  MEDIA_NODE {
    string node_id
    string region
    int load
  }
`})}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Control plane is HTTP and WebSocket. Media plane is SRTP over UDP between clients and SFUs.
flowchart LR
  subgraph Clients
    C1(["Desktop app"])
    C2(["Browser"])
    PH(["Phone dial-in"])
  end
  subgraph Control["Control plane"]
    API["Meeting API"]
    SIG["Signalling service · WebSocket"]
    MS["Meeting state service"]
    ALLOC["Media allocator"]
    DB[("Meetings DB")]
  end
  subgraph Media["Media plane (per region)"]
    STUN["STUN"]
    TURN["TURN relays"]
    SFU1["SFU · region A"]
    SFU2["SFU · region B"]
    PSTN["PSTN gateway"]
  end
  subgraph Services["Meeting bots and storage"]
    REC["Recorder and compositor"]
    LIVE["Live stream egress"]
    OBJ[("Object storage")]
  end
  C1 --> API
  C2 --> API
  C1 --> SIG
  C2 --> SIG
  SIG --> MS
  MS --> ALLOC
  API --> DB
  C1 -- "SRTP over UDP" --> SFU1
  C2 -- "via relay if blocked" --> TURN
  TURN --> SFU1
  C2 --> STUN
  PH --> PSTN
  PSTN --> SFU1
  SFU1 -- "cascade over backbone" --> SFU2
  SFU1 --> REC
  REC --> OBJ
  SFU1 --> LIVE
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meeting API`}),` handles scheduling, auth and join, and returns a signalling URL, a token and ICE server config.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Signalling service`}),` keeps a WebSocket per participant and relays SDP, candidates, roster events, chat and control messages. It is stateless apart from connections; meeting state lives in the meeting state service.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meeting state service`}),` owns the roster, roles, mute state and which SFUs host the meeting, keyed by `,t.jsx(n.code,{children:`session_id`}),` (shard by meeting).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Media allocator`}),` picks an SFU for each participant based on region, load and where the meeting already has nodes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SFUs`}),` terminate ICE, DTLS and SRTP, receive each participant's tracks and forward selected layers to subscribers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TURN`}),` relays media for clients behind restrictive firewalls, including TCP and TLS on port 443.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bots`}),` (recorder, live stream, transcription, PSTN gateway) join the meeting like participants.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-webrtc-and-signalling`,children:`Step 6: Deep dive: WebRTC and signalling`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`WebRTC`}),` is the browser standard (and a widely used native library) for real-time media. It bundles: capture, codecs (Opus for audio; VP8, VP9, H.264 and AV1 for video), `,t.jsx(n.strong,{children:`ICE`}),` for connectivity, `,t.jsx(n.strong,{children:`DTLS-SRTP`}),` for encryption, RTP and RTCP for transport and feedback, congestion control, jitter buffers, echo cancellation and data channels.`]}),`
`,t.jsxs(n.p,{children:[`WebRTC deliberately does `,t.jsx(n.strong,{children:`not`}),` define signalling. The app must carry two things between peers (or between a client and the SFU):`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SDP offer and answer`}),`: which tracks, codecs, simulcast layers and encryption fingerprints each side supports.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ICE candidates`}),`: possible network addresses to try.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A WebSocket to a signalling service is the usual choice; see `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),`. Zoom's native clients historically used their own media protocol rather than standard WebRTC, but the architecture (signalling, relays, selective forwarding, layered video) is the same, and its browser client uses WebRTC-style technology.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`const pc = new RTCPeerConnection({ iceServers });           // from the join response
const cam = await navigator.mediaDevices.getUserMedia({ audio: true, video: { width: 1280, height: 720 } });
pc.addTrack(cam.getAudioTracks()[0], cam);
pc.addTransceiver(cam.getVideoTracks()[0], {
  direction: 'sendonly',
  sendEncodings: [
    { rid: 'q', scaleResolutionDownBy: 4, maxBitrate: 150_000 },
    { rid: 'h', scaleResolutionDownBy: 2, maxBitrate: 500_000 },
    { rid: 'f', maxBitrate: 1_500_000 },
  ],
});
pc.onicecandidate = (e) => e.candidate && ws.send(JSON.stringify({ type: 'candidate', candidate: e.candidate }));
const offer = await pc.createOffer();
await pc.setLocalDescription(offer);
ws.send(JSON.stringify({ type: 'publish', sdp: offer.sdp }));
ws.onmessage = async (m) => {
  const msg = JSON.parse(m.data);
  if (msg.type === 'answer') await pc.setRemoteDescription({ type: 'answer', sdp: msg.sdp });
  if (msg.type === 'candidate') await pc.addIceCandidate(msg.candidate);
};
`})}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-nat-traversal-with-stun-turn-and-ice`,children:`Step 7: Deep dive: NAT traversal with STUN, TURN and ICE`}),`
`,t.jsxs(n.p,{children:[`Most devices sit behind NATs and firewalls, so they do not know their public address, and unsolicited inbound packets are dropped. See `,t.jsx(n.a,{href:`#/traffic-edge/nat-vpn-networking`,children:`NAT, VPN and networking`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`STUN`}),`: the client sends a request to a STUN server, which replies with the public IP and port it saw. This yields a `,t.jsx(n.strong,{children:`server-reflexive`}),` candidate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TURN`}),`: a relay with a public address. The client allocates a port on it and all media flows through it. This always works when UDP or even only TCP or TLS on 443 is allowed, at the cost of an extra hop and relay bandwidth.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ICE`}),` gathers candidates (host, server-reflexive, relay), exchanges them via signalling, runs connectivity checks on candidate pairs, and picks the best working pair, preferring direct paths over relays. `,t.jsx(n.strong,{children:`Trickle ICE`}),` sends candidates as they are found instead of waiting for all.`]}),`
`,t.jsxs(n.li,{children:[`With an SFU, the server has a `,t.jsx(n.strong,{children:`public IP`}),`, so the client usually connects directly from its server-reflexive address and TURN is needed mainly for corporate networks that block UDP. Running TURN and SFU on the same edge nodes, and offering TURN over TLS on 443, covers the most restrictive networks.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Join and connect to the SFU, with STUN and a fallback to TURN
sequenceDiagram
  participant C as Client
  participant API as Meeting API
  participant S as Signalling
  participant A as Allocator
  participant ST as STUN
  participant F as SFU
  C->>API: POST join with passcode
  API-->>C: token, signalling URL, ICE servers
  C->>S: WebSocket connect with token
  S->>A: pick SFU for meeting near client
  A-->>S: sfu-eu-3
  C->>ST: binding request
  ST-->>C: your public address
  C->>S: publish offer with simulcast
  S->>F: create transport, forward offer
  F-->>S: answer with SFU candidates
  S-->>C: answer
  C->>F: ICE checks, DTLS handshake
  F-->>C: connected, SRTP flowing
  S-->>C: roster and existing tracks to subscribe
`})}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-mesh-vs-mcu-vs-sfu`,children:`Step 8: Deep dive: mesh vs MCU vs SFU`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Topology`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Upload per client`}),t.jsx(n.th,{children:`Server CPU`}),t.jsx(n.th,{children:`Best for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Mesh (P2P)`}),t.jsx(n.td,{children:`Every client sends to every other client`}),t.jsx(n.td,{children:`N-1 streams`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`2, maybe 3 people`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MCU`}),t.jsx(n.td,{children:`Server decodes all streams, composes one mixed video and audio, re-encodes per receiver`}),t.jsx(n.td,{children:`1 stream`}),t.jsx(n.td,{children:`Very high (decode plus encode)`}),t.jsx(n.td,{children:`Legacy room systems, phones, very weak clients`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SFU`}),t.jsx(n.td,{children:`Server forwards packets without decoding, choosing what each receiver gets`}),t.jsx(n.td,{children:`1 stream (plus layers)`}),t.jsx(n.td,{children:`Low (routing and encryption only)`}),t.jsx(n.td,{children:`Almost all modern conferencing`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mesh`}),` has no server cost and the lowest latency, but upload grows linearly: 5 people at 1.5 Mbps each means 6 Mbps up per client, and each client encodes 4 times. Many products still use P2P for one-to-one calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCU`}),` gives each receiver one simple stream, which is great for low-end devices and phone dial-in, but decoding and re-encoding adds latency and costs a lot of CPU per meeting, and every viewer gets the same layout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SFU`}),` keeps servers cheap and latency low, lets each client render its own layout, and makes per-receiver quality selection possible. Download grows with the number of visible tiles, which is why clients subscribe only to what is on screen.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audio`}),` is often handled differently: the SFU forwards only the `,t.jsx(n.strong,{children:`top few loudest speakers`}),` using audio level header extensions, so a 300-person meeting does not send 300 audio streams to everyone. Some systems mix audio server-side while forwarding video.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-simulcast-and-svc`,children:`Step 9: Deep dive: simulcast and SVC`}),`
`,t.jsxs(n.p,{children:[`Receivers differ: one is on fibre with a 4K monitor, another on a train with a phone showing a thumbnail. The SFU cannot transcode cheaply, so the `,t.jsx(n.strong,{children:`sender`}),` provides choices.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Simulcast`}),`: the sender encodes the same camera at 2 or 3 independent resolutions and bitrates (for example 180p, 360p, 720p). The SFU forwards one of them per receiver, switching at a keyframe. Simple and widely supported, but costs extra upload and encoder CPU.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SVC (scalable video coding)`}),`: one encoded stream built in `,t.jsx(n.strong,{children:`layers`}),`: a base layer plus enhancement layers in time (frame rate) and space (resolution). The SFU drops layers to reduce quality without waiting for a keyframe. VP9 and AV1 support SVC well; it is more upload-efficient than simulcast, but needs codec and SFU support.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Temporal layers`}),` are used with simulcast too: dropping every other frame halves bitrate instantly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Layer selection inputs`}),`: receiver bandwidth estimate, tile size requested by the client, whether the tile is visible, CPU load reported by the client, and who is speaking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keyframe requests`}),`: when a receiver switches up a simulcast layer or loses too many packets, the SFU asks the sender for a keyframe (RTCP PLI or FIR). Rate-limit these, because keyframes are large and many receivers asking at once can congest the sender.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-deep-dive-bandwidth-adaptation-and-loss-handling`,children:`Step 10: Deep dive: bandwidth adaptation and loss handling`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bandwidth estimation`}),`: WebRTC uses delay-based congestion control (Google Congestion Control): rising one-way delay signals a filling queue, so the sender backs off before loss occurs. Receivers or SFUs send feedback such as `,t.jsx(n.strong,{children:`transport-wide congestion control`}),` reports, and the sender adjusts its target bitrate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The SFU estimates each downlink separately`}),` and fits layers into it: audio first, then the active speaker or screen share, then gallery thumbnails, pausing video for off-screen tiles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Loss recovery`}),` without adding much delay:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`NACK and retransmit`}),` for a lost packet when the round trip is short.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FEC`}),` (forward error correction), including Opus in-band FEC for audio, adds redundancy so lost packets can be rebuilt without asking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jitter buffer`}),` on the receiver smooths arrival times, growing slightly on bad networks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Packet loss concealment`}),` in audio fills small gaps.`]}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Priority order`}),` when bandwidth collapses: keep audio, keep screen share legible (lower frame rate, keep resolution), drop camera video to thumbnails or avatars.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Content type matters`}),`: screen share is mostly static with sharp text, so encode it at high resolution and low frame rate, with content-optimised codec settings; camera video is the opposite.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-walkthrough-one-sender-two-receivers-on-different-networks`,children:`Step 11: Walkthrough: one sender, two receivers on different networks`}),`
`,t.jsx(c,{title:`SFU picks a different simulcast layer for each receiver`,height:400,nodes:[{id:`a`,label:`Alice`,sub:`sender, 3 layers`,x:8,y:50,kind:`client`},{id:`sig`,label:`Signalling`,sub:`WebSocket`,x:35,y:12,kind:`service`},{id:`sfu`,label:`SFU`,sub:`region eu-west`,x:45,y:55,kind:`lb`},{id:`b`,label:`Bob`,sub:`fibre, large tile`,x:88,y:22,kind:`client`},{id:`c`,label:`Chen`,sub:`mobile, thumbnail`,x:88,y:82,kind:`client`}],steps:[{from:`a`,to:`sig`,label:`publish offer, rids q h f`,detail:`Alice joins and offers one audio track and one video track with three simulcast encodings: quarter, half and full resolution.`},{from:`a`,to:`sfu`,label:`SRTP: audio + 180p + 360p + 720p`,detail:`After ICE and DTLS complete, Alice uploads all three layers to the SFU, about 2 Mbps in total.`},{from:`b`,to:`sig`,label:`subscribe Alice, maxHeight 720`,detail:`Bob shows Alice as the active speaker in a large tile and asks for up to 720p.`},{from:`c`,to:`sig`,label:`subscribe Alice, maxHeight 180`,detail:`Chen is on a phone in gallery view with a small tile, so he asks for 180p.`},{from:`sfu`,to:`b`,label:`forward 720p layer`,tone:`ok`,detail:`Bob has plenty of downlink bandwidth. The SFU forwards the full layer, rewriting sequence numbers so the switch is seamless.`},{from:`sfu`,to:`c`,label:`forward 180p layer`,tone:`ok`,detail:`Chen gets the smallest layer. The SFU never decodes anything; it only chooses which packets to send.`},{from:`c`,to:`sfu`,label:`feedback: delay rising, loss 8%`,tone:`warn`,detail:`Chen enters a tunnel. Congestion control feedback shows queueing delay and loss, so his downlink estimate drops sharply.`},{from:`sfu`,to:`c`,label:`drop to 7 fps temporal layer, keep audio`,tone:`warn`,detail:`The SFU sends only the base temporal layer of 180p and protects audio. If bandwidth falls further, video pauses entirely while audio continues.`},{from:`c`,to:`sfu`,label:`bandwidth recovers, PLI`,tone:`ok`,detail:`When the estimate recovers, the SFU switches Chen back up and requests a keyframe from Alice, rate-limited across all receivers.`}]}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-global-media-servers-and-routing`,children:`Step 12: Deep dive: global media servers and routing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge points of presence`}),` in many regions host SFU and TURN capacity close to users. The allocator uses the client's IP geolocation and latency probes to choose a region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small meetings`}),` run on a single SFU, ideally in the region of most participants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global meetings`}),` use `,t.jsx(n.strong,{children:`cascading`}),`: each participant connects to their nearest SFU, and SFUs exchange streams over the provider's backbone. Each stream crosses the ocean once between SFUs, rather than once per receiver. The backbone (private links or a cloud provider's network) has lower loss and jitter than the public internet.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Selection inside a region`}),` uses load (CPU, bandwidth, number of tracks) and stickiness: put all local participants of a meeting on the same SFU when possible to avoid intra-region cascades.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anycast or GeoDNS`}),` for STUN, TURN and signalling entry points; see `,t.jsx(n.a,{href:`#/traffic-edge/anycast-bgp`,children:`Anycast and BGP`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`Multi-region`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity planning`}),` follows the clock: the top of the hour is a join storm and each region's peak follows local business hours, so capacity can shift between regions through the day.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Cascaded SFUs: one copy of each stream per region across the backbone
flowchart LR
  subgraph US["US East"]
    U1(["3 participants"]) --> SU["SFU us-east"]
  end
  subgraph EU["EU West"]
    E1(["2 participants"]) --> SE["SFU eu-west"]
  end
  subgraph AP["Asia Pacific"]
    A1(["4 participants"]) --> SA["SFU ap-south"]
  end
  SU <-- "backbone" --> SE
  SE <-- "backbone" --> SA
  SU <-- "backbone" --> SA
`})}),`
`,t.jsx(n.h2,{id:`step-13-recording-webinars-chat-and-screen-share`,children:`Step 13: Recording, webinars, chat and screen share`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Recording`}),`: a recorder bot joins the meeting as a hidden subscriber on the SFU.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Composite recording`}),`: the bot decodes streams and renders a layout (active speaker or gallery), like a headless client, and encodes one MP4. Simple to play back, costs CPU.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Individual track recording`}),`: store each participant's raw RTP or per-track files and compose later on demand. Cheaper in real time, more flexible, and useful for transcription per speaker.`]}),`
`,t.jsxs(n.li,{children:[`Files are uploaded in chunks to `,t.jsx(n.a,{href:`#/data-storage/object-storage`,children:`object storage`}),`, then a job transcodes and publishes them; recording state is shown to everyone for consent.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Large meetings and webinars`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Interactive participants (panelists) use the normal SFU path.`}),`
`,t.jsxs(n.li,{children:[`Thousands of view-only attendees are served by a `,t.jsx(n.strong,{children:`tree of SFUs`}),`: the origin SFU fans out to relay SFUs, each serving its share of viewers, possibly with a single composite stream to simplify clients.`]}),`
`,t.jsxs(n.li,{children:[`At very large scale, attendees can watch through `,t.jsx(n.strong,{children:`low-latency HLS or DASH via a CDN`}),` with a few seconds delay, trading interactivity for unlimited fan-out. Promoting an attendee to panelist moves them onto the SFU path.`]}),`
`,t.jsx(n.li,{children:`Roster and chat for huge events need care: aggregate counts rather than broadcasting every join and leave.`}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Chat and reactions`}),` go over the signalling channel (or a WebRTC data channel), sequenced per meeting by the meeting state service so everyone sees the same order, and persisted if chat saving is on. See `,t.jsx(n.a,{href:`#/hld-case-studies/live-comments`,children:`Live comments`}),` for very high fan-out patterns.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Screen share`}),` is just another video track, with content-optimised encoding: high resolution, low frame rate, and higher priority than cameras in bandwidth allocation. Remote control and annotations are data channel messages.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Phone dial-in`}),`: a PSTN gateway joins as a participant, mixing the conference audio into one stream for the caller (a small MCU for audio).`]}),`
`,t.jsx(n.h2,{id:`security`,children:`Security`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Encryption in transit`}),` is mandatory in WebRTC: DTLS-SRTP for media, TLS for signalling. With an SFU, the server can see media in clear unless E2EE is used.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`End-to-end encryption`}),`: clients encrypt frames with a key shared only among participants (for example SFrame or WebRTC insertable streams), and the SFU forwards encrypted payloads while still reading the RTP headers it needs. E2EE disables server-side features such as cloud recording and some transcription.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Access control`}),`: meeting passcodes, waiting rooms, authenticated-only meetings, host lock, and short-lived signed join tokens. Rate-limit join attempts to stop meeting ID guessing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TURN abuse`}),`: short-lived credentials and per-user quotas so relays are not used as open proxies.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-failure-modes`,children:`Scaling and failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SFU node crash`}),t.jsx(n.td,{children:`Participants on it lose media`}),t.jsx(n.td,{children:`Clients detect via ICE and signalling, reconnect to a new SFU allocated by the meeting state service; ICE restart takes a second or two`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Signalling node crash`}),t.jsx(n.td,{children:`WebSockets drop, media continues`}),t.jsx(n.td,{children:`Reconnect to another node, meeting state is external, resync roster`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Region outage`}),t.jsx(n.td,{children:`Local participants disconnected`}),t.jsx(n.td,{children:`Allocator routes to the next nearest region, cascades rebuild`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`UDP blocked`}),t.jsx(n.td,{children:`No direct media`}),t.jsx(n.td,{children:`TURN over TCP or TLS on 443`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Join storm at the hour`}),t.jsx(n.td,{children:`Slow joins`}),t.jsx(n.td,{children:`Autoscale signalling and allocators ahead of the hour, pre-warmed SFU capacity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot meeting overloads one SFU`}),t.jsx(n.td,{children:`Quality drops for everyone`}),t.jsx(n.td,{children:`Spread across multiple SFUs in a region with cascades, cap subscribed tracks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Network congestion`}),t.jsx(n.td,{children:`Frozen video, choppy audio`}),t.jsx(n.td,{children:`Bandwidth estimation, layer switching, FEC, audio priority`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Keyframe storm`}),t.jsx(n.td,{children:`Sender uplink overloaded`}),t.jsx(n.td,{children:`Rate-limit and aggregate PLI requests at the SFU`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recorder bot fails`}),t.jsx(n.td,{children:`Lost recording`}),t.jsx(n.td,{children:`Run recorder with checkpointed chunk uploads, restart and resume, alert host`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Media topology`}),t.jsx(n.td,{children:`SFU`}),t.jsx(n.td,{children:`Mesh does not scale upload past 3-4 people; MCU costs CPU and latency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quality adaptation`}),t.jsx(n.td,{children:`Simulcast or SVC chosen per receiver`}),t.jsx(n.td,{children:`Server transcoding per receiver is too expensive`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transport`}),t.jsx(n.td,{children:`UDP with SRTP, TURN fallback`}),t.jsx(n.td,{children:`TCP head-of-line blocking adds latency under loss`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Loss handling`}),t.jsx(n.td,{children:`NACK, FEC, concealment`}),t.jsx(n.td,{children:`Reliable delivery would add unbounded delay`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Global meetings`}),t.jsx(n.td,{children:`Cascaded regional SFUs over a backbone`}),t.jsx(n.td,{children:`One central SFU forces long internet paths for distant users`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Large audiences`}),t.jsx(n.td,{children:`SFU trees, CDN streaming for huge events`}),t.jsx(n.td,{children:`Pure SFU fan-out to 100K viewers is costly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recording`}),t.jsx(n.td,{children:`Bot joins as subscriber`}),t.jsx(n.td,{children:`Recording on clients is unreliable and hard to control`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Signalling`}),t.jsx(n.td,{children:`WebSocket, stateless nodes, external meeting state`}),t.jsx(n.td,{children:`Sticky in-memory state makes node failure lose the meeting`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`Low latency: no decoding on the server, nearest-region connections`,`Cheap to scale: SFUs forward packets, so one server handles many meetings`,`Each receiver gets quality matched to its bandwidth and screen`,`Works through firewalls with STUN, TURN and ICE`,`Recording, webinars and dial-in reuse the same participant model as bots`],cons:[`Senders pay for simulcast upload and encoding of multiple layers`,`Downlink grows with the number of visible tiles`,`SFUs can read media unless end-to-end encryption is added`,`Global cascades and allocation logic are complex to operate`,`Huge events still need a separate CDN-based path`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zoom`}),` describes its architecture as using distributed multimedia routers that forward streams rather than mixing them, combined with layered (SVC-style) video and its own data centres plus cloud capacity. During 2020 it reported reaching 300 million daily meeting participants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jitsi Videobridge`}),`, `,t.jsx(n.strong,{children:`mediasoup`}),`, `,t.jsx(n.strong,{children:`Janus`}),`, `,t.jsx(n.strong,{children:`LiveKit`}),` and `,t.jsx(n.strong,{children:`Pion`}),` are well-known open-source SFUs and WebRTC stacks; Jitsi Meet is a full open-source conferencing product built on an SFU.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Meet`}),` runs on WebRTC in the browser and has written about using VP9 SVC and AV1 for better quality at lower bandwidth.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Discord`}),` has described running its own voice and video servers based on WebRTC components, with clients connecting to regional voice servers.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AV1 for real-time video`}),` is increasingly used for screen share and camera video where hardware support allows, giving better quality per bit, especially for text-heavy screen content.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI features in calls`}),`: live transcription, captions and translation, meeting summaries and noise suppression are standard features, usually run on a server bot that subscribes to audio, or on device.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WHIP and WHEP`}),` are IETF standard HTTP-based signalling for WebRTC ingest and playback, making WebRTC usable for broadcast-style live streaming with sub-second latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Media over QUIC (MoQ)`}),` is an IETF effort aiming at one protocol that can span real-time conferencing and large-scale live streaming with relay fan-out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Voice AI agents`}),` join calls as participants through the same SFU infrastructure; see `,t.jsx(n.a,{href:`#/ai-llm/multimodal-voice`,children:`Multimodal and voice AI`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`switchboard operator with multiple copies of every letter`}),`. Each speaker hands the operator their message once, written in three sizes: a postcard, a letter and a full poster (simulcast). The operator never rewrites anything (SFU, not MCU); they just pick which size to pass to each listener based on how big their mailbox is today (bandwidth estimation). An MCU operator, by contrast, would read every letter and retype a combined summary for each listener, slow and tiring. If you live behind a gated community that refuses outside mail, a courier with a pass carries it in (TURN). And for listeners on another continent, the operator sends one bundle to a partner operator there, who hands out the copies locally (cascading).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why use an SFU instead of peer-to-peer mesh or an MCU?`,children:t.jsx(n.p,{children:`Mesh makes each client upload and encode a copy per peer, so upload and CPU grow with the meeting size and it breaks down beyond 3 or 4 people. An MCU decodes, composes and re-encodes everything on the server, which gives each client one simple stream but costs heavy CPU per meeting, adds latency and forces one layout. An SFU receives one upload per client (plus quality layers) and forwards packets without decoding, so server cost is mostly bandwidth, latency stays low and each receiver chooses its own layout and quality. P2P is still a good choice for one-to-one calls; an MCU-like audio mixer still helps for phone dial-in.`})}),`
`,t.jsx(s,{q:`Explain STUN, TURN and ICE.`,children:t.jsxs(n.p,{children:[`Clients behind NAT do not know their public address and cannot receive unsolicited packets. `,t.jsx(n.strong,{children:`STUN`}),` is a simple server that tells a client what public IP and port its packets appear from, giving a server-reflexive candidate. `,t.jsx(n.strong,{children:`TURN`}),` is a relay with a public address: the client allocates a port on it and media flows through it, which works even when only TCP or TLS on 443 is allowed, at the cost of relay bandwidth. `,t.jsx(n.strong,{children:`ICE`}),` gathers host, reflexive and relay candidates, exchanges them through signalling, tests candidate pairs with connectivity checks and selects the best working path, preferring direct over relayed.`]})}),`
`,t.jsx(s,{q:`What is the difference between simulcast and SVC?`,children:t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`simulcast`}),`, the sender encodes the same video as several independent streams at different resolutions and bitrates, and the SFU forwards one per receiver, switching at keyframes. With `,t.jsx(n.strong,{children:`SVC`}),`, the sender produces one stream made of layers (base plus temporal and spatial enhancement), and the SFU removes layers to lower quality, which can be done at any frame without a keyframe and costs less upload. Simulcast is simpler and works with more codecs and hardware encoders; SVC (VP9, AV1) is more efficient but needs codec and SFU support. Both let a non-transcoding SFU serve heterogeneous receivers.`]})}),`
`,t.jsx(s,{q:`How does the system adapt to a participant whose network gets worse?`,children:t.jsx(n.p,{children:`Congestion control watches packet arrival times and loss through RTCP feedback such as transport-wide congestion control reports; rising delay signals a growing queue, so the estimate drops before heavy loss. On the uplink, the sender lowers bitrate or stops its top simulcast layer. On the downlink, the SFU fits that receiver's budget by switching to lower layers, dropping temporal layers, pausing off-screen and thumbnail video, and always protecting audio first. Loss is handled with NACK retransmission when the round trip is short, FEC and audio concealment otherwise, and a jitter buffer smooths arrival.`})}),`
`,t.jsx(s,{q:`How would you design for a meeting with participants on three continents?`,children:t.jsxs(n.p,{children:[`Each participant connects to the SFU in their nearest region, chosen by the allocator using geolocation and latency. The regional SFUs `,t.jsx(n.strong,{children:`cascade`}),`: each forwards streams to the other regions over a private backbone once, rather than every distant receiver pulling across the public internet. Each regional SFU then fans out locally and does layer selection for local receivers. The meeting state service records which SFUs host the meeting so new joiners in a region land on the existing node. Chat and roster go through signalling, which can be anchored in one home region since it is not latency critical.`]})}),`
`,t.jsx(s,{q:`How do you support a webinar with 50,000 viewers?`,children:t.jsx(n.p,{children:`Separate panelists from viewers. Panelists use the normal interactive SFU path. Viewers are receive-only, so fan out through a tree of relay SFUs, each serving a few hundred or thousand viewers, perhaps with a single composite stream to keep clients simple. For even larger audiences, transcode once into low-latency HLS or DASH and serve through a CDN, accepting a few seconds of delay. Keep the roster aggregated rather than broadcasting every join, and implement Q and A and chat through a scalable pub-sub path. Promoting an attendee moves them onto the interactive path.`})}),`
`,t.jsx(s,{q:`How does cloud recording work?`,children:t.jsx(n.p,{children:`A recorder bot joins as a hidden subscriber on the SFU. For composite recording it decodes streams and renders a layout like a headless client, then encodes a single file; for track recording it stores each participant's stream separately and composes later. It uploads chunks to object storage as it goes so a crash loses only seconds, and a post-processing job finalises, transcodes and indexes the file, optionally running transcription. Everyone is notified that recording is on. With end-to-end encryption, server-side recording is unavailable because the server cannot decrypt media.`})}),`
`,t.jsx(s,{q:`What happens when an SFU crashes during a meeting?`,children:t.jsx(n.p,{children:`Clients notice through ICE consent failures or a signalling notification and request a new SFU from the meeting state service, which picks a healthy node, ideally the one other participants are moving to. They re-publish and re-subscribe, often via an ICE restart on the existing peer connection, which takes around a second or two. Media is real-time, so there is nothing to replay: the call simply resumes. Signalling and meeting state live outside the SFU, so the roster, chat and host settings survive. Spreading a large meeting over several SFUs limits how many people one failure affects.`})}),`
`,t.jsx(s,{q:`Can an SFU-based system offer end-to-end encryption?`,children:t.jsx(n.p,{children:`Yes, by adding a second encryption layer on frames. Clients encrypt each media frame with a key known only to participants (SFrame or insertable streams in WebRTC), then the normal DTLS-SRTP hop encryption is applied. The SFU can still read RTP headers and extensions such as layer and audio level information to route, but cannot decode media. Keys are distributed through signalling with public-key cryptography and rotated when people join or leave. The cost is losing server-side features such as cloud recording, live transcription and PSTN audio mixing.`})}),`
`,t.jsx(s,{q:`How do you handle the join storm at the top of every hour?`,children:t.jsx(n.p,{children:`Predict it: capacity follows a daily and hourly pattern per region. Pre-scale signalling, allocators and SFU pools a few minutes before the hour, keep warm spare capacity, make join a light operation (token validation and one allocation), and cache meeting settings. Rate-limit retries with backoff and jitter so failures do not snowball, and degrade gracefully, for example by deferring non-critical work such as analytics and roster enrichment until after media is flowing.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Video conferencing = `,t.jsx(n.strong,{children:`a web control plane plus a real-time UDP media plane built around SFUs`}),`. In interviews: separate signalling (WebSocket, SDP and ICE exchange, roster, chat) from media (SRTP over UDP); explain STUN, TURN and ICE for NAT traversal; choose an SFU over mesh and MCU and say why; use simulcast or SVC so the SFU picks a layer per receiver; adapt with delay-based congestion control, NACK, FEC and audio-first priority; place SFUs in many regions and cascade them over a backbone; and model recording, webinars, transcription and dial-in as bots that join the meeting.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};