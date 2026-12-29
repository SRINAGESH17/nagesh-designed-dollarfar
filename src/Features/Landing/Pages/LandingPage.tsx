import { useState } from "react";
import { Link } from "react-router-dom";
import book from "../../../site/img/retire-how-book.webp";
import couple from "../../../site/img/couple-planning.webp";
import seasonal from "../../../site/img/seasonal.webp";
import { AskPanel } from "../../../site/AskDollarFar";
import GuidePath from "../../../site/GuidePath";
import { MeetingPlan, PriceCard } from "../../../site/MeetingPlan";
import PersonaPicker from "../../../site/PersonaPicker";
import PlanBuilder from "../../../site/PlanBuilder";
import QuickLook from "../../../site/QuickLook";
import RaoTrust from "../../../site/RaoTrust";
import Slider from "../../../site/Slider";
import ToolCards from "../../../site/ToolCards";
import VideoTheatre from "../../../site/VideoTheatre";
import { VIDEOS } from "../../../site/config";

const TODAY = 75000;
const money = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;

/** The same yearly spending after prices rise 3% a year. */
function RisingCost() {
  const [years, setYears] = useState(20);
  return (
    <div className="s-wrap h-rise">
      <div>
        <h2 className="s-h2">Waiting has a price</h2>
        <p className="s-lead">
          A life that costs {money(TODAY)} a year today will cost more later,
          even if nothing about it changes. Here prices rise 3% a year.
        </p>
        <Slider id="rise-years" label="Years from now" value={years} min={0} max={30} text={String(years)} onChange={setYears} />
      </div>
      <div>
        <p className="h-big" role="status">{money(TODAY * 1.03 ** years)}</p>
        <p>a year for the same life{years ? `, ${years} ${years === 1 ? "year" : "years"} from now` : ", today"}</p>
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
  ["Do I have to book a meeting?", "No. You can use every tool on your own for as long as you like. A meeting is there if you want help understanding your results."],
  ["What if I don’t have any results yet?", "You can still book. Bring your question and a rough idea of your savings, pensions and spending."],
  ["Is a meeting financial advice?", "No. The tools and sessions are for education. For advice about your own situation, speak with a licensed professional."],
  ["Are the tools really free?", "Yes, all six. Your results show on the page without an account. We ask for your name, email and phone number only if you choose to print or save a report."],
  ["Can I use DollarFar outside Canada?", "Yes. The calculators work with any dollar amounts, and the cost-of-living comparison covers cities around the world."],
];

export default function LandingPage() {
  return (
    <div className="h-home">
      <section className="a-hero">
        <div className="s-wrap a-in">
          <div>
            <h1>Will your retirement money last?</h1>
            <p className="s-lead">
              Find out for free, in plain numbers. Then, if you’d like, sit
              down online with Rao Movva and work out what to do next.
            </p>
            <img src={couple} width={1200} height={675} alt="A couple looking at their retirement numbers together at home" />
          </div>
          <div id="start"><PlanBuilder /></div>
        </div>
        <div className="s-wrap"><GuidePath current={1} /></div>
      </section>

      <section className="s-sec">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">See your number in ten seconds</h2>
            <p className="s-lead">Move the sliders. The chart shows your savings going down as you spend them.</p>
          </div>
          <QuickLook />
        </div>
      </section>

      <section className="s-sec m-dark">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Then go through it with Rao</h2>
            <p className="s-lead">The tools show you a number. In two online meetings, Rao helps you understand it and see your choices.</p>
          </div>
          <div className="m-offer">
            <MeetingPlan />
            <PriceCard />
          </div>
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap"><RaoTrust /></div>
      </section>

      <section className="s-sec m-soft">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Six questions, six free tools</h2>
            <p className="s-lead">Open the one that sounds like you.</p>
          </div>
          <ToolCards />
        </div>
      </section>

      <section className="s-sec"><RisingCost /></section>

      <section className="s-sec h-cream">
        <div className="s-wrap">
          <h2 className="s-h2 h-head">Do you see yourself here?</h2>
          <PersonaPicker />
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap q-home">
          <div>
            <h2 className="s-h2">Ask DollarFar</h2>
            <p className="s-lead">Stuck on a tool, a result or how meetings work? Pick a question or type your own.</p>
          </div>
          <AskPanel />
        </div>
      </section>

      <section className="s-sec v-sec">
        <div className="s-wrap">
          <h2 className="s-h2 h-head">Hear it from Rao first</h2>
          <VideoTheatre videos={VIDEOS.slice(0, 5)} />
          <Link className="s-btn s-btn-line" to="/resources">See all videos</Link>
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap h-duo">
          <article>
            <img src={seasonal} width={1600} height={711} loading="lazy" alt="A couple planning together at a laptop" />
            <div>
              <h2>Thinking about winters somewhere warmer?</h2>
              <p>Check the numbers here first. If they work for you, our sister service RetireHow helps with supported seasonal living.</p>
              <div className="s-row">
                <Link className="s-btn s-btn-line" to="/money-stretch">Calculate my money stretch</Link>
                <Link className="s-link" to="/ecosystem">How RetireHow fits in</Link>
              </div>
            </div>
          </article>
          <article className="h-read-book">
            <img src={book} width={420} height={347} loading="lazy" alt="Cover of the book Retire How? by Rao Movva" />
            <div>
              <h2>Canada or the U.S.: which benefits are yours?</h2>
              <p>Rao’s book <em>Retire How?</em> compares them in plain English.</p>
              <div className="s-row"><Link className="s-btn s-btn-line" to="/book-landing">Get the free eBook</Link></div>
            </div>
          </article>
        </div>
      </section>

      <section className="s-sec" style={{ paddingTop: 0 }}>
        <div className="s-wrap h-faq">
          <h2 className="s-h2">Before you decide</h2>
          <div className="s-faq">
            {FAQ.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="z-end">
        <div className="s-wrap">
          <h2 className="s-h2">Start with one question</h2>
          <div className="s-row">
            <Link className="s-btn s-btn-main" to="/retirement-simulator">Start my free check</Link>
            <Link className="s-btn s-btn-line" to="/human-guidance">Book a meeting with Rao</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
