import { PATHS } from '../content/paths.js';
import { isReviewDue } from './review.js';

export const STUDY_ROLES = [
  { id: 'system-design', title: 'System design interviews', path: 'interview-sprint' },
  { id: 'ai-engineer', title: 'AI engineer', path: 'ai-engineer' },
  { id: 'agentic-ai', title: 'Agentic AI engineer', path: 'agentic-systems' },
  { id: 'cloud-devops', title: 'Cloud and DevOps', path: 'cloud-devops' },
  { id: 'frontend', title: 'Frontend engineer', path: 'frontend-engineer' },
  { id: 'forward-deployed', title: 'Forward deployed engineer', path: 'forward-deployed' },
];
export const STUDY_EXPERIENCE = [
  { id: 'starting', title: 'Starting out', readingMinutes: 25 },
  { id: 'practising', title: 'Practising', readingMinutes: 20 },
  { id: 'experienced', title: 'Experienced', readingMinutes: 15 },
];
export const DEFAULT_GOAL = { role: 'system-design', experience: 'practising', minutes: 30, targetDate: '' };

export const STUDY_CHECKS = {
  'system-design': [
    { id: 'scale', topic: 'foundations/scalability', question: 'One database is saturated, but the application servers have spare capacity. What should you investigate first?', options: ['Add more application servers', 'Reduce or redistribute database demand', 'Increase the client timeout'], correct: 1 },
    { id: 'estimate', topic: 'foundations/estimation', question: '120,000 requests per day is roughly how many requests per second on average?', options: ['1.4', '140', '1,400'], correct: 0 },
  ],
  'ai-engineer': [
    { id: 'tokens', topic: 'ai-llm/how-llms-work', question: 'What does an autoregressive language model predict at each generation step?', options: ['The next token given the current context', 'A complete verified answer', 'A database record'], correct: 0 },
    { id: 'vectors', topic: 'ai-llm/embeddings', question: 'Why use embeddings for semantic retrieval?', options: ['They guarantee factual answers', 'They encode similarity in a vector space', 'They eliminate the need for source documents'], correct: 1 },
  ],
  'agentic-ai': [
    { id: 'agent', topic: 'agentic-ai/ai-agents', question: 'What distinguishes an agent workflow from a single model response?', options: ['A larger prompt alone', 'Repeated decisions and actions using observations', 'Guaranteed autonomous correctness'], correct: 1 },
    { id: 'tools', topic: 'agentic-ai/tool-calling-mcp', question: 'Where should a tool request be authorised and validated?', options: ['Only in the prompt', 'Nowhere if the model chose it', 'In the executing application or service'], correct: 2 },
  ],
  'cloud-devops': [
    { id: 'storage', topic: 'architecture-ops/containers-kubernetes', question: 'A pod is replaced. Where should data that must survive live?', options: ['Only in its container filesystem', 'In durable external storage or a persistent volume', 'In process memory'], correct: 1 },
    { id: 'release', topic: 'architecture-ops/deployment-strategies', question: 'A canary release breaches its error threshold. What is the safest immediate response?', options: ['Send it all traffic', 'Disable monitoring', 'Stop promotion and roll back or route traffic away'], correct: 2 },
  ],
  frontend: [
    { id: 'design', topic: 'frontend-mobile/frontend-system-design', question: 'Which constraints should guide a frontend architecture decision?', options: ['Only the framework popularity', 'User flows, performance, accessibility, and delivery constraints', 'Only the number of components'], correct: 1 },
    { id: 'render', topic: 'frontend-mobile/rendering-strategies', question: 'What does hydration do after server-rendered HTML reaches the browser?', options: ['Attaches client-side behavior to the existing markup', 'Removes the need to download JavaScript', 'Makes all content permanently fresh'], correct: 0 },
  ],
  'forward-deployed': [
    { id: 'discovery', topic: 'forward-deployed/what-is-fde', question: 'What should anchor a customer-facing technical engagement?', options: ['A predetermined architecture', 'A measurable customer outcome and real constraints', 'The largest possible feature list'], correct: 1 },
    { id: 'customer', topic: 'forward-deployed/customer-discovery', question: 'What is useful evidence during customer discovery?', options: ['Only a feature wishlist', 'Assuming the current workflow', 'Observed workflows, stakeholders, data, and measurable success criteria'], correct: 2 },
  ],
};

const PREREQUISITES = {
  'foundations/estimation': ['foundations/scalability'],
  'traffic-edge/load-balancers': ['foundations/scalability'],
  'data-storage/caching': ['foundations/scalability'],
  'ai-llm/tokens-context-sampling': ['ai-llm/how-llms-work'],
  'ai-llm/embeddings': ['ai-llm/how-llms-work'],
  'ai-llm/prompt-engineering': ['ai-llm/tokens-context-sampling'],
  'ai-llm/rag': ['ai-llm/embeddings', 'ai-llm/prompt-engineering'],
  'ai-llm/advanced-rag': ['ai-llm/rag'],
  'ai-llm/llm-evals': ['ai-llm/how-llms-work'],
  'ai-llm/fine-tuning': ['ai-llm/how-llms-work', 'ai-llm/tokens-context-sampling'],
  'agentic-ai/tool-calling-mcp': ['agentic-ai/ai-agents'],
  'agentic-ai/agent-memory': ['agentic-ai/ai-agents'],
  'agentic-ai/agent-workflow-patterns': ['agentic-ai/tool-calling-mcp'],
  'agentic-ai/multi-agent-systems': ['agentic-ai/agent-workflow-patterns'],
  'agentic-ai/durable-agents': ['agentic-ai/agent-workflow-patterns'],
  'architecture-ops/deployment-strategies': ['architecture-ops/containers-kubernetes'],
  'frontend-mobile/rendering-strategies': ['frontend-mobile/frontend-system-design'],
  'frontend-mobile/web-performance': ['frontend-mobile/rendering-strategies'],
  'forward-deployed/customer-discovery': ['forward-deployed/what-is-fde'],
  'forward-deployed/prototype-to-production': ['forward-deployed/customer-discovery'],
};

export function studyCheckResult(goal) {
  const answers = goal.checkAnswers || {};
  const checks = STUDY_CHECKS[goal.role];
  const answered = checks.filter((check) => Object.hasOwn(answers, check.id));
  return {
    answered: answered.length,
    total: checks.length,
    correct: answered.filter((check) => answers[check.id] === check.correct).length,
    revisit: answered.filter((check) => answers[check.id] !== check.correct).map((check) => check.topic),
  };
}

export function localDate(now = Date.now()) {
  const date = new Date(now);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function calendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(0, 0, 0, 0);
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? date : null;
}

export function isStudyGoal(goal) {
  return goal !== null && typeof goal === 'object' && !Array.isArray(goal)
    && STUDY_ROLES.some((role) => role.id === goal.role)
    && STUDY_EXPERIENCE.some((experience) => experience.id === goal.experience)
    && Number.isInteger(goal.minutes) && goal.minutes >= 10 && goal.minutes <= 120 && goal.minutes % 5 === 0
    && typeof goal.targetDate === 'string' && (goal.targetDate === '' || Boolean(calendarDate(goal.targetDate)))
    && (goal.checkAnswers === undefined || (goal.checkAnswers !== null && typeof goal.checkAnswers === 'object' && !Array.isArray(goal.checkAnswers)
      && Object.entries(goal.checkAnswers).every(([id, answer]) => STUDY_CHECKS[goal.role].some((check) => check.id === id) && Number.isInteger(answer) && answer >= -1 && answer <= 2)));
}

  export function buildStudyPlan({ goal = DEFAULT_GOAL, topics = [], cards = [], progress = {}, reviews = {}, drill = {}, attempts = [], replacements = {}, now = Date.now() }) {
  if (!isStudyGoal(goal)) throw new Error('Choose a valid study goal and a daily budget between 10 and 120 minutes.');
  const role = STUDY_ROLES.find((option) => option.id === goal.role);
  const experience = STUDY_EXPERIENCE.find((option) => option.id === goal.experience);
  const path = PATHS.find((option) => option.id === role.path);
  const byKey = Object.fromEntries(topics.map((topic) => [topic.key, topic]));
  const steps = path.steps.map((key) => byKey[key]).filter(Boolean);
  const remaining = steps.filter((topic) => !progress[topic.key]);
  const readingCost = (topic) => Math.ceil(experience.readingMinutes * (topic.level === 'Advanced' ? 1.5 : topic.level === 'Intermediate' ? 1.25 : 1) / 5) * 5;
  const check = studyCheckResult(goal);
  const weak = new Set(check.revisit);
  const covered = new Set(Object.keys(progress).filter((key) => progress[key] && !weak.has(key)));
  const used = new Set();
  const prerequisitesFor = (topic) => {
    const position = steps.findIndex((step) => step.key === topic.key);
    return (PREREQUISITES[topic.key] || (position > 0 ? [steps[position - 1].key] : [])).filter((key) => byKey[key]);
  };
  const eligible = (topic) => prerequisitesFor(topic).every((key) => covered.has(key));
  const outcomeFor = (topic, minutes, estimate) => minutes < estimate
    ? `Start ${topic.title}: explain one key idea and write down one question to revisit.`
    : `Work through ${topic.title}, then explain its key trade-off in your own words.`;
  const due = cards.filter((card) => reviews[card.id] && isReviewDue(reviews[card.id], now));
  const activities = [];
  let available = goal.minutes;
  const reviewCount = Math.min(due.length, Math.floor(Math.min(20, goal.minutes / 3) / 2));
  if (reviewCount) {
    const minutes = reviewCount * 2;
    activities.push({ id: 'reviews', type: 'review', title: `${reviewCount} scheduled review${reviewCount === 1 ? '' : 's'}`, minutes, count: reviewCount, href: `/drill?status=due&scheduled=1&limit=${reviewCount}`, reason: 'These previously graded cards have reached their scheduled review date.', outcome: `Recall ${reviewCount} answer${reviewCount === 1 ? '' : 's'} before revealing them, then grade honestly.`, mode: 'Recall', alternatives: [] });
    available -= minutes;
  }
  const candidates = [...steps.filter((topic) => weak.has(topic.key)), ...remaining.filter((topic) => !weak.has(topic.key))];
  for (let slot = 0; slot < 3; slot++) {
    if (!available) break;
    const ready = candidates.filter((topic) => !used.has(topic.key) && eligible(topic));
    const defaultTopic = ready[0];
    if (!defaultTopic) break;
    const replacement = ready.find((topic) => topic.key === replacements[defaultTopic.key]);
    const topic = replacement || defaultTopic;
    const estimate = readingCost(topic);
    const minutes = Math.min(available, estimate);
    const revisit = weak.has(topic.key);
    const prerequisites = prerequisitesFor(topic).map((key) => ({ key, title: byKey[key].title, completed: Boolean(progress[key]) && !weak.has(key) }));
    const alternatives = ready.filter((option) => option.key !== topic.key && !weak.has(defaultTopic.key)).slice(0, 3).map((option) => ({ key: option.key, title: option.title }));
    activities.push({ id: topic.key, slotId: defaultTopic.key, type: revisit ? 'revisit' : 'reading', title: topic.title, minutes, estimate, partial: minutes < estimate, href: `/${topic.key}`, mode: revisit ? 'Foundation review' : minutes < estimate ? 'Start learning' : 'Focused learning', reason: revisit ? 'Your knowledge-check answer flagged this foundation for another look; this is not a mastery assessment.' : replacement ? 'You chose this alternative from the same path, with its listed prerequisites accounted for.' : prerequisites.length ? 'This is the next eligible topic in your chosen path. Its listed foundations are completed or scheduled earlier in this session.' : 'This is a foundation in the curated path for your target role.', objective: topic.summary || `Explore ${topic.title} and identify its main design trade-off.`, outcome: outcomeFor(topic, minutes, estimate), prerequisites, alternatives });
    used.add(topic.key);
    used.add(defaultTopic.key);
    available -= minutes;
    if (minutes < estimate) break;
    covered.add(topic.key);
  }
  if (!remaining.length && available >= 5 && steps.length) {
    const minutes = Math.min(10, available);
    activities.push({ id: 'revisit', type: 'revisit', title: `Revisit ${steps[0].title}`, minutes, href: `/${steps[0].key}`, mode: 'Recall', reason: 'All topics in this path are marked read. Revisiting a foundation checks recall without assuming mastery.', outcome: 'Explain one key idea without opening your notes, then compare it with the topic.', alternatives: [] });
  }
  const flagged = new Map();
  for (const card of cards) {
    if (drill[card.id] !== 'again' || !path.steps.includes(card.topic.key)) continue;
    flagged.set(card.topic.key, (flagged.get(card.topic.key) || 0) + 1);
  }
  const target = goal.targetDate ? calendarDate(goal.targetDate) : null;
  const daysRemaining = target ? Math.max(0, Math.round((target - calendarDate(localDate(now))) / 86_400_000) + 1) : null;
  const readingMinutes = remaining.reduce((total, topic) => total + readingCost(topic), 0);
  return {
    path,
    check,
    activities,
    plannedMinutes: activities.reduce((total, activity) => total + activity.minutes, 0),
    scheduledDue: due.length,
    knownCount: cards.filter((card) => drill[card.id] === 'known').length,
    completedReading: steps.length - remaining.length,
    totalReading: steps.length,
    flaggedTopics: [...flagged].sort((first, second) => second[1] - first[1]).slice(0, 3).map(([key, count]) => ({ topic: byKey[key], count })).filter((entry) => entry.topic),
    predictionCorrect: attempts.filter((attempt) => attempt.prediction === 'database').length,
    daysRemaining,
    readingMinutes,
    requiredReadingPerDay: daysRemaining ? Math.ceil(readingMinutes / daysRemaining) : null,
  };
}