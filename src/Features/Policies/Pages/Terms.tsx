import { Link } from "react-router-dom";
import PageHead from "../../../site/PageHead";

export default function Terms() {
  return (
    <>
      <PageHead title="Terms of use" />
      <section className="s-sec">
        <div className="s-wrap s-prose">

            <p>
              These terms explain how you may use RetireHow.com and
              DollarFar.com. They are written in plain language for clarity.
            </p>

            <div>
              Key point: DollarFar.com tools are for education and decision
              support. RetireHow.com services are operational support. Neither
              replaces professional advice.
            </div>
            <h2>
              Use of the Websites
            </h2>
            <p>
              You may browse and use our websites and tools for personal,
              non-commercial purposes, unless we explicitly agree otherwise in
              writing.
            </p>

            <h2>
              Educational Tools and No Professional Advice
            </h2>
            <p>
              DollarFar.com calculators and materials are provided for
              educational and informational purposes only. Results are estimates
              and depend on the information you enter. They are not financial,
              legal, tax, medical, or insurance advice, and should not be relied
              upon as such.
            </p>
            <p>
              You should consult qualified professionals for advice specific to
              your situation.
            </p>

            <h2>
              Proof-of-Concept (POC) Participation
            </h2>
            <p>
              If you apply to participate in a Proof-of-Concept, you understand
              that:
            </p>
            <ul>
              <li>
                The POC is exploratory and limited in size.
              </li>
              <li>
                Submitting an interest form does not guarantee participation.
              </li>
              <li>
                Participation begins with a conversation and mutual fit
                assessment.
              </li>
              <li>
                Outcomes are not guaranteed; learning is part of the purpose.
              </li>
            </ul>

            <h2>
              Acceptable Use
            </h2>
            <p>You agree not to:</p>
            <ul>
              <li>
                Attempt to interfere with site security or availability
              </li>
              <li>
                Copy, scrape, or reverse engineer tools in a way that violates
                law or our rights
              </li>
              <li>
                Use the websites to transmit harmful, unlawful, or abusive
                content
              </li>
            </ul>

            <h2>
              Intellectual Property
            </h2>
            <p>
              All content on these sites—including text, design, logos, and tool
              structure—is owned by RetireHow.com / DollarFar.com or licensed to
              us, and is protected by applicable intellectual property laws. You
              may not reproduce or republish it without permission, except for
              reasonable personal use.
            </p>

            <h2>
              Third-Party Links
            </h2>
            <p>
              Our sites may reference third-party websites or services. We do
              not control them and are not responsible for their content or
              practices.
            </p>

            <h2>
              Disclaimer and Limitation of Liability
            </h2>
            <p>
              We provide the websites and tools "as is" and "as available." To
              the fullest extent permitted by law, we disclaim warranties and
              are not liable for damages arising from your use of the sites,
              tools, or reliance on estimates.
            </p>

            <h2>
              Changes
            </h2>
            <p>
              We may update these terms as our sites and services evolve. When
              we update them, we will revise the "Last updated" date.
            </p>
            <p>
              <strong>Last updated:</strong>{" "}
              December 16, 2025
            </p>

            <h2>
              Contact
            </h2>
            <p>
              Questions about these terms can be sent through our contact page:
            </p>
            <p>
              <strong>Contact:</strong>{" "}
              <Link
                to="/contact"
              >
                /contact
              </Link>
            </p>
          
        </div>
      </section>
    </>
  );
}
