import { Link, useLocation } from "react-router-dom";
import HumanGuidance from "../Components/HumanGuidance";
import GuidePath from "../../../site/GuidePath";
import { CARD_PRICE } from "../../../site/config";
import { MeetingPlan, PriceCard } from "../../../site/MeetingPlan";
import { TOPICS, topicFor } from "../../../site/sessions";
import rao from "../../../site/img/rao-movva.webp";

const FIT = [
  "You have a result and want to know what it means",
  "You’re choosing between two paths, such as retiring now or later",
  "You’d like someone to question your assumptions",
];
const NOT = [
  "Someone to pick investments or manage your money",
  "Tax, legal or insurance advice",
  "A plan that promises a result",
];

export default function HumanGuidancePage() {
  const { state } = useLocation() as { state: { from?: string } | null };
  const topic = state?.from ? topicFor(state.from)?.[1] : undefined;
  const ask = topic?.ask ?? TOPICS["/retirement-simulator"].ask;

  return (
    <>
      <section className="m-head">
        <div className="s-wrap">
          <GuidePath current={3} />
          <div className="m-head-in">
            <div>
              <h1>Ready to make sense of your retirement numbers?</h1>
              <p className="s-lead">
                In two online meetings, Rao Movva goes through your results with
                you, in plain words, and helps you see your choices. He spent
                24 years in Canadian banking.
              </p>
              <Link className="s-link" to="/about">Who is Rao Movva?</Link>
            </div>
            <img src={rao} width={720} height={968} alt="Rao Movva" />
            <PriceCard to="#book" price={CARD_PRICE} noun="meetings" label="Choose a time" />
          </div>
        </div>
      </section>

      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2 h-head">What happens in each session</h2>
          <MeetingPlan />
        </div>
      </section>

      <section className="s-sec m-soft">
        <div className="s-wrap m-three">
          <div>
            <h2>{topic ? `Questions to ask about your ${topic.from} result` : "Questions you could ask"}</h2>
            <ul className="m-asks">{ask.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
          <div>
            <h2>A good fit if</h2>
            <ul className="s-ticks">{FIT.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <div>
            <h2>Not the right place for</h2>
            <ul className="s-ticks is-not">{NOT.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="book" className="s-sec">
        <div className="s-wrap m-book">
          <div>
            <h2 className="s-h2">Book your first meeting</h2>
            <p className="s-lead">Pick a time first, so you know it suits you before you pay.</p>
            <p className="s-note">
              Your second session is already included. Book it when you’re ready,
              with the same email address, within 12 months of paying.
            </p>
            <p className="s-note">
              Something unclear? <Link className="s-link" to="/contact">Contact us</Link> before you book.
            </p>
          </div>
          <HumanGuidance />
        </div>
      </section>
    </>
  );
}
