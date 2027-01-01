import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import rao from "./img/rao-movva.webp";

/** The interview linked from Rao's approved founder bio. */
const INTERVIEW = "https://www.youtube.com/watch?v=ne5yfiHwb9M";

/** Rao in brief, for the main home page. From the founder bio he approved. The full story is on /about. */
export default function RaoIntro() {
  return (
    <section className="s-sec">
      <div className="s-wrap r-intro">
        <figure>
          <img src={rao} width={720} height={968} loading="lazy" alt="Rao Movva" />
          <figcaption><strong>Rao Movva</strong> Founder, RetireHow Inc., Canada</figcaption>
        </figure>
        <div>
          <h2 className="s-h2">Shrink the cost of living, not your retirement</h2>
          <p className="ri-ask">“Will my money support the life I planned?”</p>
          <p className="ri-heard">Rao Movva heard that question for 24 years across Scotiabank, RBC and TD, most often from clients who had done everything right.</p>
          <p className="ri-fact">
            <b>61%</b>{" "}
            <span>of Canadians under 65 fear running out of money in retirement. <small>2026 CPP Investments Retirement Survey</small></span>
          </p>
          <p>Most retirement planning looks only at income. Rao’s work looks at the other half: what life costs, and how to lower it without living less.</p>
          <div className="ri-go">
            <Link className="s-btn s-btn-main" to="/about">Read Rao’s full story <ArrowRight size={20} aria-hidden="true" /></Link>
            <a className="s-link" href={INTERVIEW} target="_blank" rel="noopener"><Play size={18} fill="currentColor" aria-hidden="true" /> Watch the founder’s interview<span className="w-tab"> (opens YouTube in a new tab)</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
