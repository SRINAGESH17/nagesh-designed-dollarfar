import { useState } from "react";
import { Link } from "react-router-dom";
import { PrintModal } from "../../../../components/UI/PrintModal";
import { Bars, Fold, Stats, TalkLink } from "../../../../site/calc";
import { Away, awaySaving, beginAge, Entries, incomeSummary, MEANINGFUL, project, Projection, RULES, startAway, today, Year } from "../../../../site/projection";
import { NumField, Pills } from "./RetirementProjection";

const W = 640, H = 280;

export default function ProjectionResult({ e }: { e: Entries }) {
  const rules = RULES[e.country];
  const money = (n: number) => `${Math.round(n) < 0 ? "−" : ""}${rules.sym}${Math.abs(Math.round(n)).toLocaleString("en-CA")}`;
  const [basis, setBasis] = useState<"today" | "future">("today");
  const [compare, setCompare] = useState(false);
  const [away, setAway] = useState<Away>(() => startAway(e));

  const begin = beginAge(e);
  const planning = e.status === "planning";
  const p = project(e);
  const last = p.years.length - 1;
  const now = (n: number, i: number) => today(n, e, i);
  const first = p.years[0];
  const short = p.years.find((y) => y.shortfall >= 1);
  const lastsTo = (r: Projection) => (r.runsOut === null ? e.until : Math.floor(r.runsOut));
  const untilText = (r: Projection) => (r.runsOut === null ? `past ${e.until}` : `to ${lastsTo(r)}`);
  const income = incomeSummary(e);

  const month = (n: number) => now(n, 0) / 12;
  const covered = e.spend > 0 ? Math.min(100, (month(first.guaranteed) / e.spend) * 100) : 0;
  const futureMonth = Math.round((e.spend * Math.pow(1 + e.inflation / 100, begin - e.age)) / 50) * 50;

  // Chart: what pays for each year, in today's money
  const LAYERS: { key: keyof Year; name: string; tone: string }[] = [
    { key: "guaranteed", name: "Benefits and pensions", tone: "is-a" },
    { key: "work", name: "Partner still working", tone: "is-b" },
    { key: "partTime", name: "Part-time work", tone: "is-c" },
    { key: "fromSavings", name: "Your savings", tone: "is-d" },
    { key: "shortfall", name: "Not covered", tone: "is-e" },
  ].filter((l) => p.years.some((y) => (y[l.key as keyof Year]) >= 1)) as { key: keyof Year; name: string; tone: string }[];
  if (e.laterWho === "you") LAYERS.forEach((l) => { if (l.key === "work") l.name = "You, still working"; });
  const stack = (y: Year, i: number, n: number) => LAYERS.slice(0, n).reduce((t, l) => t + now(y[l.key], i), 0);
  const most = Math.max(...p.years.map((y, i) => Math.max(stack(y, i, LAYERS.length), now(y.spend, i)))) * 1.08;
  const x = (i: number) => (last ? (i / last) * W : 0);
  const y = (n: number) => H - (n / most) * H;
  const line = (f: (yr: Year, i: number) => number) => p.years.map((yr, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(f(yr, i)).toFixed(1)}`).join("");
  const area = (n: number) => `${line((yr, i) => stack(yr, i, n + 1))}${p.years.map((yr, i) => `L${x(i).toFixed(1)} ${y(stack(yr, i, n)).toFixed(1)}`).reverse().join("")}Z`;
  const ticks = [...new Set([0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(last * f)))];
  const thousands = (n: number) => `${rules.sym}${Math.round(n / 1000)}K`;

  // Table
  const show = (n: number, i: number) => money(basis === "today" ? now(n, i) : n);
  const has = (k: keyof Year) => p.years.some((yr) => yr[k] >= 1);
  const dash = (n: number, i: number) => (n >= 1 ? show(n, i) : "–");
  const recovered = p.years.filter((yr) => yr.recovery >= 1);

  const without = e.homeEquity ? project(e, 0, false) : null;

  // Part of the year away
  const saving = awaySaving(e, away);
  const priced = away.living > 0 && away.home >= 0 && away.fare >= 0;
  const worth = priced && saving >= MEANINGFUL;
  const q = compare && worth ? project(e, saving) : null;
  const gapOf = (r: Projection) => r.years.reduce((t, yr, i) => t + now(yr.shortfall, i), 0);
  const gapNow = gapOf(p), gapThen = q ? gapOf(q) : 0;
  const leftNow = Math.round(now(p.left, last)), leftThen = q ? Math.round(now(q.left, last)) : 0;

  return (
    <div className="ce-result">
      <div role="status">
        <p className="c-eyebrow">Your answer</p>
        {short ? (
          <>
            <h2>Your plan is fully covered until about age <strong>{short.age}</strong></h2>
            <p>From then on, your income and savings would be about <b>{money(now(short.shortfall, p.years.indexOf(short)) / 12)}</b> a month short of what you want to spend, in today’s money.</p>
          </>
        ) : (
          <>
            <h2>Your money could last past age <strong>{e.until}</strong></h2>
            <p>You’d have about <b>{money(leftNow)}</b> left in today’s money.</p>
          </>
        )}
      </div>

      <h3 className="c-h3">{planning ? `When you retire at ${begin}` : "This year"}, in today’s money</h3>
      <Stats items={[
        ["Savings at the start", money(now(p.atStart, 0))],
        ["You want to spend", money(e.spend), "each month"],
        ["Benefits and pensions pay", money(month(first.guaranteed)), `each month after tax. That’s ${Math.round(covered)}% of your spending`],
        ["Your savings pay", money(month(first.fromSavings)), "each month after tax"],
      ]} />
      <ul className="s-ticks pj-means">
        {planning && begin > e.age && <li>With prices rising {e.inflation}% a year, {money(e.spend)} a month today would be about {money(futureMonth)} when you retire.</li>}
        <li>{income.fullAge > begin ? `Some of your income starts later. It has all started by your age ${income.fullAge}.` : "All your steady income has started by then."}</li>
        {e.endingCost > 0 && e.endingAge <= e.until && <li>Your spending falls by {money(e.endingCost)} a month at age {e.endingAge}.</li>}
      </ul>

      <h3 className="c-h3">What pays for each year</h3>
      <div className="ce-chart pj-chart" role="img" aria-label={`What pays for each year from age ${begin}. ${short ? `Spending is fully covered until about age ${short.age}.` : `Spending is covered past age ${e.until}.`}`}>
        <ul className="ce-y">{[1, 0.5].map((f) => <li key={f} style={{ bottom: `${(f / 1.08) * 100}%` }}>{thousands((most / 1.08) * f)}</li>)}</ul>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          {LAYERS.map((l, n) => <path key={l.key} className={l.tone} d={area(n)} />)}
          <path className="is-line" d={line((yr, i) => now(yr.spend, i))} vectorEffect="non-scaling-stroke" />
        </svg>
        <ol>{ticks.map((i) => <li key={i} style={{ left: `${last ? (i / last) * 100 : 0}%` }}>{begin + i}</li>)}</ol>
      </div>
      <ul className="pj-key">{LAYERS.map((l) => <li key={l.key} className={l.tone}>{l.name}</li>)}<li className="is-line">What you want to spend</li></ul>
      <p className="c-note">Each year, after tax, in today’s money.</p>

      <div className="pj-folds">
        <Fold title="See every year in a table">
          <Pills name="pj-basis" title="Show amounts in" value={basis} onChange={setBasis} options={[["today", "Today’s money"], ["future", "Future money"]]} />
          <div className="pj-table" tabIndex={0} role="region" aria-label="Year by year">
            <table>
              <thead><tr><th scope="col">Age</th><th scope="col">Spending</th><th scope="col">Benefits</th>{has("topUp") && <th scope="col">{rules.topUp}</th>}{has("pension") && <th scope="col">{e.incomeMode === "known" ? "Income" : "Pension"}</th>}{(has("work") || has("partTime")) && <th scope="col">Work</th>}<th scope="col">From savings</th>{has("surplus") && <th scope="col">Extra saved</th>}{has("shortfall") && <th scope="col">Short by</th>}<th scope="col">Savings left</th></tr></thead>
              <tbody>
                {p.years.map((yr, i) => (
                  <tr key={yr.age} className={yr.shortfall >= 1 ? "is-short" : undefined}>
                    <th scope="row">{yr.age}</th><td>{show(yr.spend, i)}</td><td>{dash(yr.gov, i)}{yr.recovery >= 1 && "*"}</td>
                    {has("topUp") && <td>{dash(yr.topUp, i)}</td>}{has("pension") && <td>{dash(yr.pension, i)}</td>}{(has("work") || has("partTime")) && <td>{dash(yr.work + yr.partTime, i)}</td>}
                    <td>{dash(yr.fromSavings, i)}</td>{has("surplus") && <td>{dash(yr.surplus, i)}</td>}{has("shortfall") && <td>{dash(yr.shortfall, i)}</td>}<td>{show(yr.left, i)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="c-note">Income is after tax.{e.household === "couple" && e.partnerAge < e.age && ` Ages are yours. The table runs until your partner turns ${e.until}.`}{recovered.length > 0 && ` *In ${recovered.length} of these years, higher income reduces OAS. This is the OAS recovery tax.`}</p>
        </Fold>
        <Fold title={planning ? "Your first year of retirement, line by line" : "This year, line by line"}>
          <table className="pj-lines"><tbody>
            <tr><th scope="row">Benefits and pensions</th><td>{money(now(first.grossGuaranteed, 0))}</td></tr>
            {first.topUp >= 1 && <tr><th scope="row">{rules.topUp}, not taxed</th><td>{money(now(first.topUp, 0))}</td></tr>}
            {first.grossWork > 0 && <tr><th scope="row">Pay from the person still working</th><td>{money(now(first.grossWork, 0))}</td></tr>}
            {first.grossPartTime > 0 && <tr><th scope="row">Part-time work</th><td>{money(now(first.grossPartTime, 0))}</td></tr>}
            <tr><th scope="row">Taken from savings</th><td>{money(now(first.grossSavings, 0))}</td></tr>
            <tr><th scope="row">Estimated tax</th><td>{money(-now(first.tax, 0))}</td></tr>
            <tr className="is-sum"><th scope="row">Money to spend</th><td>{money(now(first.guaranteed + first.work + first.partTime + first.fromSavings, 0))}</td></tr>
            <tr><th scope="row">What you want to spend</th><td>{money(now(first.spend, 0))}</td></tr>
            {first.surplus >= 1 && <tr><th scope="row">Extra, added to savings</th><td>{money(now(first.surplus, 0))}</td></tr>}
            {first.shortfall >= 1 && <tr><th scope="row">Short by</th><td>{money(now(first.shortfall, 0))}</td></tr>}
          </tbody></table>
        </Fold>
      </div>

      {without && (
        <section className="pj-box">
          <h3>What your home adds</h3>
          <p>{without.runsOut === null
            ? <>Using {money(e.equityAmount)} from your home at {e.equityAge} leaves about <b>{money(now(p.left - without.left, last))}</b> more at the end.</>
            : <>Without the {money(e.equityAmount)} from your home, your savings would last <b>{untilText(without)}</b> instead of {untilText(p)}.</>}</p>
          <p><Link className="s-link" to="/equity-access-comparison">Compare ways to use home equity</Link></p>
        </section>
      )}

      <section className="pj-box is-warm">
        <p className="c-eyebrow">Cost Escape™</p>
        <h3>What if you spent part of each year where money goes further?</h3>
        <p>You could also retire later, save more or spend less. This is another choice to test.</p>
        <label className="pj-check no-print"><input type="checkbox" checked={compare} onChange={(ev) => setCompare(ev.target.checked)} /> Compare it with my plan</label>
        {compare && (
          <>
            <Pills name="pj-months" title="Months away each year" value={away.months} onChange={(months) => setAway({ ...away, months })} options={[[3, "3"], [4, "4"], [5, "5"], [6, "6"]]} />
            <div className="pj-grid no-print">
              <NumField id="pj-away-living" label="Living costs there each month" before={rules.sym} value={away.living} onChange={(living) => setAway({ ...away, living })} />
              <NumField id="pj-away-home" label="Home costs each month while away" before={rules.sym} value={away.home} onChange={(home) => setAway({ ...away, home })} />
              <NumField id="pj-away-fare" label="Return flights and travel insurance" before={rules.sym} value={away.fare} onChange={(fare) => setAway({ ...away, fare })} />
            </div>
            <p className="c-note">These start with example costs for Vijayawada, India. Change them for the place you have in mind, or <Link className="s-link" to="/cost-of-living-comparison">compare two cities</Link>.</p>
            {!priced ? <p className="pj-verdict">Fill in all three costs to see the difference.</p> : !worth ? (
              <p className="pj-verdict">With these costs, time away wouldn’t help much. {saving > 0 ? `It would save about ${money(saving)} a year.` : `It would cost about ${money(-saving)} more a year.`}</p>
            ) : (
              <>
                <p className="pj-verdict" role="status">
                  {gapNow < 1 ? <>You could have about <b>{money(Math.max(0, leftThen - leftNow))}</b> more left at the end.</>
                    : gapThen < 1 ? <>Your plan could be covered past age <b>{e.until}</b>, with about {money(leftThen)} left.</>
                      : <>{lastsTo(q!) > lastsTo(p) && `Your savings could last ${untilText(q!)} instead of ${untilText(p)}. `}Time away would close about <b>{Math.round((1 - gapThen / gapNow) * 100)}%</b> of the gap.</>}
                </p>
                <p>You’d spend about {money(saving)} less each year. That is your Cost Escape™ Dividend.</p>
                <Bars text={(n) => money(n)} items={[
                  { label: gapNow < 1 ? "Left at the end, your plan" : "Not covered, your plan", value: gapNow < 1 ? leftNow : gapNow, tone: "is-navy" },
                  { label: `${gapNow < 1 ? "Left at the end" : "Not covered"}, with ${away.months} months away`, value: gapNow < 1 ? leftThen : gapThen, tone: "is-sea" },
                ]} />
                <p className="c-note">In today’s money, {gapNow < 1 ? "at the end of the plan" : "added up over the whole plan"}.</p>
              </>
            )}
          </>
        )}
      </section>

      <TalkLink />
      <Fold title="What this assumes and leaves out">
        <p>This is an example for learning, not a forecast or advice. It uses the same growth, price rises and tax rate every year. Real life will vary.</p>
        <p>It leaves out yearly tax brackets, the order you take money from accounts, required withdrawals, benefits for a surviving partner, market ups and downs, inheritance and the cost of borrowing against a home.</p>
        <p>Money you don’t spend is added to your savings. {e.incomeMode === "estimate" && rules.topUp && `${rules.topUp} is a simplified estimate, and other conditions may apply. `}{e.country === "CA" && "OAS rises 10% at age 75, and the OAS recovery tax is estimated for each person. "}{e.country === "US" && "Social Security tax uses the federal income limits. State tax is not included. "}Benefit amounts and limits are from July 2026.</p>
      </Fold>
      <div className="c-tools"><PrintModal title="Cost Escape Retirement Projection Report" /></div>
    </div>
  );
}
