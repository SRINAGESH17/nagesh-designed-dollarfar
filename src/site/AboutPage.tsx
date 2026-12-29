import { Link } from "react-router-dom";
import rao from "./img/rao-movva.webp";
import PageHead from "./PageHead";

export default function AboutPage() {
  return (
    <>
      <PageHead title="About Rao Movva">
        Rao started DollarFar so people could see their retirement numbers
        clearly before making a big decision.
      </PageHead>
      <section className="s-sec">
        <div className="s-wrap s-two">
          <img className="s-portrait" src={rao} width={720} height={968} alt="Rao Movva" />
          <div className="s-prose">
            <h2>A career in Canadian banking</h2>
            <p>
              Rao has worked as a private banker, financial planner and wealth
              advisor at Scotiabank, RBC and TD. He began his career on a stock
              exchange floor in India.
            </p>
            <p>
              Over that time he helped individuals and families with retirement,
              investment and estate decisions.
            </p>
            <h2>His credentials</h2>
            <ul>
              <li>PFP®, Personal Financial Planner</li>
              <li>CIM®, Chartered Investment Manager</li>
              <li>CIWM, Certified International Wealth Manager</li>
              <li>FCSI®, Fellow of the Canadian Securities Institute</li>
            </ul>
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
            <Link className="s-btn s-btn-main" style={{ color: "var(--navy)", textDecoration: "none" }} to="/human-guidance">See guided sessions</Link>
          </div>
        </div>
      </section>
    </>
  );
}
