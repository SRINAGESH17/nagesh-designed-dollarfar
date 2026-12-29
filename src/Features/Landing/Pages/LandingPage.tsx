import { Link } from "react-router-dom";
import couple from "../../../site/img/couple-planning.webp";
import stay from "../../../site/img/personas/trial-movers.webp";
import { AskPanel } from "../../../site/AskDollarFar";
import GrowingGap from "../../../site/GrowingGap";
import GuidePath from "../../../site/GuidePath";
import { MeetingPlan, PriceCard } from "../../../site/MeetingPlan";
import PlanBuilder from "../../../site/PlanBuilder";
import QuickLook from "../../../site/QuickLook";
import RaoTrust from "../../../site/RaoTrust";
import ToolCards from "../../../site/ToolCards";
import VideoTheatre from "../../../site/VideoTheatre";
import { RETIREHOW_URL, TOOLS, VIDEOS } from "../../../site/config";
import { MONEY_PEOPLE, STAY_PEOPLE } from "../../../site/personas";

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
            <h1>Tired of guessing whether your retirement money will last?</h1>
            <p className="a-ask">How long could your retirement money last?</p>
            <p className="s-lead">
              Find out with six free calculators. Then, if you’d like, go
              through the answer with Rao Movva, who spent more than 24 years
              in Canadian banking.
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

      <section className="s-sec m-soft">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Six questions, six free calculators</h2>
            <p className="s-lead">Open the one that sounds like you.</p>
          </div>
          <ToolCards />
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap"><GrowingGap /></div>
      </section>

      <section className="s-sec m-dark">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Ready to know where you stand?</h2>
            <p className="s-lead">Bring your number to Rao. In two online meetings, he helps you understand it and see your choices.</p>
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

      <section id="people" className="s-sec h-cream h-less">
        <div className="s-wrap">
          <h2 className="s-h2 h-head">Which of these sounds like you?</h2>
          <ul className="u-people">
            {MONEY_PEOPLE.map((p) => {
              const tool = TOOLS.find((t) => t.path === p.tool)!;
              return (
                <li key={p.name}>
                  <img src={p.photo} alt="" loading="lazy" />
                  <h3>“{p.thought}”</h3>
                  <p><strong>{p.name}.</strong> {p.about}</p>
                  <Link className="s-link" to={p.tool}>{tool.action}</Link>
                </li>
              );
            })}
          </ul>
          <p className="s-note">Example situations with illustrative pictures, not real clients.</p>
        </div>
      </section>

      <section className="s-sec h-less">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Hear it from Rao</h2>
          </div>
          <VideoTheatre videos={VIDEOS.slice(0, 5)} />
          <p className="u-more"><Link className="s-link" to="/resources">More videos and Rao’s book</Link></p>
        </div>
      </section>

      <section className="s-sec m-soft h-less">
        <div className="s-wrap u-help">
          <div>
            <h2 className="s-h2">Before you decide</h2>
            <div className="s-faq">
              {FAQ.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </div>
          <div className="u-ask">
            <h2>Ask DollarFar</h2>
            <AskPanel />
          </div>
        </div>
      </section>

      <section id="seasonal" className="s-sec h-less">
        <div className="s-wrap u-season">
          <img src={stay} width={705} height={673} loading="lazy" alt="Two travellers being welcomed by RetireHow staff" />
          <div>
            <p className="u-opt">Optional, with our sister service RetireHow</p>
            <h2 className="s-h2">Curious about a season somewhere warmer?</h2>
            <p>
              DollarFar looks after your numbers. RetireHow arranges supported
              stays of a few months, for people who want to live somewhere new
              for part of the year.
            </p>
            <ul className="u-faces" aria-label="People RetireHow is for">
              {STAY_PEOPLE.map((p) => <li key={p.name}><img src={p.photo} alt="" loading="lazy" />{p.name}</li>)}
            </ul>
            <div className="s-row">
              <a className="s-btn s-btn-line" href={RETIREHOW_URL}>Visit RetireHow</a>
              <Link className="s-link" to="/money-stretch">Check what it could cost first</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="z-end">
        <div className="s-wrap">
          <h2 className="s-h2">Ready to stop guessing?</h2>
          <div className="s-row">
            <Link className="s-btn s-btn-main" to="/retirement-simulator">Start my free check</Link>
            <Link className="s-btn s-btn-line" to="/human-guidance">Book a meeting with Rao</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
