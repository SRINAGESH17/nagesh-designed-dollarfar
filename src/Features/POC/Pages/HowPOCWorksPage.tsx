import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useTitle from "../../../hooks/useTitle";

export default function HowPOCWorksPage() {
  useTitle("DollarFar | How POC Works");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const navigate = useNavigate();
  return (
    <div className="min-h-screen  dark:bg-[#0f1720] dark:text-gray-200 py-8 print:bg-white print:py-0 md:px-10 px-3 text-xl">
      <div>
        {/* Brand Bar */}
        <div className="mb-[16px] flex flex-wrap items-center justify-between gap-[14px] dark:text-gray-400">
          <div className="font-extrabold whitespace-nowrap dark:text-teal-100">
            <button
              onClick={() => navigate(-1)}
              className="hover:bg-brand-navy hover:text-text-white border-[1px]  active:scale-95 rounded-button px-6 py-3 transition font-bold flex items-center gap-3"
            >
              <Icon icon="ep:back" width="24" height="24" />
              <span>Go Back</span>
            </button>
          </div>
          <div>Plan · Retire · Travel · Live Better for Less</div>
        </div>

        {/* Card */}
        <section className="bg-white dark:bg-[#1a2430] border border-[rgba(18,48,74,.14)] dark:border-gray-700 rounded-[18px] print:shadow-none overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-[#1ca8a8] to-[rgba(28,168,168,.55)]" />

          <div className="md:px-10 px-3 md:py-8 py-3">
            {/* Header */}
            <h1 className="text-3xl font-bold dark:text-white mb-2">
              How the Proof-of-Concept Works
            </h1>

            <p className="font-medium max-w-[95ch] mb-4">
              The Proof-of-Concept is a small, real-world test of comfort-first
              seasonal living in Vijayawada — designed to replace assumptions
              with lived experience. Participants typically consider 1, 2, or
              the full 3 months (Dec–Feb).
            </p>

            {/* Meta */}
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[rgba(18,48,74,.14)] dark:border-gray-600 dark:bg-[#111a24] font-semibold">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#0d6464] shadow-[0_0_0_4px_rgba(28,168,168,.14)]"
                  aria-hidden="true"
                ></span>
                <strong>Base:</strong> Vijayawada
              </span>

              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[rgba(18,48,74,.14)] dark:border-gray-600 dark:bg-[#111a24] font-semibold">
                <strong>Window:</strong> Dec 2026 · Jan 2027 · Feb 2027
              </span>

              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[rgba(18,48,74,.14)] dark:border-gray-600 dark:bg-[#111a24] font-semibold">
                <strong>Cohort:</strong> small, limited group
              </span>

              <div className="  dark:text-gray-400 mt-1">
                Participants only pay what it actually costs us to coordinate
                housing, support, and experiences. This is a cost-recovery
                Proof-of-Concept designed to test real-world living — not a
                packaged or marked-up program.
              </div>
            </div>

            {/* Cost Notice */}
            <div className=" dark:bg-[#111a24] border border-[rgba(18,48,74,.12)] dark:border-gray-600 border-l-4 border-[#12304a] rounded-xl p-4 mb-4">
              <strong className=" dark:text-white">
                Cost-recovery context (current assumptions):
              </strong>{" "}
              US$2,100–4,000 / CA$2,800–5,300 / £1,700–3,200 per month
              <div className=" dark:text-gray-400 mt-2">
                Based on premium housing, day-to-day living, optional helpers
                (if used), ride-hailing, occasional English-speaking driver
                support, and modest cultural activities. Costs are assumed per
                individual participant, per apartment. For couples sharing an
                apartment, housing costs are not duplicated; additional costs
                typically relate only to domestic travel or optional
                experiences.
              </div>
            </div>

            {/* What this is */}
            <div className=" dark:bg-[#111a24] border border-[rgba(18,48,74,.12)] dark:border-gray-600 border-l-4 border-[#e48338] rounded-xl p-4 mb-10">
              <strong>What this is:</strong> a guided, comfort-first trial with
              vetted housing options and ongoing concierge coordination.
              <div className="  dark:text-gray-400 mt-2">
                <strong>What this isn’t:</strong> a packaged tour. It’s a
                practical test of daily living, routine, and comfort — with
                support available on request.
              </div>
            </div>

            {/* Who this is for */}
            <div className="mb-10">
              <h2 className="text-2xl font-semibold border-l-4 border-[#f28b3c] pl-3 dark:text-white mb-3">
                Who this is for
              </h2>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: "Winter escape for retirees from colder countries",
                    items: [
                      "Prefer vetted housing, calm routine, and coordinated basics",
                      "Want warmer weather and a slower pace without “figuring it out alone”",
                    ],
                  },
                  {
                    title:
                      "People who want to test daily life before making long-term decisions",
                    items: [
                      "Want to experience daily routines, mobility, healthcare access, and social rhythm before deciding",
                      "Care about practical comfort, safety, and predictability",
                    ],
                  },
                  {
                    title:
                      "Retirees interested in immersive travel and cultural participation in India",
                    items: [
                      "Interested in domestic travel, festivals, community events",
                      "Open to immersive experiences (timing/availability varies)",
                    ],
                  },
                ].map((box, i) => (
                  <div
                    key={i}
                    className="border border-[rgba(18,48,74,.12)] dark:border-gray-700 rounded-xl p-4 dark:bg-[#111a24]"
                  >
                    <h3 className="font-extrabold text-brand-blue mb-2">
                      {box.title}
                    </h3>
                    <ul className="list-disc pl-5 space-y-3">
                      {box.items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Included */}
            <div className="mb-10">
              <h2 className="text-2xl font-semibold border-l-4 border-[#f28b3c] pl-3 dark:text-white mt-8 mb-3">
                What’s included (the essentials)
              </h2>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {/* Same structured boxes preserved exactly */}
                <div className="border dark:border-gray-700 rounded-xl p-4 dark:bg-[#111a24]">
                  <h3 className="font-extrabold text-brand-blue mb-2">
                    Housing & routine
                  </h3>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>Vetted premium housing options (coordinated)</li>
                    <li>Comfort-first setup for daily living</li>
                    <li>Orientation to the local area and routine</li>
                  </ul>
                </div>

                <div className="border dark:border-gray-700 rounded-xl p-4 dark:bg-[#111a24]">
                  <h3 className="font-extrabold text-brand-blue mb-2">
                    Support & coordination (available throughout the stay)
                  </h3>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>Ongoing concierge support throughout the stay</li>
                    <li>SIM / Wi-Fi setup and local connectivity support</li>
                    <li>Transportation coordination on request</li>
                    <li>
                      Introductions to hospitals, clinics, and wellness centers
                    </li>
                    <li>Assistance arranging household help on request</li>
                  </ul>
                </div>

                <div className="border dark:border-gray-700 rounded-xl p-4 dark:bg-[#111a24]">
                  <h3 className="font-extrabold text-brand-blue mb-2">
                    Optional experiences
                  </h3>
                  <ul className="list-disc pl-5 space-y-3">
                    <li>Regional trips and domestic travel coordination</li>
                    <li>Immersive living experiences</li>
                    <li>Culture & agriculture</li>
                  </ul>
                  <div className=" dark:text-gray-400 mt-2">
                    Some experiences are occasional and invitation-based;
                    availability depends on timing and local context.
                  </div>
                </div>
              </div>
            </div>

            {/* The Right Next Step */}
            <div>
              <h2 className="text-2xl font-semibold border-l-4 border-[#f28b3c] pl-3 dark:text-white mt-8 mb-2">
                The right next step
              </h2>

              <div className="  dark:text-gray-400 mb-3">
                If a tool result raised questions — or you arrived from an
                article/video — pick the next step that matches where you are
                right now.
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {/* Still unsure */}
                <div className="border border-[rgba(18,48,74,.12)] dark:border-gray-700 rounded-xl p-4 dark:bg-[#111a24] flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-brand-blue mb-2">
                      If you’re still unsure
                    </h3>
                    <p className=" dark:text-gray-400">
                      Use a quick readiness check to clarify your planning
                      basics before going deeper.
                    </p>
                  </div>
                  <div className="flex justify-start mt-3">
                    <Link to="/readiness-checklist">
                      <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                        {" "}
                        Readiness Checklist
                      </button>
                    </Link>
                  </div>
                </div>

                {/* Open to timing */}
                <div className="border border-[rgba(18,48,74,.12)] dark:border-gray-700 rounded-xl p-4 dark:bg-[#111a24] flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-brand-blue mb-2">
                      If you’re open to the POC timing
                    </h3>
                    <p className=" dark:text-gray-400">
                      Use the short fit form — it’s an exploratory submission to
                      assess alignment (not a payment or a commitment).
                    </p>
                  </div>
                  <div className="flex justify-start mt-3">
                    <Link to="/poc-fit">
                      <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                        POC Fit — Short Form
                      </button>
                    </Link>
                  </div>
                </div>

                {/* Want clarity first */}
                <div className="border border-[rgba(18,48,74,.12)] dark:border-gray-700 rounded-xl p-4 dark:bg-[#111a24] flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-brand-blue mb-2">
                      If you want clarity first
                    </h3>
                    <p className=" dark:text-gray-400">
                      Some people want to discuss trade-offs and options before
                      considering a program.
                    </p>
                  </div>
                  <div className="flex justify-start mt-3">
                    <Link to="/human-guidance">
                      <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                        Human Guidance (C$199)
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              <Link to="/vijayawada-base">
                <button className="border border-gray-300 hover:bg-brand-navy hover:text-text-white active:scale-95 rounded-button px-6 py-3 transition font-bold">
                  Why Vijayawada works as a base
                </button>
              </Link>
              <Link to="/tools">
                <button className="border border-gray-300 hover:bg-brand-navy hover:text-text-white active:scale-95 rounded-button px-6 py-3 transition font-bold">
                  Run a free tool
                </button>
              </Link>
              <Link to="/poc-bridge">
                <button className="border border-gray-300 hover:bg-brand-navy hover:text-text-white active:scale-95 rounded-button px-6 py-3 transition font-bold">
                  Back to POC options
                </button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
