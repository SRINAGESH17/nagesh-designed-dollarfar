import { Link } from "react-router-dom";
import PageHead from "./PageHead";
import { RETIREHOW_URL } from "./config";
import pdf from "../presentations/Retirehow & Dollarfar Ecosystem.pdf";

export default function EcosystemPage() {
  return (
    <>
      <PageHead title="How DollarFar and RetireHow fit together">
        First see your numbers. Then decide if a different way of living would help them.
      </PageHead>
      <section className="s-sec">
        <div className="s-wrap">
          <ol className="h-three">
            <li>
              <h2>DollarFar</h2>
              <h3>See clearly</h3>
              <p>Six free tools show how long your savings could last, what life costs, and what you own and owe.</p>
              <Link className="s-link" to="/tools">Use the free tools</Link>
            </li>
            <li>
              <h2>Cost Escape™</h2>
              <h3>Choose a strategy</h3>
              <p>A way of planning that looks at how and where you live, not only what you save. It weighs currency, cost, climate, community and continuity.</p>
              <Link className="s-link" to="/money-stretch">Try it with your numbers</Link>
            </li>
            <li>
              <h2>RetireHow</h2>
              <h3>Live it comfortably</h3>
              <p>Support for seasonal stays: checked housing, airport pickup, settling in, and help with everyday tasks.</p>
              <a className="s-link" href={RETIREHOW_URL}>Visit RetireHow</a>
            </li>
          </ol>
          <p className="s-lead">You can stop after any step. Many questions are answered by the free tools alone.</p>
          <p style={{ marginTop: "1.5rem" }}><a className="s-link" href={pdf} target="_blank" rel="noreferrer">Full presentation (PDF, 1.4 MB, opens in a new tab)</a></p>
        </div>
      </section>
    </>
  );
}
