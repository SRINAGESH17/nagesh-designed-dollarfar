import { FormEvent, useEffect, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "react-toastify";
import { assets } from "../../../../assets/assets";
import useTitle from "../../../../hooks/useTitle";
import PageHero from "../../../../components/UI/PageHero";
import { PrintModal } from "../../../../components/UI/PrintModal";
import { Calc, Field, Group, showResult, TalkLink, Verdict } from "../../../../site/calc";

const data = {
  title: "Home-Equity Access Tool",
  description:
    "Compare a home equity line of credit (HELOC) with a reverse mortgage: interest, debt and the equity you would have left.",
  image: assets.equityAccess,
};

type Inputs = {
  homeVal: string;
  growth: string;
  draw: string;
  rate: string;
  fee: string;
  yrs: string;
  exist: string;
};

type Results = {
  h_a: number;
  h_t: number;
  h_end: number;
  h_fv: number;
  h_eq: number;
  h_pct: number;
  h_total: number;
  r_a: number;
  r_t: number;
  r_end: number;
  r_fv: number;
  r_eq: number;
  r_pct: number;
  r_total: number;
  helocEqArr: number[];
  rmEqArr: number[];
};

const format = (n: number): string =>
  Number.isNaN(n) ? "—" : new Intl.NumberFormat().format(Math.round(n));

export default function EquityAccessComparison(): JSX.Element {
  useTitle("Dollarfar | Equity Access Calculator");
  const [showResults, setShowResults] = useState<boolean>(false);

  const [inputs, setInputs] = useState<Inputs>({
    homeVal: "",
    growth: "3",
    draw: "",
    rate: "",
    fee: "",
    yrs: "",
    exist: "",
  });

  const [results, setResults] = useState<Results | null>(null);


  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { id, value } = e.target;
    setInputs((prev) => ({ ...prev, [id]: value.replace(/[^\d.-]/g, "") }));
  };

  const calculate = (): void => {
    const HV = Number(inputs.homeVal) || 0;
    const g = (Number(inputs.growth) || 0) / 100;
    const D = Number(inputs.draw) || 0;
    const r = (Number(inputs.rate) || 0) / 100;
    const F = Number(inputs.fee) || 0;
    const Y = Number(inputs.yrs) || 0;
    const E0 = Number(inputs.exist) || 0;

    if (HV <= 0 || D <= 0 || r <= 0 || Y <= 0) {
      toast.error("Enter all the required inputs.");
      return;
    }

    const N = Y * 12;
    const rm = r / 12;

    const fv = HV * (1 + g) ** Y;

    // HELOC
    const helocEnd = E0 + F + D * N;
    const helocInterest = rm * (N * (E0 + F) + (D * (N * (N + 1))) / 2);
    const helocTotal = helocInterest + helocEnd;
    const helocEq = fv - helocEnd;
    const helocPct = (helocEnd / fv) * 100;

    // Reverse Mortgage
    let bal = E0 + F;
    let ri = 0;

    for (let m = 1; m <= N; m++) {
      const base = bal + D;
      const im = base * rm;
      ri += im;
      bal = base + im;
    }

    const rmEnd = bal;
    const rmEq = fv - rmEnd;
    const rmPct = (rmEnd / fv) * 100;

    // Equity arrays (yearly)
    const helocEqArr: number[] = [];
    const rmEqArr: number[] = [];

    for (let y = 0; y <= Y; y++) {
      const fvY = HV * (1 + g) ** y;
      const helocDebtY = E0 + F + D * y * 12;

      let b = E0 + F;
      for (let m = 1; m <= y * 12; m++) {
        const base = b + D;
        b = base + base * rm;
      }

      helocEqArr.push(fvY - helocDebtY);
      rmEqArr.push(fvY - b);
    }

    const nextResults: Results = {
      h_a: helocInterest / Y,
      h_t: helocInterest,
      h_end: helocEnd,
      h_fv: fv,
      h_eq: helocEq,
      h_pct: helocPct,
      h_total: helocTotal,
      r_a: ri / Y,
      r_t: ri,
      r_end: rmEnd,
      r_fv: fv,
      r_eq: rmEq,
      r_pct: rmPct,
      r_total: rmEnd,
      helocEqArr,
      rmEqArr,
    };

    setResults(nextResults);
    setShowResults(true);

  };

  const box = (id: keyof Inputs, label: string, example: string, before?: string, after?: string) => (
    <Field id={id} label={label} before={before} after={after}>
      <input id={id} type="text" inputMode="decimal" placeholder={example} value={inputs[id]} onChange={handleChange} />
    </Field>
  );

  const r = showResults ? results : null;
  const years = r ? r.helocEqArr.length - 1 : 0;
  const gap = r ? r.h_eq - r.r_eq : 0;
  const compact = (n: number) => (Math.abs(n) >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : `$${Math.round(n / 1000)}K`);
  const rows: [string, string, string][] = r ? [
    ["Home value at the end", format(r.h_fv), format(r.r_fv)],
    ["Home equity you’d have left", format(r.h_eq), format(r.r_eq)],
    ["Share of the home’s value owed", `${format(r.h_pct)}%`, `${format(r.r_pct)}%`],
    ["Debt at the end", format(r.h_end), format(r.r_end)],
    ["Average interest each year", format(r.h_a), format(r.r_a)],
    ["Total interest", format(r.h_t), format(r.r_t)],
    ["Total cost over the period", format(r.h_total), format(r.r_total)],
  ] : [];

  return (
    <>
      <PageHero data={data} />
      <Calc
        form={
          <form onSubmit={(e: FormEvent) => { e.preventDefault(); calculate(); showResult(); }}>
            <Group title="Your home">
              {box("homeVal", "What it could sell for today", "800000", "$")}
              {box("growth", "How much its value grows each year", "3", undefined, "%")}
              {box("exist", "Mortgage you still owe (optional)", "0", "$")}
            </Group>
            <Group title="The money you’d take">
              {box("draw", "Amount each month", "1000", "$")}
              {box("yrs", "For how many years (1 to 20)", "10")}
              {box("rate", "Yearly interest rate", "6", undefined, "%")}
              {box("fee", "Set-up fee", "1500", "$")}
            </Group>
            <button type="submit" className="s-btn s-btn-main b-wide">Show my result</button>
          </form>
        }
        result={
          !r ? (
            <>
              <Verdict title="Two ways to use your home’s value">Fill in the boxes to see them side by side.</Verdict>
              <dl className="c-terms">
                <div><dt>Home equity line of credit (HELOC)</dt><dd>You borrow as you need it and pay the interest every month.</dd></div>
                <div><dt>Reverse mortgage</dt><dd>You make no regular payments. The interest is added to what you owe.</dd></div>
              </dl>
            </>
          ) : (
            <>
              <Verdict title={<>After {years} {years === 1 ? "year" : "years"}, the {gap >= 0 ? "HELOC" : "reverse mortgage"} leaves you about <strong>${format(Math.abs(gap))}</strong> more in your home</>}>
                {gap >= 0 && `With the HELOC you’d also need to pay about $${format(r.h_a / 12)} in interest each month on average, from your own income.`}
              </Verdict>
              <div className="c-chart" role="img" aria-label={`Chart of home equity over ${years} years. It ends at $${format(r.h_eq)} with the HELOC and $${format(r.r_eq)} with the reverse mortgage.`}>
                <p className="c-cap">Home equity you’d have left <span className="c-key is-sea">HELOC</span> <span className="c-key is-sun">Reverse mortgage</span></p>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={r.helocEqArr.map((h, i) => ({ year: i, heloc: h, rm: r.rmEqArr[i] }))} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
                    <CartesianGrid vertical={false} stroke="#dfe8ec" />
                    <XAxis dataKey="year" tickFormatter={(y) => (y ? `Year ${y}` : "Today")} minTickGap={40} tick={{ fill: "#4d5f6f", fontSize: 15 }} tickLine={false} axisLine={{ stroke: "#8fa3b3" }} />
                    <YAxis tickFormatter={compact} width={62} domain={["auto", "auto"]} tick={{ fill: "#4d5f6f", fontSize: 15 }} tickLine={false} axisLine={false} />
                    <Tooltip formatter={(v: number, n: string) => [`$${format(v)}`, n]} labelFormatter={(y) => (y ? `Year ${y}` : "Today")} />
                    <Line type="monotone" dataKey="heloc" name="HELOC" stroke="#0f6f7c" strokeWidth={3} dot={false} isAnimationActive={false} />
                    <Line type="monotone" dataKey="rm" name="Reverse mortgage" stroke="#d9711c" strokeWidth={3} strokeDasharray="7 5" dot={false} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="c-scroll" tabIndex={0} role="region" aria-label="Side-by-side table">
                <table>
                  <thead><tr><td /><th scope="col">HELOC<small>You pay interest monthly</small></th><th scope="col">Reverse mortgage<small>No regular payments</small></th></tr></thead>
                  <tbody>{rows.map(([l, a, b]) => <tr key={l}><th scope="row">{l}</th><td>{a.endsWith("%") ? a : `$${a}`}</td><td>{b.endsWith("%") ? b : `$${b}`}</td></tr>)}</tbody>
                </table>
              </div>
              <p className="c-line">This is a teaching model. It leaves out tax and inflation, and lenders’ terms differ.</p>
              <TalkLink />
              <div className="c-tools"><PrintModal title="Equity Access Comparison Calculator Report" /></div>
            </>
          )
        }
      />
    </>
  );
}
