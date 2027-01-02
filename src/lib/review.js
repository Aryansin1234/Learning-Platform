import { DefaultScheduler, Rating } from 'ts-fsrs';

const scheduler = DefaultScheduler({
  version: 'FSRS-6',
  enableFuzz: false,
  allowModelOverride: false,
  learningSteps: ['1m', '10m'],
  relearningSteps: ['10m'],
});

export function isReviewDue(review, now = Date.now()) {
  if (!review) return true;
  const due = new Date(review.dueAt).getTime();
  return !Number.isFinite(due) || due <= now;
}

export function selectDueReviews(cards, reviews, { now = Date.now(), scheduledOnly = false, limit = null } = {}) {
  const due = cards.filter((card) => (!scheduledOnly || reviews[card.id]) && isReviewDue(reviews[card.id], now));
  due.sort((first, second) => {
    const firstDue = reviews[first.id] ? Date.parse(reviews[first.id].dueAt) || 0 : Infinity;
    const secondDue = reviews[second.id] ? Date.parse(reviews[second.id].dueAt) || 0 : Infinity;
    return firstDue - secondDue;
  });
  return Number.isInteger(limit) && limit > 0 ? due.slice(0, Math.min(limit, 50)) : due;
}

export async function scheduleReview(previous, verdict, now = Date.now()) {
  if (verdict !== 'again' && verdict !== 'known') throw new Error('Invalid review grade.');
  const engine = await scheduler;
  const reviewedAt = new Date(now);
  const card = previous
    ? { ...previous, dueAt: new Date(previous.dueAt), lastReviewAt: previous.lastReviewAt ? new Date(previous.lastReviewAt) : null }
    : engine.newCard({ now: reviewedAt });
  const result = engine.review({ card, grade: verdict === 'known' ? Rating.Good : Rating.Again, now: reviewedAt });
  return JSON.parse(JSON.stringify(result.card));
}