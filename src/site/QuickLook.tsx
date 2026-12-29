import { useState } from "react";
import { Link } from "react-router-dom";
import Slider from "./Slider";
import { LAST_AGE, quickLook } from "./quickLook";

const W = 640;
const H = 300;
const cad = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;
const short = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : `$${Math.round(n / 1000)}K`);

const IFS = [
  { id: "less", label: "Spend $500 less a month", spend: -6000, savings: 0 },
  { id: "extra", label: "Start with $50,000 more", spend: 0, savings: 50000 },
  { id: "more", label: "Spend $500 more a month", spend: 6000, savings: 0 },
];

/** A ten-second picture: savings, yearly spending from them, and the age they run out. */
export default function QuickLook() {
  const [savings, setSavings] = useState(500000);
  const [spend, setSpend] = useState(36000);
  const [start, setStart] = useState(65);
  const [what, setWhat] = useState<string | null>(null);

  const change = IFS.find((i) => i.id === what);
  const base = quickLook(savings, spend, start);
  const now = change ? quickLook(savings + change.savings, Math.max(spend + change.spend, 1000), start) : base;
  const top = Math.max(...base.points.map((p) => p.balance), ...now.points.map((p) => p.balance), 1) * 1.08;
  const x = (age: number) => ((age - start) / (LAST_AGE - start)) * W;
  const y = (b: number) => H - (b / top) * H;
  const line = (r: typeof base) => r.points.map((p, i) => `${i ? "L" : "M"}${x(p.age).toFixed(1)} ${y(p.balance).toFixed(1)}`).join("");
  const words = (r: typeof base) => (r.runsOut === null ? `past ${LAST_AGE}` : `${r.runsOut}`);
  const end = now.points[now.points.length - 1];
  const gap = change && base.runsOut !== null && now.runsOut !== null ? now.runsOut - base.runsOut : null;

  return (
    <div className="l-look">
      <div className="l-in">
        <Slider id="look-savings" label="Savings when you stop working" value={savings} min={50000} max={2000000} step={10000} text={cad(savings)} onChange={setSavings} />
        <Slider id="look-spend" label="What you take out each year" value={spend} min={6000} max={150000} step={1000} text={cad(spend)} onChange={setSpend} />
        <Slider id="look-age" label="Age you start" value={start} min={50} max={80} text={String(start)} onChange={setStart} />
        <p className="l-if" id="if-label">What if you…</p>
        <div className="l-ifs" role="group" aria-labelledby="if-label">
          {IFS.map((i) => <button key={i.id} type="button" aria-pressed={what === i.id} onClick={() => setWhat(what === i.id ? null : i.id)}>{i.label}</button>)}
        </div>
      </div>
      <div className="l-out">
        <p className="l-answer" role="status">
          Your money lasts until about age <strong>{words(now)}</strong>
          {gap !== null && <em>{gap === 0 ? "About the same age" : `${Math.abs(gap)} ${Math.abs(gap) === 1 ? "year" : "years"} ${gap > 0 ? "longer" : "shorter"}`}</em>}
        </p>
        <div className="l-chart" aria-hidden="true">
          <p className="l-top">You start with {short(savings + (change?.savings ?? 0))} at {start}</p>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            <path className="l-fill" d={`${line(now)}L${x(end.age).toFixed(1)} ${H}L0 ${H}Z`} />
            {change && <path className="l-was" d={line(base)} vectorEffect="non-scaling-stroke" />}
            <path className="l-line" d={line(now)} vectorEffect="non-scaling-stroke" />
          </svg>
          {now.runsOut !== null && <b className={x(end.age) > W * 0.8 ? "is-left" : undefined} style={{ left: `${(x(end.age) / W) * 100}%` }}>Runs out at {now.runsOut}</b>}
          <ol>{[start, ...[60, 70, 80, 90].filter((a) => a > start + 4), LAST_AGE].map((a) => <li key={a} style={{ left: `${(x(a) / W) * 100}%` }}>{a}</li>)}</ol>
        </div>
        <p className="s-note">A simple picture that assumes 5% growth and 2.5% inflation a year, before tax. It is not a forecast.</p>
        <div className="s-row">
          <Link className="s-btn s-btn-main" to="/retirement-simulator">Use my own numbers</Link>
          <Link className="s-link" to="/human-guidance">Or talk it through with Rao</Link>
        </div>
      </div>
    </div>
  );
}
