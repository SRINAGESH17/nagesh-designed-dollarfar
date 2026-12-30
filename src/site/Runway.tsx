import { useState } from "react";
import Slider from "./Slider";
import { LAST_AGE, quickLook } from "./quickLook";

const START = 65;
const cad = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;

/** The visitor's question, answered in the hero: two sliders and how far the money reaches. */
export default function Runway() {
  const [savings, setSavings] = useState(500000);
  const [spend, setSpend] = useState(36000);
  const { runsOut } = quickLook(savings, spend, START);
  const reach = (((runsOut ?? LAST_AGE) - START) / (LAST_AGE - START)) * 100;
  return (
    <div className="e-run">
      <h2>See where you might stand</h2>
      <div>
      <Slider id="run-savings" label="Savings at 65" value={savings} min={50000} max={2000000} step={10000} text={cad(savings)} onChange={setSavings} />
      <Slider id="run-spend" label="Spent each year" value={spend} min={6000} max={150000} step={1000} text={cad(spend)} onChange={setSpend} />
      </div>
      <div>
      <p className="e-reach" role="status">
        {runsOut === null ? <>Lasts <strong>past {LAST_AGE}</strong></> : <>Lasts until about <strong>age {runsOut}</strong></>}
      </p>
      <div className="e-bar" aria-hidden="true"><i style={{ width: `${reach}%` }} /></div>
      <ol className="e-ages" aria-hidden="true">{[65, 75, 85, 95].map((a) => <li key={a} style={{ left: `${((a - START) / (LAST_AGE - START)) * 100}%` }}>{a}</li>)}</ol>
      </div>
      <p className="s-note">Simple example: 5% growth, 2.5% inflation, before tax. Not a forecast.</p>
    </div>
  );
}
