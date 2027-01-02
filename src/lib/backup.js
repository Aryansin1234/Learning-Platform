import { isChallengeAttempt } from './challenge.js';
import { isStudyGoal } from './study.js';

export const MAX_BACKUP_BYTES = 5 * 1024 * 1024;

const invalid = () => { throw new Error('This is not a valid Systems Notebook backup.'); };
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isDate = (value) => typeof value === 'string' && Number.isFinite(Date.parse(value));
const isCount = (value) => Number.isSafeInteger(value) && value >= 0;

function validateMap(value, validate) {
  if (!isRecord(value)) invalid();
  for (const [key, entry] of Object.entries(value)) {
    if (!key || key.length > 500 || ['__proto__', 'prototype', 'constructor'].includes(key) || !validate(entry)) invalid();
  }
}

function isReview(value) {
  return isRecord(value)
    && isDate(value.dueAt)
    && isDate(value.lastReviewAt)
    && typeof value.cardId === 'string' && value.cardId.length > 0
    && typeof value.scheduleStatus === 'string'
    && [0, 1, 2, 3].includes(value.state)
    && ['stability', 'difficulty', 'scheduledDays'].every((key) => Number.isFinite(value[key]) && value[key] >= 0)
    && ['reps', 'lapses', 'learningStep'].every((key) => isCount(value[key]));
}

export function parseBackup(text) {
  if (typeof text !== 'string' || new TextEncoder().encode(text).length > MAX_BACKUP_BYTES) {
    throw new Error('Choose a JSON backup smaller than 5 MB.');
  }
  let backup;
  try {
    backup = JSON.parse(text);
  } catch {
    invalid();
  }
  if (!isRecord(backup) || backup.format !== 'systems-notebook' || ![1, 2].includes(backup.version) || !isDate(backup.exportedAt) || !isRecord(backup.data)) invalid();
  const { progress, saved, drill, reviews, notes } = backup.data;
  validateMap(progress, (value) => Number.isFinite(value) && value > 0);
  validateMap(saved, (value) => Number.isFinite(value) && value > 0);
  validateMap(drill, (value) => value === 'again' || value === 'known');
  validateMap(reviews, isReview);
  validateMap(notes, (value) => typeof value === 'string');
  const core = { progress, saved, drill, reviews, notes };
  if (backup.version === 1) return core;
  const { goals, challenges } = backup.data;
  if (goals !== null && !isStudyGoal(goals)) invalid();
  if (!Array.isArray(challenges) || challenges.length > 20 || !challenges.every(isChallengeAttempt) || new Set(challenges.map((attempt) => attempt.id)).size !== challenges.length) invalid();
  return { ...core, goals, challenges };
}

export function serializeBackup(data, now = Date.now()) {
  const text = JSON.stringify({ format: 'systems-notebook', version: 2, exportedAt: new Date(now).toISOString(), data: { ...data, goals: data.goals ?? null, challenges: data.challenges ?? [] } }, null, 2);
  parseBackup(text);
  return text;
}