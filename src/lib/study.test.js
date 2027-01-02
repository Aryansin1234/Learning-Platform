import assert from 'node:assert/strict';
import test from 'node:test';
import { buildStudyPlan, DEFAULT_GOAL, isStudyGoal, localDate, STUDY_ROLES, STUDY_CHECKS } from './study.js';
import { PATHS } from '../content/paths.js';

const NOW = new Date(2027, 0, 2, 12).getTime();
const TOPICS = [
  { key: 'foundations/scalability', title: 'Scalability', level: 'Core' },
  { key: 'foundations/estimation', title: 'Estimation', level: 'Core' },
  { key: 'hld-case-studies/url-shortener', title: 'URL shortener', level: 'Intermediate' },
];
const CARDS = [{ id: 'first', topic: TOPICS[0] }, { id: 'second', topic: TOPICS[1] }];
const plan = (options = {}) => buildStudyPlan({ topics: TOPICS, cards: CARDS, now: NOW, ...options });

test('goal validation checks roles, experience, budgets, and actual calendar dates', () => {
  assert.equal(isStudyGoal(DEFAULT_GOAL), true);
  for (const change of [{ role: 'unknown' }, { experience: 'unknown' }, { minutes: 9 }, { minutes: 121 }, { minutes: 22 }, { targetDate: '2027-02-30' }]) assert.equal(isStudyGoal({ ...DEFAULT_GOAL, ...change }), false);
  assert.equal(isStudyGoal({ ...DEFAULT_GOAL, targetDate: '2028-02-29' }), true);
  assert.equal(localDate(NOW), '2027-01-02');
});

test('every role maps to an existing learning path', () => {
  for (const role of STUDY_ROLES) assert.ok(PATHS.some((path) => path.id === role.path));
});

test('default plan follows the path and allocates an honest partial reading block', () => {
  const result = plan();
  assert.deepEqual(result.activities.map((activity) => activity.id), TOPICS.slice(0, 2).map((topic) => topic.key));
  assert.equal(result.activities[1].partial, true);
  assert.equal(result.plannedMinutes, 30);
  assert.equal(result.scheduledDue, 0);
});

test('scheduled reviews precede reading; future and deleted cards do not count', () => {
  const reviews = { first: { dueAt: new Date(NOW - 1).toISOString() }, second: { dueAt: new Date(NOW + 1).toISOString() }, deleted: { dueAt: new Date(NOW - 1).toISOString() } };
  const result = plan({ reviews });
  assert.equal(result.scheduledDue, 1);
  assert.equal(result.activities[0].type, 'review');
  assert.equal(result.activities[0].title, '1 scheduled review');
  assert.match(result.activities[0].href, /status=due&scheduled=1&limit=1/);
  assert.ok(result.plannedMinutes <= DEFAULT_GOAL.minutes);
});

test('plans never exceed a valid budget or mutate existing progress', () => {
  const progress = { 'foundations/scalability': NOW };
  for (const minutes of [10, 15, 30, 60, 120]) {
    const result = plan({ goal: { ...DEFAULT_GOAL, minutes }, progress });
    assert.ok(result.plannedMinutes <= minutes);
    assert.equal(result.activities.some((activity) => activity.id === 'foundations/scalability'), false);
  }
  assert.deepEqual(progress, { 'foundations/scalability': NOW });
});

test('experience adjusts reading estimates without skipping path prerequisites', () => {
  const starting = plan({ goal: { ...DEFAULT_GOAL, experience: 'starting' } });
  const experienced = plan({ goal: { ...DEFAULT_GOAL, experience: 'experienced' } });
  assert.equal(starting.activities[0].id, experienced.activities[0].id);
  assert.ok(starting.activities[0].estimate > experienced.activities[0].estimate);
});

test('a single topic exercise is not promoted as a standalone daily challenge', () => {
  assert.equal(plan().activities.some((activity) => activity.type === 'challenge'), false);
  const result = plan({ progress: { 'hld-case-studies/url-shortener': NOW } });
  assert.equal(result.activities.some((activity) => activity.type === 'challenge'), false);
  assert.ok(result.plannedMinutes <= 30);
});

test('reading, self-reported grades, and model-based predictions remain separate', () => {
  const result = plan({ progress: { 'foundations/scalability': NOW }, drill: { first: 'known', second: 'again', removed: 'known' }, attempts: [{ prediction: 'database' }, { prediction: 'application' }] });
  assert.equal(result.completedReading, 1);
  assert.equal(result.knownCount, 1);
  assert.equal(result.predictionCorrect, 1);
  assert.equal(result.flaggedTopics[0].count, 1);
});

test('target dates estimate reading pace without inflating the daily budget', () => {
  const result = plan({ goal: { ...DEFAULT_GOAL, targetDate: '2027-01-02' } });
  assert.equal(result.daysRemaining, 1);
  assert.ok(result.requiredReadingPerDay > DEFAULT_GOAL.minutes);
  assert.equal(result.plannedMinutes, 30);
  assert.equal(plan({ goal: { ...DEFAULT_GOAL, targetDate: '2027-01-01' } }).daysRemaining, 0);
});

test('completed paths suggest a revisit, not invented new content', () => {
  const result = plan({ progress: Object.fromEntries(TOPICS.map((topic) => [topic.key, NOW])) });
  assert.equal(result.completedReading, result.totalReading);
  assert.ok(result.activities.some((activity) => activity.type === 'revisit'));
});

test('old goals remain valid and knowledge-check answers are validated per role', () => {
  assert.equal(isStudyGoal(DEFAULT_GOAL), true);
  assert.equal(isStudyGoal({ ...DEFAULT_GOAL, checkAnswers: { scale: -1, estimate: 0 } }), true);
  assert.equal(isStudyGoal({ ...DEFAULT_GOAL, checkAnswers: { vectors: 1 } }), false);
  assert.equal(isStudyGoal({ ...DEFAULT_GOAL, checkAnswers: { scale: 99 } }), false);
  for (const role of STUDY_ROLES) assert.equal(STUDY_CHECKS[role.id].length, 2);
});

test('a missed check revisits a read foundation without deleting progress', () => {
  const progress = { 'foundations/scalability': NOW };
  const result = plan({ goal: { ...DEFAULT_GOAL, checkAnswers: { scale: 0 } }, progress });
  assert.equal(result.activities[0].id, 'foundations/scalability');
  assert.equal(result.activities[0].type, 'revisit');
  assert.match(result.activities[0].reason, /not a mastery assessment/);
  assert.equal(result.check.correct, 0);
  assert.equal(result.completedReading, 1);
  assert.deepEqual(progress, { 'foundations/scalability': NOW });
});

test('short blocks do not unlock dependent topics or promise topic completion', () => {
  const result = plan({ goal: { ...DEFAULT_GOAL, minutes: 10 } });
  assert.equal(result.activities.length, 1);
  assert.equal(result.activities[0].mode, 'Start learning');
  assert.match(result.activities[0].outcome, /one key idea/);
  assert.equal(result.activities[0].partial, true);
});

test('alternatives cannot skip a missing prerequisite and stay within budget', () => {
  const result = plan({ replacements: { 'foundations/scalability': 'foundations/estimation' } });
  assert.equal(result.activities[0].id, 'foundations/scalability');
  assert.equal(result.activities[0].alternatives.some((topic) => topic.key === 'foundations/estimation'), false);
  assert.ok(result.plannedMinutes <= 30);
});

test('eligible alternatives keep their reason and time budget', () => {
  const extra = { key: 'data-storage/caching', title: 'Caching', level: 'Intermediate' };
  const result = plan({ topics: [...TOPICS, extra], progress: { 'foundations/scalability': NOW }, replacements: { 'foundations/estimation': extra.key } });
  assert.equal(result.activities[0].id, extra.key);
  assert.match(result.activities[0].reason, /You chose this alternative/);
  assert.ok(result.plannedMinutes <= 30);
});

test('unanswered checks make no claim about knowledge', () => {
  const result = plan();
  assert.equal(result.check.answered, 0);
  assert.equal(result.check.correct, 0);
  assert.deepEqual(result.check.revisit, []);
  assert.ok(result.activities.every((activity) => activity.reason && activity.outcome));
});

test('unmapped later topics retain the curated path order', () => {
  const extra = { key: 'hld-case-studies/news-feed', title: 'News feed', level: 'Advanced' };
  const result = plan({ topics: [...TOPICS, extra], replacements: { 'foundations/scalability': extra.key } });
  assert.equal(result.activities[0].id, 'foundations/scalability');
  assert.equal(result.activities[0].alternatives.some((topic) => topic.key === extra.key), false);
});

test('a replaced topic is not silently re-added later in the same session', () => {
  const topics = ['how-llms-work', 'tokens-context-sampling', 'embeddings', 'prompt-engineering'].map((slug) => ({ key: `ai-llm/${slug}`, title: slug, level: 'Core' }));
  const result = plan({ goal: { ...DEFAULT_GOAL, role: 'ai-engineer', minutes: 60 }, topics, progress: { 'ai-llm/how-llms-work': NOW }, replacements: { 'ai-llm/tokens-context-sampling': 'ai-llm/embeddings' } });
  assert.equal(result.activities[0].id, 'ai-llm/embeddings');
  assert.equal(result.activities.some((activity) => activity.id === 'ai-llm/tokens-context-sampling'), false);
  assert.equal(result.activities.some((activity) => activity.id === 'ai-llm/prompt-engineering'), false);
});