import { Link, useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import book from "./img/retire-how-book.webp";
import { isDraftHome } from "./config";

/** Rao's free book. It has its own section, below the videos. Home 2 and Home 3 keep the earlier wording and colours. */
export default function BookPromo() {
  const draft = isDraftHome(useLocation().pathname);
  return (
    <section id="book-guide" className={draft ? "x-book" : "x-book bk-light"}>
      <div className="s-wrap">
        <div className="x-book-pic"><img src={book} width={420} height={347} loading="lazy" alt="Cover of the book Retire How? by Rao Movva" /></div>
        <div>
          <p className="x-free">Free for the first 1,000 readers</p>
          <h2 className="s-h2">{draft ? "Retiring in Canada, the U.S. or both? Read this first." : "Understand your retirement benefits in Canada and the U.S."}</h2>
          {draft
            ? <p className="s-lead"><em>Retire How?</em> is Rao’s guide to retirement benefits on both sides of the border, in plain English.</p>
            : <p className="s-lead"><em>Retire How?</em> is Rao’s plain-English guide for anyone who has worked, or plans to retire, in either country.</p>}
          <ul>
            {["CPP, OAS and GIS beside U.S. Social Security", "Retirement ages, taxes and how benefits are worked out", "Health care for retirees in both countries"].map((t) => <li key={t}><Check size={22} aria-hidden="true" />{t}</li>)}
          </ul>
          <div className="s-row">
            <Link className="s-btn s-btn-main" to="/book-landing">Get my free copy</Link>
            <a className="s-link" href="https://www.amazon.com/dp/B0FB46844J">Buy the printed book</a>
          </div>
        </div>
      </div>
    </section>
  );
}
