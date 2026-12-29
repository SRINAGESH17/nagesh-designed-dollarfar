import { useAppSelector } from "../../../../redux/hooks";
import { Bars, TalkLink, Verdict } from "../../../../site/calc";
import { numberWithCommas } from "../../../../utils/numberWithCommas";

export default function BudgetCalulcationCard() {
  const {
    income: { totalMonthlyIncome, totalAnnualIncome },

    housing: { totalAnnualHousingExpenses, totalMonthlyHousingExpenses },

    transport: { totalAnnualTransportExpenses, totalMonthlyTransportExpenses },
    education: {
      totalAnnualEducationalExpenses,
      totalMonthlyEducationalExpenses,
    },
    other: { totalAnnualOtherExpenses, totalMonthlyOtherExpenses },
    loans: { totalAnnualLoansExpenses, totalMonthlyLoansExpenses },
    savings: { totalAnnualSavingsExpenses, totalMonthlySavingsExpenses },

    totalAnnualExpenses,
    totalMonthlyExpenses,
    totalAnnualCashFlow,
    totalMonthlyCashFlow,
  } = useAppSelector((state) => state.budgetCalculator);

  const left = Number(totalMonthlyCashFlow.toFixed(2));
  const leftYear = Number(totalAnnualCashFlow.toFixed(2));
  const costs: [string, number, number][] = [
    ["Housing", totalMonthlyHousingExpenses, totalAnnualHousingExpenses],
    ["Transport", totalMonthlyTransportExpenses, totalAnnualTransportExpenses],
    ["Education", totalMonthlyEducationalExpenses, totalAnnualEducationalExpenses],
    ["Other", totalMonthlyOtherExpenses, totalAnnualOtherExpenses],
    ["Loans", totalMonthlyLoansExpenses, totalAnnualLoansExpenses],
    ["Savings", totalMonthlySavingsExpenses, totalAnnualSavingsExpenses],
  ];
  const used = costs.filter((c) => c[2]);
  const show = (n: number) => `$${numberWithCommas(n)}`;

  if (!totalAnnualIncome && !totalAnnualExpenses) {
    return <Verdict title="What’s left each month appears here">It updates as you type. Rough figures are fine, and you can skip anything that doesn’t apply.</Verdict>;
  }

  return (
    <>
      <Verdict
        good={leftYear === 0 ? undefined : leftYear > 0}
        title={leftYear > 0 ? <>You have about <strong>{show(left)}</strong> left each month</> : leftYear < 0 ? <>You’re short about <strong>{show(Math.abs(left))}</strong> each month</> : "Your income matches your costs"}
      >
        {leftYear > 0 ? `That is ${show(leftYear)} a year to save, invest or enjoy.` : leftYear < 0 ? `That is ${show(Math.abs(leftYear))} a year that has to come from savings or debt.` : "There is nothing spare for a surprise bill yet."}
      </Verdict>
      <Bars items={[{ label: "Comes in each month", value: totalMonthlyIncome, tone: "is-sea" }, { label: "Goes out each month", value: totalMonthlyExpenses, tone: "is-sun" }]} />
      {used.length > 1 && <><h3 className="c-h3">Where it goes each month</h3><Bars items={used.map(([label, value]) => ({ label, value, tone: "is-sun" }))} /></>}
      <div className="c-scroll" tabIndex={0} role="region" aria-label="Budget table">
        <table>
          <thead><tr><td /><th scope="col">Monthly</th><th scope="col">Yearly</th></tr></thead>
          <tbody>
            <tr><th scope="row">Income</th><td>{show(totalMonthlyIncome)}</td><td>{show(totalAnnualIncome)}</td></tr>
            {costs.map(([l, m, y]) => <tr key={l}><th scope="row">{l}</th><td>{show(m)}</td><td>{show(y)}</td></tr>)}
            <tr className="is-sum"><th scope="row">All costs</th><td>{show(totalMonthlyExpenses)}</td><td>{show(totalAnnualExpenses)}</td></tr>
            <tr className="is-sum"><th scope="row">{leftYear < 0 ? "Short by" : "Left over"}</th><td>{show(Math.abs(left))}</td><td>{show(Math.abs(leftYear))}</td></tr>
          </tbody>
        </table>
      </div>
      <TalkLink />
    </>
  );
}
