import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TOOLS } from "./config";
import { Answers, makePlan, QUESTIONS } from "./planner";
import couple from "./img/couple-planning.webp";
import worth from "./img/net-worth.webp";
import home from "./img/home-equity.webp";
import seasonal from "./img/seasonal.webp";
import city from "./img/cost-of-living.webp";

/** The photo for each step, and the part of it to keep in view. */
const PHOTOS = [[couple, "42%"], [worth, "45%"], [home, "32%"], [seasonal, "92%"], [city, "80%"]];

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

  return (
    <div className="p-plan">
      <div className="p-photos" aria-hidden="true">
        {PHOTOS.map(([src, at], i) => <img key={i} src={src} alt="" style={{ objectPosition: `${at} 25%` }} className={i === step ? "is-on" : undefined} loading={i ? "lazy" : undefined} />)}
      </div>
      <div className="p-card">
        <ol className="p-steps" aria-hidden="true">
          {QUESTIONS.map((q, i) => <li key={q.key} className={i < step ? "is-done" : i === step ? "is-now" : undefined} />)}
        </ol>
        {!done ? (
          <div key={step} className="p-in">
            <p className="p-count">Question {step + 1} of {QUESTIONS.length}</p>
            <h2 className="s-h2" ref={heading} tabIndex={-1}>{question.ask}</h2>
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
            <p className="p-count">Based on your four answers</p>
            <h2 className="s-h2" ref={heading} tabIndex={-1}>Your plan, in order</h2>
            <ol className="p-result">
              {makePlan(answers).map(({ path, reason }) => {
                const tool = TOOLS.find((t) => t.path === path)!;
                return (
                  <li key={path}>
                    <Link to={path}><strong>{tool.name}</strong><span>{reason}</span></Link>
                  </li>
                );
              })}
            </ol>
            <p>Then, if you’d like help with the results, <Link className="s-link" to="/human-guidance">go through them with Rao</Link>.</p>
          </div>
        )}
        <div className="p-foot">
          {step > 0 && !done && <button type="button" onClick={() => go(step - 1)}><ArrowLeft aria-hidden="true" size={18} /> Back</button>}
          {done && <button type="button" onClick={() => { setAnswers({}); go(0); }}>Start again</button>}
          <p>Your answers stay on this page. They aren’t saved or sent.</p>
        </div>
      </div>
    </div>
  );
}
