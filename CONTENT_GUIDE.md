# Content guide

Every topic is one `.mdx` file inside a domain folder:

```
src/content/
  domains.js                  ← domain list, order, blurbs, roadmap ("planned") topics
  foundations/                ← one folder per domain (id must match domains.js)
    scalability.mdx           ← one file per topic; file name = URL slug
  traffic-edge/
    load-balancers.mdx        ← reference example, copy its structure
  ...
```

A new file appears in the sidebar, search and drill automatically. No registration needed.
Remove the topic from the domain's `planned` list in `domains.js` once you write it.

## File skeleton

```mdx
export const meta = {
  title: 'Topic Name',
  summary: 'One sentence, plain words, shown on cards.',
  level: 'Core',            // Core | Intermediate | Advanced
  tags: ['keyword', 'tool'],
  order: 1,                 // position inside the domain
};

<Callout type="tldr">Two or three sentences.</Callout>

## Definition
...
```

Do not add an `# H1`; the page header renders the title. Use `##` for sections (they get numbered and appear in the table of contents) and `###` for sub-sections.

Typical section order: Definition → Why it matters → Types → How it works → (simulator) → Key features → Advantages & disadvantages → Best practices → Real-world examples → What's new → Comparison with related concepts → Analogy → Interview questions → Key takeaway.

## Components (available in every .mdx without importing)

| Component | Use |
| --- | --- |
| <code>```mermaid</code> fence | Diagram. Optional first line `%% caption text` becomes the caption. |
| `<Callout type="…" title="optional">…</Callout>` | Types: `tldr`, `note`, `tip`, `warning`, `trend`, `analogy`, `interview`, `example`, `key`. |
| `<QA q="Question?">markdown answer</QA>` | Interview question. Collapsible on the page, and collected into the Interview drill. |
| `<ProsCons pros={['…']} cons={['…']} />` | Two-column advantages / trade-offs. |
| `<Compare items={[{ title, tagline, points: [] }]} />` | Side-by-side cards (2–3 items). |
| `<KeyNumbers items={[{ value: '99.99%', label: '52 min downtime / year' }]} />` | Numbers worth memorising. |
| `<Steps items={[{ title: 'Resolve DNS', detail: '…' }]} />` | Numbered, connected process (how a request or algorithm unfolds). |
| `<Layers title="optional" items={[{ title, detail, tags: ['tool'] }]} />` | Stacked architecture layers, top of the stack first (OSI model, platform stack). |
| `<Timeline items={[{ when: '2017', title, detail }]} />` | Evolution of a technology or a rollout sequence. |
| `<Terms items={[{ term: 'TTL', def: '…' }]} />` | Glossary grid of the jargon used in the topic. |
| `<LoadBalancerSim />` `<HashRing />` `<TokenBucket />` `<CapExplorer />` `<CacheEviction />` `<ShardingSim />` | Interactive simulators. |
| `<QuorumCalc />` `<AvailabilityCalc />` `<EstimationCalc />` `<VectorClocks />` | Interactive calculators (quorums, nines, back-of-envelope, logical clocks). |
| `<Quiz q="…" options={['…', '…']} answer={1} explain="…" />` | Multiple-choice self-check. `answer` is the 0-based index of the correct option. |
| `<Walkthrough title nodes steps height />` | Animated step-by-step flow: a packet travels each hop with an explanation. See below. |

### Walkthrough

The best way to show a real flow (a request path, a write path, a failover). Example in `traffic-edge/load-balancers.mdx`.

```mdx
<Walkthrough
  title="Cache-aside read on a miss"
  height={280}
  nodes={[
    { id: 'app', label: 'API server', sub: 'Node.js', x: 14, y: 50, kind: 'service' },
    { id: 'cache', label: 'Redis', sub: 'cluster', x: 60, y: 20, kind: 'cache' },
    { id: 'db', label: 'PostgreSQL', sub: 'primary', x: 60, y: 80, kind: 'db' },
  ]}
  steps={[
    { from: 'app', to: 'cache', label: 'GET product:42', detail: 'Check the cache first.' },
    { from: 'cache', to: 'app', label: 'nil (miss)', tone: 'warn', detail: 'Not cached yet.' },
    { from: 'app', to: 'db', label: 'SELECT … WHERE id=42', detail: 'Fall back to the database.' },
    { from: 'app', to: 'app', label: 'serialize JSON', detail: 'A step where from === to is local work.' },
  ]}
/>
```

- Canvas is 800 px wide; `x`, `y` are percentages. Nodes are about 132×50 px, so keep centres at least ~20% apart horizontally or ~22% vertically, and between x 9–91, y 12–88.
- `kind`: `user`, `client`, `edge`, `lb`, `service`, `worker`, `cache`, `db`, `queue`, `external`. It sets the shape and colour.
- `tone` on a step: `ok`, `warn` or `bad`. `height` defaults to 300; use 340–420 for 3 rows of nodes.
- Labels should be what actually goes over the wire (`POST /orders`, `SYN`, `INCR rl:user:42`, `202 Accepted`), keeping them under ~38 characters. `detail` is one or two plain sentences.
- 5–10 steps. Requests and replies between the same pair of nodes get separate lanes automatically.
- Optional step fields: `phase: 'Write path'` starts a named phase; `ms: 12` adds hop latency and shows a running clock; `state: { cache: 'user:42' }` pins a tag under a node from that step on (`null` clears it). Optional node field `note` shows on hover.
- Readers can click a node to jump to its next step, press `f` for full screen, and Home/End to jump to the ends.

Strings in component props support `` `inline code` `` but not other markdown.

## MDX gotchas

MDX is JSX + markdown, so a few characters are special in normal prose:

- `{` and `}` start JavaScript. Write `\{` or put the text in `inline code`.
- `<` followed by a letter or number starts a tag. Write "under 5 ms", `&lt;`, or use inline code (`<5ms`).
- No HTML comments (`<!-- -->`). Use `{/* comment */}`.
- Inside `<QA q="...">` never use a double quote character in the question; use single quotes or ‘ ’.
- Leave a blank line after an opening `<Callout>` / `<QA>` tag and before its closing tag if the body has lists or several paragraphs.
- Mermaid: quote labels that contain punctuation, e.g. `A["Cache (Redis)"]`; avoid `end` as a bare node id.
