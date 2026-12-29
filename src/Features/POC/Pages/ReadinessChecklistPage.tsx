import { Icon } from "@iconify/react/dist/iconify.js";
import { useState, useMemo, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import RedStar from "../../../components/UI/RedStar";
import { toast } from "react-toastify";
import useTitle from "../../../hooks/useTitle";

type AnswerMap = {
  [key: string]: number | null;
};

const TOTAL_QUESTIONS = 10;

const SCALE_LABELS = [
  "Strongly Agree",
  "Agree",
  "Strongly Disagree",
  "Disagree",
  "Neutral",
];

const questions = [
  "My passport and key travel documents are valid for at least the next 12 months.",
  "I have a clear sense of my monthly budget and what I can comfortably spend abroad.",
  "I have thought about what happens to my home (house-sitting, rental, or keeping it vacant) while I’m away.",
  "I understand how my pensions and income will be deposited and accessed while abroad.",
  "I know who I would call locally if I needed help (health, logistics, or safety).",
  "I feel comfortable being away from my primary home for 4–12 weeks at a time.",
  "I have discussed seasonal travel plans with my spouse/partner or key family members.",
  "I’m aware of basic health, travel, and property insurance considerations for time abroad.",
  "I can imagine starting with a short “trial stay” before committing to longer seasons.",
  "I would welcome a structured concierge to help coordinate logistics for the first stay.",
];

export default function ReadinessChecklistPage() {
  useTitle("DollarFar | Readiness Checklist");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const navigate = useNavigate();
  const [showError, setShowError] = useState(false);
  const [answers, setAnswers] = useState<AnswerMap>(
    Object.fromEntries(questions.map((_, i) => [`q${i + 1}`, null])),
  );

  const [result, setResult] = useState<{
    title: string;
    body: string;
    next: string;
    error?: boolean;
  } | null>(null);

  const answeredCount = useMemo(
    () => Object.values(answers).filter((v) => v !== null).length,
    [answers],
  );

  const percent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);

  const handleChange = (key: string, value: number) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const calculateScore = () => {
    const { q1, q2, q3, q4, q5, q6, q7, q8, q9, q10 } = answers;
    if (!q1 || !q2 || !q3 || !q4 || !q5 || !q6 || !q7 || !q8 || !q9 || !q10) {
      toast.error("Please answer all the questions.", { autoClose: 10000 });
      return setShowError(true);
    }
    if (answeredCount < TOTAL_QUESTIONS) {
      setResult({
        title: "Please answer all questions.",
        body: "",
        next: "",
        error: true,
      });
      return;
    }

    const total = Object.values(answers).reduce(
      (sum, val) => sum! + (val || 0),
      0,
    );

    if (total! >= 36) {
      setResult({
        title: "You’re practically ready to test seasonal living",
        body: "Your documents, planning, and mindset look aligned for a short trial stay with light coordination.",
        next: "Next step: If you’re open to the Proof-of-Concept base and timing, you can proceed to the POC Fit — Short Form.",
      });
    } else if (total! >= 26) {
      setResult({
        title: "Solid foundation — a few gaps to close",
        body: "You have many pieces in place. A short planning conversation can help close the remaining gaps and reduce uncertainty.",
        next: "Next step: Consider Human Guidance, then return to the POC Fit form when you feel clearer.",
      });
    } else {
      setResult({
        title: "Great time to plan before you go",
        body: "Before booking a stay, you may benefit from clarifying documents, budget, and support. A structured planning session can help you map the practical steps.",
        next: "Next step: Start with Human Guidance or a free tool, then revisit this checklist.",
      });
    }
  };

  const [isSticky, setIsSticky] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (progressBarRef.current) {
        // Get the number
        const top = progressBarRef.current.getBoundingClientRect().top;

        // Use the number for logic
        setIsSticky(top <= 110);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {isSticky && (
        <div
          className="border rounded-xl bg-white p-4 mb-6 border-[rgba(18,48,74,0.12)] dark:bg-slate-700 dark:border-slate-600 fixed top-109"
          aria-label="Progress"
          style={{
            left: "50%",
            transform: "translateX(-50%)",
            maxWidth: "1150px",
            width: "100%",
          }}
        >
          <div className="font-bold dark:text-gray-300 mb-2">Progress</div>

          <div
            className="w-full h-2.5 dark:bg-slate-600 rounded-full overflow-hidden"
            role="progressbar"
            aria-label="Checklist progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <div
              className="h-full bg-gradient-to-r from-[#1ca8a8] to-[#f28b3c] transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className=" dark:text-gray-300 mt-2">
            {answeredCount} of {TOTAL_QUESTIONS} answered
          </div>
        </div>
      )}

      <div
        className="min-h-screen py-8
      dark:bg-slate-900 md:px-10 px-3 text-xl"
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
          <div
            className="dark:bg-slate-800 rounded-[18px]
          border border-[rgba(18,48,74,0.14)] dark:border-slate-700 overflow-hidden print:shadow-none"
          >
            <div className="h-2 bg-gradient-to-r from-[#1ca8a8] to-teal-300" />

            <div className="px-3 md:px-11 md:py-8 py-3">
              {/* Header */}
              <h1 className="text-3xl font-bold dark:text-white mb-2">
                Readiness Checklist
              </h1>

              <p className="dark:text-gray-300 mb-4">
                Practical readiness — documents, flexibility, and support — to
                help you see how close you are to testing seasonal living and
                what to do next.
              </p>

              {/* Meta Pills */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[rgba(18,48,74,0.14)] dark:bg-slate-700 dark:border-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f28b3c]" />
                  <strong>Purpose:</strong> clarity before commitments
                </span>
                <span className="px-3 py-2 rounded-full border border-[rgba(18,48,74,0.14)] dark:bg-slate-700 dark:border-slate-600">
                  <strong>Time:</strong> ~3 minutes
                </span>
                <span className="px-3 py-2 rounded-full border border-[rgba(18,48,74,0.14)] dark:bg-slate-700 dark:border-slate-600">
                  <strong>Scale:</strong> 10 questions
                </span>
              </div>

              {/* Progress */}
              <div
                className={`border rounded-xl p-4 mb-6 border-[rgba(18,48,74,0.12)] dark:bg-slate-700 dark:border-slate-600 sticky top-10 ${isSticky && "opacity-0"}`}
                aria-label="Progress"
                ref={progressBarRef}
              >
                <div className=" font-bold dark:text-gray-300 mb-2">
                  Progress
                </div>

                <div
                  className="w-full h-2.5 bg-gray-200 dark:bg-slate-600 rounded-full overflow-hidden"
                  role="progressbar"
            aria-label="Checklist progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#1ca8a8] to-[#f28b3c] transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <div className=" dark:text-gray-300 mt-2">
                  {answeredCount} of {TOTAL_QUESTIONS} answered
                </div>
              </div>

              {/* Questions */}
              <div className="space-y-5">
                {questions.map((question, index) => {
                  const key = `q${index + 1}`;
                  return (
                    <div
                      key={key}
                      className="border rounded-xl p-4 bg-white dark:bg-slate-800 border-[rgba(18,48,74,0.12)] dark:border-slate-600"
                    >
                      <div className="font-bold mb-3 dark:text-white">
                        {index + 1}. {question}
                        <RedStar />
                      </div>

                      <div className="grid gap-3">
                        {SCALE_LABELS.map((label, i) => {
                          const value = 5 - i;
                          return (
                            <label
                              key={value}
                              className="flex gap-2 items-center p-2 border rounded-lg cursor-pointer
                            border-[rgba(18,48,74,0.14)]
                            dark:bg-slate-700 dark:border-slate-600"
                            >
                              <input
                                type="radio"
                                name={key}
                                value={value}
                                checked={answers[key] === value}
                                onChange={() => handleChange(key, value)}
                                className="accent-[#12304a]"
                              />
                              {label}
                            </label>
                          );
                        })}
                      </div>
                      {showError && !answers[key] && (
                        <p className="text-red-700 font-semibold mt-1">
                          Please answer to this question.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap justify-center gap-3 mt-6 mb-4 print:hidden">
                <button
                  type="button"
                  onClick={calculateScore}
                  className="border border-gray-300 bg-brand-navy hover:bg-brand-blue text-text-white active:scale-95 rounded-button px-6 py-3 transition font-bold"
                >
                  See My Insight
                </button>

                <Link to="/poc-bridge">
                  <button className="border border-gray-300 hover:bg-brand-navy hover:text-text-white active:scale-95 rounded-button px-6 py-3 transition font-bold">
                    Back to Proof-of-Concept options
                  </button>
                </Link>
              </div>

              {/* Result */}
              {result && (
                <div
                  className={`mt-5 p-4 rounded-xl border ${
                    result.error
                      ? "border-red-400 bg-red-50 dark:bg-red-900/30"
                      : "border-blue-400 bg-blue-50 dark:bg-slate-700"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <div className="font-extrabold mb-2 dark:text-white">
                    {result.title}
                  </div>
                  {!result.error && (
                    <>
                      <div className="dark:text-gray-300">{result.body}</div>
                      <div className="mt-3 dark:text-gray-300">
                        {result.next}{" "}
                        <Link
                          to="/poc-fit"
                          className="underline text-blue-700 hover:text-blue-700"
                        >
                          POC Fit
                        </Link>{" "}
                        ·{" "}
                        <Link
                          to="/human-guidance"
                          className="underline text-blue-700 hover:text-blue-700"
                        >
                          Book A Meeting
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Help */}
              <p className="dark:text-gray-300 mt-4">
                <span className="text-orange-800">Tip:</span> If you want
                planning clarity first, explore{" "}
                <Link
                  to="/human-guidance"
                  className="underline text-blue-700 hover:text-blue-700"
                >
                  Book A Meeting
                </Link>
                . If you’re POC-ready, use the{" "}
                <Link
                  to="/poc-fit"
                  className="underline text-blue-700 hover:text-blue-700"
                >
                  POC Fit — Short Form
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
