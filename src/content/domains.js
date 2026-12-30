// Domain registry. Each domain maps to a folder in src/content/<id>/.
// Drop a new .mdx file into the folder and it appears automatically.
// `planned` lists topics on the roadmap that don't have a file yet.

export const DOMAINS = [
  {
    id: 'foundations',
    title: 'Foundations',
    short: 'Foundations',
    blurb: 'The vocabulary every design conversation runs on: scale, failure, consistency and agreement.',
    planned: [],
  },
  {
    id: 'traffic-edge',
    title: 'Traffic & Edge',
    short: 'Traffic',
    blurb: 'How requests get from a user’s device to the right server, quickly and safely.',
    planned: [],
  },
  {
    id: 'data-storage',
    title: 'Data & Storage',
    short: 'Data',
    blurb: 'Where state lives, how it is copied, split, indexed and served fast.',
    planned: [],
  },
  {
    id: 'communication',
    title: 'Communication',
    short: 'Comms',
    blurb: 'Sync calls, async messages and live connections between services and clients.',
    planned: [],
  },
  {
    id: 'architecture-ops',
    title: 'Architecture & Operations',
    short: 'Arch & Ops',
    blurb: 'Shaping services, shipping them safely and knowing when they misbehave.',
    planned: [],
  },
  {
    id: 'delivery',
    title: 'Deployment & Delivery',
    short: 'Delivery',
    blurb: 'Getting code from a commit to production safely: pipelines, GitOps, progressive rollouts and zero downtime.',
    planned: [],
  },
  {
    id: 'security',
    title: 'Security',
    short: 'Security',
    blurb: 'Identity, permissions and protecting data in motion and at rest.',
    planned: [],
  },
  {
    id: 'low-level-design',
    title: 'Low-Level Design',
    short: 'LLD',
    blurb: 'Classes, interfaces and patterns: designing code that bends instead of breaks.',
    planned: [],
  },
  {
    id: 'hld-case-studies',
    title: 'HLD Case Studies',
    short: 'Case studies',
    blurb: 'End-to-end designs of real systems, built from the building blocks above.',
    planned: [],
  },
  {
    id: 'ai-llm',
    title: 'AI & LLM Foundations',
    short: 'AI & LLMs',
    blurb: 'How large language models work and how to build on them: embeddings, RAG, evals, serving and guardrails.',
    planned: [],
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI Systems',
    short: 'Agents',
    blurb: 'Agents that plan, call tools and remember, built to be reliable, secure, observable and affordable at scale.',
    planned: [],
  },
  {
    id: 'forward-deployed',
    title: 'Forward Deployed Engineering',
    short: 'FDE',
    blurb: 'Shipping real systems inside customer environments: discovery, messy data, enterprise integration, AI deployments and the FDE interview.',
    planned: [],
  },
  {
    id: 'interview-prep',
    title: 'Interview Prep',
    short: 'Interviews',
    blurb: 'How big tech runs system design rounds, what each company tends to ask and how to answer at every level.',
    planned: [],
  },
];
