export const CACHE_SCENARIO = {
  id: 'url-cache-outage',
  title: 'The redirect cache is down',
  databaseCapacity: 2500,
  healthyHitRate: 0.9,
  edgeHitRate: 0.8,
  defaultTraffic: 12000,
};

export const MITIGATIONS = [
  { id: 'scale-app', title: 'Double the application servers', detail: 'More stateless workers, same database capacity.', tradeoff: 'Application capacity is not the bottleneck. More workers still forward cache misses to the database.' },
  { id: 'edge-cache', title: 'Serve eligible redirects from the edge', detail: 'An already-warm edge cache serves 80% of reads.', tradeoff: 'Cached redirects can be stale. Changed, expired, deleted, or unsafe links need invalidation or bypass; this policy is not safe for every link.' },
  { id: 'admission', title: 'Cap database-bound requests', detail: 'Admit up to 2,500 reads/s and reject excess traffic.', tradeoff: 'The database stays within capacity, but many users receive a controlled failure. Clients need bounded retries with backoff and jitter.' },
];

export function isChallengeAttempt(attempt) {
  return attempt !== null && typeof attempt === 'object' && !Array.isArray(attempt)
    && typeof attempt.id === 'string' && attempt.id.length > 0 && attempt.id.length <= 128
    && Number.isFinite(attempt.createdAt) && attempt.createdAt > 0 && Number.isFinite(new Date(attempt.createdAt).getTime())
    && Number.isSafeInteger(attempt.traffic) && attempt.traffic >= 4000 && attempt.traffic <= 20000
    && ['database', 'application', 'analytics'].includes(attempt.prediction)
    && MITIGATIONS.some((option) => option.id === attempt.mitigation)
    && typeof attempt.reasoning === 'string' && attempt.reasoning.length <= 4000
    && attempt.checks !== null && typeof attempt.checks === 'object' && !Array.isArray(attempt.checks)
    && Object.entries(attempt.checks).every(([key, value]) => ['demand', 'correctness', 'recovery'].includes(key) && typeof value === 'boolean');
}

export function simulateCacheScenario(traffic, stage = 'healthy', mitigation = null) {
  if (!Number.isSafeInteger(traffic) || traffic < 1) throw new Error('Traffic must be a positive integer.');
  if (!['healthy', 'outage'].includes(stage)) throw new Error('Unknown scenario stage.');
  if (mitigation && !MITIGATIONS.some((option) => option.id === mitigation)) throw new Error('Unknown mitigation.');
  const hitRate = stage === 'healthy' ? CACHE_SCENARIO.healthyHitRate : mitigation === 'edge-cache' ? CACHE_SCENARIO.edgeHitRate : 0;
  const cacheServed = Math.round(traffic * hitRate);
  const misses = traffic - cacheServed;
  const databaseDemand = mitigation === 'admission' && stage === 'outage' ? Math.min(misses, CACHE_SCENARIO.databaseCapacity) : misses;
  const rejected = misses - databaseDemand;
  const databaseServed = Math.min(databaseDemand, CACHE_SCENARIO.databaseCapacity);
  const failed = databaseDemand - databaseServed;
  const served = cacheServed + databaseServed;
  return {
    traffic,
    databaseDemand,
    databaseServed,
    rejected,
    failed,
    served,
    cacheServed,
    potentiallyStale: stage === 'outage' && mitigation === 'edge-cache' ? cacheServed : 0,
    overloaded: databaseDemand > CACHE_SCENARIO.databaseCapacity,
    availability: served / traffic,
  };
}

export function incidentReport(attempt) {
  const mitigation = MITIGATIONS.find((option) => option.id === attempt.mitigation);
  if (!mitigation) throw new Error('Unknown mitigation.');
  const before = simulateCacheScenario(attempt.traffic, 'outage');
  const after = simulateCacheScenario(attempt.traffic, 'outage', attempt.mitigation);
  return [
    '# Systems Notebook: Cache Outage Incident Report',
    '',
    `Recorded: ${new Date(attempt.createdAt).toISOString()}`,
    `Incoming redirects: ${attempt.traffic} requests/s`,
    `Predicted bottleneck: ${attempt.prediction}`,
    `Mitigation: ${mitigation.title}`,
    '',
    '## Illustrative Outcome',
    '',
    `Database demand: ${before.databaseDemand} -> ${after.databaseDemand} reads/s (capacity ${CACHE_SCENARIO.databaseCapacity})`,
    `Successful redirects: ${after.served} requests/s (${(after.availability * 100).toFixed(1)}%)`,
    `Controlled rejections: ${after.rejected} requests/s`,
    `Over-capacity failures: ${after.failed} requests/s`,
    `Potentially stale redirects: ${after.potentiallyStale} requests/s`,
    '',
    '## My Reasoning',
    '',
    attempt.reasoning || 'No reasoning recorded.',
    '',
    '## Self-reported Reasoning Checklist',
    '',
    `Demand versus capacity: ${attempt.checks?.demand ? 'checked' : 'not checked'}`,
    `Freshness and rejected traffic: ${attempt.checks?.correctness ? 'checked' : 'not checked'}`,
    `Safe recovery and bounded retries: ${attempt.checks?.recovery ? 'checked' : 'not checked'}`,
    'This checklist is self-reported, not an assessment or certification.',
    '',
    '## Trade-off',
    '',
    mitigation.tradeoff,
    '',
    '## Assumptions',
    '',
    'This is a deterministic teaching model, not a production benchmark. The application tier has spare capacity; Redis is completely unavailable; each cache miss performs one database read; the database serves at most 2,500 reads/s. Healthy Redis hits cover 90% of traffic. The edge mitigation assumes an already-warm cache with 80% eligible hits. There is no retry amplification, queueing, latency model, or database scaling in this exercise. Successful cached responses are not necessarily fresh.',
    '',
  ].join('\n');
}