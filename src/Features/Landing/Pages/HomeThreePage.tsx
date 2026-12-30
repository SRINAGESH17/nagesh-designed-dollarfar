import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import couple from "../../../site/img/home-equity.webp";
import { AskPanel } from "../../../site/AskDollarFar";
import BookPromo from "../../../site/BookPromo";
import Ecosystem from "../../../site/Ecosystem";
import Journey from "../../../site/Journey";
import { MeetingPlan, PriceCard } from "../../../site/MeetingPlan";
import Personas from "../../../site/Personas";
import PocBanner from "../../../site/PocBanner";
import RaoTrust from "../../../site/RaoTrust";
import Runway from "../../../site/Runway";
import SongSection from "../../../site/SongSection";
import ToolCards from "../../../site/ToolCards";
import VideoTheatre from "../../../site/VideoTheatre";
import { VIDEOS } from "../../../site/config";

/** Third home page: the hero puts the tool and the meeting side by side. At /home-3 for review. */
export default function HomeThreePage() {
  return (
    <div className="h-home">
      <section className="y-hero">
        <div className="s-wrap y-in">
          <div>
            <h1>How long could your retirement money last?</h1>
            <p className="s-lead">Try it here with two sliders. Then check your own numbers for free, or go through them with Rao.</p>
            <div className="s-row">
              <Link className="s-btn s-btn-main" to="/retirement-simulator">Start my free retirement check</Link>
              <Link className="s-btn s-btn-line" to="/human-guidance">Book a call</Link>
            </div>
            <p className="e-free">Free to use. No account needed. You can see and change every assumption.</p>
            <p className="y-poc"><Link className="s-link" to="/how-poc-works">Thinking of a winter in India? See our Proof of Concept <ArrowRight size={18} aria-hidden="true" /></Link></p>
          </div>
          <div className="y-pic">
            <img src={couple} width={1100} height={733} alt="A couple talking over their plans in front of their home" />
            <Runway />
          </div>
        </div>
        <svg className="y-sea" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#8cc7cd" d="M0 40C180 0 300 0 480 36S840 76 1020 36S1300 0 1440 30V120H0Z" />
          <path fill="#0c6170" d="M0 74C200 44 340 50 520 76S880 104 1080 72S1330 50 1440 66V120H0Z" />
        </svg>
      </section>

      <section id="tools" className="s-sec m-soft">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Six questions, six free calculators</h2>
            <p className="s-lead">Open the one that sounds like you.</p>
          </div>
          <ToolCards />
        </div>
      </section>

      <section className="s-sec"><div className="s-wrap"><Journey /></div></section>

      <section id="people" className="s-sec"><div className="s-wrap"><Personas /></div></section>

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
        <div className="s-wrap">
          <div className="h-head"><h2 className="s-h2">Hear it from Rao</h2></div>
          <VideoTheatre videos={VIDEOS.slice(0, 5)} />
          <p className="u-more"><Link className="s-link" to="/resources">See all the videos</Link></p>
        </div>
      </section>
      <BookPromo />

      <section className="s-sec h-less">
        <div className="s-wrap e-help">
          <div>
            <h2 className="s-h2">Stuck at any point? Ask.</h2>
            <p className="s-lead">Ask DollarFar explains the tools, the results and the meetings. If you’d rather hear from a person, you can send your question to us.</p>
          </div>
          <div className="u-ask"><AskPanel /></div>
        </div>
      </section>

      <Ecosystem />
      <PocBanner />
      <SongSection />

      <section className="z-end">
        <div className="s-wrap">
          <h2 className="s-h2">Ready to find out how long it could last?</h2>
          <div className="s-row">
            <Link className="s-btn s-btn-main" to="/retirement-simulator">Start my free retirement check</Link>
            <Link className="s-btn s-btn-line" to="/human-guidance">Book a call</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
