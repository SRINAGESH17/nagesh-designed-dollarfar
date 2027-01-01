import { Link } from "react-router-dom";
import logo from "./img/dollarfar-logo.png";
import {
  CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, RETIREHOW_URL, TOOLS,
} from "./config";
import { OPEN_CONSENT_EVENT } from "./consent";

const SOCIAL = [
  ["YouTube", "https://www.youtube.com/@RetireHowWithRao"],
  ["LinkedIn", "https://www.linkedin.com/in/raomovvadollarfar"],
  ["Facebook", "https://www.facebook.com/RetireHowInc/"],
  ["Instagram", "https://www.instagram.com/retirehowbyrao/"],
  ["X", "https://x.com/CostEscape"],
];

/** The earlier footer. Only Home 2 and Home 3 use it. */
export default function DraftFooter() {
  return (
    <footer className="s-footer no-print">
      <div className="s-wrap">
        <div className="s-footer-cols">
          <div>
            <img src={logo} alt="DollarFar.com: Plan, Retire, Travel, Live Better for Less" width={118} height={90} loading="lazy" />
            <p>
              Free retirement tools, with personal help when you want it. A
              service of RetireHow Inc., Toronto, Ontario, Canada.
            </p>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <br />
              <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
            </p>
          </div>
          <nav aria-label="Free tools">
            <h2>Free tools</h2>
            <ul>{TOOLS.map((t) => <li key={t.path}><Link to={t.path}>{t.name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="DollarFar">
            <h2>DollarFar</h2>
            <ul>
              <li><Link to="/human-guidance">Book a meeting</Link></li>
              <li><Link to="/about">About Rao Movva</Link></li>
              <li><Link to="/resources">Learn</Link></li>
              <li><Link to="/book-landing">Retire How? the book</Link></li>
              <li><Link to="/how-poc-works">Proof of Concept (POC)</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href={RETIREHOW_URL}>RetireHow, for seasonal living</a></li>
            </ul>
          </nav>
          <nav aria-label="Policies">
            <h2>Policies</h2>
            <ul>
              <li><Link to="/privacy-policy">Privacy</Link></li>
              <li><Link to="/terms-and-condition">Terms of use</Link></li>
              <li><Link to="/refund-policy">Refunds</Link></li>
              <li><Link to="/accessibility">Accessibility</Link></li>
              <li>
                <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
                  Analytics choice
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <ul className="s-social">
          {SOCIAL.map(([name, href]) => <li key={name}><a href={href}>{name}</a></li>)}
        </ul>
        <p className="s-small">
          DollarFar’s tools and sessions are for education. They are not
          financial, investment, tax, legal or insurance advice. Results are
          estimates based on the numbers you enter, and actual results will differ.
        </p>
        <p className="s-small">
          This site is protected by reCAPTCHA. The Google{" "}
          <a href="https://policies.google.com/privacy">Privacy Policy</a> and{" "}
          <a href="https://policies.google.com/terms">Terms of Service</a> apply.
          © {new Date().getFullYear()} RetireHow Inc.
        </p>
      </div>
    </footer>
  );
}
