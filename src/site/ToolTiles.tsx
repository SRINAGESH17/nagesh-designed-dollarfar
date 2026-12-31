import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Slider from "./Slider";
import { TOOLS } from "./config";
import { costEscape, startWith } from "./costEscape";
import { project, START } from "./projection";
import { quickLook } from "./quickLook";

const money = (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(Math.round(n)).toLocaleString("en-CA")}`;

/** Each example is worked out live, with round numbers, to show what the tool does. */
function LastExample() {
  const [age, setAge] = useState(65);
  const { points, runsOut } = quickLook(400000, 32000, age);
  const line = points.map((p) => `${((p.age - age) / (100 - age)) * 300},${100 - Math.sqrt(p.balance / 450000) * 98}`).join(" L");
  return (
    <>
      <div className="t-chart"><svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={`M${line} V100 H0 Z`} fill="#a83f00" opacity=".3" />
        <path d={`M${line}`} fill="none" stroke="#12304a" strokeWidth="5" vectorEffect="non-scaling-stroke" />
      </svg>
        {runsOut && <span className="t-rest" aria-hidden="true" style={{ width: `${(1 - (points[points.length - 1].age - age) / (100 - age)) * 100}%` }}>Savings used up</span>}
        <span className="t-axis" aria-hidden="true"><span>Age {age}</span><span>100</span></span>
      </div>
      <p role="status">$400,000, spending $32,000 a year, lasts to <strong>{runsOut ? `age ${runsOut}` : "100+"}</strong></p>
      <Slider id="t-age" label="Retire at" value={age} min={55} max={75} text={String(age)} onChange={setAge} />
    </>
  );
}

function CityExample() {
  const [less, setLess] = useState(30);
  const there = 4000 * (1 - less / 100);
  return (
    <>
      <div className="t-bars" aria-hidden="true">
        <i style={{ width: "100%", background: "#7fd1cd" }}>Here</i>
        <i style={{ width: `${100 - less}%`, background: "#f5a04f" }}>There</i>
      </div>
      <p role="status">A {money(4000)} month here would cost <strong>{money(there)}</strong> there</p>
      <Slider id="t-city" label="A city that costs less by" value={less} min={0} max={60} step={5} text={`${less}%`} onChange={setLess} />
    </>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function MonthsExample() {
  const [away, setAway] = useState<number[]>([0, 1, 11]);
  const kept = away.length * (3800 - 2200) - (away.length ? 2400 : 0);
  return (
    <>
      <div className="t-months" role="group" aria-label="Months away">
        {MONTHS.map((m, i) => (
          <button key={m} type="button" aria-pressed={away.includes(i)} onClick={() => setAway(away.includes(i) ? away.filter((a) => a !== i) : [...away, i])}>{m}</button>
        ))}
      </div>
      <p role="status">
        {away.length ? <>{away.length} {away.length === 1 ? "month" : "months"} away {kept < 0 ? "costs" : "saves"} <strong>{money(Math.abs(kept))}</strong> a year</> : <>Tap the months you’d spend away</>}
      </p>
      <small>Example: $3,800 a month at home, $2,200 away, $2,400 for travel.</small>
    </>
  );
}

function HomeExample() {
  const [used, setUsed] = useState(20);
  return (
    <>
      <svg viewBox="0 0 200 120" aria-hidden="true" className="t-house">
        <defs><clipPath id="house"><path d="M100 4 186 60h-18v56H32V60H14Z" /></clipPath></defs>
        <g clipPath="url(#house)"><rect width="200" height="120" fill="#0d6464" /><rect y={116 - used * 1.12} width="200" height="120" fill="#f28b3c" /></g>
      </svg>
      <p role="status">Borrow {money(8000 * used)} and <strong>{money(800000 - 8000 * used)}</strong> of the home stays yours, before interest</p>
      <Slider id="t-home" label="Share of an $800,000 home" value={used} min={0} max={55} step={5} text={`${used}%`} onChange={setUsed} />
    </>
  );
}

function BudgetExample() {
  const [out, setOut] = useState(3600);
  const left = 4200 - out;
  return (
    <>
      <div className="t-bars" aria-hidden="true">
        <i style={{ width: "76%", background: "#0d6464", color: "#fff" }}>In</i>
        <i style={{ width: `${(out / 5500) * 100}%`, background: left < 0 ? "#a83f00" : "#f28b3c", color: left < 0 ? "#fff" : undefined }}>Out</i>
      </div>
      <p role="status">{money(4200)} comes in. <strong>{left < 0 ? `${money(-left)} short` : `${money(left)} left`}</strong> each month</p>
      <Slider id="t-out" label="Monthly spending" value={out} min={2000} max={5500} step={100} text={money(out)} onChange={setOut} />
    </>
  );
}

function WorthExample() {
  const [owe, setOwe] = useState(180000);
  const own = 620000;
  const tilt = Math.max(-16, Math.min(16, ((owe - own) / 620000) * 16));
  const r = (n: number) => 9 + Math.sqrt(n / 620000) * 15;
  return (
    <>
      <svg viewBox="0 0 220 112" aria-hidden="true" className="t-scale">
        <path d="M110 34V104M78 106h64" stroke="#12304a" strokeWidth="6" />
        <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: "110px 34px" }}>
          <path d="M34 34h152" stroke="#12304a" strokeWidth="6" />
          <circle cx="36" cy={34 + r(own)} r={r(own)} fill="#0d6464" /><circle cx="184" cy={34 + r(owe)} r={r(owe)} fill="#f28b3c" />
        </g>
      </svg>
      <p role="status">Own {money(own)}, owe {money(owe)}. Net worth <strong>{money(own - owe)}</strong></p>
      <Slider id="t-owe" label="What you owe" value={owe} min={0} max={800000} step={20000} text={money(owe)} onChange={setOwe} />
    </>
  );
}

function LongerExample() {
  const [months, setMonths] = useState(3);
  const r = costEscape({ ...startWith("CA", "couple"), port: 750000, months });
  const [stay, go] = [r.atHome.runsOut ?? 95, r.escape.runsOut ?? 95];
  return (
    <>
      <div className="t-bars" aria-hidden="true">
        <i style={{ width: `${((stay - 60) / 35) * 100}%`, background: "#7fd1cd" }}>Home</i>
        <i style={{ width: `${((go - 60) / 35) * 100}%`, background: "#f5a04f" }}>Away</i>
      </div>
      <p role="status">Savings last to <strong>{r.escape.runsOut ? `age ${go}` : "95 or later"}</strong> instead of {r.atHome.runsOut ? `age ${stay}` : "95 or later"}</p>
      <Slider id="t-longer" label="Months away each year" value={months} min={1} max={6} text={String(months)} onChange={setMonths} />
      <small>Example: a couple aged 65 with $750,000 saved, spending $7,500 a month.</small>
    </>
  );
}

function ProjectionExample() {
  const [spend, setSpend] = useState(4600);
  const p = project({ ...START, spend });
  const to = p.runsOut ? Math.floor(p.runsOut) : 95;
  return (
    <>
      <div className="t-bars" aria-hidden="true">
        <i style={{ width: `${((to - 60) / 35) * 100}%`, background: "#0d6464", color: "#fff" }}>Covered</i>
      </div>
      <p role="status">Spending {money(spend)} a month is covered <strong>{p.runsOut ? `to age ${to}` : "past age 95"}</strong></p>
      <Slider id="t-projection" label="Monthly spending" value={spend} min={3000} max={8000} step={100} text={money(spend)} onChange={setSpend} />
      <small>Example: a couple retiring at 65 with $480,000 saved today.</small>
    </>
  );
}

const EXAMPLES: Record<string, ReactNode> = {
  "/retirement-simulator": <LastExample />,
  "/cost-of-living-comparison": <CityExample />,
  "/simple-money-stretch": <MonthsExample />,
  "/money-stretch": <LongerExample />,
  "/retirement-projection-tool": <ProjectionExample />,
  "/equity-access-comparison": <HomeExample />,
  "/budget-calculator": <BudgetExample />,
  "/net-worth-calculator": <WorthExample />,
};

export default function ToolTiles() {
  return (
    <ul className="h-tiles">
      {TOOLS.map((t) => (
        <li key={t.path}>
          <h3>{t.question}</h3>
          <div className="t-try">{EXAMPLES[t.path]}</div>
          <Link className="h-go" to={t.path}>{t.action} <ArrowRight aria-hidden="true" size={20} /></Link>
        </li>
      ))}
    </ul>
  );
}
