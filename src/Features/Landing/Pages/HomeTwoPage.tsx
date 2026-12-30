import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, } from "lucide-react";
import couple from "../../../site/img/couple-planning.webp";
import { AskPanel } from "../../../site/AskDollarFar";
import BookPromo from "../../../site/BookPromo";
import Ecosystem from "../../../site/Ecosystem";
import GrowingGap from "../../../site/GrowingGap";
import Journey from "../../../site/Journey";
import { MeetingPlan, PriceCard } from "../../../site/MeetingPlan";
import Personas from "../../../site/Personas";
import PlanBuilder from "../../../site/PlanBuilder";
import PocBanner from "../../../site/PocBanner";
import RaoTrust from "../../../site/RaoTrust";
import Runway from "../../../site/Runway";
import SongSection from "../../../site/SongSection";
import ToolCards from "../../../site/ToolCards";
import VideoTheatre from "../../../site/VideoTheatre";
import { SESSION_PRICE, VIDEOS } from "../../../site/config";

/**
 * Second home page for Rao to compare, at /home-2.
 * It follows page 1 of his V8 file: one question, three doors, a free result,
 * then optional help. Seasonal living is a separate door to RetireHow.
 */
export default function HomeTwoPage() {
  return (
    <div className="h-home">
      <section className="e-hero">
        <img className="e-photo" src={couple} width={1100} height={733} alt="A couple talking through their retirement numbers at the kitchen table" />
        <div className="s-wrap e-in">
          <div className="e-words">
            <p className="e-lab">DollarFar™ Retirement Decision Lab</p>
            <h1>How long could your retirement money last?</h1>
            <p className="s-lead">
              Get a first answer in about 60 seconds. Enter your savings,
              income and spending, and see how many years they could cover.
            </p>
            <Link className="s-btn s-btn-main" to="/retirement-simulator">Start my free retirement check</Link>
            <p className="e-free">Free to use. No account needed. You can see and change every assumption.</p>
            <div className="e-also">
              <Link className="s-link" to="/human-guidance">Prefer to go through it with Rao? Two sessions, {SESSION_PRICE} <ArrowRight size={18} aria-hidden="true" /></Link>
              <a className="s-link" href="#tools">See all six free tools <ArrowDown size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <Runway />
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">One question. A useful answer. A clear next step.</h2>
            <p className="s-lead">Choose the way in that suits you.</p>
          </div>
          <ul className="e-doors">
            <li className="is-check">
              <h3>I want to know if my money will last</h3>
              <ol>
                <li>Enter your savings, income and retirement age</li>
                <li>See your chart and year-by-year table</li>
                <li>Print it, save it or try another number</li>
              </ol>
              <Link className="s-btn s-btn-main" to="/retirement-simulator">Start my free check</Link>
            </li>
            <li>
              <h3>I have a different money question</h3>
              <ol>
                <li>Pick from home equity, budget, net worth, city costs or time away</li>
                <li>Use the free tool made for that question</li>
                <li>See your result, then explore another</li>
              </ol>
              <a className="s-btn s-btn-line" href="#tools">Choose my question</a>
            </li>
            <li className="is-rao">
              <h3>I’d rather talk to someone</h3>
              <ol>
                <li>Skip the calculators if you like</li>
                <li>Choose a time and pay {SESSION_PRICE} for two sessions</li>
                <li>Work through your decision with Rao</li>
              </ol>
              <Link className="s-btn s-btn-line" to="/human-guidance">See how sessions work</Link>
            </li>
          </ul>
        </div>
      </section>

      <section id="tools" className="s-sec m-soft">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">What would you like to understand?</h2>
            <p className="s-lead">Six questions, each with its own free tool.</p>
          </div>
          <ToolCards />
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap e-unsure">
          <div>
            <h2 className="s-h2">Worried, but not sure where to begin?</h2>
            <p className="s-lead">Tell us what’s on your mind and what’s holding you back. You’ll get the tool to start with and a short plan.</p>
          </div>
          <div id="start"><PlanBuilder /></div>
        </div>
      </section>

      <section className="s-sec h-cream">
        <div className="s-wrap"><GrowingGap /></div>
      </section>

      <section className="s-sec"><div className="s-wrap"><Journey /></div></section>

      <section className="s-sec m-dark">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Make sense of the numbers with Rao</h2>
            <p className="s-lead">Two online meetings. One to understand your result, one to compare your choices.</p>
          </div>
          <div className="m-offer"><MeetingPlan /><PriceCard /></div>
        </div>
      </section>

      <section className="s-sec"><div className="s-wrap"><RaoTrust /></div></section>

      <section className="s-sec m-soft h-less">
        <div className="s-wrap e-help">
          <div>
            <h2 className="s-h2">Stuck at any point? Ask.</h2>
            <p className="s-lead">Ask DollarFar explains the tools, the results and the meetings. If you’d rather hear from a person, you can send your question to us.</p>
          </div>
          <div className="u-ask"><AskPanel /></div>
        </div>
      </section>

      <section className="s-sec h-less">
        <div className="s-wrap">
          <div className="h-head"><h2 className="s-h2">Hear it from Rao</h2></div>
          <VideoTheatre videos={VIDEOS.slice(0, 5)} />
          <p className="u-more"><Link className="s-link" to="/resources">See all the videos</Link></p>
        </div>
      </section>

      <BookPromo />

      <section id="people" className="s-sec"><div className="s-wrap"><Personas /></div></section>

      <Ecosystem />
      <PocBanner />
      <SongSection />

      <section className="z-end">
        <div className="s-wrap">
          <h2 className="s-h2">Ready to find out how long it could last?</h2>
          <div className="s-row">
            <Link className="s-btn s-btn-main" to="/retirement-simulator">Start my free retirement check</Link>
            <Link className="s-btn s-btn-line" to="/human-guidance">Book a meeting with Rao</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
