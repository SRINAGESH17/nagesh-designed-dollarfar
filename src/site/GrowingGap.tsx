import { useState } from "react";
import { Link } from "react-router-dom";
import Slider from "./Slider";

const RISE = 1.03;
const money = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;

/** Total taken from savings if a monthly gap is left alone and prices rise 3% a year. */
export const gapTotal = (monthly: number, years: number) =>
  Array.from({ length: years }, (_, i) => monthly * 12 * RISE ** i).reduce((a, b) => a + b, 0);

/** What leaving the problem alone costs, worked out from the visitor's own gap. */
export default function GrowingGap() {
  const [gap, setGap] = useState(300);
  const [years, setYears] = useState(15);
  const top = gapTotal(gap, 30);
  return (
    <div className="g-gap">
      <div>
        <h2 className="s-h2">A small gap today can become a big one later</h2>
        <p className="s-lead">Say your costs are a little higher than your income. If nothing changes, your savings have to pay the difference every month.</p>
        <Slider id="gap-month" label="Short each month" value={gap} min={50} max={2000} step={50} text={money(gap)} onChange={setGap} />
        <Slider id="gap-years" label="Years it goes on" value={years} min={1} max={30} text={String(years)} onChange={setYears} />
      </div>
      <div>
        <p className="g-total" role="status"><strong>{money(gapTotal(gap, years))}</strong> gone from your savings after {years} {years === 1 ? "year" : "years"}</p>
        <div className="g-cols" aria-hidden="true">
          {Array.from({ length: 30 }, (_, i) => <i key={i} className={i < years ? "is-on" : undefined} style={{ height: `${(gapTotal(gap, i + 1) / top) * 100}%` }} />)}
        </div>
        <p className="s-note">An example with prices rising 3% a year and no investment growth. It is not a forecast.</p>
        <Link className="s-link" to="/budget-calculator">Find out if I have a gap</Link>
      </div>
    </div>
  );
}
