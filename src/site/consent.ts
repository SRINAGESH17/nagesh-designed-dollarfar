/**
 * Analytics stay off until the visitor agrees, and the choice can be changed
 * at any time from the footer.
 */
const KEY = "df-analytics-choice";
const CLARITY_ID = "v901ajyabd";
export const OPEN_CONSENT_EVENT = "df-open-consent";
export type Choice = "yes" | "no" | null;

export const getChoice = (): Choice => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "yes" || v === "no" ? v : null;
  } catch {
    return null;
  }
};

export const loadAnalytics = () => {
  if (!import.meta.env.PROD) return;
  if (document.getElementById("df-clarity")) return;
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const w = window as any;
  w.clarity = w.clarity || function (...args: unknown[]) {
    (w.clarity.q = w.clarity.q || []).push(args);
  };
  const s = document.createElement("script");
  s.id = "df-clarity";
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(s);
};

export const saveChoice = (choice: "yes" | "no") => {
  const before = getChoice();
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    /* Private browsing: the choice lasts for this page only. */
  }
  if (choice === "yes") loadAnalytics();
  // Analytics already running can only be stopped by loading the page again.
  else if (before === "yes") window.location.reload();
};
