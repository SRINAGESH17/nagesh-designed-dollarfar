import { PointerEvent, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "./Slider";
import { GROWTH, INFLATION, LAST_AGE, quickLook, yearlyToReach } from "./quickLook";

const money = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;
const START = 55;
const SPEND = { min: 5000, max: 120000 };

const WHAT_IFS = [
  { id: "later", label: "Retire 3 years later" },
  { id: "less", label: "Spend $5,000 less" },
  { id: "more", label: "Save $100,000 more" },
] as const;
type WhatIf = (typeof WHAT_IFS)[number]["id"];

const x = (age: number) => ((age - START) / (LAST_AGE - START)) * 1000;
const y = (balance: number) => 340 - Math.min(1, Math.sqrt(balance / 2500000)) * 235;

function shape(points: { age: number; balance: number }[]) {
  const line = points.map((p) => `${x(p.age).toFixed(1)},${y(p.balance).toFixed(1)}`).join(" L");
  return { line, water: `M0,${y(points[0].balance)} L${line} L${x(points[points.length - 1].age)},340 L0,340 Z` };
}

export default function SunriseHero() {
  const [savings, setSavings] = useState(500000);
  const [yearly, setYearly] = useState(40000);
  const [age, setAge] = useState(65);
  const [ideas, setIdeas] = useState<WhatIf[]>([]);
  const [dragging, setDragging] = useState(false);
  const [look, setLook] = useState<number | null>(null);
  const scene = useRef<HTMLDivElement>(null);

  const now = useMemo(() => quickLook(savings, yearly, age), [savings, yearly, age]);
  const changed = useMemo(
    () =>
      quickLook(
        savings + (ideas.includes("more") ? 100000 : 0),
        Math.max(0, yearly - (ideas.includes("less") ? 5000 : 0)),
        age + (ideas.includes("later") ? 3 : 0),
      ),
    [savings, yearly, age, ideas],
  );
  const { points, runsOut } = changed;
  const end = points[points.length - 1];
  const picture = shape(points);
  const before = shape(now.points);
  const extra = (runsOut ?? LAST_AGE) - (now.runsOut ?? LAST_AGE);
  const lastsTo = runsOut ?? LAST_AGE;
  const mood = lastsTo >= 92 ? "day" : lastsTo >= 78 ? "gold" : "dusk";

  const ageAt = (e: PointerEvent) => {
    const box = scene.current!.getBoundingClientRect();
    return START + ((e.clientX - box.left) / box.width) * (LAST_AGE - START);
  };
  const drag = (e: PointerEvent) => {
    const target = Math.min(LAST_AGE, Math.max(age + 1, ageAt(e)));
    setIdeas([]);
    setYearly(yearlyToReach(savings, age, target, SPEND.min, SPEND.max));
  };
  const seen = look === null ? null : points.reduce((a, b) => (Math.abs(b.age - look) < Math.abs(a.age - look) ? b : a));

  return (
    <section className={`h-hero is-${mood}`}>
      <i className="h-sky h-sky-dusk" aria-hidden="true" />
      <i className="h-sky h-sky-day" aria-hidden="true" />
      <div className="s-wrap h-hero-in">
        <div>
          <h1>How long will your retirement money last?</h1>
          <p className="s-lead">
            The water is your savings. Drag the sun to the age you want your
            money to reach, or move the sliders.
          </p>
          <div className="s-row">
            <Link className="s-btn s-btn-dark" to="/retirement-simulator">Start my full free check</Link>
            <a className="s-link" href="#start">Build my plan</a>
          </div>
        </div>
        <div className="h-look">
          <p className="h-answer" role="status">
            <span>Your savings could last</span>{" "}
            <strong>{runsOut === null ? "past age 100" : `until age ${runsOut}`}</strong>
            {extra > 0 && <em>+{extra} {extra === 1 ? "year" : "years"}</em>}
          </p>
          <Slider id="q-savings" label="Savings when you retire" value={savings} min={50000} max={2000000} step={25000} text={money(savings)} onChange={setSavings} />
          <Slider id="q-yearly" label="Taken from savings each year" value={yearly} {...SPEND} step={500} text={money(yearly)} onChange={setYearly} />
          <Slider id="q-age" label="Age you retire" value={age} min={55} max={75} text={String(age)} onChange={setAge} />
          <div className="h-ifs" role="group" aria-label="What if you">
            {WHAT_IFS.map((w) => (
              <button
                key={w.id} type="button" aria-pressed={ideas.includes(w.id)}
                onClick={() => setIdeas(ideas.includes(w.id) ? ideas.filter((i) => i !== w.id) : [...ideas, w.id])}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Everything the picture does can also be done with the sliders. */}
      <div
        ref={scene}
        className={dragging ? "h-scene is-dragging" : "h-scene"}
        aria-hidden="true"
        onPointerMove={(e) => {
          if (dragging) drag(e);
          else if (e.pointerType === "mouse") setLook(ageAt(e));
        }}
        onPointerLeave={() => setLook(null)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <div
          className="h-sun"
          style={{ left: `${x(end.age) / 10}%`, top: `${Math.max(62, y(end.balance) / 3.4)}%` }}
          onPointerDown={(e) => {
            e.preventDefault();
            scene.current?.setPointerCapture(e.pointerId);
            setLook(null);
            setDragging(true);
          }}
        >
          <b>{runsOut ?? "100+"}</b>
        </div>
        <svg viewBox="0 0 1000 340" preserveAspectRatio="none">
          <defs>
            <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1f9c99" /><stop offset="1" stopColor="#0b4f5e" />
            </linearGradient>
            <clipPath id="sea-shape"><path d={picture.water} /></clipPath>
          </defs>
          <path d={picture.water} fill="url(#sea)" />
          <g clipPath="url(#sea-shape)">
            {[0, 1, 2].map((n) => (
              <path
                key={n} className="h-wave" fill="none" stroke="#fff" strokeOpacity={0.28 - n * 0.06} strokeWidth="2" vectorEffect="non-scaling-stroke"
                style={{ transform: `translateX(${-120 + (((savings / 9000 + yearly / 450) * (n + 1)) % 120)}px)` }}
                d={`M-120 ${190 + n * 48} ${"q15 -9 30 0 t30 0 ".repeat(22)}`}
              />
            ))}
          </g>
          {ideas.length > 0 && <path d={`M${before.line.replace(" L", " L")}`} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="7 7" vectorEffect="non-scaling-stroke" />}
        </svg>
        {seen && seen.balance > 0 && look !== null && look <= end.age && look >= START && (
          <p className="h-read" style={{ left: `${Math.min(88, Math.max(9, x(seen.age) / 10))}%`, top: `${y(seen.balance) / 3.4}%` }}>
            Age {Math.round(seen.age)}: <b>{money(seen.balance)}</b> left
          </p>
        )}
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
