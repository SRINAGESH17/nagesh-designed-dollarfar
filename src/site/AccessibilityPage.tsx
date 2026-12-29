import PageHead from "./PageHead";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "./config";

export default function AccessibilityPage() {
  return (
    <>
      <PageHead title="Accessibility">We want everyone to be able to use DollarFar.</PageHead>
      <section className="s-sec">
        <div className="s-wrap s-prose">
          <h2>What we aim for</h2>
          <p>
            We use the Web Content Accessibility Guidelines (WCAG) 2.0, Level
            AA, as our goal. That means readable text and colours, pages that
            work with a keyboard, and labels for screen readers.
          </p>
          <h2>Known limits</h2>
          <p>
            Some charts and older reference pages may be harder to use with a
            screen reader. The payment form and videos come from Stripe and
            YouTube, and we do not control how they work.
          </p>
          <h2>Tell us about a problem</h2>
          <p>
            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or call{" "}
            <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>. Tell us which page
            you were on and what happened. You can also ask for any
            information here in another format.
          </p>
        </div>
      </section>
    </>
  );
}
