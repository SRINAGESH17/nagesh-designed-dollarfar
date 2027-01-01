import { Link } from "react-router-dom";
import { House, PiggyBank, Plane, Play } from "lucide-react";
import rao from "./img/rao-movva.webp";
import { RETIREHOW_URL } from "./config";
import { LETTERS, RAO_INTERVIEW, RAO_LINKEDIN } from "./rao";

const STEPS = [
  { Icon: House, title: "Keep your home and your life here", text: "You live at home for most of the year, as you do today." },
  { Icon: Plane, title: "Spend part of the year where costs are lower", text: "Everyday living costs less there, so you spend less without living less." },
  { Icon: PiggyBank, title: "Your savings last longer", text: "You withdraw less each year, and your retirement gains travel and warmer winters." },
];
const NewTab = () => <span className="w-tab"> (opens in a new tab)</span>;

/** Rao's full story, from the founder bio he approved. */
export default function AboutPage() {
  return (
    <div className="ab-page">
      <section className="ab-hero">
        <div className="s-wrap">
          <div>
            <p className="ab-name"><strong>Rao Movva</strong>, {LETTERS.map(([a]) => a).join(", ")}</p>
            <p>Founder, RetireHow Inc., Canada</p>
            <h1>Shrink the cost of living, not your retirement</h1>
            <p className="ab-tag">Indian-born. Canadian-made. Globally minded.</p>
            <div className="ab-go">
              <a className="s-btn s-btn-main" href={RAO_INTERVIEW} target="_blank" rel="noopener"><Play size={18} fill="currentColor" aria-hidden="true" /> Watch the founder’s interview<NewTab /></a>
              <a className="s-link" href={RAO_LINKEDIN} target="_blank" rel="noopener">LinkedIn profile<NewTab /></a>
            </div>
          </div>
          <img src={rao} width={720} height={968} alt="Rao Movva" />
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap ab-two">
          <h2 className="ab-ask">“Will my money support the life I planned?”</h2>
          <div>
            <p className="ab-lead">Rao Movva heard that question for 24 years across Scotiabank, RBC and TD, most often from clients who had done everything right.</p>
            <p className="ri-fact">
              <b aria-hidden="true">61%</b>
              <span>He was not alone in hearing it. 61% of Canadians under 65 fear running out of money in retirement. <small>2026 CPP Investments Retirement Survey</small></span>
            </p>
          </div>
        </div>
      </section>

      <section className="s-sec m-soft">
        <div className="s-wrap ab-two">
          <div>
            <h2 className="s-h2">The fear has a cause</h2>
            <p>Retirement planning is built around income: how much you will have, and how to make it last.</p>
            <p>The other half of the equation, what life costs, is left to retirees. As prices rise year after year, savings are asked to give a little more.</p>
          </div>
          <dl className="ab-half">
            <div><dt>Your income</dt><dd>How much you will have, and how to make it last</dd><dd><strong>Planned</strong></dd></div>
            <div><dt>What life costs</dt><dd>Everyday prices, rising year after year</dd><dd><strong>Left to you</strong></dd></div>
          </dl>
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2">Cost Escape™ is Rao’s answer to the missing half</h2>
          <p className="ab-lead">It is the snowbird idea, applied where your money goes further.</p>
          <ol className="ab-steps">
            {STEPS.map(({ Icon, title, text }) => <li key={title}><span><Icon size={34} strokeWidth={1.8} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="ab-band"><div className="s-wrap"><p>Every dollar you don’t spend is a dollar you don’t withdraw.</p></div></section>

      <section className="s-sec">
        <div className="s-wrap ab-two is-top">
          <div>
            <h2 className="s-h2">An idea Rao has lived</h2>
            <p>Vijayawada, India, where Rao was born and raised, is RetireHow’s first destination. It hosts RetireHow’s first seasonal stay this winter.</p>
            <p><a className="s-link" href={RETIREHOW_URL} target="_blank" rel="noopener">Visit RetireHow.com<NewTab /></a></p>
          </div>
          <div>
            <h2 className="s-h2">Professional qualifications</h2>
            <dl className="ab-letters">{LETTERS.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="ab-end">
        <div className="s-wrap">
          <div>
            <h2 className="s-h2">Will your money last?</h2>
            <p>Find out in 60 seconds with our free calculator. Should you wish to discuss your result, it would be our pleasure to arrange a meeting with Rao.</p>
          </div>
          <div className="ab-go">
            <Link className="s-btn s-btn-main" to="/retirement-simulator">Start the free check</Link>
            <Link className="s-btn s-btn-line" to="/human-guidance">Book a meeting with Rao</Link>
          </div>
        </div>
      </section>

      <section className="ab-note">
        <div className="s-wrap"><p className="s-note">DollarFar is for education and does not give personal financial advice. Scotiabank, RBC and TD are not connected with DollarFar and do not endorse it.</p></div>
      </section>
    </div>
  );
}
