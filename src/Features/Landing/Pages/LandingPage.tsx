import { Link } from "react-router-dom";
import couple from "../../../site/img/couple-planning.webp";
import { AskPanel } from "../../../site/AskDollarFar";
import BookPromo from "../../../site/BookPromo";
import Ecosystem from "../../../site/Ecosystem";
import GrowingGap from "../../../site/GrowingGap";
import GuidePath from "../../../site/GuidePath";
import Journey from "../../../site/Journey";
import { MeetingPlan, PriceCard } from "../../../site/MeetingPlan";
import Personas from "../../../site/Personas";
import PlanBuilder from "../../../site/PlanBuilder";
import PocBanner from "../../../site/PocBanner";
import QuickLook from "../../../site/QuickLook";
import RaoTrust from "../../../site/RaoTrust";
import SongSection from "../../../site/SongSection";
import ToolCards from "../../../site/ToolCards";
import VideoTheatre from "../../../site/VideoTheatre";
import { VIDEOS } from "../../../site/config";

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
              through the answer with Rao Movva, who spent 24 years
              in Canadian banking.
            </p>
            <img src={couple} width={1200} height={675} alt="A couple looking at their retirement numbers together at home" />
          </div>
          <div id="start"><PlanBuilder /></div>
        </div>
        <div className="s-wrap"><GuidePath current={1} /></div>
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
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">See your number in ten seconds</h2>
            <p className="s-lead">Move the sliders. The chart shows your savings going down as you spend them.</p>
          </div>
          <QuickLook />
        </div>
      </section>

      <section className="s-sec"><div className="s-wrap"><Journey /></div></section>

      <section className="s-sec h-cream">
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

      <section id="people" className="s-sec h-cream"><div className="s-wrap"><Personas /></div></section>

      <section className="s-sec h-less">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Hear it from Rao</h2>
          </div>
          <VideoTheatre videos={VIDEOS.slice(0, 5)} />
          <p className="u-more"><Link className="s-link" to="/resources">See all the videos</Link></p>
        </div>
      </section>

      <BookPromo />

      <section className="s-sec h-less">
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

      <Ecosystem />
      <PocBanner />
      <SongSection />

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
