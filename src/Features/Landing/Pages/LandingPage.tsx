import { Link } from "react-router-dom";
import couple from "../../../site/img/couple-planning.webp";
import rao from "../../../site/img/rao-movva.webp";
import seasonal from "../../../site/img/seasonal.webp";
import StartQuestion from "../../../site/StartQuestion";
import ToolList from "../../../site/ToolList";
import VideoCard from "../../../site/VideoCard";
import { RETIREHOW_URL, SESSION_PRICE, VIDEOS } from "../../../site/config";

/** $75,000 a year growing at 3% inflation. */
const TODAY = 75000;
const COSTS = [0, 10, 20].map((years) => ({
  years,
  cost: Math.round(TODAY * 1.03 ** years),
}));
const money = (n: number) => `$${n.toLocaleString("en-CA")}`;

const FAQ = [
  ["Are the tools really free?", "Yes. All six tools are free and show your results on the page without an account. We ask for your name, email and phone number only if you choose to print or save a report."],
  ["Are the results financial advice?", "No. The tools and sessions are for education. Results are estimates based on the numbers you enter. For advice about your own situation, speak with a licensed professional."],
  ["Do I have to book a session?", "No. You can use every tool on your own for as long as you like. Sessions are there if you want help understanding your results."],
  ["Can I use the tools if I live outside Canada?", "Yes. DollarFar is based in Canada, but the calculators work with any dollar amounts, and the cost-of-living comparison covers cities around the world."],
];

export default function LandingPage() {
  return (
    <>
      <section className="s-hero">
        <div className="s-wrap s-hero-in">
          <div>
            <h1>How long will your retirement money last?</h1>
            <p className="s-lead">
              Prices rise, plans change, and it is hard to know if you have
              enough. See a year-by-year estimate, free, using your own numbers.
            </p>
            <div className="s-row">
              <Link className="s-btn s-btn-main" to="/retirement-simulator">Start my free check</Link>
              <a className="s-link" href="#start">Help me choose a tool</a>
            </div>
            <p className="s-note">No account needed to see your results.</p>
          </div>
          <img src={couple} width={1100} height={733} alt="A retired couple looking at their plans together at a kitchen table" />
        </div>
      </section>

      <section id="start" className="s-sec"><div className="s-wrap"><StartQuestion /></div></section>

      <section className="s-sec s-sec-aqua">
        <div className="s-wrap s-two s-two-mid">
          <div>
            <h2 className="s-h2">Why it helps to look early</h2>
            <p className="s-lead">
              If you live on {money(TODAY)} a year today and prices rise 3% a
              year, the same life costs {money(COSTS[2].cost)} in 20 years.
            </p>
            <p className="s-note">
              This is an example, not a forecast. The simulator lets you choose
              your own inflation rate.
            </p>
          </div>
          <ul className="s-bars" aria-label="Yearly cost of the same lifestyle at 3% inflation">
            {COSTS.map((c) => (
              <li key={c.years}>
                <span>{c.years ? `In ${c.years} years` : "Today"} <strong>{money(c.cost)}</strong></span>
                <i style={{ width: `${(c.cost / COSTS[2].cost) * 100}%` }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2">Six questions, six free tools</h2>
          <ToolList />
        </div>
      </section>

      <section className="s-sec s-sec-soft">
        <div className="s-wrap s-two s-two-mid">
          <img className="s-portrait" src={rao} width={720} height={968} loading="lazy" alt="Rao Movva" />
          <div>
            <h2 className="s-h2">Talk your results through with Rao</h2>
            <p className="s-lead">
              Rao Movva worked in Canadian banking for more than 24 years, at
              Scotiabank, RBC and TD. He can help you understand what your numbers mean and what
              to look at next.
            </p>
            <ul className="s-ticks">
              <li>Two 30-minute online sessions</li>
              <li>{SESSION_PRICE} for both, used any time within 12 months</li>
              <li>Education only, with no products to sell</li>
            </ul>
            <div className="s-row">
              <Link className="s-btn s-btn-main" to="/human-guidance">See how sessions work</Link>
              <Link className="s-link" to="/about" style={{ marginTop: "1.5rem" }}>About Rao</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2">Short videos from Rao</h2>
          <div className="s-videos">{VIDEOS.slice(0, 3).map((v) => <VideoCard key={v.id} video={v} />)}</div>
          <Link className="s-btn s-btn-line" to="/resources">More videos and the book</Link>
        </div>
      </section>

      <section className="s-sec s-sec-aqua">
        <div className="s-wrap s-two s-two-mid">
          <div>
            <h2 className="s-h2">Thinking about winters somewhere warmer?</h2>
            <p className="s-lead">
              Check the numbers here first. If they work for you, our sister
              service RetireHow helps with supported seasonal living.
            </p>
            <div className="s-row">
              <Link className="s-btn s-btn-line" to="/money-stretch">Calculate my money stretch</Link>
              <a className="s-link" href={RETIREHOW_URL} style={{ marginTop: "1.5rem" }}>Visit RetireHow</a>
            </div>
          </div>
          <img className="s-photo" src={seasonal} width={900} height={400} loading="lazy" alt="A couple planning together at a laptop" />
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2">Common questions</h2>
          <div className="s-faq">
            {FAQ.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
