import { useState, FormEvent, useEffect } from "react";
import { Link } from "react-router-dom";
import useTitle from "../../../../hooks/useTitle";
import PageHero from "../../../../components/UI/PageHero";
import { PrintModal } from "../../../../components/UI/PrintModal";
import { Bars, Calc, Field, Group, showResult, Stats, TalkLink, Verdict } from "../../../../site/calc";

interface Results {
  savings: number;
  breakeven: number | string;
  equiv: string;
  longevity: string;
  /** Yearly cost of each choice, for the bars. */
  home: number;
  split: number;
}

const data = {
  title: "Simple Money Stretch",
  description:
    "See what you could save by spending part of the year somewhere less expensive, and how much longer your savings could last.",
};

export default function SimpleMoneyStretch(): JSX.Element {
  useTitle("Dollarfar | Simple Money Stretch");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [region, setRegion] = useState<"CA" | "US" | "EU">("CA");
  const [portfolio, setPortfolio] = useState<string>("");
  const [withdrawal, setWithdrawal] = useState<string>("");
  const [homeEssentials, setHomeEssentials] = useState<string>("");
  const [destEssentials, setDestEssentials] = useState<string>("");
  const [travelAnnual, setTravelAnnual] = useState<string>("");
  const [monthsAway, setMonthsAway] = useState<string>("");
  const [results, setResults] = useState<Results | null>(null);

  const fmt = (n: number): string =>
    isNaN(n) ? "—" : new Intl.NumberFormat().format(n);

  const run = (): void => {
    const p = Number(portfolio) || 0;
    const w = (Number(withdrawal) || 0) / 100;
    const h = Number(homeEssentials) || 0;
    const d = Number(destEssentials) || 0;
    const t = Number(travelAnnual) || 0;
    const m = Number(monthsAway) || 0;

    const baseAnnual = 12 * h;
    const seasonalAnnual = (12 - m) * h + m * d + t;
    const savings = baseAnnual - seasonalAnnual;

    const monthlyDiff = h - d;
    const breakeven: number | string =
      monthlyDiff > 0 ? Math.ceil(t / monthlyDiff) : "—";

    let equiv = "—";
    if (p > 0 && savings > 0) equiv = ((savings / p) * 100).toFixed(2) + "%";
    else if (p > 0 && savings <= 0) equiv = "0% (no savings)";

    let longevity = "—";
    if (p > 0 && w > 0) {
      const annualDrawBase = p * w;
      const annualDrawSeasonal = Math.max(
        annualDrawBase - Math.max(savings, 0),
        0.0001,
      );
      const yearsBase = p / annualDrawBase;
      const yearsSeasonal = p / annualDrawSeasonal;
      longevity = `${(yearsSeasonal - yearsBase).toFixed(1)} yrs`;
    }

    setResults({ savings, breakeven, equiv, longevity, home: baseAnnual, split: seasonalAnnual });
  };

  const box = (id: string, label: string, value: string, set: (v: string) => void, example: string, before?: string, after?: string) => (
    <Field id={id} label={label} before={before} after={after}>
      <input id={id} type="text" inputMode="decimal" placeholder={example} value={value} onChange={(e) => set(e.target.value.replace(/[^\d.]/g, ""))} />
    </Field>
  );

  const r = results;
  return (
    <>
      <PageHero data={data} />
      <Calc
        form={
          <form onSubmit={(e: FormEvent) => { e.preventDefault(); run(); showResult(); }}>
            <Group title="At home">
              <Field id="field-1" label="Home country">
                <select id="field-1" value={region} onChange={(e) => setRegion(e.target.value as "CA" | "US" | "EU")}>
                  <option value="CA">Canada</option>
                  <option value="US">United States</option>
                  <option value="EU">Europe</option>
                </select>
              </Field>
              {box("field-4", "What you spend each month at home", homeEssentials, setHomeEssentials, "3800", "$")}
            </Group>
            <Group title="Away">
              {box("field-7", "Months away each year", monthsAway, setMonthsAway, "3")}
              {box("field-5", "What you’d spend each month there", destEssentials, setDestEssentials, "2200", "$")}
              {box("field-6", "Travel, insurance and visas for the year", travelAnnual, setTravelAnnual, "2400", "$")}
              <p className="c-note">Not sure? <Link className="s-link" to="/budget-calculator">Plan a budget</Link> or <Link className="s-link" to="/cost-of-living-comparison">compare two cities</Link> first.</p>
            </Group>
            <Group title="Your savings" note="Optional. Add these to see how much longer they could last.">
              {box("field-2", "Investments you can draw on", portfolio, setPortfolio, "400000", "$")}
              {box("field-3", "Share you take out each year", withdrawal, setWithdrawal, "4", undefined, "%")}
            </Group>
            <button type="submit" className="s-btn s-btn-main b-wide">Show my result</button>
          </form>
        }
        result={
          !r ? (
            <Verdict title="Compare a year at home with a year split in two">Fill in the boxes and we’ll show what each would cost you.</Verdict>
          ) : (
            <>
              <Verdict good={r.savings === 0 ? undefined : r.savings > 0} title={r.savings > 0 ? <>You could keep about <strong>${fmt(r.savings)}</strong> a year</> : r.savings < 0 ? <>This plan costs about <strong>${fmt(-r.savings)}</strong> more a year</> : "Both choices cost the same"}>
                {r.savings > 0
                  ? "That is what’s left after travel, insurance and visas."
                  : r.savings < 0
                    ? "Try more months away, a less expensive place or lower travel costs."
                    : "A small change in any box will tip it one way or the other."}
              </Verdict>
              <h3 className="c-h3">What a year would cost</h3>
              <Bars items={[
                { label: "All year at home", value: r.home, tone: "is-navy" },
                { label: "Part of the year away", value: r.split, tone: "is-sea" },
              ]} />
              <Stats items={[
                ["Money you keep each year", `${r.savings >= 0 ? "+" : "−"}$${fmt(Math.abs(r.savings))}`],
                ["Months away until you come out ahead", r.breakeven],
                ["Investment return this equals", r.equiv, "on the savings you entered"],
                ["Extra years your savings could last", r.longevity === "—" ? "—" : `+${r.longevity}`, "a simple estimate, not a forecast"],
              ]} />
              <p className="c-line">These numbers leave out health care access, time away from family and how much you’d enjoy it. Think about those too.</p>
              <p className="c-line">Want more detail? <Link className="s-link" to="/money-stretch">Try the Comprehensive Money Stretch</Link> to see it year by year.</p>
              <TalkLink />
              <div className="c-tools"><PrintModal title="Simple Money Stretch Report" /></div>
            </>
          )
        }
      />
    </>
  );
}
