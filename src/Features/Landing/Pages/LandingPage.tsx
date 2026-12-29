import { useState } from "react";
import { Link } from "react-router-dom";
import book from "../../../site/img/retire-how-book.webp";
import rao from "../../../site/img/rao-movva.webp";
import seasonal from "../../../site/img/seasonal.webp";
import StartQuestion from "../../../site/StartQuestion";
import SunriseHero from "../../../site/SunriseHero";
import ToolTiles from "../../../site/ToolTiles";
import { PERSONAS } from "../../../site/personas";
import VideoCard from "../../../site/VideoCard";
import { SESSION_PRICE, VIDEOS } from "../../../site/config";

const TODAY = 75000;
const money = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;

/** The same yearly spending after prices rise 3% a year. */
function RisingCost() {
  const [years, setYears] = useState(20);
  return (
    <div className="s-wrap h-rise">
      <div>
        <h2 className="s-h2">A {money(TODAY)} life won’t cost {money(TODAY)} for long</h2>
        <p className="s-lead">
          If prices rise 3% a year, this is what the same year of living would
          cost later.
        </p>
        <div className="h-slide">
          <label htmlFor="rise-years">Years from now</label>
          <output htmlFor="rise-years">{years}</output>
          <input id="rise-years" type="range" min={0} max={30} value={years} onChange={(e) => setYears(Number(e.target.value))} style={{ backgroundSize: `${(years / 30) * 100}% 100%` }} />
        </div>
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
    <>
      <SunriseHero />

      <section id="start" className="s-sec"><div className="s-wrap"><StartQuestion /></div></section>

      <section className="s-sec h-night"><RisingCost /></section>

      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2">Six questions, six free tools</h2>
          <ToolTiles />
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

      <section className="s-sec h-aqua">
        <div className="s-wrap">
          <h2 className="s-h2">Do you see yourself here?</h2>
          <ul className="h-people is-short">
            {[0, 3, 1, 6].map((n) => PERSONAS[n]).map((p) => (
              <li key={p.name}>
                <img src={p.photo} alt="" loading="lazy" />
                <h3>“{p.thought}”</h3>
              </li>
            ))}
          </ul>
          <p className="s-note">Example situations with illustrative pictures.</p>
          <Link className="s-btn s-btn-dark" to="/personas">Meet all eight</Link>
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2">Watch before you plan</h2>
          <div className="s-videos">{VIDEOS.slice(0, 3).map((v) => <VideoCard key={v.id} video={v} />)}</div>
          <Link className="s-btn s-btn-line" to="/resources">See all seven videos</Link>
        </div>
      </section>

      <section className="s-sec h-book">
        <div className="s-wrap">
          <img src={book} width={420} height={347} loading="lazy" alt="Cover of the book Retire How? by Rao Movva" />
          <div>
            <h2 className="s-h2">Canada or the U.S.: which benefits are yours?</h2>
            <p className="s-lead">Rao’s book <em>Retire How?</em> compares CPP, OAS and GIS with U.S. Social Security in plain English.</p>
            <Link className="s-btn s-btn-main" to="/book-landing">Get the free eBook</Link>
          </div>
        </div>
      </section>

      <section className="h-season">
        <img src={seasonal} width={1600} height={711} loading="lazy" alt="A couple planning together at a laptop" />
        <div className="s-wrap">
          <div>
            <h2 className="s-h2">Thinking about winters somewhere warmer?</h2>
            <p>Check the numbers here first. If they work for you, our sister service RetireHow helps with supported seasonal living.</p>
            <div className="s-row">
              <Link className="s-btn s-btn-main" to="/money-stretch">Calculate my money stretch</Link>
              <Link className="s-link" to="/ecosystem">How RetireHow fits in</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap h-faq">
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
