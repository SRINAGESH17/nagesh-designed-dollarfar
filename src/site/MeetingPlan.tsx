import { Link } from "react-router-dom";
import { CalendarClock, FileText, Video } from "lucide-react";
import { SESSION_PRICE } from "./config";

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

/** What the C$199 buys, drawn as the two meetings it pays for. */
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
export function PriceCard({ to = "/human-guidance#book", label = "Book a meeting with Rao" }: { to?: string; label?: string }) {
  return (
    <div className="m-price">
      <p className="m-amount"><strong>{SESSION_PRICE}</strong> <span>one payment for both meetings</span></p>
      <ul>
        <li><Video size={22} aria-hidden="true" /> Two 30-minute online meetings with Rao</li>
        <li><CalendarClock size={22} aria-hidden="true" /> 12 months to use both</li>
        <li><FileText size={22} aria-hidden="true" /> Bring any DollarFar result, or just a question</li>
      </ul>
      {to.startsWith("#") ? <a className="s-btn s-btn-main" href={to}>{label}</a> : <Link className="s-btn s-btn-main" to={to}>{label}</Link>}
      <p>It doesn’t renew. Meetings are education, not financial advice, and no investments or insurance are sold.</p>
    </div>
  );
}

/** The paid meeting on the home pages: what Rao offers, in plain sentences, beside the price. */
export function MeetingOffer() {
  return (
    <section className="s-sec m-warm">
      <div className="s-wrap m-offer">
        <div className="m-say">
          <h2 className="s-h2">Want help making sense of your result?</h2>
          <p className="m-lead">Meet Rao online and go through it together. He explains what your number means in plain words, and checks with you that the figures behind it are realistic.</p>
          <p>Then you compare your main choices side by side, such as retiring later or spending less, so you can see what each one changes. You leave with a written list of what to look into next, and who to ask.</p>
          <p>The calculators are free, and many people won’t need more than that. A meeting is there if you’d like to talk it through.</p>
        </div>
        <PriceCard />
      </div>
    </section>
  );
}
