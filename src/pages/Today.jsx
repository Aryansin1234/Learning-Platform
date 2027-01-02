import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildStudyPlan, DEFAULT_GOAL, isStudyGoal, localDate, STUDY_CHECKS, STUDY_EXPERIENCE, STUDY_ROLES } from '../lib/study.js';
import { loadAllRaw, topics } from '../lib/catalog.js';
import { parseCards } from '../lib/text.js';
import { useDrillState, useProgress, useReviewSchedule, useStored } from '../lib/store.js';
import { GoalDatePicker, GoalSelect } from '../components/GoalControls.jsx';
import { ArrowRight, CardsIcon } from '../components/Icons.jsx';
import { GlyphIcon, NODE_GLYPHS } from '../components/glyphs.jsx';

const EMPTY = {};

function StudyPlanSummary({ goal, plan, loading, error, onClose, onEdit, returnFocus, onReplace, onReset, hasReplacements }) {
  const dialog = useRef(null);
  const role = STUDY_ROLES.find((option) => option.id === goal.role);
  const experience = STUDY_EXPERIENCE.find((option) => option.id === goal.experience);
  const primary = plan.activities.find((activity) => activity.type !== 'review') || plan.activities[0];

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    element.querySelector('#today-plan-title').focus();
    return () => { element.close(); returnFocus.current?.focus(); };
  }, []);

  return (
    <dialog ref={dialog} className="today-plan-dialog" aria-labelledby="today-plan-title" aria-describedby="today-plan-description" onCancel={(event) => { event.preventDefault(); onClose(); }} onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose(); } }} onClick={(event) => {
      if (event.target !== event.currentTarget || event.detail === 0) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
    }}>
      <header className="today-plan-head">
        <div><span className="eyebrow mono">{plan.path.title}</span><h2 id="today-plan-title" tabIndex={-1}>Your next learning session</h2></div>
        <button className="btn today-plan-close" type="button" aria-label="Close study plan" title="Close study plan" onClick={onClose}><GlyphIcon d="m6 6 12 12M18 6 6 18" size={18} /></button>
      </header>
      <p id="today-plan-description" className="muted">{role.title} / {experience.title}</p>
      <dl className="today-plan-settings">
        <div><dt>Daily time</dt><dd>{goal.minutes} min</dd></div>
        <div><dt>Experience</dt><dd>{experience.title}</dd></div>
        {goal.targetDate && <div><dt>Target date</dt><dd>{goal.targetDate}</dd></div>}
      </dl>
      <div className="today-plan-basis">
        <span className="today-plan-check-label"><GlyphIcon d={NODE_GLYPHS.service} size={17} />{plan.check.answered ? `${plan.check.answered} foundation answers checked` : 'Path-based recommendation'}</span>
        <p>{plan.check.answered ? `${plan.check.revisit.length} foundation${plan.check.revisit.length === 1 ? '' : 's'} flagged for another look. Two questions cannot establish proficiency.` : 'No knowledge-check answers yet. Topic order comes from your selected path, reading progress, and listed prerequisites.'}</p>
        {plan.check.answered > 0 && <details><summary>Review your foundation check</summary>{STUDY_CHECKS[goal.role].filter((check) => Object.hasOwn(goal.checkAnswers || {}, check.id)).map((check) => <div className="today-check-feedback" key={check.id}><b>{check.question}</b><p>{goal.checkAnswers[check.id] === check.correct ? 'Your answer matches the concept.' : 'Worth revisiting.'} {check.options[check.correct]}</p></div>)}</details>}
      </div>
      {!loading && primary && <section className="today-plan-focus" aria-label="Primary learning objective"><span className="eyebrow mono">Session focus</span><h3>{primary.title}</h3><p>{primary.objective || primary.outcome}</p><span className="today-plan-mode">{primary.mode}</span></section>}
      <section className="today-plan-activities" aria-labelledby="today-plan-activities-title">
        <div className="today-section-head"><h3 id="today-plan-activities-title">Your session sequence</h3><span className="mono muted">{loading ? 'Calculating...' : `${plan.plannedMinutes} / ${goal.minutes} min allocated`}</span></div>
        {loading ? <p role="status" className="muted">Loading scheduled reviews before finalising your activities...</p> : <>
          {plan.activities.length ? <ol>{plan.activities.map((activity, index) => <li key={activity.id}>
            <span className="today-step mono">{index + 1}</span>
            <div><span className="today-plan-mode">{activity.mode}</span><Link to={activity.href} onClick={onClose}>{activity.title}</Link><p className="today-plan-outcome"><b>After this block:</b> {activity.outcome}</p>{activity.partial && <small className="muted">A focused start: {activity.minutes} of roughly {activity.estimate} estimated reading minutes, not a promise to finish the topic.</small>}
              <details className="today-plan-reason"><summary>Why this topic?</summary><p>{activity.reason}</p>{activity.prerequisites?.length > 0 && <ul>{activity.prerequisites.map((foundation) => <li key={foundation.key}><span>{foundation.title}</span><small>{foundation.completed ? 'Marked read' : 'Earlier in this session; check understanding first'}</small></li>)}</ul>}</details>
              {activity.alternatives?.[0] && <div className="today-plan-alternative"><span className="muted small">Alternative: {activity.alternatives[0].title}</span><button className="btn btn-sm" type="button" aria-label={`Replace ${activity.title} with ${activity.alternatives[0].title}`} onClick={() => onReplace(activity.slotId, activity.alternatives[0].key)}>Another topic <GlyphIcon d={NODE_GLYPHS.lb} size={14} /></button></div>}
            </div>
            <span className="today-duration mono">{activity.minutes} min</span>
          </li>)}</ol> : <p className="muted">No activities available. Adjust your goal or browse your learning path.</p>}
          {error && <p className="today-data-error" role="status">{error} Scheduled reviews are not included in this plan.</p>}
        </>}
      </section>
      {hasReplacements && <button className="btn btn-sm" type="button" onClick={onReset}>Reset topic choices</button>}
      {goal.targetDate && <div className="today-plan-pace">
        {plan.daysRemaining === 0 ? <p>Your target date has passed. This plan still uses your saved daily budget.</p> : <p>{plan.readingMinutes} estimated reading minutes remain across {plan.daysRemaining} day{plan.daysRemaining === 1 ? '' : 's'}.</p>}
        {plan.requiredReadingPerDay > goal.minutes && <p className="today-data-error">The estimated reading pace is {plan.requiredReadingPerDay} min/day, above your {goal.minutes}-minute budget. Consider adjusting your goal.</p>}
      </div>}
      <p className="muted small">Time blocks are estimates, not mastery claims. Validate understanding before moving on. Topic alternatives apply to this desk session; saved progress is unchanged.</p>
      <footer className="today-plan-actions">
        <button className="btn" type="button" onClick={onEdit}>Edit goal</button>
        <div><button className="btn" type="button" onClick={onClose}>Back to desk</button>{!loading && plan.activities[0] && <Link className="btn btn-primary" to={plan.activities[0].href} onClick={onClose}>Start first activity <ArrowRight width={16} height={16} /></Link>}</div>
      </footer>
    </dialog>
  );
}

function GoalForm({ goal, today, onSave, onCancel }) {
  const [draft, setDraft] = useState({ ...goal });
  const [error, setError] = useState('');
  const patch = (key, value) => setDraft((current) => ({ ...current, [key]: value, ...(key === 'role' ? { checkAnswers: {} } : {}) }));
  return (
    <form className="today-goal-form" onSubmit={(event) => {
      event.preventDefault();
      if (!isStudyGoal(draft)) { setError('Choose a valid goal and daily budget.'); return; }
      setError('');
      onSave(draft);
    }}>
      <GoalSelect id="study-role" label="Target role" value={draft.role} options={STUDY_ROLES} onChange={(value) => patch('role', value)} />
      <GoalSelect id="study-experience" label="Experience" value={draft.experience} options={STUDY_EXPERIENCE} onChange={(value) => patch('experience', value)} />
      <label className="today-budget" htmlFor="study-minutes">Daily time budget <output htmlFor="study-minutes">{draft.minutes} min</output><input id="study-minutes" aria-label="Daily time budget" type="range" min="10" max="120" step="5" value={draft.minutes} onChange={(event) => patch('minutes', Number(event.target.value))} /></label>
      <GoalDatePicker value={draft.targetDate} today={today} onChange={(value) => patch('targetDate', value)} />
      <details className="today-knowledge-check" key={draft.role}>
        <summary>Optional foundation check <span className="muted">/ 2 questions</span></summary>
        <p className="muted small">Answers can suggest a foundation to revisit. This is not a proficiency test; unanswered questions do not count against you.</p>
        {STUDY_CHECKS[draft.role].map((check) => <fieldset key={check.id}><legend>{check.question}</legend>{[...check.options.map((title, value) => ({ title, value })), { title: 'Not sure yet', value: -1 }].map((option) => <label key={option.value}><input type="radio" name={`knowledge-${draft.role}-${check.id}`} value={option.value} checked={draft.checkAnswers?.[check.id] === option.value} onChange={() => patch('checkAnswers', { ...draft.checkAnswers, [check.id]: option.value })} /><span>{option.title}</span></label>)}</fieldset>)}
        <button className="btn btn-sm" type="button" onClick={() => patch('checkAnswers', {})}>Clear answers</button>
      </details>
      <div className="today-goal-actions"><button className="btn btn-primary" type="submit">Save study goal</button><button className="btn" type="button" onClick={onCancel}>Cancel</button>{error && <span role="alert">{error}</span>}</div>
    </form>
  );
}

export default function Today() {
  const [storedGoal, setGoal] = useStored('study-goal', null);
  const [savedTopics] = useStored('saved', EMPTY);
  const [last] = useStored('last', null);
  const { progress } = useProgress();
  const [reviews] = useReviewSchedule();
  const [drill] = useDrillState();
  const [cards, setCards] = useState(null);
  const [cardsError, setCardsError] = useState('');
  const [clock, setClock] = useState(Date.now);
  const [message, setMessage] = useState('');
  const [editingGoal, setEditingGoal] = useState(false);
  const [showPlan, setShowPlan] = useState(false);
  const [replacements, setReplacements] = useState({});
  const editorTrigger = useRef(null);
  const planTrigger = useRef(null);
  const summaryReturnFocus = useRef(null);
  const hasGoal = isStudyGoal(storedGoal);
  const goal = hasGoal ? storedGoal : DEFAULT_GOAL;
  const plan = buildStudyPlan({ goal, topics, cards: cards || [], progress, reviews, drill, replacements, now: clock });
  const role = STUDY_ROLES.find((option) => option.id === goal.role);
  const reviewsLoaded = cards !== null;
  const date = new Date(clock).toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  const saved = topics.filter((topic) => savedTopics[topic.key]).sort((first, second) => savedTopics[second.key] - savedTopics[first.key]);
  const lastTopic = topics.find((topic) => topic.key === last);
  const next = plan.activities[0];
  const showGoal = editingGoal;
  const pathPercent = plan.totalReading ? Math.round(plan.completedReading / plan.totalReading * 100) : 0;
  const closePlan = () => { setShowPlan(false); };

  useEffect(() => {
    const previous = document.title;
    document.title = 'Today | Systems Notebook';
    const timer = setInterval(() => setClock(Date.now()), 30_000);
    return () => { document.title = previous; clearInterval(timer); };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setCardsError('');
    loadAllRaw().then((raws) => {
      if (!cancelled) setCards(raws.flatMap(({ topic, raw }) => parseCards(topic, raw)));
    }).catch(() => {
      if (!cancelled) setCardsError('Review data could not be loaded. Your reading plan is still available.');
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="page today-page">
      <header className="today-head">
        <div><span className="eyebrow mono">{date}</span><h1>Your study desk</h1><p className="lede">{role.title}</p></div>
        <div className="today-head-actions"><button ref={planTrigger} className="btn" onClick={() => { summaryReturnFocus.current = planTrigger.current; setShowPlan(true); }}>View study plan</button><button ref={editorTrigger} className="btn today-edit-goal" onClick={() => setEditingGoal(!showGoal)} aria-expanded={showGoal} aria-controls="today-goal-editor"><GlyphIcon d={NODE_GLYPHS.worker} size={16} />{showGoal ? 'Close goal editor' : hasGoal ? 'Edit study goal' : 'Set study goal'}</button></div>
      </header>

      <div className="today-goal-summary">{!hasGoal && <span className="today-default-label">Default plan</span>}<span><GlyphIcon d={NODE_GLYPHS.client} size={16} />{STUDY_EXPERIENCE.find((option) => option.id === goal.experience).title}</span><span className="today-budget-label">{goal.minutes} min / day</span><Link to={`/path/${plan.path.id}`}>{plan.path.title}<ArrowRight width={14} height={14} /></Link></div>
      {showGoal && <section className="today-goal" id="today-goal-editor" aria-label="Study goal editor"><h2>{hasGoal ? 'Adjust your study goal' : 'Make it your plan'}</h2><GoalForm key={JSON.stringify(goal)} goal={goal} today={localDate(clock)} onCancel={() => { setEditingGoal(false); editorTrigger.current?.focus(); }} onSave={(nextGoal) => { setGoal(nextGoal); setReplacements({}); setEditingGoal(false); summaryReturnFocus.current = editorTrigger.current; setShowPlan(true); setMessage('Study goal saved. Existing progress was kept.'); }} /></section>}
      <p className="today-message small" role="status">{message}</p>

      <div className="today-workspace">
      <div className="today-session">
      <section className="today-next" aria-label="Next activity"><div><span className="eyebrow mono">Up next / {next ? next.mode : 'Daily plan'}</span><h2>{!reviewsLoaded && !cardsError ? 'Preparing your session' : next ? next.title : 'Your path is complete'}</h2><p className="muted">{next && (reviewsLoaded || cardsError) ? `${next.minutes} min. ${next.outcome}` : 'Your progress stays in this browser.'}</p></div>{next && (reviewsLoaded || cardsError) && <Link className="btn btn-primary" to={next.href}>Start session <ArrowRight width={16} height={16} /></Link>}</section>

      <section className="today-activities" aria-label="Today's activities">
        <div className="today-section-head"><h2>Today's activities</h2><span className="mono muted">{plan.plannedMinutes} / {goal.minutes} min estimated</span></div>
        {!reviewsLoaded && !cardsError ? <><p role="status" className="muted small">Loading review data...</p><div className="today-skeleton" aria-hidden="true">{[1, 2, 3].map((row) => <div key={row}><span /><span /><span /></div>)}</div></> : (
          <ol>{plan.activities.map((activity, index) => (
            <li key={activity.id}>
              <span className="today-step mono">{index + 1}</span>
              <span className="today-activity-icon" aria-hidden="true">{activity.type === 'review' ? <CardsIcon /> : <GlyphIcon d={NODE_GLYPHS[activity.type === 'challenge' ? 'cache' : 'client']} />}</span>
              <div><span className="today-activity-type">{activity.mode}</span><Link to={activity.href}>{activity.title}</Link><small className="today-activity-reason">{activity.reason}</small>{activity.partial && <small className="muted">{activity.minutes} of roughly {activity.estimate} estimated reading minutes</small>}</div>
              <span className="today-duration mono">{activity.minutes} min</span>
              <Link className="btn today-open" to={activity.href} aria-label={`Open ${activity.title}`} title={`Open ${activity.title}`}><ArrowRight /></Link>
            </li>
          ))}</ol>
        )}
        {!plan.activities.length && (reviewsLoaded || cardsError) && <p className="muted">No activities available for this path. Choose another goal or browse the library.</p>}
        {cardsError && <p className="today-data-error" role="alert">{cardsError} <button className="btn btn-sm" onClick={() => window.location.reload()}>Reload review data</button></p>}
        <p className="muted small">Reading blocks are estimates based on experience and topic difficulty. Reviews assume two minutes per card. Reading completion and card grades are self-reported.</p>
      </section>

      {goal.targetDate && <section className="today-pace" aria-label="Target date pace">
        <h2>Target: {goal.targetDate}</h2>
        {plan.daysRemaining === 0 ? <p>The target date has passed. Your daily plan still uses the saved time budget.</p> : <p>{plan.readingMinutes} estimated reading minutes remain across {plan.daysRemaining} day{plan.daysRemaining === 1 ? '' : 's'}: roughly {plan.requiredReadingPerDay} reading minutes per day.</p>}
        {plan.requiredReadingPerDay > goal.minutes && <p className="today-data-error">That reading pace exceeds your {goal.minutes}-minute daily budget. Consider a later target or a larger budget.</p>}
        <p className="muted small">The pace estimate excludes reviews and challenge practice. It is not a readiness score.</p>
      </section>}

      </div>
      <aside className="today-sidebar" aria-label="Reading overview">
      <section className="today-overview" aria-labelledby="today-overview-title">
        <h2 id="today-overview-title">At a glance</h2>
        <dl className="today-metrics">
          <div><dt>Path reading</dt><dd>{plan.completedReading}<small> / {plan.totalReading}</small></dd></div>
          <div><dt>Reviews due</dt><dd>{reviewsLoaded ? plan.scheduledDue : cardsError ? 'Unavailable' : '...'}</dd></div>
          <div><dt>Marked known</dt><dd>{reviewsLoaded ? plan.knownCount : cardsError ? 'Unavailable' : '...'}</dd></div>
          <div><dt>Saved topics</dt><dd>{saved.length}</dd></div>
        </dl>
        <div className="today-path-progress"><span>{pathPercent}% of your path marked complete</span><div role="progressbar" aria-label="Learning path reading progress" aria-valuenow={pathPercent} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${pathPercent}%` }} /></div></div>
        <p className="muted small">Reading completion and known cards are self-reported.</p>
      </section>
      <div className="today-practice-grid">
        <section aria-label="Topics marked for review"><h2>Marked for review</h2>
          {!reviewsLoaded ? <p className="muted">{cardsError ? 'Review data unavailable.' : 'Loading review data...'}</p> : plan.flaggedTopics.length ? <ul className="today-flagged">{plan.flaggedTopics.map(({ topic, count }) => <li key={topic.key}><Link to={`/${topic.key}`}>{topic.title}</Link><span className="muted small">{count} cards marked again</span></li>)}</ul> : <p className="muted">No cards marked again in this learning path.</p>}
          <Link to="/drill?status=due&scheduled=1">All scheduled reviews <ArrowRight width={14} height={14} /></Link>
        </section>
        <section aria-label="Saved reading"><h2>Saved for later</h2>
          {saved.length ? <ul className="today-recent">{saved.slice(0, 3).map((topic) => <li key={topic.key}><Link to={`/${topic.key}`}>{topic.title}</Link><span className="muted small">{topic.level}</span></li>)}</ul> : <p className="muted">Your saved topics will appear here.</p>}
          {lastTopic && <Link to={`/${lastTopic.key}`}>Return to {lastTopic.title}<ArrowRight width={14} height={14} /></Link>}
        </section>
      </div>
      </aside>
      </div>
      {showPlan && <StudyPlanSummary goal={goal} plan={plan} loading={!reviewsLoaded && !cardsError} error={cardsError} onClose={closePlan} onEdit={() => { closePlan(); setEditingGoal(true); }} returnFocus={summaryReturnFocus} onReplace={(slot, topic) => setReplacements((current) => ({ ...current, [slot]: topic }))} onReset={() => setReplacements({})} hasReplacements={Object.keys(replacements).length > 0} />}
    </div>
  );
}