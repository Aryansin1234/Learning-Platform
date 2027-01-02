import assert from 'node:assert/strict';
import test from 'node:test';
import { CACHE_SCENARIO, MITIGATIONS, incidentReport, simulateCacheScenario } from './challenge.js';

test('healthy cache keeps default database demand within capacity', () => {
  const result = simulateCacheScenario(12000);
  assert.equal(result.databaseDemand, 1200);
  assert.equal(result.served, 12000);
  assert.equal(result.overloaded, false);
});

test('cache outage overloads the database and adding app servers does not help', () => {
  const outage = simulateCacheScenario(12000, 'outage');
  assert.equal(outage.databaseDemand, 12000);
  assert.equal(outage.failed, 9500);
  assert.deepEqual(simulateCacheScenario(12000, 'outage', 'scale-app'), outage);
});

test('warm edge caching protects default load with explicit stale-response risk', () => {
  const result = simulateCacheScenario(12000, 'outage', 'edge-cache');
  assert.equal(result.databaseDemand, 2400);
  assert.equal(result.overloaded, false);
  assert.equal(result.served, 12000);
  assert.equal(result.potentiallyStale, 9600);
});

test('edge cache is not a universal fix at higher traffic', () => {
  const result = simulateCacheScenario(20000, 'outage', 'edge-cache');
  assert.equal(result.databaseDemand, 4000);
  assert.equal(result.overloaded, true);
  assert.equal(result.failed, 1500);
});

test('admission control bounds database demand and reports rejected traffic', () => {
  const result = simulateCacheScenario(12000, 'outage', 'admission');
  assert.equal(result.databaseDemand, CACHE_SCENARIO.databaseCapacity);
  assert.equal(result.rejected, 9500);
  assert.equal(result.failed, 0);
  assert.equal(result.overloaded, false);
  assert.equal(result.served, 2500);
});

test('all outcomes conserve requests across representative loads', () => {
  for (const traffic of [1, 2499, 2500, 4000, 12000, 20000]) {
    for (const mitigation of [null, ...MITIGATIONS.map((option) => option.id)]) {
      const result = simulateCacheScenario(traffic, 'outage', mitigation);
      assert.equal(result.served + result.failed + result.rejected, traffic);
      assert.ok(result.databaseServed <= CACHE_SCENARIO.databaseCapacity);
      assert.ok(result.availability >= 0 && result.availability <= 1);
    }
  }
});

test('invalid inputs are rejected', () => {
  for (const traffic of [0, -1, 1.5, Infinity, NaN]) assert.throws(() => simulateCacheScenario(traffic));
  assert.throws(() => simulateCacheScenario(12000, 'unknown'));
  assert.throws(() => simulateCacheScenario(12000, 'outage', 'unknown'));
});

test('incident report includes outcome, private reasoning, and model limitations', () => {
  const report = incidentReport({ traffic: 12000, prediction: 'database', mitigation: 'admission', reasoning: 'Bound demand and use backoff.', createdAt: Date.parse('2027-01-02T12:00:00Z') });
  assert.match(report, /12000 -> 2500/);
  assert.match(report, /Controlled rejections: 9500/);
  assert.match(report, /Bound demand and use backoff/);
  assert.match(report, /not a production benchmark/);
});