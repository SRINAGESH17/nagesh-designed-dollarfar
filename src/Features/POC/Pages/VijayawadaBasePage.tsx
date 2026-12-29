import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useTitle from "../../../hooks/useTitle";

export default function VijayawadaBasePage() {
  useTitle("DollarFar | Vijayawada Base");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const navigate = useNavigate();
  return (
    <div className="min-h-screen dark:bg-[#0f1720] dark:text-gray-200 py-8 print:bg-white md:px-10 px-3 text-xl">
      <div>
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

        {/* Card Section */}
        <section
          className="card dark:bg-gray-800 rounded-[18px] border border-[rgba(18,48,74,0.1)] overflow-hidden"
          aria-label="Why Vijayawada Works as a Base"
        >
          <div className="h-2 bg-gradient-to-r from-[#1ca8a8] to-[rgba(28,168,168,.55)]" />
          <div className="card-body p-3 md:p-9">
            <h1 className="text-3xl font-semibold dark:text-teal-400 mb-3 leading-tight">
              Why Vijayawada Works as a Base for Seasonal Living
            </h1>

            <p className="subhead text-gray-600 dark:text-gray-300 mb-4"></p>

            <div className="notice border  border-l-4 border-[#f28b3c] rounded-lg p-4 font-bold mb-4 dark:bg-gray-700 dark:border-gray-600 dark:border-l-teal-400 dark:text-teal-400">
              This page explains why Vijayawada works as a practical base for
              comfort-first seasonal living.
            </div>

            {/* Section: The base concept */}
            <div className="section mt-10">
              <h2 className="text-2xl text-black border-l-4 border-[#f28b3c] font-bold pl-3 mb-3 dark:text-teal-400">
                The base concept
              </h2>
              <p>
                For seasonal living, the best location is often not a
                “destination.” It’s a base — a place where daily routine is
                easy, comfort is reliable, and regional access is practical.
                Vijayawada’s strength is not spectacle. It’s consistency.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-3">
                <div className="tile border border-[rgba(18,48,74,0.1)] rounded-lg p-4 dark:bg-gray-700 dark:border-gray-600">
                  <strong>Comfort-first living</strong>
                  <br />A predictable routine with coordinated basics (arrival,
                  SIM/Wi‑Fi, transport, orientation), supported by vetted
                  premium housing, ongoing concierge support, and domestic help
                  or other assistance available on request, reduces uncertainty.
                </div>

                <div className="tile border border-[rgba(18,48,74,0.1)] rounded-lg p-4 dark:bg-gray-700 dark:border-gray-600">
                  <strong>Manageable pace</strong>
                  <br />A city scale that can feel calmer than mega-metros,
                  while still offering infrastructure and services comparable to
                  major metros.
                </div>

                <div className="tile border border-[rgba(18,48,74,0.1)] rounded-lg p-4 dark:bg-gray-700 dark:border-gray-600">
                  <strong>Regional reach</strong>
                  <br />
                  Nature, coastline, cultural experiences, and domestic travel
                  can be accessed without living inside tourist congestion.
                </div>
              </div>
            </div>

            {/* Section: What makes Vijayawada practical */}
            <div className="section mt-10">
              <h2 className="text-2xl text-black border-l-4 border-[#f28b3c] font-bold pl-3 mb-3 dark:text-teal-400">
                What makes Vijayawada practical
              </h2>

              <h3 className="text-brand-blue font-semibold dark:text-teal-300 mt-4">
                1) Daily life: stable, not chaotic
              </h3>
              <ul className="list-disc ml-5 mt-2 space-y-3 mb-8">
                <li>
                  Day-to-day services and errands can be handled without a
                  “vacation lifestyle.”
                </li>
                <li>
                  A rhythm that supports walking, routine, and rest — not just
                  sightseeing.
                </li>
                <li>
                  Connectivity and practical transport options that work for
                  longer stays.
                </li>
              </ul>

              <h3 className="text-brand-blue font-semibold dark:text-teal-300 mt-4">
                2) Comfort expectations: healthcare and support
              </h3>
              <ul className="list-disc ml-5 mt-2 space-y-3 mb-8">
                <li>
                  Access to private healthcare options is a core comfort-first
                  need.
                </li>
                <li>
                  Support is designed to be practical and calm — not intrusive.
                </li>
              </ul>

              <h3 className="text-brand-blue font-semibold dark:text-teal-300 mt-4">
                3) A base that supports slower domestic travel
              </h3>
              <ul className="list-disc ml-5 mt-2 space-y-3">
                <li>
                  Vijayawada works as a hub — enabling curated outings and
                  regional exploration while maintaining a stable home base.
                </li>
                <li>
                  In practice, this can mean occasional day trips and overnights
                  rather than constant movement.
                </li>
              </ul>
            </div>

            {/* Section: Engagement */}
            <div className="section mt-10">
              <h2 className="text-2xl text-black border-l-4 border-[#f28b3c] font-bold pl-3 mb-3 dark:text-teal-400">
                Engagement: how days stay meaningful
              </h2>
              <p>
                A seasonal stay can feel long if each day has no shape. What we
                are learning — through on-the-ground visits — is that engagement
                works best when it is light, repeatable, and optional.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-3">
                <div className="tile border border-[rgba(18,48,74,0.1)] rounded-lg p-4 dark:bg-gray-700 dark:border-gray-600">
                  <strong>Nature & green spaces</strong>
                  <br />
                  Nearby areas offer greenery and calm, useful for morning
                  routines and low-effort outings.
                </div>

                <div className="tile border border-[rgba(18,48,74,0.1)] rounded-lg p-4 dark:bg-gray-700 dark:border-gray-600">
                  <strong>Coastal access (occasional)</strong>
                  <br />
                  Excellent coastal options within a reasonable drive enable
                  beach walks and reset days — without living in a tourist zone.
                </div>

                <div className="tile border border-[rgba(18,48,74,0.1)] rounded-lg p-4 dark:bg-gray-700 dark:border-gray-600">
                  <strong>Short hikes / treks</strong>
                  <br />
                  Nearby trails and hill areas support “one-hour” style outings
                  that feel energizing, not exhausting.
                </div>
              </div>

              <p className="mt-2 text-orange-800 font-semibold">
                <b>Note:</b> Specific venues and routes are intentionally kept
                out of the public page and are shared later with confirmed
                participants.
              </p>
            </div>

            {/* Section: What we’re still learning */}
            <div className="section mt-10">
              <h2 className="text-2xl text-black border-l-4 border-[#f28b3c] font-bold pl-3 mb-3 dark:text-teal-400">
                What we’re still learning
              </h2>
              <p>
                Because this is a Proof-of-Concept, we are continuously
                refining: which routines create the best “daily feel,” what
                comfort preferences matter most, and how to structure optional
                experiences without over-scheduling.
              </p>
              <ul className="list-disc ml-5 mt-2 space-y-3">
                <li>
                  Housing and neighborhood fit across different comfort levels
                </li>
                <li>
                  Food preferences and “low spice” expectations with consistent
                  quality
                </li>
                <li>Outing design: frequency, distance, and energy level</li>
                <li>
                  How to keep the base calm while still making the experience
                  rich
                </li>
              </ul>
            </div>

            {/* Section: How this base is being tested */}
            <div className="section mt-10">
              <h2 className="text-2xl border-l-4 border-orange-500 pl-3 mb-3 dark:text-teal-400 font-bold">
                How this base is being tested
              </h2>
              <p>
                Vijayawada is the current base for a small Proof-of-Concept
                designed to test comfort-first seasonal living — not as a
                packaged product, but as a learning exercise grounded in lived
                experience.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-3">
                <div className="tile border border-[rgba(18,48,74,0.1)] rounded-lg p-4 dark:bg-gray-700 dark:border-gray-600">
                  <strong>Timing</strong>
                  <br />
                  December 2026 · January 2027 · February 2027
                </div>

                <div className="tile border border-[rgba(18,48,74,0.1)] rounded-lg p-4 dark:bg-gray-700 dark:border-gray-600">
                  <strong>Cohort</strong>
                  <br />
                  Small, limited group
                </div>

                <div className="tile border border-[rgba(18,48,74,0.1)] rounded-lg p-4 dark:bg-gray-700 dark:border-gray-600">
                  <strong>Nature</strong>
                  <br />
                  Cost‑recovery · learning‑oriented
                </div>
              </div>

              <p className="mt-3">
                <strong>Cost context (current assumptions):</strong>
                <br />
                Premium housing, day‑to‑day living, optional helpers (if used),
                ride‑hailing, occasional English‑speaking driver support, and
                modest cultural activities: <br />
                <br />
                <strong>
                  US$2,100–4,000 / CA$2,800–5,300 / £1,700–3,200 per month
                </strong>
              </p>

              <p className="text-orange-800 font-semibold mt-1 dark:text-gray-400">
                These figures reflect cost recovery only. Actual costs may be
                higher or lower depending on personal choices — which is exactly
                why the Proof‑of‑Concept exists: to replace assumptions with
                lived experience.
              </p>
            </div>

            {/* Section: Next step */}
            <div className="section mt-10">
              <h2 className="text-2xl text-black border-l-4 border-[#f28b3c] font-bold pl-3 mb-3 dark:text-teal-400">
                Next step
              </h2>
              <p>
                If you’re still exploring, start with the Proof-of-Concept
                Bridge Panel. If you want to check fit, use the short screening
                form. If you prefer clarity on numbers and trade-offs first,
                Human Guidance is a separate service.
              </p>

              <div className="flex flex-wrap gap-3 mt-3">
                <Link to="/poc-bridge">
                  <button className="border border-gray-300 hover:bg-brand-navy hover:text-text-white active:scale-95 rounded-button px-6 py-3 transition font-bold">
                    POC Bridge Panel
                  </button>
                </Link>
                <Link to="/how-poc-works">
                  <button className="border border-gray-300 hover:bg-brand-navy hover:text-text-white active:scale-95 rounded-button px-6 py-3 transition font-bold">
                    How the POC Works
                  </button>
                </Link>
                <Link to="/poc-fit">
                  <button className="border border-gray-300 hover:bg-brand-navy hover:text-text-white active:scale-95 rounded-button px-6 py-3 transition font-bold">
                    Check POC Fit (Short Form)
                  </button>
                </Link>
                <Link to="/human-guidance">
                  <button className="border border-gray-300 hover:bg-brand-navy hover:text-text-white active:scale-95 rounded-button px-6 py-3 transition font-bold">
                    Book A Meeting (C$199)
                  </button>
                </Link>
              </div>

              <div className="callout bg-brand-orange font-semibold rounded-2xl p-2 mt-5 text-white">
                <strong>Note:</strong> Vijayawada is the current
                Proof-of-Concept base. Program timing and cohort details are
                shared on the Proof-of-Concept pages.
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
