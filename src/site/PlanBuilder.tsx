import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { DRAFT_PRICE, isDraftHome, SESSION_PRICE, TOOLS } from "./config";
import { Answers, makePlan, POINTS, QUESTIONS, triedLine } from "./planner";

/** Four questions, then the problem in words, the tool to open first, and what follows. */
export default function PlanBuilder() {
  const { pathname } = useLocation();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const done = step === QUESTIONS.length;
  const question = QUESTIONS[step];

  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const tried = answers.tried ?? [];
  // "Nothing yet" can't be true together with the others.
  const toggle = (value: string) => setAnswers({
    ...answers,
    tried: tried.includes(value) ? tried.filter((t) => t !== value) : value === "none" ? ["none"] : [...tried.filter((t) => t !== "none"), value],
  });

  const plan = done ? makePlan(answers).map((p) => ({ ...p, tool: TOOLS.find((t) => t.path === p.path)! })) : [];
  const point = POINTS[answers.worry ?? "last"];

  return (
    <div className="p-card">
      <div className="p-top">
        <p>{done ? "Your next step" : `Question ${step + 1} of ${QUESTIONS.length}`}</p>
        <ol aria-hidden="true">{QUESTIONS.map((q, i) => <li key={q.key} className={i < step ? "is-done" : i === step ? "is-now" : undefined} />)}</ol>
      </div>
      {!done ? (
        <div key={step} className="p-in">
          <h2 ref={heading} tabIndex={-1}>{question.ask}</h2>
          {question.many ? (
            <>
              <p className="p-hint" id="p-hint">Choose any that apply.</p>
              <div className="p-options" role="group" aria-label={question.ask} aria-describedby="p-hint">
                {question.options.map((o) => {
                  const on = tried.includes(o.value);
                  return (
                    <button key={o.value} type="button" aria-pressed={on} className={on ? "is-many is-picked" : "is-many"} onClick={() => toggle(o.value)}>
                      <i aria-hidden="true">{on && <Check size={18} />}</i> {o.label}
                    </button>
                  );
                })}
              </div>
              <button type="button" className="s-btn s-btn-main p-go" disabled={!tried.length} onClick={() => go(step + 1)}>Show my next step</button>
            </>
          ) : (
            <div className="p-options">
              {question.options.map((o) => (
                <button
                  key={o.value} type="button" className={answers[question.key] === o.value ? "is-picked" : undefined}
                  onClick={() => { setAnswers({ ...answers, [question.key]: o.value }); go(step + 1); }}
                >
                  {o.label} <ArrowRight aria-hidden="true" size={20} />
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="p-in">
          <h2 ref={heading} tabIndex={-1}>{point[0]}</h2>
          <p>{point[1]}</p>
          <p className="p-tried">{triedLine(tried)}</p>
          <div className="p-first">
            <p><strong>{plan[0].tool.name}</strong>{plan[0].reason}</p>
            <Link className="s-btn s-btn-main" to={plan[0].path}>{plan[0].tool.action}</Link>
          </div>
          <div className="p-talk">
            <p>Would you like someone to go through it with you?</p>
            <Link className="s-btn s-btn-line" to="/human-guidance">See meetings with Rao, {isDraftHome(pathname) ? DRAFT_PRICE : SESSION_PRICE}</Link>
          </div>
          <p className="p-then">Useful after that: {plan.slice(1).map(({ path, tool }, i) => <span key={path}>{i > 0 && " and "}<Link className="s-link" to={path}>{tool.name}</Link></span>)}</p>
        </div>
      )}
      <div className="p-foot">
        {step > 0 && !done && <button type="button" onClick={() => go(step - 1)}><ArrowLeft aria-hidden="true" size={18} /> Back</button>}
        {done && <button type="button" onClick={() => { setAnswers({}); go(0); }}>Start again</button>}
        <p>Your answers stay on this page.</p>
      </div>
    </div>
  );
}
