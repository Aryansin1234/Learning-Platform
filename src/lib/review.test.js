import assert from 'node:assert/strict';
import test from 'node:test';
import { isReviewDue, scheduleReview, selectDueReviews } from './review.js';

const NOW = Date.parse('2027-01-02T12:00:00Z');

test('new and legacy unscheduled cards are due', () => {
  assert.equal(isReviewDue(undefined, NOW), true);
  assert.equal(isReviewDue(null, NOW), true);
});

test('due boundary and malformed dates are handled', () => {
  assert.equal(isReviewDue({ dueAt: new Date(NOW).toISOString() }, NOW), true);
  assert.equal(isReviewDue({ dueAt: new Date(NOW + 1).toISOString() }, NOW), false);
  assert.equal(isReviewDue({ dueAt: 'invalid' }, NOW), true);
});

test('again schedules a short retry and records a review', async () => {
  const review = await scheduleReview(undefined, 'again', NOW);
  assert.equal(Date.parse(review.dueAt), NOW + 60_000);
  assert.equal(review.reps, 1);
  assert.equal(review.lastReviewAt, new Date(NOW).toISOString());
  assert.equal(isReviewDue(review, NOW), false);
});

test('successful reviews progress from learning to longer intervals after reload', async () => {
  const first = await scheduleReview(undefined, 'known', NOW);
  const restored = JSON.parse(JSON.stringify(first));
  const second = await scheduleReview(restored, 'known', Date.parse(first.dueAt));
  assert.equal(first.reps, 1);
  assert.equal(second.reps, 2);
  assert.ok(Date.parse(second.dueAt) - Date.parse(second.lastReviewAt) > 10 * 60_000);
  assert.equal(first.reps, 1);
});

test('a later failure returns a reviewed card to short-term learning', async () => {
  const first = await scheduleReview(undefined, 'known', NOW);
  const second = await scheduleReview(first, 'known', Date.parse(first.dueAt));
  const failed = await scheduleReview(second, 'again', Date.parse(second.dueAt));
  assert.equal(failed.reps, 3);
  assert.ok(Date.parse(failed.dueAt) - Date.parse(failed.lastReviewAt) <= 10 * 60_000);
});

test('invalid verdicts do not create a schedule', async () => {
  await assert.rejects(scheduleReview(undefined, 'invalid', NOW), /Invalid review grade/);
});

test('bounded daily queues contain only scheduled due cards in due-date order', () => {
  const cards = ['new', 'future', 'recent', 'old'].map((id) => ({ id }));
  const reviews = { future: { dueAt: new Date(NOW + 1).toISOString() }, recent: { dueAt: new Date(NOW - 1).toISOString() }, old: { dueAt: new Date(NOW - 2).toISOString() } };
  assert.deepEqual(selectDueReviews(cards, reviews, { now: NOW }).map((card) => card.id), ['old', 'recent', 'new']);
  assert.deepEqual(selectDueReviews(cards, reviews, { now: NOW, scheduledOnly: true, limit: 1 }).map((card) => card.id), ['old']);
  assert.equal(cards[0].id, 'new');
});

test('queue limits are safely capped and malformed limits do not empty the deck', () => {
  const cards = Array.from({ length: 60 }, (_, index) => ({ id: `card-${index}` }));
  assert.equal(selectDueReviews(cards, {}, { now: NOW, limit: 1000 }).length, 50);
  assert.equal(selectDueReviews(cards, {}, { now: NOW, limit: 0 }).length, 60);
  assert.equal(selectDueReviews(cards, {}, { now: NOW, scheduledOnly: true }).length, 0);
});