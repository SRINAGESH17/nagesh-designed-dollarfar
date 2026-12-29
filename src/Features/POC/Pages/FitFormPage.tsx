import { Icon } from "@iconify/react/dist/iconify.js";
import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RedStar from "../../../components/UI/RedStar";
import { toast } from "react-toastify";
import { useCreatePOCFitMutation } from "../../../redux/features/APIEndpoints/POCFit/POCFitApi";
import { showApiErrorToast } from "../../../utils/showApiErrorToast";
import useTitle from "../../../hooks/useTitle";
import { useRecaptchaToken } from "../../../hooks/useRecaptchaToken";

type FormDataType = {
  name: string;
  email: string;
  phone: string;
  origin: string;
  otherOrigin: string;
  openVja: string;
  months: string;
  duration: string;
  party: string;
  priorities: string[];
  notes: string;
};

export default function FitFormPage() {
  useTitle("DollarFar | Fit Form");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    email: "",
    phone: "",
    origin: "",
    otherOrigin: "",
    openVja: "",
    months: "",
    duration: "",
    party: "",
    priorities: [],
    notes: "",
  });
  const [showError, setShowError] = useState(false);

  const getGooglRecaptchaToken = useRecaptchaToken();

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleCheckbox = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      priorities: prev.priorities.includes(value)
        ? prev.priorities.filter((item) => item !== value)
        : [...prev.priorities, value],
    }));
  };

  const [createPOCFit, { isLoading, isError, error }] =
    useCreatePOCFitMutation(undefined);

  useEffect(() => {
    if (isError && !isLoading && error) {
      showApiErrorToast(error);
    }
  }, [isLoading, isError, error]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const {
      duration,
      email,
      phone,
      months,
      name,
      openVja,
      origin,
      party,
      priorities,
    } = formData;

    if (
      !duration ||
      !email ||
      !phone ||
      !months ||
      !name ||
      !openVja ||
      !origin ||
      !party ||
      !priorities.length
    ) {
      toast.error("Please fill in the required fields.");
      return setShowError(true);
    }

    try {
      const recaptchaToken = await getGooglRecaptchaToken("df_poc_fit");
      const res = await createPOCFit({ ...formData, recaptchaToken });
      if (res?.error) return;
      toast.success(
        "Your form is submitted successfully. We will contact you sooner.",
        { autoClose: 5000 },
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      return;
    }


    // Reset the form
    setFormData({
      name: "",
      email: "",
      phone: "",
      origin: "",
      otherOrigin: "",
      openVja: "",
      months: "",
      duration: "",
      party: "",
      priorities: [],
      notes: "",
    });
    setShowError(false);
  };

  const prioritiesList = [
    "Vetted premium housing",
    "Ongoing concierge support",
    "Healthcare access",
    "Transportation & mobility",
    "Calm daily routine & pace",
    "Domestic travel within India",
    "Immersive living experiences (festivals, weddings, community events)",
    "Culture & agriculture (local clubs, farming regions, arts & dance)",
  ];

  return (
    <div
      className="
      min-h-screen
      dark:bg-slate-900
       dark:text-gray-200
      py-8 md:px-10 px-3 text-xl"
    >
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

        {/* Card */}
        <section
          aria-label="POC Fit — Short Form"
          className="bg-white dark:bg-slate-800 rounded-[18px] border border-[rgba(18,48,74,.10)] dark:border-slate-700 overflow-hidden"
        >
          <div className="h-2 bg-gradient-to-r from-[#1ca8a8] to-teal-300" />

          <div className="md:px-11 px-3 md:py-10 py-3">
            {/* Header */}
            <h1 className="text-2xl sm:text-3xl tracking-tight mb-2 text-[#12304a] dark:text-white font-bold leading-tight">
              Proof-of-Concept — Fit Check
            </h1>

            <p className="mb-5 text-[15.5px] text-gray-600 dark:text-gray-400 ">
              A short, exploratory form to assess timing and alignment. If there
              appears to be a fit, the next step is a brief screening
              conversation.
            </p>

            {/* Pills */}
            <div className="flex flex-wrap gap-3 my-5">
              <span className="flex items-center gap-2 px-3 py-2 rounded-full border border-[rgba(18,48,74,.14)] dark:border-slate-600 bg-[#12304a]/10 dark:bg-slate-700 text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0d6464]" />
                <strong>Base:</strong> Vijayawada (Andhra Pradesh)
              </span>

              <span className="px-3 py-2 rounded-full border border-[rgba(18,48,74,.14)] dark:border-slate-600 bg-[#12304a]/10 text-sm dark:bg-slate-700">
                <strong>Window:</strong> Dec 2026 · Jan 2027 · Feb 2027
              </span>

              <span className="px-3 py-2 rounded-full border border-[rgba(18,48,74,.14)] dark:border-slate-600 bg-[#12304a]/10 text-sm dark:bg-slate-700">
                <strong>Cohort:</strong> small, limited group
              </span>
            </div>

            {/* Notice */}
            <div className="bg-[#12304a]/10 dark:bg-[#12304a]/20 border border-[#12304a]/20 dark:border-[#12304a]/30 border-l-[5px] border-l-[#12304a] dark:border-l-[#12304a] p-3 rounded-xl text-[#12304a] dark:text-gray-200 font-semibold text-sm mt-3 mb-1">
              Cost-recovery context (current assumptions):{" "}
              <strong>
                US$2,100–4,000 / CA$2,800–5,300 / £1,700–3,200 per month
              </strong>
              .
            </div>

            {/* Quicklinks */}
            <div className="flex justify-center flex-wrap gap-3 my-8">
              <Link to="/vijayawada-base">
                <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                  Why Vijayawada works as a base
                </button>
              </Link>

              <Link to="/how-poc-works">
                <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                  How the Proof-of-Concept works
                </button>
              </Link>

              <Link to="/human-guidance">
                <button className="bg-brand-navy text-text-white hover:bg-brand-navyHover active:scale-95 rounded-button px-6 py-3 transition font-bold">
                  Prefer clarity first (C$199)
                </button>
              </Link>
            </div>

            {/* Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-10 mt-10">
                {/* CONTACT */}
                <div>
                  <h2 className="mt-4 mb-2 text-lg font-semibold text-[#12304a] dark:text-white pl-3 border-l-4 border-[#f28b3c] dark:border-[#f28b3c]">
                    Contact Information
                  </h2>

                  <div className="grid gap-4 md:grid-cols-2">
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="font-extrabold text-[#12304a] dark:text-gray-200 text-sm">
                        Full name
                        <RedStar />
                      </label>
                      <input
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter full name"
                        className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all"
                      />
                      {!formData.name && showError && (
                        <p className="text-red-700 font-semibold text-sm">
                          This field is required*
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="font-extrabold text-[#12304a] dark:text-gray-200 text-sm">
                        Email
                        <RedStar />
                      </label>
                      <input
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="Enter email"
                        className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all"
                      />
                      {!formData.email && showError && (
                        <p className="text-red-700 font-semibold text-sm">
                          This field is required*
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className=" font-extrabold text-[#12304a] dark:text-gray-200 text-sm">
                        Phone
                        <RedStar />
                      </label>
                      <input
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="tel"
                        placeholder="Enter phone"
                        className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all"
                      />
                      {!formData.phone && showError && (
                        <p className="text-red-700 font-semibold text-sm">
                          This field is required*
                        </p>
                      )}
                    </div>

                    {/* Origin */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="origin" className="font-extrabold text-[#12304a] dark:text-gray-200 text-sm">
                        Primary location
                        <RedStar />
                      </label>

                      <select
                        id="origin"
                        value={formData.origin}
                        onChange={handleChange}
                        className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all"
                      >
                        <option value="">Select one</option>
                        <option value="Canada">Canada</option>
                        <option value="USA">USA</option>
                        <option value="UK">UK</option>
                        <option value="Other">Other</option>
                        <option value="Unsure">Unsure</option>
                      </select>
                      {!formData.origin && showError && (
                        <p className="text-red-700 font-semibold text-sm">
                          This field is required*
                        </p>
                      )}

                      {formData.origin === "Other" && (
                        <div className="mt-2">
                          <label htmlFor="otherOrigin" className="font-extrabold text-[#12304a] dark:text-gray-200 mb-1.5 text-sm block">
                            If Other, please specify
                          </label>
                          <input
                            id="otherOrigin"
                            value={formData.otherOrigin}
                            onChange={handleChange}
                            placeholder="Country / City"
                            className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all"
                          />
                          {!formData.otherOrigin && showError && (
                            <p className="text-red-700 font-semibold text-sm">
                              This field is required*
                            </p>
                          )}
                        </div>
                      )}

                      {formData.origin === "Unsure" && (
                        <div className=" dark:text-gray-400 mt-2">
                          If you’re unsure, a quick readiness checklist can help
                          you clarify what to plan next
                          <RedStar />.{" "}
                          <Link
                            to="/readiness-checklist"
                            className="underline text-blue-700 hover:text-blue-700"
                          >
                            Open the Readiness Checklist
                          </Link>
                          .
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* FIT BASICS */}
                <div>
                  <h2 className="mt-4 mb-2 text-lg font-semibold text-[#12304a] dark:text-white pl-3 border-l-4 border-[#f28b3c] dark:border-[#f28b3c]">
                    Fit basics
                  </h2>

                  {/* Open to Vijayawada */}
                  <div className="flex flex-col gap-2 mb-4">
                    <label htmlFor="openVja" className="font-extrabold text-[#12304a] dark:text-gray-200 text-sm">
                      Are you open to Vijayawada as the base?
                      <RedStar />
                    </label>

                    <select
                      id="openVja"
                      value={formData.openVja}
                      onChange={handleChange}
                      className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all"
                    >
                      <option value="">Select one</option>
                      <option value="Yes">Yes</option>
                      <option value="Maybe / Need to learn more">
                        Maybe / Need to learn more
                      </option>
                      <option value="No">No</option>
                    </select>

                    {formData.openVja === "maybe" && (
                      <div className="  dark:text-gray-400 mt-2">
                        Want to learn more about Vijayawada as a base?{" "}
                        <Link
                          to="/vijayawada-base"
                          className="underline text-blue-700 hover:text-blue-700"
                        >
                          Open the Vijayawada Base page
                        </Link>
                      </div>
                    )}
                    {!formData.openVja && showError && (
                      <p className="text-red-700 font-semibold text-sm">
                        This field is required*
                      </p>
                    )}
                  </div>

                  {/* Months */}
                  <div className="flex flex-col gap-2 mb-4">
                    <label htmlFor="months" className="font-extrabold text-[#12304a] dark:text-gray-200 text-sm">
                      Which month(s) could realistically work for you?
                      <RedStar />
                    </label>
                    <select
                      id="months"
                      value={formData.months}
                      onChange={handleChange}
                      className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all"
                    >
                      <option value="">Select one</option>
                      <option value="December 2026">December 2026</option>
                      <option value="January 2027">January 2027</option>
                      <option value="February 2027">February 2027</option>
                      <option value="Unsure">Unsure</option>
                    </select>
                    {!formData.months && showError && (
                      <p className="text-red-700 font-semibold text-sm">
                        This field is required*
                      </p>
                    )}
                  </div>

                  {/* Duration */}
                  <div className="flex flex-col gap-2 mb-4">
                    <label htmlFor="duration" className="font-extrabold text-[#12304a] dark:text-gray-200 text-sm">
                      How long would you realistically consider participating?
                      <RedStar />
                    </label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all"
                    >
                      <option value="">Select one</option>
                      <option>1 month</option>
                      <option>2 months</option>
                      <option>3 months (Dec–Feb)</option>
                      <option>Unsure</option>
                    </select>
                    {!formData.duration && showError && (
                      <p className="text-red-700 font-semibold text-sm">
                        This field is required*
                      </p>
                    )}
                    <div className="dark:text-gray-400 text-base">
                      This helps us understand whether you’re considering one
                      month, two months, or the full Dec–Feb window.
                    </div>
                  </div>

                  {/* Party */}
                  <div className="flex flex-col gap-2 mb-6">
                    <label htmlFor="party" className="font-extrabold text-[#12304a] dark:text-gray-200 text-sm">
                      Who would be participating?
                      <RedStar />
                    </label>
                    <select
                      id="party"
                      value={formData.party}
                      onChange={handleChange}
                      className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all"
                    >
                      <option value="">Select one</option>
                      <option>Individual</option>
                      <option>Couple</option>
                      <option>Friends / small group</option>
                    </select>
                    {!formData.party && showError && (
                      <p className="text-red-700 font-semibold text-sm">
                        This field is required*
                      </p>
                    )}
                    <div className="text-base dark:text-gray-400">
                      This helps us plan housing and day-to-day support
                      appropriately.
                    </div>
                  </div>
                </div>

                {/* Seasonal priorities */}
                <div>
                  <h2 className=" text-lg font-semibold text-[#12304a] dark:text-white pl-3 border-l-4 border-[#f28b3c] dark:border-[#f28b3c] pb-2">
                    Seasonal living priorities
                    <RedStar />
                  </h2>

                  <div className="flex flex-col gap-3">
                    <label className="font-extrabold text-[#12304a] dark:text-gray-200 text-sm">
                      What matters most to you for seasonal living?{" "}
                      <span className=" dark:text-gray-400">
                        (Select all that apply)
                      </span>
                    </label>

                    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-3">
                      {prioritiesList.map((item, i) => (
                        <label
                          key={i}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[rgba(18,48,74,.20)] dark:border-slate-600 bg-white dark:bg-slate-700 cursor-pointer hover:bg-teal-50 text-base"
                        >
                          <input
                            checked={formData.priorities.includes(item)}
                            onChange={() => handleCheckbox(item)}
                            type="checkbox"
                            className="accent-[#12304a]"
                          />
                          {item}
                        </label>
                      ))}
                    </div>
                    {!formData.priorities.length && showError && (
                      <p className="text-red-700 font-semibold text-sm">
                        This field is required*
                      </p>
                    )}

                    <div className="text-base dark:text-gray-400">
                      Some experiences are occasional and invitation-based.
                      Availability depends on timing, location, and local
                      context.
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="notes" className="font-extrabold text-[#12304a] dark:text-gray-200 mb-1 text-sm">
                    Anything important we should know?
                  </label>
                  <textarea
                    id="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Optional — e.g., mobility needs, food constraints, comfort expectations, timing constraints"
                    className="w-full border border-[#12304a]/20 dark:border-gray-600 rounded-xl p-2.5 text-sm outline-none focus:border-[#1ca8a8] focus:shadow-[0_0_0_4px_rgba(28,168,168,0.35)] dark:bg-gray-800 dark:text-white transition-all h-36 resize-none"
                  />
                </div>

                {/* Before Submit */}
                <div className=" dark:bg-slate-700 border border-[rgba(18,48,74,.12)] dark:border-slate-600 rounded-xl p-4 mb-7">
                  <h2 className="font-bold border-l-[6px] border-[#f28b3c] pl-3 mb-2 dark:text-white text-2xl">
                    Before you submit
                  </h2>
                  <p className="text-base dark:text-gray-400">
                    If there appears to be alignment, the next step is a short
                    screening conversation. If it’s not the right fit right now,
                    we may suggest Human Guidance or returning to the free
                    tools.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap justify-center gap-4 mb-7">
                  {isLoading ? (
                    <button
                      type="submit"
                      className="text-text-white rounded-button px-6 py-3 transition font-bold bg-gray-400 cursor-not-allowed flex items-center gap-3"
                      disabled
                    >
                      <p>Submitting...</p>
                      <Icon
                        icon="line-md:loading-loop"
                        width="24"
                        height="24"
                      />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-block border-none bg-[#12304a] dark:bg-[#12304a] text-white py-2.5 px-3.5 rounded-xl font-extrabold tracking-wide text-sm cursor-pointer hover:brightness-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Submit for Fit Review
                    </button>
                  )}

                  <Link to="/tools">
                    <button className="border border-gray-300 text-base rounded-button px-6 py-3 transition font-bold">
                      Return to Free Tools
                    </button>
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
