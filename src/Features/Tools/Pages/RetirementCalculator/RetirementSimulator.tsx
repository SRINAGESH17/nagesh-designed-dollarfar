import React, { useState, useEffect } from "react";
import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { assets } from "../../../../assets/assets";
import useTitle from "../../../../hooks/useTitle";
import PageHero from "../../../../components/UI/PageHero";
import { PrintModal } from "../../../../components/UI/PrintModal";
import { Bars, Calc, Field, Fold, Group, Stats, TalkLink, Verdict } from "../../../../site/calc";

const data = {
  title: "60-Second Retirement Simulator",
  description:
    "Enter your numbers to see how your savings could grow, and how long they could last.",
  image: assets.retirementSimulator,
};

// Types (unchanged)
interface RetirementParams {
  currentAge: number;
  annualIncome: number;
  inflationRate: number;
  currentSavings: number;
  annualSavings: number;
  savingsIncreaseRate: number;
  investmentReturn: number;
  retirementAge: number;
  lifeExpectancy: number;
  incomeReplacementRate: number;
  annualPension: number;
  pensionIncreaseRate: number;
}

interface YearlyResult {
  age: number;
  salary: number;
  beginningBalance: number;
  interest: number;
  savings: number;
  desiredIncome: number;
  pension: number;
  withdrawal: number;
  endingBalance: number;
}

// Format currency
const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

// Calculation function
const calculateRetirementPlan = (params: RetirementParams): YearlyResult[] => {
  const {
    currentAge,
    annualIncome,
    inflationRate,
    currentSavings,
    annualSavings,
    savingsIncreaseRate,
    investmentReturn,
    retirementAge,
    lifeExpectancy,
    incomeReplacementRate,
    annualPension,
    pensionIncreaseRate,
  } = params;

  const yearsToRetirement = retirementAge - currentAge;
  const totalYears = lifeExpectancy - currentAge + 1;

  const results: YearlyResult[] = [];

  let currentSalary = annualIncome;
  let prevBalance = currentSavings;
  let pensionAmount = annualPension;

  const finalSalary =
    annualIncome * Math.pow(1 + inflationRate, yearsToRetirement);
  const desiredRetirementIncome = finalSalary * incomeReplacementRate;

  for (let year = 0; year < totalYears; year++) {
    const age = currentAge + year;
    const isWorking = age < retirementAge;

    const interest = prevBalance * investmentReturn;

    let savingsAmount = 0;
    let currentDesiredIncome = 0;
    let withdrawal = 0;
    pensionAmount = 0;

    if (isWorking) {
      savingsAmount = annualSavings * Math.pow(1 + savingsIncreaseRate, year);
    } else {
      const yearsInRetirement = age - retirementAge;
      pensionAmount =
        annualPension * Math.pow(1 + pensionIncreaseRate, yearsInRetirement);
      currentDesiredIncome =
        desiredRetirementIncome *
        Math.pow(1 + inflationRate, yearsInRetirement);
      withdrawal = Math.max(0, currentDesiredIncome - pensionAmount);
    }

    const balance =
      prevBalance + interest + (isWorking ? savingsAmount : -withdrawal);

    results.push({
      age,
      salary: Math.round(isWorking ? currentSalary : 0),
      beginningBalance: Math.round(prevBalance),
      interest: Math.round(interest),
      savings: Math.round(savingsAmount),
      desiredIncome: Math.round(currentDesiredIncome),
      pension: Math.round(pensionAmount),
      withdrawal: Math.round(withdrawal),
      endingBalance: Math.round(balance),
    });

    prevBalance = balance;

    if (age + 1 < retirementAge) {
      currentSalary = currentSalary * (1 + inflationRate);
    }
  }

  return results;
};

// Helper function to format numbers with commas
const formatNumberWithCommas = (value: string): string => {
  return value.replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Helper function to remove commas from numbers
const removeCommas = (value: string): number => {
  return parseFloat(value.replace(/,/g, ""));
};

// Main component
const RetirementSimulator: React.FC = () => {
  useTitle("Dollarfar | Retirement Simulator");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Default parameters
  const defaultParams: RetirementParams = {
    currentAge: 40,
    annualIncome: 50000,
    inflationRate: 0.03,
    currentSavings: 60000,
    annualSavings: 16000,
    savingsIncreaseRate: 0,
    investmentReturn: 0.0625,
    retirementAge: 65,
    lifeExpectancy: 85,
    incomeReplacementRate: 0.75,
    annualPension: 0,
    pensionIncreaseRate: 0,
  };

  const [params, setParams] = useState<RetirementParams>(defaultParams);
  const [displayValues, setDisplayValues] = useState({
    currentAge: "40",
    annualIncome: "50,000",
    inflationRate: "3.00",
    currentSavings: "60,000",
    annualSavings: "16,000",
    savingsIncreaseRate: "0.00",
    investmentReturn: "6.25",
    retirementAge: "65",
    lifeExpectancy: "85",
    incomeReplacementRate: "75.00",
    annualPension: "0",
    pensionIncreaseRate: "0.00",
  });
  const [results, setResults] = useState<YearlyResult[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);

  // Calculate results when params change
  useEffect(() => {
    const calculatedResults = calculateRetirementPlan(params);
    setResults(calculatedResults);
    setIsCalculated(true);
  }, [params]);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (
      name === "annualIncome" ||
      name === "currentSavings" ||
      name === "annualSavings" ||
      name === "annualPension"
    ) {
      const formattedValue = formatNumberWithCommas(value);
      setDisplayValues((prev) => ({
        ...prev,
        [name]: formattedValue,
      }));

      setParams((prev) => ({
        ...prev,
        [name]: removeCommas(value),
      }));
    } else if (
      name.includes("Rate") ||
      name.includes("Return") ||
      name.includes("Replacement")
    ) {
      setDisplayValues((prev) => ({
        ...prev,
        [name]: value,
      }));

      setParams((prev) => ({
        ...prev,
        [name]: parseFloat(value) / 100,
      }));
    } else {
      setDisplayValues((prev) => ({
        ...prev,
        [name]: value,
      }));

      setParams((prev) => ({
        ...prev,
        [name]: parseFloat(value),
      }));
    }
  };

  // Prevent mouse wheel from changing input values
  const handleWheel = (e: React.WheelEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement;
    target.blur();
  };

  // Get retirement summary (updated with +1 for retirement duration)
  const getRetirementSummary = () => {
    const retirementYear = results.findIndex(
      (item) => item.age === params.retirementAge,
    );
    if (retirementYear === -1) return null;

    const retirementDuration = params.lifeExpectancy - params.retirementAge + 1;

    const finalSalary =
      params.annualIncome *
      Math.pow(
        1 + params.inflationRate,
        params.retirementAge - params.currentAge,
      );
    const desiredRetirementIncome = finalSalary * params.incomeReplacementRate;

    let pvRetirementNeeds = 0;
    for (let year = 0; year < retirementDuration; year++) {
      const annualExpense =
        desiredRetirementIncome * Math.pow(1 + params.inflationRate, year);
      const pv =
        annualExpense / Math.pow(1 + params.investmentReturn, year + 1);
      pvRetirementNeeds += pv;
    }

    let pvPensionIncome = 0;
    for (let year = 0; year < retirementDuration; year++) {
      const annualPension =
        params.annualPension * Math.pow(1 + params.pensionIncreaseRate, year);
      const pv =
        annualPension / Math.pow(1 + params.investmentReturn, year + 1);
      pvPensionIncome += pv;
    }

    const nestEggRequired = Math.max(0, pvRetirementNeeds - pvPensionIncome);

    const yearsToRetirement = params.retirementAge - params.currentAge;

    const futureValueOfCurrentSavings =
      params.currentSavings *
      Math.pow(1 + params.investmentReturn, yearsToRetirement);

    let futureValueOfExistingContributions = 0;
    for (let year = 0; year < yearsToRetirement; year++) {
      const annualContribution =
        params.annualSavings * Math.pow(1 + params.savingsIncreaseRate, year);
      futureValueOfExistingContributions +=
        annualContribution *
        Math.pow(1 + params.investmentReturn, yearsToRetirement - year - 1);
    }

    const totalProjectedSavings =
      futureValueOfCurrentSavings + futureValueOfExistingContributions;

    const additionalSavingsNeeded = Math.max(
      0,
      nestEggRequired - totalProjectedSavings,
    );

    let yearlySavingsNeeded = 0;
    if (additionalSavingsNeeded > 0 && yearsToRetirement > 0) {
      const r = params.investmentReturn;
      const n = yearsToRetirement;
      yearlySavingsNeeded =
        additionalSavingsNeeded * (r / (Math.pow(1 + r, n) - 1));
    }

    const monthlySavingsNeeded = yearlySavingsNeeded / 12;

    return {
      retirementAge: params.retirementAge,
      savingsAtRetirement: results[retirementYear].beginningBalance,
      annualRetirementIncome: Math.round(desiredRetirementIncome),
      yearsOfRetirement: retirementDuration,
      nestEggRequired: Math.round(nestEggRequired),
      monthlySavingsNeeded: Math.round(monthlySavingsNeeded),
      yearlySavingsNeeded: Math.round(yearlySavingsNeeded),
      isOnTrack: totalProjectedSavings >= nestEggRequired,
      totalProjectedSavings: Math.round(totalProjectedSavings),
      additionalSavingsNeeded: Math.round(additionalSavingsNeeded),
    };
  };

  const retirementSummary = getRetirementSummary();


  // Updated help content for retirement planning fields
  const helpContent = {
    currentAge: {
      title: "Current Age",
      content:
        "Your current age in years. This is the starting point for your retirement planning timeline.",
    },
    annualIncome: {
      title: "Current Yearly Income",
      content:
        "Your current annual gross income before taxes. This forms the basis for calculating your retirement savings needs and income replacement.",
    },
    currentSavings: {
      title: "Current Retirement Savings",
      content:
        "Total saved so far across all accounts — RRSP, TFSA, 401(k), IRA, brokerage, cash, or home equity. Fact: Near-retirees in both Canada and the U.S. typically hold $400 000–$500 000 in retirement assets across all sources.",
    },
    annualSavings: {
      title: "Yearly Savings Amount",
      content:
        "How much you add to retirement savings each year, including employer contributions. Fact: Most planners recommend saving 10 – 15 % of income annually to maintain your lifestyle in retirement.",
    },
    savingsIncreaseRate: {
      title: "Yearly Savings Increase",
      content:
        "The expected annual percentage increase in your retirement contributions. This accounts for raises, bonuses, or planned increases in savings rate.",
    },
    investmentReturn: {
      title: "Expected Yearly Investment Growth",
      content:
        "The average annual return you expect from your investments. Historical stock market returns are typically 7-10%, but conservative estimates around 6-7% are often used for planning.",
    },
    retirementAge: {
      title: "Planned Retirement Age",
      content:
        "Enter the age you expect to retire and begin drawing income. Fact: Across North America, the average retirement age is around 64, though personal goals and health often shift that timeline.",
    },
    lifeExpectancy: {
      title: "Life Expectancy",
      content:
        "Years you expect to live — plan conservatively. Fact: At 65, the average North American can expect about 22 more years of life; planning to age 90 or beyond provides a safety margin.",
    },
    inflationRate: {
      title: "Yearly Inflation and Raise Rate",
      content:
        "Expected long-term inflation rate — plan with a cushion. Fact: Central banks target ≈ 2 %, but using 3 % as a baseline builds protection against rising living costs and underestimation risk.",
    },
    incomeReplacementRate: {
      title: "Required Yearly Retirement Income",
      content:
        "Percent of final income you'll need each year in retirement (typically 70 – 80 %). Fact: Retirees usually spend about three-quarters of pre-retirement income, with higher travel costs early and rising healthcare needs later.",
    },
    annualPension: {
      title: "Yearly Pension at Retirement",
      content:
        "Estimated annual pension or government benefits (CPP, OAS, Social Security, or employer pensions). Fact: Public pensions usually replace only 25 – 40 % of income, so personal and workplace savings remain key.",
    },
    pensionIncreaseRate: {
      title: "Yearly Pension Increase",
      content:
        "Average yearly increase in pension payments — usually around 2 – 3 %. Fact: CPP, OAS, and U.S. Social Security adjust annually for inflation, averaging about 2.5 % over time.",
    },
  };

  const box = (name: keyof typeof displayValues, label: string, before?: string, after?: string) => (
    <Field id={`f-${name}`} label={label} help={helpContent[name].content} before={before} after={after}>
      <input id={`f-${name}`} name={name} type="text" inputMode="decimal" value={displayValues[name]} onChange={handleInputChange} onWheel={handleWheel} />
    </Field>
  );

  const complete = Object.values(params).every((v) => Number.isFinite(v)) && params.retirementAge > params.currentAge && params.lifeExpectancy > params.retirementAge;
  const firstYear = results.find((r) => r.age === params.retirementAge);
  const emptyAge = results.find((r) => r.endingBalance <= 0)?.age;
  const lasts = emptyAge === undefined || emptyAge > params.lifeExpectancy;
  const s = retirementSummary;
  const ticks = results.map((r) => r.age).filter((a, i, all) => a % 10 === 0 || i === 0 || i === all.length - 1);
  const compact = (n: number) => (Math.abs(n) >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : `$${Math.round(n / 1000)}K`);

  return (
    <>
      <PageHero data={data} />
      <Calc
        form={
          <>
            <Group title="About you">
              {box("currentAge", "Your age today")}
              {box("retirementAge", "Age you plan to retire")}
              {box("lifeExpectancy", "Plan until age")}
            </Group>
            <Group title="Your money">
              {box("annualIncome", "Yearly income before tax", "$")}
              {box("currentSavings", "Retirement savings today", "$")}
              {box("annualSavings", "Amount you add each year", "$")}
            </Group>
            <Group title="Life after work">
              {box("incomeReplacementRate", "Income you’ll need, as a share of your final salary", undefined, "%")}
              {box("annualPension", "Yearly pension at retirement", "$")}
            </Group>
            <Fold title="Growth and inflation" side="Filled in for you">
              <div className="c-fields">
                {box("investmentReturn", "Yearly investment growth", undefined, "%")}
                {box("inflationRate", "Yearly inflation and raises", undefined, "%")}
                {box("savingsIncreaseRate", "Yearly rise in what you add", undefined, "%")}
                {box("pensionIncreaseRate", "Yearly rise in your pension", undefined, "%")}
              </div>
            </Fold>
          </>
        }
        result={
          !isCalculated || !s || !complete ? (
            <Verdict title="Fill in every box to see your answer">Your retirement age must be higher than your age today, and lower than the age you plan until.</Verdict>
          ) : (
            <>
              <Verdict good={lasts} title={lasts ? <>Your savings last past age <strong>{params.lifeExpectancy}</strong></> : <>Your savings run out at age <strong>{emptyAge}</strong></>}>
                {lasts
                  ? "On these assumptions there is still money left at the age you plan until. Lower growth or higher inflation would change this."
                  : emptyAge === params.lifeExpectancy
                    ? "That is the last year of your plan. A little more saving or a later start could close the gap."
                    : `That is ${params.lifeExpectancy - emptyAge!} ${params.lifeExpectancy - emptyAge! === 1 ? "year" : "years"} before the age you plan until. A later start, more saving or lower costs would change this.`}
              </Verdict>

              <div className="c-chart" role="img" aria-label={`Chart of your savings from age ${params.currentAge} to ${params.lifeExpectancy}. They are ${formatCurrency(s.savingsAtRetirement)} when you retire at ${params.retirementAge}${lasts ? "." : `, and reach zero at ${emptyAge}.`}`}>
                <p className="c-cap">Your savings at each age</p>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={results.map((r) => ({ age: r.age, savings: Math.max(0, r.endingBalance) }))} margin={{ top: 28, right: 12, left: 0, bottom: 0 }}>
                    <CartesianGrid vertical={false} stroke="#dfe8ec" />
                    <XAxis dataKey="age" type="number" domain={["dataMin", "dataMax"]} ticks={ticks} interval="preserveStartEnd" tick={{ fill: "#4d5f6f", fontSize: 15 }} tickLine={false} axisLine={{ stroke: "#8fa3b3" }} />
                    <YAxis tickFormatter={compact} width={62} tick={{ fill: "#4d5f6f", fontSize: 15 }} tickLine={false} axisLine={false} />
                    <Tooltip formatter={(v: number) => [formatCurrency(v), "Savings"]} labelFormatter={(a) => `Age ${a}`} />
                    <Area type="monotone" dataKey="savings" stroke="#0f6f7c" strokeWidth={3} fill="#cfe6ea" isAnimationActive={false} />
                    <ReferenceLine x={params.retirementAge} stroke="#12304a" strokeDasharray="4 4" label={{ value: `Retire at ${params.retirementAge}`, position: "top", fill: "#12304a", fontSize: 15, fontWeight: 600 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <h3 className="c-h3">What you’ll have and what you’ll need</h3>
              <Bars items={[
                { label: `Savings you could have at ${params.retirementAge}`, value: s.totalProjectedSavings, tone: "is-sea" },
                { label: "Savings needed for retirement", value: s.nestEggRequired, tone: "is-navy" },
              ]} />
              <p className="c-line">
                {s.isOnTrack
                  ? <>You’d be above your target by <strong>{formatCurrency(s.totalProjectedSavings - s.nestEggRequired)}</strong>.</>
                  : <>You’d be short by <strong>{formatCurrency(s.nestEggRequired - s.totalProjectedSavings)}</strong>. Saving an extra <strong>{formatCurrency(s.monthlySavingsNeeded)}</strong> a month, or {formatCurrency(s.yearlySavingsNeeded)} a year, would close the gap.</>}
              </p>

              <Stats items={[
                ["Income you’d need each year", formatCurrency(s.annualRetirementIncome), "in your first year of retirement"],
                ["Years your money lasts", String(results.filter((r) => r.endingBalance > 0 && r.age >= params.retirementAge).length), `of the ${s.yearsOfRetirement} you’re planning for`],
                ["Covered by your pension", `${(((firstYear?.pension || 0) / (firstYear?.desiredIncome || 1)) * 100).toFixed(0)}%`, "of that first-year income"],
                ["Taken from savings", `${(((firstYear?.withdrawal || 0) / (firstYear?.endingBalance || 1)) * 100).toFixed(1)}%`, "in year one. 3–4% is a common guide"],
              ]} />
              <TalkLink />
              <div className="c-tools"><PrintModal title="Retirement Simulator Report" /></div>
            </>
          )
        }
      />
      {isCalculated && complete && (
        <div className="c-under">
          <Fold title="See every year" side={`${results.length} years`}>
            <div className="c-scroll" tabIndex={0} role="region" aria-label="Year-by-year table, scroll sideways to see more">
              <table>
                <thead><tr>{["Age", "Salary", "Start of year", "Growth", "You add", "Income needed", "Pension", "End of year"].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {results.map((y) => (
                    <tr key={y.age} className={y.age === params.retirementAge ? "is-mark" : undefined}>
                      <th scope="row">{y.age}{y.age === params.retirementAge && <small> retire</small>}</th>
                      {[y.salary, y.beginningBalance, y.interest, y.savings, y.desiredIncome, y.pension, y.endingBalance].map((v, i) => (
                        <td key={i} className={i === 6 && v < 0 ? "is-low" : undefined}>{formatCurrency(v)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Fold>
        </div>
      )}
    </>
  );
};
export default RetirementSimulator;
