import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_BACKUP_BYTES, parseBackup, serializeBackup } from './backup.js';
import { read, restoreLearningData, snapshotLearningData } from './store.js';
import { scheduleReview } from './review.js';
import { DEFAULT_GOAL } from './study.js';

const NOW = Date.parse('2027-01-02T12:00:00Z');
const emptyData = () => ({ progress: {}, saved: {}, drill: {}, reviews: {}, notes: {}, goals: null, challenges: [] });
const attempt = () => ({ id: 'attempt-1', createdAt: NOW, traffic: 12000, prediction: 'database', mitigation: 'edge-cache', reasoning: 'Protect database capacity and invalidate expired redirects.', checks: { demand: true } });

class MemoryStorage {
  values = new Map();
  failNextWrite = false;
  failAfterWrites = Infinity;
  get length() { return this.values.size; }
  key(index) { return [...this.values.keys()][index] ?? null; }
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) {
    if (this.failNextWrite || this.failAfterWrites === 0) {
      this.failNextWrite = false;
      this.failAfterWrites = Infinity;
      throw new Error('Storage full');
    }
    this.failAfterWrites -= 1;
    this.values.set(key, value);
  }
  removeItem(key) { this.values.delete(key); }
}

test('backup round trip preserves grades, notes, timestamps, and FSRS state', async () => {
  const review = await scheduleReview(undefined, 'known', NOW);
  const data = { ...emptyData(), progress: { topic: NOW }, saved: { topic: NOW }, drill: { card: 'known' }, reviews: { card: review }, notes: { topic: 'Private notes' } };
  assert.deepEqual(parseBackup(serializeBackup(data, NOW)), data);
});

test('rejects malformed JSON, unknown versions, and missing maps', () => {
  assert.throws(() => parseBackup('{'), /valid Systems Notebook backup/);
  const backup = JSON.parse(serializeBackup(emptyData(), NOW));
  backup.version = 3;
  assert.throws(() => parseBackup(JSON.stringify(backup)), /valid Systems Notebook backup/);
  backup.version = 2;
  delete backup.data.notes;
  assert.throws(() => parseBackup(JSON.stringify(backup)), /valid Systems Notebook backup/);
});

test('rejects unsafe keys and invalid learning records', () => {
  const data = emptyData();
  data.progress = JSON.parse('{"__proto__":1}');
  assert.throws(() => serializeBackup(data), /valid Systems Notebook backup/);
  data.progress = {};
  data.drill.card = 'excellent';
  assert.throws(() => serializeBackup(data), /valid Systems Notebook backup/);
  data.drill = {};
  data.reviews.card = { dueAt: 'invalid' };
  assert.throws(() => serializeBackup(data), /valid Systems Notebook backup/);
});

test('rejects oversized backups before parsing', () => {
  assert.throws(() => parseBackup(' '.repeat(MAX_BACKUP_BYTES + 1)), /smaller than 5 MB/);
});

test('restore updates cached progress, removes stale notes, and preserves preferences', () => {
  const storage = new MemoryStorage();
  storage.setItem('sn:theme', '"dark"');
  storage.setItem('sn:notes:stale', '"old note"');
  const data = { ...emptyData(), progress: { restored: NOW }, notes: { restored: 'new note' } };
  restoreLearningData(data, storage);
  assert.equal(storage.getItem('sn:theme'), '"dark"');
  assert.equal(storage.getItem('sn:notes:stale'), null);
  assert.equal(read('notes:stale', 'fallback'), '');
  assert.deepEqual(read('progress', {}), data.progress);
  assert.equal(read('notes:restored', ''), 'new note');
  const snapshot = snapshotLearningData(storage);
  assert.deepEqual(snapshot.progress, data.progress);
  assert.equal(snapshot.notes.restored, 'new note');
});

test('storage failure rolls back without publishing partial progress', () => {
  const storage = new MemoryStorage();
  const before = { ...emptyData(), progress: { original: NOW } };
  restoreLearningData(before, storage);
  const values = new Map(storage.values);
  storage.failNextWrite = true;
  assert.throws(() => restoreLearningData({ ...emptyData(), progress: { changed: NOW } }, storage), /previous progress has been kept/);
  assert.deepEqual(storage.values, values);
  assert.deepEqual(read('progress', {}), before.progress);
});

test('failure midway through restore rolls back earlier writes', () => {
  const storage = new MemoryStorage();
  const before = { ...emptyData(), progress: { original: NOW }, saved: { original: NOW }, notes: { original: 'Keep this note' } };
  restoreLearningData(before, storage);
  const values = new Map(storage.values);
  storage.failAfterWrites = 2;
  assert.throws(() => restoreLearningData({ ...emptyData(), notes: { replacement: 'New note' } }, storage), /previous progress has been kept/);
  assert.deepEqual(storage.values, values);
  assert.deepEqual(read('saved', {}), before.saved);
  assert.equal(read('notes:original', ''), 'Keep this note');
});

test('version-two backups preserve goals and validated challenge history', () => {
  const data = { ...emptyData(), goals: DEFAULT_GOAL, challenges: [attempt()] };
  const text = serializeBackup(data, NOW);
  assert.equal(JSON.parse(text).version, 2);
  assert.deepEqual(parseBackup(text), data);
  const storage = new MemoryStorage();
  restoreLearningData(parseBackup(text), storage);
  assert.deepEqual(read('study-goal', null), DEFAULT_GOAL);
  assert.deepEqual(snapshotLearningData(storage).challenges, data.challenges);
});

test('optional knowledge-check answers survive backup export and restore', () => {
  const goals = { ...DEFAULT_GOAL, checkAnswers: { scale: -1, estimate: 0 } };
  const parsed = parseBackup(serializeBackup({ ...emptyData(), goals }, NOW));
  assert.deepEqual(parsed.goals, goals);
  const storage = new MemoryStorage();
  restoreLearningData(parsed, storage);
  assert.deepEqual(snapshotLearningData(storage).goals.checkAnswers, goals.checkAnswers);
});

test('legacy backups restore core progress without deleting newer goals or attempts', () => {
  const storage = new MemoryStorage();
  restoreLearningData({ ...emptyData(), goals: DEFAULT_GOAL, challenges: [attempt()] }, storage);
  const core = { progress: { legacy: NOW }, saved: {}, drill: {}, reviews: {}, notes: {} };
  const parsed = parseBackup(JSON.stringify({ format: 'systems-notebook', version: 1, exportedAt: new Date(NOW).toISOString(), data: core }));
  assert.deepEqual(parsed, core);
  restoreLearningData(parsed, storage);
  assert.deepEqual(read('progress', {}), core.progress);
  assert.deepEqual(read('study-goal', null), DEFAULT_GOAL);
  assert.deepEqual(read('challenge:url-cache-outage', []), [attempt()]);
});

test('new backups reject invalid goals, malformed attempts, duplicates, and excessive history', () => {
  assert.throws(() => serializeBackup({ ...emptyData(), goals: { ...DEFAULT_GOAL, minutes: 1000 } }), /valid Systems Notebook backup/);
  assert.throws(() => serializeBackup({ ...emptyData(), challenges: [{ ...attempt(), checks: { demand: 'yes' } }] }), /valid Systems Notebook backup/);
  assert.throws(() => serializeBackup({ ...emptyData(), challenges: [attempt(), attempt()] }), /valid Systems Notebook backup/);
  assert.throws(() => serializeBackup({ ...emptyData(), challenges: Array.from({ length: 21 }, (_, index) => ({ ...attempt(), id: `attempt-${index}` })) }), /valid Systems Notebook backup/);
});