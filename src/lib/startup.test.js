import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { completeStartup } from './startup.js';

const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
const gate = html.match(/<script id="startup-gate">([\s\S]*?)<\/script>/)?.[1];
assert.ok(gate, 'An early startup gate must exist.');

function classList() {
  const values = new Set();
  return { add: (value) => values.add(value), remove: (value) => values.delete(value), contains: (value) => values.has(value) };
}

function fixture({ localSeen = false, sessionSeen = false, blocked = false, reduced = false } = {}) {
  const localValues = new Map(localSeen ? [['sn:booted', '1']] : []);
  const sessionValues = new Map(sessionSeen ? [['sn:booted', '1']] : []);
  const storage = (values) => ({
    getItem(key) { if (blocked) throw new Error('Storage blocked'); return values.get(key) ?? null; },
    setItem(key, value) { if (blocked) throw new Error('Storage blocked'); values.set(key, value); },
  });
  const status = { textContent: 'Opening your notebook' };
  const boot = { dataset: {}, classList: classList(), removed: false, querySelector: () => status, remove() { this.removed = true; } };
  const root = { dataset: {}, classList: classList() };
  const timers = [];
  const media = () => ({ matches: reduced });
  return {
    document: { documentElement: root, getElementById: () => boot.removed ? null : boot },
    window: { matchMedia: media, setTimeout(callback, delay) { timers.push({ callback, delay }); } },
    localStorage: storage(localValues),
    sessionStorage: storage(sessionValues),
    matchMedia: () => ({ matches: false }),
    performance: { now: () => 100 },
    root, boot, status, timers, localValues, sessionValues,
  };
}

function mount(context, environment) {
  for (const key of ['document', 'window', 'localStorage', 'sessionStorage']) {
    const previous = globalThis[key];
    globalThis[key] = environment[key];
    context.after(() => { if (previous === undefined) delete globalThis[key]; else globalThis[key] = previous; });
  }
  context.mock.method(performance, 'now', () => 100);
}

test('first visit enables the loader before the body is painted', () => {
  const environment = fixture();
  runInNewContext(gate, environment);
  assert.equal(environment.root.classList.contains('boot-first'), true);
  assert.equal(environment.window.__bootStartedAt, 100);
  assert.equal(environment.localValues.has('sn:booted'), false);
});

test('a persistent completed visit never enables the loader', () => {
  const environment = fixture({ localSeen: true });
  runInNewContext(gate, environment);
  assert.equal(environment.root.classList.contains('boot-first'), false);
});

test('legacy session flags migrate to a persistent flag without showing the loader', () => {
  const environment = fixture({ sessionSeen: true });
  runInNewContext(gate, environment);
  assert.equal(environment.root.classList.contains('boot-first'), false);
  assert.equal(environment.localValues.get('sn:booted'), '1');
});

test('blocked storage does not cause a recurring startup overlay', () => {
  const environment = fixture({ blocked: true });
  assert.doesNotThrow(() => runInNewContext(gate, environment));
  assert.equal(environment.root.classList.contains('boot-first'), false);
});

test('first mount records completion once and dismisses the loader without font or frame waits', (context) => {
  const environment = fixture();
  runInNewContext(gate, environment);
  mount(context, environment);
  completeStartup();
  completeStartup();
  assert.equal(environment.timers.length, 1);
  assert.equal(environment.timers[0].delay, 500);
  environment.timers.shift().callback();
  assert.equal(environment.localValues.get('sn:booted'), '1');
  assert.equal(environment.status.textContent, 'Ready');
  assert.equal(environment.root.classList.contains('app-ready'), true);
  assert.equal(environment.timers[0].delay, 180);
  environment.timers.shift().callback();
  assert.equal(environment.boot.removed, true);
  assert.equal(environment.root.classList.contains('boot-first'), false);
});

test('returning mounts show the application immediately with no delay timers', (context) => {
  const environment = fixture({ localSeen: true });
  runInNewContext(gate, environment);
  mount(context, environment);
  completeStartup();
  assert.equal(environment.boot.removed, true);
  assert.equal(environment.root.classList.contains('app-ready'), true);
  assert.equal(environment.timers.length, 0);
});

test('reduced motion removes the minimum hold and animated exit delay', (context) => {
  const environment = fixture({ reduced: true });
  runInNewContext(gate, environment);
  mount(context, environment);
  completeStartup();
  assert.equal(environment.timers[0].delay, 0);
  environment.timers.shift().callback();
  assert.equal(environment.timers[0].delay, 0);
});

test('a completion-time storage failure falls back to session storage', (context) => {
  const environment = fixture();
  runInNewContext(gate, environment);
  environment.localStorage.setItem = () => { throw new Error('Storage unavailable'); };
  mount(context, environment);
  completeStartup();
  environment.timers.shift().callback();
  assert.equal(environment.sessionValues.get('sn:booted'), '1');
});