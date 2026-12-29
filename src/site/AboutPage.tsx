import { Link } from "react-router-dom";
import PageHead from "./PageHead";
import RaoTrust from "./RaoTrust";
import { PriceCard } from "./MeetingPlan";

export default function AboutPage() {
  return (
    <>
      <PageHead title="About Rao Movva">
        Rao started DollarFar so people could see their retirement numbers
        clearly before making a big decision.
      </PageHead>
      <section className="s-sec"><div className="s-wrap"><RaoTrust link={false} /></div></section>
      <section className="s-sec m-soft">
        <div className="s-wrap s-two">
          <div className="s-prose">
            <h2>Why he does this</h2>
            <p>
              In his banking career Rao helped individuals and families with
              retirement, investment and estate decisions. DollarFar puts the
              first step of that work in your hands, for free.
            </p>
            <h2>His book</h2>
            <p>
              Rao wrote <Link to="/book-landing"><em>Retire How?</em></Link>, a
              guide to retirement benefits in Canada and the United States.
            </p>
            <h2>What DollarFar does not do</h2>
            <p>
              DollarFar teaches. It does not manage money, sell investments or
              insurance, or give personal financial advice.
            </p>
          </div>
          <PriceCard to="/human-guidance" label="See how meetings work" />
        </div>
      </section>
    </>
  );
}
