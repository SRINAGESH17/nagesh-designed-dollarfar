import { Link } from "react-router-dom";
import HumanGuidance from "../Components/HumanGuidance";
import PageHead from "../../../site/PageHead";
import { SESSION_PRICE } from "../../../site/config";
import rao from "../../../site/img/rao-movva.webp";

export default function HumanGuidancePage() {
  return (
    <>
      <PageHead title="Understand your results with Rao">
        If your numbers raise questions, you can talk them through with Rao
        Movva in two 30-minute online sessions.
      </PageHead>

      <section className="s-sec">
        <div className="s-wrap s-two">
          <div>
            <p className="s-price">{SESSION_PRICE}</p>
            <p className="s-lead" style={{ marginTop: ".5rem" }}>
              One payment for both sessions. This is the full amount charged at
              checkout, and it does not renew.
            </p>
            <h2 className="s-h2" style={{ marginTop: "2.5rem" }}>What you get</h2>
            <ul className="s-ticks">
              <li>A review of your DollarFar results</li>
              <li>A clear look at your assumptions and trade-offs</li>
              <li>Help connecting the numbers with daily life</li>
              <li>12 months to use both sessions</li>
            </ul>
            <h2 className="s-h2" style={{ marginTop: "2.5rem" }}>What it is not</h2>
            <ul className="s-ticks is-not">
              <li>Personal financial, investment, tax or insurance advice</li>
              <li>A sales call. Nothing is recommended or sold</li>
            </ul>
            <a className="s-btn s-btn-main" href="#book">Book my sessions</a>
          </div>
          <div>
            <img className="s-portrait" src={rao} width={720} height={968} alt="Rao Movva" />
            <p className="s-note">
              Rao Movva, PFP®, CIM®, CIWM, FCSI®.{" "}
              <Link className="s-link" to="/about">More about Rao</Link>
            </p>
          </div>
        </div>
      </section>

      <section id="book" className="s-sec s-sec-soft">
        <div className="s-wrap s-two">
          <div>
            <h2 className="s-h2">How booking works</h2>
            <ol className="s-steps">
              <li><strong>Fill in your details.</strong> We use them to manage your booking.</li>
              <li><strong>Pay securely by card.</strong> Stripe handles the payment. We never see your card number.</li>
              <li><strong>Choose your time.</strong> Open times appear as soon as your payment is confirmed.</li>
            </ol>
            <p className="s-note" style={{ marginTop: "1.75rem" }}>
              Already paid? Enter the same email address and your booking
              calendar will open.
            </p>
            <p className="s-note">
              Read the <Link className="s-link" to="/refund-policy">refund policy</Link> before
              you pay. Questions? <Link className="s-link" to="/contact">Contact us</Link>.
            </p>
          </div>
          <HumanGuidance />
        </div>
      </section>
    </>
  );
}
