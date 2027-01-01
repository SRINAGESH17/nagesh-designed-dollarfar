import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Facebook, Instagram, Linkedin, X, Youtube } from "lucide-react";
import logo from "./img/dollarfar-logo.png";
import {
  CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, isDraftHome, RETIREHOW_URL, TOOLS,
} from "./config";
import { OPEN_CONSENT_EVENT } from "./consent";
import DraftFooter from "./DraftFooter";

const SOCIAL = [
  { name: "YouTube", href: "https://www.youtube.com/@RetireHowWithRao", Icon: Youtube },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/raomovvadollarfar", Icon: Linkedin },
  { name: "Facebook", href: "https://www.facebook.com/RetireHowInc/", Icon: Facebook },
  { name: "Instagram", href: "https://www.instagram.com/retirehowbyrao/", Icon: Instagram },
  { name: "X", href: "https://x.com/CostEscape", Icon: X },
];

export default function SiteFooter() {
  const { pathname } = useLocation();
  if (isDraftHome(pathname.replace(/(.)\/$/, "$1"))) return <DraftFooter />;

  return (
    <footer className="ft no-print">
      <div className="s-wrap">
        <div className="ft-cols">
          <div className="ft-brand">
            <img src={logo} alt="DollarFar.com: Plan, Retire, Travel, Live Better for Less" width={126} height={96} loading="lazy" />
            <p>
              Free retirement tools, with personal help when you want it. A
              service of RetireHow Inc., Toronto, Ontario, Canada.
            </p>
            <ul className="ft-social">
              {SOCIAL.map(({ name, href, Icon }) => (
                <li key={name}><a href={href} aria-label={name} title={name}><Icon size={22} aria-hidden="true" /></a></li>
              ))}
            </ul>
          </div>
          <nav aria-label="Free tools">
            <h2>Free tools</h2>
            <ul>
              {TOOLS.slice(0, 3).map((t) => <li key={t.path}><Link to={t.path}>{t.name}</Link></li>)}
              <li><Link className="ft-all" to="/tools">See all {TOOLS.length} tools</Link></li>
            </ul>
          </nav>
          <nav aria-label="DollarFar">
            <h2>DollarFar</h2>
            <ul>
              <li><Link to="/about">About Rao Movva</Link></li>
              <li><Link to="/resources">Learn</Link></li>
              <li><Link to="/book-landing">Retire How? the book</Link></li>
              <li><a href={RETIREHOW_URL}>RetireHow</a></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div className="ft-talk">
            <h2>Talk to us</h2>
            <ul>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a></li>
            </ul>
            <Link className="s-btn s-btn-main" to="/human-guidance">Book a meeting <ArrowRight size={20} aria-hidden="true" /></Link>
          </div>
        </div>
        <nav className="ft-rules" aria-label="Policies">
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
        <p className="ft-small">
          DollarFar’s tools and sessions are for education. They are not
          financial, investment, tax, legal or insurance advice. Results are
          estimates based on the numbers you enter, and actual results will differ.
        </p>
        <p className="ft-small">
          This site is protected by reCAPTCHA. The Google{" "}
          <a href="https://policies.google.com/privacy">Privacy Policy</a> and{" "}
          <a href="https://policies.google.com/terms">Terms of Service</a> apply.
          © {new Date().getFullYear()} RetireHow Inc.
        </p>
      </div>
    </footer>
  );
}
