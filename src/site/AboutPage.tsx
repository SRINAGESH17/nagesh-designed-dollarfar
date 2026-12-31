import { Link } from "react-router-dom";
import { Check, Minus } from "lucide-react";
import rao from "./img/rao-movva.webp";
import { CARD_PRICE } from "./config";
import { PriceCard } from "./MeetingPlan";
import { CAREER, CLIENTS, LETTERS, RAO_LINKEDIN } from "./rao";
import { Proof } from "./RaoTrust";

const COMPARE = [
  ["Based on what worked for them", "Based on 24 years of planning with many different families"],
  ["One idea, for everyone", "Your own numbers, looked at one by one"],
  ["You don’t know who is being paid to say it", "No investments or insurance to sell you"],
  ["Ends when the video or the coffee does", "Two booked meetings, with a list of next steps"],
];

export default function AboutPage() {
  return (
    <>
      <section className="k-head">
        <div className="s-wrap k-head-in">
          <div>
            <p className="k-name">Rao Movva, founder of DollarFar</p>
            <h1>He advised multimillionaires. Now he’ll go through your numbers.</h1>
            <p className="s-lead">
              Rao spent 24 years at Scotiabank, RBC and TD. His clients included
              entrepreneurs, executives and ultra-high-net-worth families. He
              started DollarFar for people who never had a private banker.
            </p>
            <div className="s-row">
              <Link className="s-btn s-btn-main" to="/human-guidance">Book a meeting with Rao</Link>
              <a className="s-link" href={RAO_LINKEDIN}>See his LinkedIn profile</a>
            </div>
          </div>
          <img src={rao} width={720} height={968} alt="Rao Movva" />
        </div>
      </section>

      <section className="k-proof"><div className="s-wrap"><h2 className="k-hide">Rao’s record in figures</h2><Proof /></div></section>

      <section className="s-sec">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Everyone has an opinion about your retirement</h2>
            <p className="s-lead">A neighbour, a video, a forum. They may mean well, but it’s your savings on the line.</p>
          </div>
          <div className="k-compare">
            <div>
              <h3>A tip from someone</h3>
              <ul>{COMPARE.map(([a]) => <li key={a}><Minus size={22} aria-hidden="true" />{a}</li>)}</ul>
            </div>
            <div className="is-rao">
              <h3>A meeting with Rao</h3>
              <ul>{COMPARE.map(([, b]) => <li key={b}><Check size={22} aria-hidden="true" />{b}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="s-sec m-soft">
        <div className="s-wrap">
          <div className="h-head">
            <h2 className="s-h2">Where his experience comes from</h2>
            <p className="s-lead">Each step, and what it means when you sit down with him.</p>
          </div>
          <ol className="k-career">
            {CAREER.map((c) => (
              <li key={c.when}>
                <p className="k-when">{c.when}</p>
                <div>
                  <h3>{c.where}</h3>
                  <p className="k-role">{c.role}</p>
                  <p>{c.did}</p>
                </div>
                <p className="k-you"><strong>For you</strong>{c.you}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap k-two">
          <div>
            <h2 className="s-h2">Who he has worked with</h2>
            <ul className="k-clients">{CLIENTS.map((c) => <li key={c}>{c}</li>)}</ul>
            <p>
              Some of them were ultra-high-net-worth clients, a term banks
              usually use for people with US$30 million or more. Their names
              stay private, and so will yours.
            </p>
          </div>
          <div>
            <h2 className="s-h2">What he is qualified in</h2>
            <dl className="k-letters">
              {LETTERS.map(([a, b, c]) => <div key={a}><dt>{a}</dt><dd><strong>{b}</strong>{c}</dd></div>)}
            </dl>
            <p>All four come from the Canadian Securities Institute.</p>
          </div>
        </div>
      </section>

      <section className="s-sec m-dark">
        <div className="s-wrap m-offer">
          <div className="k-why">
            <h2 className="s-h2">Why he started DollarFar</h2>
            <p>
              Rao describes the mission as “empowering the middle class with
              financial know-how”. Private clients have someone to look at the
              whole picture with them. Most people don’t.
            </p>
            <p>
              So the calculators are free, the meetings have one simple price,
              and his book, <Link to="/book-landing"><em>Retire How?</em></Link>,
              explains Canadian and U.S. benefits in plain English.
            </p>
            <p>
              DollarFar is for education. It doesn’t manage money, sell
              investments or insurance, or give personal financial advice.
            </p>
          </div>
          <PriceCard to="/human-guidance" price={CARD_PRICE} noun="meetings" label="See how meetings work" />
        </div>
      </section>

      <section className="k-source">
        <div className="s-wrap">
          <p className="s-note">
            Career details come from Rao’s <a className="s-link" href={RAO_LINKEDIN}>LinkedIn profile</a> and
            his TD Wealth biography. Rankings and amounts are as he reports them, in Canadian dollars, for the years shown.
            Scotiabank, RBC and TD are not connected with DollarFar and don’t endorse it.
          </p>
        </div>
      </section>
    </>
  );
}
