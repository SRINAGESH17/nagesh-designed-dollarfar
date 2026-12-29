import { Link } from "react-router-dom";
import PageHead from "../../../site/PageHead";

export default function PaymentFailedPage() {
  return (
    <>
      <PageHead title="Your payment didn’t go through">
        Your sessions are not booked yet. Check your card details and try again,
        or use a different card.
      </PageHead>
      <section className="s-sec">
        <div className="s-wrap s-row">
          <Link className="s-btn s-btn-main" to="/human-guidance">Try again</Link>
          <Link className="s-btn s-btn-line" to="/contact">Contact us</Link>
        </div>
      </section>
    </>
  );
}
