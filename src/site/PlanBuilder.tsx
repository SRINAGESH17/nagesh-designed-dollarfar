import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TOOLS } from "./config";
import { Answers, makePlan, POINTS, QUESTIONS } from "./planner";

/** Four questions, then the problem in words, the tool to open first, and what follows. */
export default function PlanBuilder() {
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
        </div>
      ) : (
        <div className="p-in">
          <h2 ref={heading} tabIndex={-1}>{point[0]}</h2>
          <p>{point[1]}</p>
          <div className="p-first">
            <p><strong>{plan[0].tool.name}</strong>{plan[0].reason}</p>
            <Link className="s-btn s-btn-main" to={plan[0].path}>{plan[0].tool.action}</Link>
          </div>
          <p className="p-then">After that</p>
          <ul className="p-result">
            {plan.slice(1).map(({ path, tool }) => <li key={path}><Link className="s-link" to={path}>{tool.name}</Link></li>)}
            <li><Link className="s-link" to="/human-guidance">Talk it through with Rao</Link> (C$199 for two sessions)</li>
          </ul>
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
