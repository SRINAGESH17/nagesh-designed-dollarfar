import { Link, useLocation } from "react-router-dom";
import { CalendarClock, FileText, Video } from "lucide-react";
import { DRAFT_PRICE, isDraftHome, SESSION_PRICE } from "./config";

const SESSIONS = [
  {
    name: "Session 1", title: "Understand where you stand",
    parts: ["You share your question and your results", "Rao explains what the numbers mean", "You check the assumptions together"],
  },
  {
    name: "Session 2", title: "Compare your choices",
    parts: ["You look at what changed since last time", "You compare one or two options side by side", "You list what to look into next, and who to ask"],
  },
];

/** The two sessions, step by step. Used only on the Home 2 and Home 3 drafts. */
export function MeetingPlan() {
  return (
    <ol className="m-plan">
      {SESSIONS.map((s) => (
        <li key={s.name}>
          <p className="m-tag"><strong>{s.name}</strong> 30 minutes, online</p>
          <h3>{s.title}</h3>
          <ol>{s.parts.map((p) => <li key={p}>{p}</li>)}</ol>
        </li>
      ))}
    </ol>
  );
}

/** The price and everything it covers, with nothing left to guess. */
export function PriceCard({ to = "/human-guidance#book", label }: { to?: string; label?: string }) {
  const draft = isDraftHome(useLocation().pathname);
  const text = label ?? (draft ? "Choose a time with Rao" : "Book a meeting with Rao");
  return (
    <div className="m-price">
      <p className="m-amount"><strong>{draft ? DRAFT_PRICE : SESSION_PRICE}</strong> <span>one payment for both {draft ? "sessions" : "meetings"}</span></p>
      <ul>
        <li><Video size={22} aria-hidden="true" /> Two 30-minute online meetings with Rao</li>
        <li><CalendarClock size={22} aria-hidden="true" /> 12 months to use both</li>
        <li><FileText size={22} aria-hidden="true" /> Bring any DollarFar result, or just a question</li>
      </ul>
      {to.startsWith("#") ? <a className="s-btn s-btn-main" href={to}>{text}</a> : <Link className="s-btn s-btn-main" to={to}>{text}</Link>}
      <p>It doesn’t renew. {draft ? "Sessions" : "Meetings"} are education, not financial advice, and no investments or insurance are sold.</p>
    </div>
  );
}

/** What Rao offers in the meetings. The home and booking pages share this wording. */
export function MeetingMessage() {
  return (
    <>
      <p className="m-lead">You are invited to meet with Rao Movva online to review your retirement results. He will explain each figure clearly and confirm with you that the assumptions behind it reflect your circumstances.</p>
      <p>Together, you will consider the options available to you, such as retiring later or adjusting your spending, and the effect each may have on your retirement.</p>
    </>
  );
}

/** The paid meeting on the home page: what Rao offers, in full sentences, beside the price. */
export function MeetingOffer() {
  return (
    <section className="s-sec m-warm">
      <div className="s-wrap m-offer">
        <div className="m-say">
          <h2 className="s-h2">Review your retirement results with Rao</h2>
          <MeetingMessage />
          <p>Our calculators remain free for you to use at any time. Should you wish to discuss your results further, it would be our pleasure to arrange a meeting for you.</p>
        </div>
        <PriceCard />
      </div>
    </section>
  );
}
