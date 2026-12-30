import { Link } from "react-router-dom";
import bridge from "./img/vijayawada-bridge.webp";
import { POC_PAGES } from "./PocHead";

/** Seasonal living, for visitors who want to try it. Opens the four Proof of Concept pages. */
export default function PocBanner() {
  return (
    <section id="seasonal" className="x-poc">
      <img src={bridge} width={2048} height={505} loading="lazy" alt="Sunset behind a steel bridge over the river in Vijayawada" />
      <div className="s-wrap">
        <h2 className="s-h2">Try a winter in Vijayawada before you decide anything</h2>
        <dl>
          <div><dt>One to three months</dt><dd>Between December and February</dd></div>
          <div><dt>CA$2,800 to 5,300</dt><dd>A month for each person, at cost</dd></div>
          <div><dt>Help on the ground</dt><dd>Checked housing, a local SIM, transport and introductions to clinics</dd></div>
        </dl>
        <div className="x-poc-go">
          <Link className="s-btn s-btn-main" to="/how-poc-works">See the Proof of Concept (POC)</Link>
          <ul aria-label="Proof of Concept pages">{POC_PAGES.map((p) => <li key={p.path}><Link to={p.path}>{p.name}</Link></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
