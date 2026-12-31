import { ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useTitle from "../../../../hooks/useTitle";
import PageHero from "../../../../components/UI/PageHero";
import Slider from "../../../../site/Slider";
import { Field, Fold } from "../../../../site/calc";
import { beginAge, Country, Entries, incomeSummary, newPerson, oasFactor, OAS_FULL, Person, RULES, START, startFactor, suggestedSpend } from "../../../../site/projection";
import ProjectionResult from "./ProjectionResult";

const data = {
  title: "Cost Escape Retirement Projection Tool",
  description: "See how your government benefits, pensions and savings could cover your cost of living, year by year.",
};
const STEPS = [["You", "Age and household"], ["Your money", "Savings and income"], ["Your life", "Spending and plans"], ["Your results", "Year by year"]];
const BUDGET: [string, number][] = [["Housing", 24], ["Utilities, phone and internet", 8], ["Groceries", 18], ["Dining and entertainment", 10], ["Transportation", 10], ["Health and insurance", 9], ["Travel", 12], ["Family, gifts and other", 9]];

type Errors = Partial<Record<string, string>>;
/** What needs fixing on each step before moving on. */
function check(e: Entries, step: number): Errors {
  const planning = e.status === "planning";
  const x: Errors = {};
  const range = (key: string, n: number, min: number, max: number, what: string) => { if (!(n >= min && n <= max)) x[key] = `Enter ${what} from ${min.toLocaleString("en-CA")} to ${max.toLocaleString("en-CA")}.`; };
  const cash = (...keys: (keyof Entries)[]) => keys.forEach((k) => { if (!((e[k] as number) >= 0)) x[k] = "Enter an amount, or 0."; });
  if (step === 0) {
    range("age", e.age, 40, 85, "an age");
    if (e.household === "couple") range("partnerAge", e.partnerAge, 40, 85, "an age");
    if (planning && !(e.retireAge > e.age && e.retireAge <= 90)) x.retireAge = "Enter an age after your age today, up to 90. If you’ve retired, choose “Already retired”.";
    if (planning && e.household === "couple" && e.later) {
      const first = e.laterWho === "you" ? e.retireAge : e.partnerAge + e.retireAge - e.age;
      if (!(e.laterAge > first && e.laterAge <= 95)) x.laterAge = `Enter an age after ${first || "retirement"}.`;
      cash("laterIncome", "laterAdds");
    }
  }
  if (step === 1) {
    cash("savings");
    if (e.savingsSplit) cash("registered", "taxFree", "otherSavings");
    if (planning) { cash("adds"); if (e.addsSplit) cash("addsRegistered", "addsTaxFree", "addsEmployer"); }
    if (e.incomeMode === "known") {
      cash("knownRising", "knownLevel");
      if (planning) range("knownAge", e.knownAge, e.age, 95, "an age");
    } else (["you", "partner"] as const).slice(0, e.household === "couple" ? 2 : 1).forEach((who) => {
      (["benefit", "other", ...(e.country === "CA" ? ["oas" as const] : [])] as const).forEach((k) => { if (!(e[who][k] >= 0)) x[who + k] = "Enter an amount, or 0."; });
      if (e.country === "CA" && planning) range(who + "oasYears", e[who].oasYears, 0, 60, "years");
    });
    range("growthBefore", e.growthBefore, 0, 15, "a rate");
    range("growthAfter", e.growthAfter, 0, 15, "a rate");
    range("inflation", e.inflation, 0, 10, "a rate");
  }
  if (step === 2) {
    if (!(e.spend > 0)) x.spend = "Enter what you expect to spend each month.";
    cash("spendNow", "endingCost");
    if (e.endingCost > 0) { if (!(e.endingAge > beginAge(e))) x.endingAge = `Enter an age after ${beginAge(e)}.`; }
    if (e.homeEquity) { cash("equityAmount"); range("equityAge", e.equityAge, 40, 110, "an age"); }
    if (e.partTime) { cash("partTimeIncome"); range("partTimeYears", e.partTimeYears, 1, 40, "years"); }
    if (!(e.until > beginAge(e) && e.until <= 110)) x.until = `Enter an age from ${beginAge(e) + 1} to 110.`;
  }
  return x;
}

/** A number box. Adds commas when you leave it. */
function Num({ id, value, onChange, error, decimal }: { id: string; value: number; onChange: (n: number) => void; error?: string; decimal?: boolean }) {
  const [typing, setTyping] = useState<string | null>(null);
  return (
    <input
      id={id} type="text" inputMode={decimal ? "decimal" : "numeric"} autoComplete="off"
      value={typing ?? (Number.isFinite(value) ? value.toLocaleString("en-CA") : "")}
      aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined}
      onBlur={() => setTyping(null)}
      onChange={(ev) => {
        // Keep what was typed until they leave, so the cursor stays put.
        setTyping(ev.target.value);
        const t = ev.target.value.replace(decimal ? /[^\d.]/g : /\D/g, "");
        onChange(t === "" ? NaN : Number(t));
      }}
    />
  );
}

export function Pills<T extends string | number>({ name, title, value, options, onChange }: { name: string; title: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <fieldset className="pj-pills">
      <legend>{title}</legend>
      {options.map(([v, label]) => (
        <label key={String(v)}><input type="radio" name={name} checked={value === v} onChange={() => onChange(v)} /><span>{label}</span></label>
      ))}
    </fieldset>
  );
}

export const NumField = ({ id, label, value, onChange, error, before, after, note, decimal }: { id: string; label: ReactNode; value: number; onChange: (n: number) => void; error?: string; before?: string; after?: string; note?: ReactNode; decimal?: boolean }) => (
  <div className="pj-field">
    <Field id={id} label={label} before={before} after={after}><Num id={id} value={value} onChange={onChange} error={error} decimal={decimal} /></Field>
    {error && <p className="s-error" id={`${id}-error`}>{error}</p>}
    {note && <p className="c-note">{note}</p>}
  </div>
);

const yesNo: ["no" | "yes", string][] = [["no", "No"], ["yes", "Yes"]];

/** The retirement projection from RetireHow, in DollarFar's calculator design. The sums are in site/projection.ts. */
export default function RetirementProjection() {
  useTitle("Dollarfar | Cost Escape Retirement Projection Tool");
  const [step, setStep] = useState(0);
  const [e, setE] = useState<Entries>(START);
  const [ownSpend, setOwnSpend] = useState(false);
  const [tried, setTried] = useState(false);
  const [rows, setRows] = useState<number[] | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const planning = e.status === "planning";
  const couple = e.household === "couple";
  const rules = RULES[e.country];
  const sym = rules.sym;
  const money = (n: number) => `${sym}${Math.round(n || 0).toLocaleString("en-CA")}`;
  const errors = tried ? check(e, step) : {};
  const set = (part: Partial<Entries>) => setE((old) => ({ ...old, ...part }));

  /** Country, household and area each reset the figures that depend on them. */
  const setBasics = (part: Partial<Entries>) => setE((old) => {
    const next = { ...old, ...part };
    if (next.country !== old.country) Object.assign(next, { you: newPerson(next.country), partner: newPerson(next.country), knownRising: START.knownRising, knownLevel: START.knownLevel, inflation: RULES[next.country].inflation });
    if (next.country !== old.country || next.household !== old.household) next.tax = RULES[next.country].tax[next.household];
    if (!ownSpend) next.spend = suggestedSpend(next);
    return next;
  });
  const setSplit = (part: Partial<Entries>) => setE((old) => {
    const n = { ...old, ...part };
    const add = (...a: number[]) => a.reduce((t, v) => t + (v || 0), 0);
    if (n.savingsSplit) n.savings = add(n.registered, n.taxFree, n.otherSavings);
    if (n.addsSplit) n.adds = add(n.addsRegistered, n.addsTaxFree, n.addsEmployer);
    return n;
  });

  const go = (to: number) => {
    // Every step on the way has to be complete.
    for (let s = 0; s < to; s++) {
      if (Object.keys(check(e, s)).length) { setTried(true); moved.current = true; setStep(s); return; }
    }
    setTried(false);
    moved.current = true;
    setStep(to);
  };
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const bad = top.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (bad) { bad.focus(); return; }
    top.current?.scrollIntoView({ block: "start" });
    top.current?.focus({ preventScroll: true });
  });

  const num = (key: keyof Entries, label: ReactNode, more: { before?: string; after?: string; note?: ReactNode; decimal?: boolean; onChange?: (n: number) => void } = {}) => (
    <NumField id={`pj-${key}`} label={label} value={e[key] as number} error={errors[key]} {...more} onChange={more.onChange ?? ((n) => set({ [key]: n } as Partial<Entries>))} />
  );
  const cash = { before: sym };

  const personBox = (who: "you" | "partner") => {
    const p = e[who];
    const put = (part: Partial<Person>) => set({ [who]: { ...p, ...part } });
    const slides = planning && rules.min !== null && rules.max !== null;
    return (
      <div className="pj-person" key={who}>
        {couple && <h3>{who === "you" ? "You" : "Your partner"}</h3>}
        <NumField id={`pj-${who}-benefit`} label={planning ? rules.benefitAt : `${rules.benefit} you receive each month`.replace("you receive", who === "you" ? "you receive" : "they receive")} before={sym} value={p.benefit} error={errors[who + "benefit"]} onChange={(n) => put({ benefit: n })}
          note={p.benefit === rules.average ? `This is the ${rules.averageName}. Use your own if you know it.` : <button type="button" className="s-link" onClick={() => put({ benefit: rules.average })}>Use the {rules.averageName}, {money(rules.average)}</button>} />
        {slides && (
          <Slider id={`pj-${who}-start`} label={`Start ${rules.benefit} at age`} min={rules.min!} max={rules.max!} value={p.benefitAge} onChange={(n) => put({ benefitAge: n })}
            text={`${p.benefitAge}: ${money(p.benefit * startFactor(e.country, p.benefitAge))} a month`} />
        )}
        {e.country === "CA" && (
          <>
            <NumField id={`pj-${who}-oas`} decimal label={planning ? "OAS each month at age 65" : `OAS ${who === "you" ? "you" : "they"} receive each month`} before="$" value={p.oas} error={errors[who + "oas"]} onChange={(n) => put({ oas: n })}
              note={p.oas === OAS_FULL ? "This is the most OAS pays at 65." : <button type="button" className="s-link" onClick={() => put({ oas: OAS_FULL })}>Use the current maximum, ${OAS_FULL}</button>} />
            {planning && (
              <>
                <NumField id={`pj-${who}-years`} label="Years lived in Canada after age 18" value={p.oasYears} error={errors[who + "oasYears"]} onChange={(n) => put({ oasYears: n })} note={p.oasYears < 10 ? "OAS usually needs at least 10 years." : "40 years gives the full amount."} />
                <Slider id={`pj-${who}-oasage`} label="Start OAS at age" min={65} max={70} value={p.oasAge} onChange={(n) => put({ oasAge: n })} text={`${p.oasAge}: ${money(p.oas * oasFactor(p.oasYears, p.oasAge))} a month`} />
              </>
            )}
          </>
        )}
        <NumField id={`pj-${who}-other`} label={rules.otherPension} before={sym} value={p.other} error={errors[who + "other"]} onChange={(n) => put({ other: n })} />
        {p.other > 0 && (
          <Pills name={`pj-${who}-rise`} title="Does it rise with prices?" value={p.rise} onChange={(rise) => put({ rise })}
            options={e.country === "GB" ? [["full", "Yes"], ["cap25", "Up to 2.5%"], ["cap5", "Up to 5%"], ["none", "No"]] : [["full", "Yes"], ["none", "No or not sure"]]} />
        )}
      </div>
    );
  };

  const income = incomeSummary(e);
  const suggested = suggestedSpend(e);
  const total = rows?.reduce((a, b) => a + (b || 0), 0) ?? 0;

  return (
    <>
      <PageHero data={data} />
      <div className="ce pj" ref={top} tabIndex={-1}>
        <div className="ce-steps no-print" role="group" aria-label="Steps">
          {STEPS.map(([name, note], i) => (
            <button key={name} type="button" aria-current={step === i ? "step" : undefined} onClick={() => go(i)}><b>{i + 1}</b><span><strong>{name}</strong>{note}</span></button>
          ))}
        </div>

        {step === 0 && (
          <>
            <section className="pj-sec">
              <h2>About you</h2>
              <Pills name="pj-country" title="Which country do you live in?" value={e.country} onChange={(country) => setBasics({ country })} options={(Object.keys(RULES) as Country[]).map((c) => [c, RULES[c].name])} />
              <Pills name="pj-area" title="What kind of place is it?" value={e.area} onChange={(area) => setBasics({ area })} options={[["majorCity", "Major city"], ["smallerCity", "Suburb or smaller city"], ["smallTown", "Small town or rural"]]} />
              <Pills name="pj-status" title="Have you retired?" value={e.status} onChange={(status) => setBasics({ status })} options={[["planning", "Planning ahead"], ["retired", "Already retired"]]} />
              <div className="pj-grid">
                {num("age", "Your age")}
                {planning && num("retireAge", "Age you plan to retire")}
              </div>
            </section>
            <section className="pj-sec">
              <h2>Your household</h2>
              <Pills name="pj-household" title="Who is this for?" value={e.household} onChange={(household) => setBasics({ household })} options={[["solo", "Just me"], ["couple", "A couple"]]} />
              {couple && (
                <>
                  <div className="pj-grid">{num("partnerAge", "Your partner’s age")}</div>
                  {planning && <Pills name="pj-later" title="Will one of you keep working after the other retires?" value={e.later ? "yes" : "no"} onChange={(v) => set({ later: v === "yes" })} options={yesNo} />}
                  {planning && e.later && (
                    <>
                      <Pills name="pj-who" title="Who keeps working?" value={e.laterWho} onChange={(laterWho) => set({ laterWho })} options={[["you", "You"], ["partner", "Your partner"]]} />
                      <div className="pj-grid">
                        {num("laterAge", "Age they stop working")}
                        {num("laterIncome", "Their pay each month, before tax", cash)}
                        {num("laterAdds", "Added to savings each month until then", cash)}
                      </div>
                    </>
                  )}
                </>
              )}
            </section>
          </>
        )}

        {step === 1 && (
          <>
            <section className="pj-sec">
              <h2>Your savings</h2>
              <div className="pj-grid">
                {num("savings", "Saved and invested for retirement today", { ...cash, onChange: (n) => set({ savings: n, savingsSplit: false }), note: "Leave out your home." })}
                {planning && num("adds", "Added each month until you retire", { ...cash, onChange: (n) => set({ adds: n, addsSplit: false }), note: "Include what your employer adds." })}
              </div>
              <Fold title="Split it by account for a closer tax estimate" side="Optional">
                <p className="c-note">Withdrawals are taxed differently in each account. Without a split we assume 70%, 20% and 10%, in this order.</p>
                <div className="pj-grid">
                  {(["registered", "taxFree", "otherSavings"] as const).map((k, i) => <div key={k}>{num(k, rules.accounts[i], { ...cash, onChange: (n) => setSplit({ [k]: n, savingsSplit: true }) })}</div>)}
                </div>
                {planning && (
                  <>
                    <h3>What you add each month</h3>
                    <div className="pj-grid">
                      {num("addsRegistered", `To ${rules.accounts[0]}`, { ...cash, onChange: (n) => setSplit({ addsRegistered: n, addsSplit: true }) })}
                      {num("addsTaxFree", `To ${rules.accounts[1]}`, { ...cash, onChange: (n) => setSplit({ addsTaxFree: n, addsSplit: true }) })}
                      {num("addsEmployer", "From your employer", { ...cash, onChange: (n) => setSplit({ addsEmployer: n, addsSplit: true }) })}
                    </div>
                  </>
                )}
                <p className="c-note">Changing any box here updates the totals above.</p>
              </Fold>
            </section>

            <section className="pj-sec">
              <h2>Income you can count on</h2>
              <Pills name="pj-mode" title="Government benefits and pensions" value={e.incomeMode} onChange={(incomeMode) => set({ incomeMode })} options={[["estimate", "Help me estimate"], ["known", couple ? "I know our total" : "I know my total"]]} />
              {e.incomeMode === "estimate" ? (
                <>
                  <div className={couple ? "pj-people is-two" : "pj-people"}>{personBox("you")}{couple && personBox("partner")}</div>
                  <p className="c-note"><a className="s-link" href={rules.link[1]} target="_blank" rel="noreferrer">{rules.link[0]}</a>. Averages and maximums are from July 2026.{e.country === "GB" && " The State Pension starts at 67 here, and waiting longer isn’t included."}</p>
                </>
              ) : (
                <div className="pj-grid">
                  {num("knownRising", "Monthly income that rises with prices", { ...cash, note: "Before tax. For example, government benefits." })}
                  {num("knownLevel", "Monthly income that stays the same", { ...cash, note: "Before tax. For example, an annuity." })}
                  {planning && num("knownAge", "Your age when it starts")}
                </div>
              )}
              <div className="ce-sum pj-sum" aria-live="polite">
                <p><span>{planning ? "When you retire" : "Each month now"}<small>Before tax</small></span><strong>{money(income.atStart)}</strong></p>
                {income.fullAge > beginAge(e) && <p><span>Once it has all started, at your age {income.fullAge}<small>Before tax</small></span><strong>{money(income.full)}</strong></p>}
              </div>
            </section>

            <section className="pj-sec">
              <h2>Growth, prices and tax</h2>
              <div className="pj-grid is-pairs">
                {planning && (
                  <div>
                    <Pills name="pj-before" title="Savings growth before you retire" value={e.growthBefore} onChange={(growthBefore) => set({ growthBefore })} options={[[4, "Cautious 4%"], [5.5, "Balanced 5.5%"], [7, "Growth 7%"]]} />
                    {num("growthBefore", "Or your own rate", { after: "%", decimal: true })}
                  </div>
                )}
                <div>
                  <Pills name="pj-after" title="Savings growth once retired" value={e.growthAfter} onChange={(growthAfter) => set({ growthAfter })} options={[[3.5, "Cautious 3.5%"], [4.5, "Balanced 4.5%"], [5.5, "Growth 5.5%"]]} />
                  {num("growthAfter", "Or your own rate", { after: "%", decimal: true })}
                </div>
                {num("inflation", "How fast prices rise each year", { after: "%", decimal: true, note: `We start at ${rules.inflation}% for ${e.country === "CA" ? "Canada" : `the ${rules.name}`}.` })}
                <div>
                  <Slider id="pj-tax" label="Average tax in retirement" min={0} max={40} value={e.tax} text={`${e.tax}%`} onChange={(tax) => set({ tax })} />
                  <p className="c-note">This is not your tax rate today. We start at {rules.tax[e.household]}% for {couple ? "a couple" : "one person"}.</p>
                </div>
              </div>
              <p className="c-note">Growth is before fees and is never guaranteed.</p>
            </section>
          </>
        )}

        {step === 2 && (
          <>
            <section className="pj-sec">
              <h2>What you’ll spend</h2>
              <div className="pj-grid">
                {num("spendNow", "What you spend each month now", { ...cash, note: "Optional. We use it to suggest a figure.", onChange: (n) => { setOwnSpend(false); setE((o) => { const x = { ...o, spendNow: n }; return { ...x, spend: suggestedSpend({ ...x, spendNow: n || 0 }) }; }); } })}
                {num("spend", "Monthly spending in retirement", { ...cash, onChange: (n) => { setOwnSpend(true); set({ spend: n }); },
                  note: e.spend === suggested ? `In today’s money. ${e.spendNow > 0 ? `That’s ${e.keepShare}% of what you spend now.` : `A middle figure for ${couple ? "a couple" : "one person"} in your kind of area.`}` : <button type="button" className="s-link" onClick={() => { setOwnSpend(false); set({ spend: suggested }); }}>Go back to our suggestion, {money(suggested)}</button> })}
              </div>
              {e.spendNow > 0 && <Pills name="pj-keep" title="How much of that will you still need?" value={e.keepShare} onChange={(keepShare) => { setOwnSpend(false); setE((o) => ({ ...o, keepShare, spend: suggestedSpend({ ...o, keepShare }) })); }} options={[[70, "70%"], [80, "80%"], [90, "90%"], [100, "All of it"]]} />}
              <Fold title="Build it from a budget" side="Optional">
                {!rows ? <button type="button" className="s-btn s-btn-line" onClick={() => setRows(BUDGET.map(([, s]) => Math.round(((e.spend || suggested) * s) / 1000) * 10))}>Start with typical shares of {money(e.spend || suggested)}</button> : (
                  <>
                    <div className="pj-grid">{BUDGET.map(([label], i) => <NumField key={label} id={`pj-b${i}`} label={label} before={sym} value={rows[i]} onChange={(n) => setRows(rows.map((r, j) => (j === i ? n : r)))} />)}</div>
                    <p className="pj-total"><strong>{money(total)}</strong> a month <button type="button" className="s-btn s-btn-line" onClick={() => { setOwnSpend(true); set({ spend: Math.round(total) }); }}>Use this total</button></p>
                  </>
                )}
                <p className="c-note">For more detail, use the <Link className="s-link" to="/budget-calculator">Budget Planner</Link>.</p>
              </Fold>
              <Fold title="Will a cost end, such as a mortgage?" side="Optional">
                <div className="pj-grid">
                  {num("endingCost", "Monthly cost that ends", cash)}
                  {e.endingCost > 0 && num("endingAge", "Your age when it ends")}
                </div>
              </Fold>
            </section>
            <section className="pj-sec">
              <h2>Other money you could use</h2>
              <Pills name="pj-home" title="Will you use money from your home?" value={e.homeEquity ? "yes" : "no"} onChange={(v) => set({ homeEquity: v === "yes" })} options={yesNo} />
              {e.homeEquity && <div className="pj-grid">
                {num("equityAmount", "Amount after costs and any mortgage", { ...cash, note: "In today’s money, from selling, downsizing or borrowing." })}
                {num("equityAge", "Your age when you’d have it")}
              </div>}
              <Pills name="pj-part" title="Will you work part-time in retirement?" value={e.partTime ? "yes" : "no"} onChange={(v) => set({ partTime: v === "yes" })} options={yesNo} />
              {e.partTime && <div className="pj-grid">
                {num("partTimeIncome", "Pay each month, before tax", cash)}
                {num("partTimeYears", "For how many years?")}
              </div>}
            </section>
            <section className="pj-sec">
              <h2>How long it should last</h2>
              <div className="pj-grid">{num("until", "Plan until age", { note: couple ? "It has to last for whichever of you lives longer. Many couples plan to 95." : `A 65-year-old lives to about ${rules.lifeTo} on average, so about half live longer.` })}</div>
            </section>
          </>
        )}

        {step === 3 && <ProjectionResult e={e} />}

        <div className="ce-foot pj-foot no-print">
          {step > 0 && <button type="button" className="s-btn s-btn-line" onClick={() => go(step - 1)}>{step === 3 ? "Change my numbers" : "Back"}</button>}
          {step < 3 && <button type="button" className="s-btn s-btn-main" onClick={() => go(step + 1)}>{["Next: your money", "Next: your life", "See my projection"][step]}</button>}
          {tried && Object.keys(errors).length > 0 && <p className="s-error" role="alert">Please check the boxes marked in red.</p>}
        </div>
      </div>
    </>
  );
}
