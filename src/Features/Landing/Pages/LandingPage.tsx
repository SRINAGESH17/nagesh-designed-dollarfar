import { useState } from "react";
import { Link } from "react-router-dom";
import book from "../../../site/img/retire-how-book.webp";
import rao from "../../../site/img/rao-movva.webp";
import seasonal from "../../../site/img/seasonal.webp";
import PersonaPicker from "../../../site/PersonaPicker";
import PlanBuilder from "../../../site/PlanBuilder";
import Slider from "../../../site/Slider";
import SunriseHero from "../../../site/SunriseHero";
import ToolTiles from "../../../site/ToolTiles";
import VideoTheatre from "../../../site/VideoTheatre";
import { SESSION_PRICE, VIDEOS } from "../../../site/config";

const TODAY = 75000;
const money = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;

/** The same yearly spending after prices rise 3% a year. */
function RisingCost() {
  const [years, setYears] = useState(20);
  return (
    <div className="s-wrap h-rise">
      <div>
        <h2 className="s-h2">The same life will cost more later</h2>
        <p className="s-lead">
          If you spend {money(TODAY)} a year now and prices rise 3% a year, this
          is what you would need.
        </p>
        <Slider id="rise-years" label="Years from now" value={years} min={0} max={30} text={String(years)} onChange={setYears} />
      </div>
      <div>
        <p className="h-big" role="status">{money(TODAY * 1.03 ** years)}</p>
        <div className="h-columns" aria-hidden="true">
          {Array.from({ length: 31 }, (_, i) => (
            <i key={i} className={i <= years ? "is-on" : undefined} style={{ height: `${(1.03 ** i / 1.03 ** 30) * 100}%` }} />
          ))}
        </div>
        <p className="s-note">An example, not a forecast.</p>
      </div>
    </div>
  );
}

const FAQ = [
  ["Are the tools really free?", "Yes. All six tools are free and show your results on the page without an account. We ask for your name, email and phone number only if you choose to print or save a report."],
  ["Are the results financial advice?", "No. The tools and sessions are for education. Results are estimates based on the numbers you enter. For advice about your own situation, speak with a licensed professional."],
  ["Do I have to book a session?", "No. You can use every tool on your own for as long as you like. Sessions are there if you want help understanding your results."],
  ["Can I use the tools if I live outside Canada?", "Yes. DollarFar is based in Canada, but the calculators work with any dollar amounts, and the cost-of-living comparison covers cities around the world."],
];

export default function LandingPage() {
  return (
    <div className="h-home">
      <SunriseHero />

      <section id="start" className="p-sec"><PlanBuilder /></section>

      <section className="s-sec">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Try all six tools right here</h2>
            <p className="s-lead">These are small examples. Move them, then open the real tool for your own numbers.</p>
          </div>
          <ToolTiles />
        </div>
      </section>

      <section className="s-sec h-dayl"><RisingCost /></section>

      <section className="s-sec h-cream">
        <div className="s-wrap">
          <h2 className="s-h2 h-head">Do you see yourself here?</h2>
          <PersonaPicker />
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap h-duo">
          <article className="h-trip">
            <img src={seasonal} width={1600} height={711} loading="lazy" alt="A couple planning together at a laptop" />
            <div>
              <h2>Thinking about winters somewhere warmer?</h2>
              <p>Check the numbers here first. If they work for you, our sister service RetireHow helps with supported seasonal living.</p>
              <div className="s-row">
                <Link className="s-btn s-btn-main" to="/money-stretch">Calculate my money stretch</Link>
                <Link className="s-link" to="/ecosystem">How RetireHow fits in</Link>
              </div>
            </div>
          </article>
          <article className="h-read-book">
            <img src={book} width={420} height={347} loading="lazy" alt="Cover of the book Retire How? by Rao Movva" />
            <div>
              <h2>Canada or the U.S.: which benefits are yours?</h2>
              <p>Rao’s book <em>Retire How?</em> compares them in plain English.</p>
              <div className="s-row"><Link className="s-btn s-btn-dark" to="/book-landing">Get the free eBook</Link></div>
            </div>
          </article>
        </div>
      </section>

      <section className="s-sec" style={{ paddingTop: 0 }}>
        <div className="s-wrap h-faq">
          <h2 className="s-h2">Common questions</h2>
          <div className="s-faq">
            {FAQ.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="h-rao">
        <div className="s-wrap h-rao-in">
          <img src={rao} width={720} height={968} loading="lazy" alt="Rao Movva" />
          <div>
            <h2 className="s-h2">Numbers are easier with someone beside you</h2>
            <p className="s-lead">
              Rao Movva worked in Canadian banking for more than 24 years, at
              Scotiabank, RBC and TD. Bring him your results and go through what
              they mean together.
            </p>
            <p className="h-deal"><strong>{SESSION_PRICE}</strong> Two 30-minute online sessions, used any time within 12 months</p>
            <p>Education only. He has no products to sell you.</p>
            <div className="s-row">
              <Link className="s-btn s-btn-dark" to="/human-guidance">Book time with Rao</Link>
              <Link className="s-link" to="/about">About Rao</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="s-sec h-dusk">
        <div className="s-wrap">
          <h2 className="s-h2 h-head">Watch before you plan</h2>
          <VideoTheatre videos={VIDEOS.slice(0, 5)} />
          <Link className="s-btn s-btn-main" to="/resources">See all videos</Link>
        </div>
      </section>
    </div>
  );
}
