import { Link } from "react-router-dom";
import PageHead from "../../../site/PageHead";

export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy policy" />
      <section className="s-sec">
        <div className="s-wrap s-prose">

            <p>
              This page explains how RetireHow.com and DollarFar.com handle
              personal information on our websites, tools, and Proof-of-Concept
              (POC) participation forms.
            </p>

            <div>
              Plain-English commitment: we collect only what we need, use it
              only for its stated purpose, and do not sell personal information.
            </div>
            <h2>
              Who We Are
            </h2>
            <p>
              RetireHow.com provides comfort-first support and implementation
              services for seasonal living. DollarFar.com provides decision
              tools and calculators designed to help users build clarity before
              making lifestyle or financial changes.
            </p>

            <h2>
              Information We Collect
            </h2>

            <h3 style={{ fontWeight: 600, marginTop: "1rem" }}>
              Information you provide
            </h3>
            <ul>
              <li>
                Contact details (such as name and email) when you submit a form
                or request a conversation
              </li>
              <li>
                Responses you submit in interest forms, questionnaires, and
                feedback prompts
              </li>
              <li>
                Messages you send to us by email or through contact forms
              </li>
            </ul>

            <h3 style={{ fontWeight: 600, marginTop: "1rem" }}>
              Information collected automatically
            </h3>
            <ul>
              <li>
                Basic device and browser data (for example: IP address, browser
                type, approximate location, and pages visited)
              </li>
              <li>
                Cookie or similar identifiers used for site functionality,
                security, and analytics
              </li>
            </ul>

            <h2>Numbers you type into the tools</h2>
              <p>
                Most calculations happen in your own browser. The cost-of-living
                comparison sends the cities and amounts you choose to our server
                to look up prices. Some entries may stay in your browser so you
                can return to them. If you save or print a report, we store the
                name, email address and phone number you give us.
              </p>

              <h2>How We Use Information</h2>
            <p>We use information to:</p>
            <ul>
              <li>
                Review interest, assess fit, and schedule conversations for the
                Proof-of-Concept
              </li>
              <li>
                Provide requested information about our tools and services
              </li>
              <li>
                Maintain site security, improve performance, and understand
                usage patterns
              </li>
              <li>
                Improve program design and user experience using anonymized or
                aggregated insights
              </li>
            </ul>

            <h2>
              What We Do Not Do
            </h2>
            <ul>
              <li>We do not sell personal information.</li>
              <li>
                We do not use POC intake forms to build marketing lists without
                your consent.
              </li>
              <li>
                We do not share personal details with unrelated third parties.
              </li>
            </ul>

            <h2>
              Sharing and Service Providers
            </h2>
            <p>
              We may use trusted service providers (for example, website
              hosting, analytics, and email tools) to operate our websites and
              support communications. Service providers are used only to deliver
              the service and are expected to protect information appropriately.
            </p>

            <p>The services DollarFar.com uses include:</p>
              <ul>
                <li>Stripe, to take card payments. We do not receive your card number.</li>
                <li>Google reCAPTCHA, to protect our forms from automated misuse.</li>
                <li>
                  Microsoft Clarity, to record how pages are used. It runs only if
                  you agree, and you can change your mind with “Analytics choice”
                  at the bottom of every page.
                </li>
                <li>YouTube, when you press play on a video.</li>
                <li>Email and hosting providers that deliver our messages and website.</li>
              </ul>
              <p>
                Some of these companies store information outside Canada, where
                other laws apply.
              </p>

              <h2>Retention</h2>
            <p>
              We retain personal information only as long as needed for the
              stated purpose (for example, managing POC intake and follow-up).
              We may retain anonymized or aggregated information to improve
              future program design and reporting.
            </p>

            <h2>
              Your Choices
            </h2>
            <ul>
              <li>
                You may request access, correction, or deletion of your personal
                information.
              </li>
              <li>
                You may opt out of non-essential cookies where applicable.
              </li>
              <li>
                You may request that we stop contacting you at any time.
              </li>
            </ul>

            <h2>
              Contact
            </h2>
            <p>
              For privacy requests or questions, contact us using the page
              below:
            </p>
            <p>
              <strong>Contact:</strong>{" "}
              <Link
                to="/contact"
              >
                /contact
              </Link>
            </p>

            <h2>
              Updates to This Policy
            </h2>
            <p>
              We may update this policy as our sites and Proof-of-Concept
              learnings evolve. When we update it, we will revise the "Last
              updated" date.
            </p>
            <p>
              <strong>Last updated:</strong>{" "}
              December 29, 2026
            </p>
          
        </div>
      </section>
    </>
  );
}
