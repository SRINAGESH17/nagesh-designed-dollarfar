import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import useTitle from "../../../../hooks/useTitle";
import PageHero from "../../../../components/UI/PageHero";
import { PrintModal } from "../../../../components/UI/PrintModal";
import Slider from "../../../../site/Slider";
import { TalkLink } from "../../../../site/calc";
import { COUNTRIES, Country, costEscape, Inputs, MEANINGFUL, Party, startWith } from "../../../../site/costEscape";

const W = 640;
const H = 280;
const data = {
  title: "Comprehensive Money Stretch",
  description: "See how living part of the year where money goes further could help your retirement savings last longer.",
};

/** The Cost Escape™ calculator from RetireHow, in two steps. The sums are in site/costEscape.ts. */
export default function MoneyStretch() {
  useTitle("Dollarfar | Comprehensive Money Stretch");
  const [step, setStep] = useState<1 | 2>(1);
  const [country, setCountry] = useState<Country>("CA");
  const [party, setParty] = useState<Party>("couple");
  const [v, setV] = useState<Inputs>(startWith("CA", "couple"));
  const top = useRef<HTMLDivElement>(null);

  const c = COUNTRIES[country];
  const range = c[party];
  const r = costEscape(v);
  const worth = r.saving >= MEANINGFUL;
  const money = (n: number) => `${n < 0 ? "−" : ""}${c.sym}${Math.abs(Math.round(n)).toLocaleString("en-CA")}`;
  const short = (n: number) => (n >= 1e6 ? `${c.sym}${(n / 1e6).toFixed(1)}M` : `${c.sym}${Math.round(n / 1000)}K`);
  const pick = (nc: Country, np: Party) => { setCountry(nc); setParty(np); setV(startWith(nc, np)); };
  const go = (n: 1 | 2) => {
    setStep(n);
    requestAnimationFrame(() => { top.current?.scrollIntoView({ block: "start" }); top.current?.focus({ preventScroll: true }); });
  };
  const slide = (key: keyof Inputs, label: string, min: number, max: number, by: number, text: (n: number) => string) => (
    <Slider id={`ce-${key}`} label={label} value={v[key]} min={min} max={max} step={by} text={text(v[key])} onChange={(n) => setV({ ...v, [key]: n })} />
  );
  const cash = (key: "monthly" | "port" | "living" | "travel" | "pension" | "homecost", label: string) =>
    slide(key, label, range[key].min, range[key].max, range[key].step, money);
  const plain = (n: number) => String(n);

  // Chart
  const most = Math.max(...r.atHome.points, ...r.escape.points, v.port) * 1.08;
  const x = (y: number) => (y / r.years) * W;
  const y = (n: number) => H - (n / most) * H;
  const line = (p: number[]) => p.map((n, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(n).toFixed(1)}`).join("");
  const back = r.atHome.points.map((n, i) => `L${x(i).toFixed(1)} ${y(n).toFixed(1)}`).reverse().join("");
  const ages = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(r.years * f));
  const homeOut = r.atHome.runsOut;
  const awayOut = r.escape.runsOut;
  const longer = homeOut !== null && awayOut !== null ? awayOut - homeOut : null;

  const headline =
    homeOut !== null && awayOut === null ? <>Your savings could last past age <strong>{v.until}</strong>, not run out at {homeOut}</>
      : longer ? <>Your savings could last <strong>{longer} {longer === 1 ? "year" : "years"} longer</strong></>
        : longer === 0 ? <>Your savings run out at about age <strong>{homeOut}</strong> either way</>
          : <>You could have <strong>{money(r.escape.end - r.atHome.end)}</strong> more at age {v.until}</>;

  return (
    <>
      <PageHero data={data} />
      <div className="ce" ref={top} tabIndex={-1}>
        <div className="ce-steps no-print" role="group" aria-label="Steps">
          <button type="button" aria-current={step === 1 ? "step" : undefined} onClick={() => go(1)}>
            <b>1</b><span><strong>Enter your numbers</strong>Your savings and your time away</span>
          </button>
          <button type="button" aria-current={step === 2 ? "step" : undefined} disabled={!worth} onClick={() => go(2)}>
            <b>2</b><span><strong>See your results</strong>{worth ? "Ready. How much longer savings may last" : "Needs a saving of at least " + money(MEANINGFUL)}</span>
          </button>
        </div>

        {step === 1 ? (
          <>
            <div className="ce-who">
              <fieldset>
                <legend>Where are you retiring from?</legend>
                {(Object.keys(COUNTRIES) as Country[]).map((k) => (
                  <label key={k}><input type="radio" name="ce-country" checked={country === k} onChange={() => pick(k, party)} /><span>{COUNTRIES[k].name}</span></label>
                ))}
              </fieldset>
              <fieldset>
                <legend>Who is travelling?</legend>
                {(["couple", "solo"] as Party[]).map((k) => (
                  <label key={k}><input type="radio" name="ce-party" checked={party === k} onChange={() => pick(country, k)} /><span>{k === "couple" ? "A couple" : "Just me"}</span></label>
                ))}
              </fieldset>
            </div>
            <div className="ce-cols">
              <section aria-labelledby="ce-a">
                <h2 id="ce-a">Your savings</h2>
                {cash("monthly", "What you spend each month at home")}
                {cash("port", "Retirement savings today")}
                {slide("age", "Your age", 55, 75, 1, plain)}
                {slide("until", "Plan until age", 80, 100, 1, plain)}
                {slide("rate", "Growth each year (example)", 2, 8, 0.5, (n) => `${n}%`)}
                {cash("pension", c.pension)}
                <p className="c-note">{c.help}</p>
              </section>
              <section aria-labelledby="ce-b">
                <h2 id="ce-b">Your time away</h2>
                {slide("months", "Months away each year", 1, 6, 1, plain)}
                {cash("living", "Living costs there each month")}
                {cash("travel", "Return flights and travel insurance")}
                {cash("homecost", "Home costs each month while away")}
                <p className="c-note">Not sure what living there costs? <Link className="s-link" to="/cost-of-living-comparison">Compare two cities</Link></p>
              </section>
            </div>
            <div className="ce-sum" aria-live="polite">
              <p><span>Home all year<small>12 months at {money(v.monthly)}</small></span><strong>{money(r.home)}</strong></p>
              <p><span>With Cost Escape™<small>{12 - v.months} months home, {v.months} away</small></span><strong>{money(r.split)}</strong></p>
              {worth ? (
                <p className="is-good"><span>Your Cost Escape™ Dividend<small>What you’d keep each year</small></span><strong>{money(r.saving)}</strong></p>
              ) : (
                <p className="is-low"><span>{r.saving <= 0 ? "This plan doesn’t save money yet" : `This plan saves only ${money(r.saving)} a year`}<small>Try more months away, lower costs there or less expensive travel.</small></span></p>
              )}
            </div>
            <button type="button" className="s-btn s-btn-main ce-go" disabled={!worth} onClick={() => go(2)}>See how much longer my savings may last</button>
          </>
        ) : (
          <div className="ce-result">
            <div role="status">
              <p className="c-eyebrow">Your answer</p>
              <h2>{headline}</h2>
              <p>That comes from spending <b>{money(r.saving)}</b> less each year. It’s your Cost Escape™ Dividend.</p>
            </div>
            <dl className="ce-three">
              <div><dt>Home all year</dt><dd>{money(r.home)}</dd></div>
              <div><dt>{12 - v.months} months home, {v.months} away</dt><dd>{money(r.split)}</dd></div>
              <div className="is-key"><dt>It’s like having this much more saved</dt><dd>{money(r.equals)}<small>if you took out 4.5% a year</small></dd></div>
            </dl>
            <h3 className="c-h3">Both start with {money(v.port)}. Here is the next {r.years} years.</h3>
            <div className="ce-chart" role="img" aria-label={`Savings from age ${v.age} to ${v.until}. Home all year: ${homeOut ? `runs out at ${homeOut}` : `lasts past ${v.until}`}. With Cost Escape: ${awayOut ? `runs out at ${awayOut}` : `lasts past ${v.until}`}.`}>
              <ul className="ce-y">{[1, 0.5].map((f) => <li key={f} style={{ bottom: `${(f / 1.08) * 100}%` }}>{short((most / 1.08) * f)}</li>)}</ul>
              <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
                <path className="is-between" d={`${line(r.escape.points)}${back}Z`} />
                <path className="is-home" d={line(r.atHome.points)} vectorEffect="non-scaling-stroke" />
                <path className="is-away" d={line(r.escape.points)} vectorEffect="non-scaling-stroke" />
              </svg>
              <ol>{ages.map((a) => <li key={a} style={{ left: `${(a / r.years) * 100}%` }}>{v.age + a}</li>)}</ol>
            </div>
            <ul className="ce-key">
              <li className="is-home">Home all year{homeOut !== null && `: runs out at ${homeOut}`}</li>
              <li className="is-away">With Cost Escape™{awayOut !== null && `: runs out at ${awayOut}`}</li>
            </ul>
            <dl className="ce-two">
              <div><dt>Left at age {v.until}, home all year</dt><dd>{r.atHome.end > 0 ? money(r.atHome.end) : "Nothing left"}</dd></div>
              <div><dt>Left at age {v.until}, with Cost Escape™</dt><dd>{r.escape.end > 0 ? money(r.escape.end) : "Nothing left"}</dd></div>
            </dl>
            <p className="s-note">A simple example, not a forecast or advice. It repeats the same time away every year and leaves out tax, inflation and health care costs.</p>
            <TalkLink />
            <div className="ce-foot no-print">
              <button type="button" className="s-btn s-btn-line" onClick={() => go(1)}>Change my numbers</button>
              <PrintModal title="Comprehensive Money Stretch Report" />
            </div>
            <p className="ce-poc no-print"><Link className="s-link" to="/how-poc-works">Want to try it first? See the Proof of Concept in Vijayawada <ArrowRight size={18} aria-hidden="true" /></Link></p>
          </div>
        )}
      </div>
    </>
  );
}
