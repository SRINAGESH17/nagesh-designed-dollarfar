import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { GROWTH, INFLATION, LAST_AGE, quickLook } from "./quickLook";

const money = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;
const START = 55;

export default function SunriseHero() {
  const [savings, setSavings] = useState(500000);
  const [yearly, setYearly] = useState(40000);
  const [age, setAge] = useState(65);
  const { points, runsOut } = useMemo(() => quickLook(savings, yearly, age), [savings, yearly, age]);

  // The width of the scene is ages 55 to 100. The height is the balance, on a
  // fixed scale so that more savings always looks like more water.
  const x = (a: number) => ((a - START) / (LAST_AGE - START)) * 1000;
  const y = (b: number) => 300 - Math.min(1, Math.sqrt(b / 2500000)) * 270;
  const line = points.map((p) => `${x(p.age).toFixed(1)},${y(p.balance).toFixed(1)}`);
  const end = points[points.length - 1];
  const water = `M0,${y(savings)} L${line.join(" L")} L${x(end.age)},300 L0,300 Z`;
  const answer = runsOut === null ? "past age 100" : `until age ${runsOut}`;

  const sliders = [
    { id: "q-savings", label: "Savings when you retire", value: savings, set: setSavings, min: 50000, max: 2000000, step: 25000, text: money(savings) },
    { id: "q-yearly", label: "Taken from savings each year", value: yearly, set: setYearly, min: 5000, max: 120000, step: 1000, text: money(yearly) },
    { id: "q-age", label: "Age you retire", value: age, set: setAge, min: 55, max: 75, step: 1, text: String(age) },
  ];

  return (
    <section className="h-hero">
      <div className="s-wrap h-hero-in">
        <div>
          <h1>How long will your retirement money last?</h1>
          <p className="s-lead">
            Move the sliders. The water is your savings, and the sun marks the
            age it takes you to.
          </p>
          <div className="s-row">
            <Link className="s-btn s-btn-dark" to="/retirement-simulator">Start my full free check</Link>
            <a className="s-link" href="#start">Something else worries me</a>
          </div>
        </div>
        <div className="h-look">
          <p className="h-answer" role="status">
            <span>Your savings could last</span> <strong>{answer}</strong>
          </p>
          {sliders.map((s) => (
            <div key={s.id} className="h-slide">
              <label htmlFor={s.id}>{s.label}</label>
              <output htmlFor={s.id}>{s.text}</output>
              <input
                id={s.id} type="range" min={s.min} max={s.max} step={s.step}
                value={s.value} aria-valuetext={s.text}
                onChange={(e) => s.set(Number(e.target.value))}
                style={{ backgroundSize: `${((s.value - s.min) / (s.max - s.min)) * 100}% 100%` }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="h-scene" aria-hidden="true">
        <div className="h-sun" style={{ left: `${x(end.age) / 10}%`, top: `${y(end.balance) / 3}%` }} />
        <svg viewBox="0 0 1000 300" preserveAspectRatio="none">
          <defs>
            <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1f9c99" /><stop offset="1" stopColor="#0b4f5e" />
            </linearGradient>
          </defs>
          <path d={water} fill="url(#sea)" />
        </svg>
        <ol>{[60, 70, 80, 90].map((a) => <li key={a} style={{ left: `${x(a) / 10}%` }}>Age {a}</li>)}</ol>
      </div>
      <p className="h-terms">
        <span className="s-wrap">
          A quick picture, not a forecast or advice. It assumes savings grow{" "}
          {GROWTH * 100}% a year and spending rises {INFLATION * 100}% a year.
          Taxes and pensions are not included.
        </span>
      </p>
    </section>
  );
}
