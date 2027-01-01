import { Link, useLocation } from "react-router-dom";
import { FileText } from "lucide-react";
import guide from "../presentations/Retirehow & Dollarfar Ecosystem.pdf";
import clarity from "./img/net-worth.webp";
import strategy from "./img/couple-planning.webp";
import comfort from "./img/retirehow-welcome.webp";
import bridge from "./img/vijayawada-bridge.webp";
import { isDraftHome, RETIREHOW_URL } from "./config";

/** DollarFar, Cost Escape and RetireHow: how the three fit together. Home 2 and Home 3 keep the earlier colours, photo and PDF link. */
export default function Ecosystem() {
  const draft = isDraftHome(useLocation().pathname);
  return (
    <section id="ecosystem" className={draft ? "x-eco" : "x-eco ec-light"}>
      <div className="s-wrap">
        <div className="x-eco-head">
          <h2 className="s-h2">The DollarFar ecosystem: three parts, one journey</h2>
          <p>First understand, then plan, then live it. Stop wherever you have your answer.</p>
        </div>
        <svg className="x-eco-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-2 92C12 80 14 68 18 66S44 48 50 44S76 26 82 22S96 10 102 2" vectorEffect="non-scaling-stroke" /></svg>
        <ol>
          <li>
            <img src={clarity} alt="" loading="lazy" />
            <h3>Clarity</h3><p className="x-who">DollarFar.com</p>
            <p>Understand your numbers with eight free tools, before you change anything.</p>
            <Link className="s-btn s-btn-main" to="/tools">Open the free tools</Link>
          </li>
          <li>
            <img src={strategy} alt="" loading="lazy" />
            <h3>Strategy</h3><p className="x-who">Cost Escape™</p>
            <p>Look at how and where you live, not only what you saved: currency, cost, climate, community and continuity.</p>
            <a className="s-btn x-ghost" href="https://www.youtube.com/watch?v=cQMDwx_KuOk">Watch it explained</a>
          </li>
          <li>
            <img src={draft ? bridge : comfort} alt="" loading="lazy" />
            <h3>Comfort</h3><p className="x-who">RetireHow.com</p>
            <p>Live it for a season, with checked housing, help when you arrive and support when you ask.</p>
            <a className="s-btn x-ghost" href={RETIREHOW_URL}>Visit RetireHow.com</a>
          </li>
        </ol>
        {draft && <a className="x-pdf" href={guide} target="_blank" rel="noreferrer"><FileText size={20} aria-hidden="true" /> Read the full ecosystem guide (PDF)</a>}
      </div>
    </section>
  );
}
