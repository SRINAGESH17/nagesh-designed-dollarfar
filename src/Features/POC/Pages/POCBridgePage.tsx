import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useTitle from "../../../hooks/useTitle";

export default function POCBridgePage() {
  useTitle("DollarFar | POC Bridge");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const navigate = useNavigate();
  return (
    <div
      className="py-8
      dark:bg-gray-950 dark:text-gray-100 md:px-10 px-3 text-xl"
    >
      {/* Brand Bar */}
      <div className="mb-[16px] flex flex-wrap items-center justify-between gap-[14px] dark:text-gray-400">
        <div className="font-extrabold whitespace-nowrap dark:text-blue-100">
          <button
            onClick={() => navigate(-1)}
            className="hover:bg-brand-navy hover:text-text-white border-[1px]  active:scale-95 rounded-button px-6 py-3 transition font-bold flex items-center gap-3"
          >
            <Icon icon="ep:back" width="24" height="24" />
            <span>Go Back</span>
          </button>
        </div>
        <div className="text-right">
          Plan · Retire · Travel · Live Better for Less
        </div>
      </div>

      {/* Card */}
      <section
        className="card bg-white rounded-[18px]
        border border-[rgba(18,48,74,.10)] overflow-hidden
        dark:bg-gray-900 dark:border-gray-700"
        aria-label="POC Bridge Panel"
      >
        <div className="card-top h-[8px] bg-gradient-to-r from-[#1ca8a8] to-[rgba(28,168,168,.6)]" />

        <div className="card-body md:p-[34px] p-3">
          {/* Kicker */}
          <div
            className="kicker inline-flex items-center gap-[10px] font-extrabold text-[#12304a]
            bg-[rgba(28,168,168,.10)] border border-[rgba(28,168,168,.22)]
            px-[12px] py-[8px] rounded-full mb-[14px]
            dark:bg-teal-900/30 dark:border-teal-700 dark:text-teal-300"
          >
            <span
              className="dot w-[10px] h-[10px] rounded-full bg-[#0d6464]
              shadow-[0_0_0_4px_rgba(28,168,168,.15)]"
              aria-hidden="true"
            />
            Proof-of-Concept — Bridge
          </div>

          {/* H1 */}
          <h1 className="text-3xl tracking-[-.4px] text-[#12304a] mb-[10px] dark:text-teal-400 font-bold">
            Check Fit First — Then Decide Your Next Step
          </h1>

          <p className="subhead max-w-[82ch] mb-[16px] dark:text-gray-400">
            This page helps you assess whether the Proof-of-Concept is worth
            exploring — and what to do if it isn’t.
          </p>

          {/* Notice */}
          <div
            className="notice bg-[rgba(18,48,74,.06)]
            border border-[rgba(18,48,74,.12)]
            border-l-[6px] border-l-[#12304a]
            p-[14px] rounded-[12px]
             font-extrabold
            mb-10
            dark:bg-gray-800 dark:border-gray-700 dark:border-l-teal-400 dark:text-teal-300"
          >
            This is an exploratory screening path. It is not financial advice,
            and no products, investments, or insurance are offered or sold.
          </div>

          {/* Section 1 */}
          <div className="section mb-10">
            <h2 className="text-2xl border-l-[6px] border-l-[#f28b3c] pl-[12px] mb-[12px] dark:text-teal-400 font-bold">
              What the Proof-of-Concept Is
            </h2>

            <p>
              The Proof-of-Concept is a limited, real-world test of seasonal
              living designed to study how daily routine, comfort, costs, and
              environment can affect how retirement feels — beyond spreadsheets.
            </p>

            <p>
              The initial learning hub is Vijayawada (Andhra Pradesh, India),
              with occasional curated outings (for example, beach walks and
              cultural experiences). The purpose is learning through lived
              experience — so future decisions can be made with greater clarity.
            </p>

            <div
              className="navy-block mt-[14px] bg-[#12304a] text-white rounded-[14px]
              p-[14px] border border-[rgba(18,48,74,.14)]
              dark:bg-teal-700"
            >
              <strong>Important:</strong> This is a learning program with
              limited capacity. It does not promise outcomes, savings, or
              lifestyle transformations. It exists to replace assumptions with
              lived experience.
            </div>
          </div>

          {/* Section 2 */}
          <div className="section mb-10">
            <h2 className="text-2xl border-l-[6px] border-l-[#f28b3c] pl-[12px] mb-[12px] dark:text-teal-400 font-bold">
              Choose Your Next Step
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-[14px] mt-[12px]">
              {/* Tile 1 */}
              <div className="tile bg-[rgba(18,48,74,.04)] border border-[rgba(18,48,74,.10)] rounded-[14px] p-[14px] dark:bg-gray-800 dark:border-gray-700">
                <h3 className="text-brand-blue font-semibold mb-[6px] dark:text-teal-300">
                  1) Read the full explanation
                </h3>
                <p className="mb-[10px] dark:text-gray-400">
                  Best if you want details on scope, limits, what’s included,
                  and how the Proof-of-Concept is structured.
                </p>
                <Link to="/how-poc-works">
                  <div className="flex justify-end">
                    <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                      How the Proof-of-Concept Works
                    </button>
                  </div>
                </Link>
              </div>

              {/* Tile 2 */}
              <div className="tile bg-[rgba(18,48,74,.04)] border border-[rgba(18,48,74,.10)] rounded-[14px] p-[14px] dark:bg-gray-800 dark:border-gray-700">
                <h3 className="text-brand-blue font-semibold mb-[6px] dark:text-teal-300">
                  2) Check if the Proof-of-Concept may be a fit
                </h3>
                <p className="mb-[10px] dark:text-gray-400">
                  A brief, exploratory screening step to assess readiness and
                  alignment. This is not planning or advice.
                </p>
                <Link to="/poc-fit">
                  <div className="flex justify-end">
                    <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                      Check Fit (Short Form)
                    </button>
                  </div>
                </Link>
              </div>

              {/* Tile 3 */}
              <div className="tile bg-[rgba(18,48,74,.04)] border border-[rgba(18,48,74,.10)] rounded-[14px] p-[14px] dark:bg-gray-800 dark:border-gray-700">
                <h3 className="text-brand-blue font-semibold mb-[6px] dark:text-teal-300">
                  3) Prefer clarity on your numbers first?
                </h3>
                <p className="mb-[10px] dark:text-gray-400">
                  If you want help interpreting tool results and trade-offs,
                  Human Guidance is a separate clarity service.
                </p>
                <Link to="/human-guidance">
                  <div className="flex justify-end">
                    <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                      Book A Meeting (C$199)
                    </button>
                  </div>
                </Link>
              </div>

              {/* Tile 4 */}
              <div className="tile bg-[rgba(18,48,74,.04)] border border-[rgba(18,48,74,.10)] rounded-[14px] p-[14px] dark:bg-gray-800 dark:border-gray-700">
                <h3 className="text-brand-blue font-semibold mb-[6px] dark:text-teal-300">
                  4) Return to free tools
                </h3>
                <p className="mb-[10px] dark:text-gray-400">
                  Suggested starting point: begin with the 60-Second Retirement
                  Simulator, then the Cost-of-Living Comparison.
                </p>
                <Link to="/tools">
                  <div className="flex justify-end">
                    <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                      Run a Free Tool
                    </button>
                  </div>
                </Link>
              </div>
            </div>

            <p className="note mt-[14px] dark:text-gray-400">
              If you choose “Check Fit,” the next step is a short form. If
              there’s alignment, a brief screening conversation may follow. The
              goal is to confirm fit — not to provide planning or advice.
            </p>
          </div>

          {/* Section 3 */}
          <div className="section mb-10">
            <h2 className="text-2xl border-l-[6px] border-l-[#f28b3c] pl-[12px] mb-[12px] dark:text-teal-400 font-bold">
              What the Screening Conversation Covers
            </h2>
            <ul className="list-inside list-disc space-y-2">
              <li>
                Scope and expectations (what the Proof-of-Concept includes and
                does not include)
              </li>
              <li>Comfort-first needs, constraints, and readiness</li>
              <li>Whether this should be explored now, later, or not at all</li>
              <li>
                What next step makes sense: tools only, Human Guidance, or
                Proof-of-Concept screening
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="section">
            <h2 className="text-2xl border-l-[6px] border-l-[#f28b3c] pl-[12px] mb-[12px] dark:text-teal-400 font-bold">
              Privacy
            </h2>
            <p className="note mt-[14px] dark:text-gray-400">
              If you submit the fit form, information is used only to review fit
              and arrange follow-up if appropriate. You can review our{" "}
              <Link
                to="/privacy-policy"
                className="underline text-blue-700 hover:text-blue-700"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
