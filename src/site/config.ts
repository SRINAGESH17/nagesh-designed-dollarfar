/** Facts that appear in more than one place. Change them here only. */
export const SESSION_PRICE = "C$199";
export const CONTACT_EMAIL = "rao.movva@retirehow.com";
export const CONTACT_PHONE = "+1 (289) 815-3631";
export const CONTACT_PHONE_HREF = "tel:+12898153631";
export const RETIREHOW_URL = "https://retirehow.com";
export const SITE_URL = "https://dollarfar.com";

export type Tool = {
  path: string;
  name: string;
  question: string;
  summary: string;
  action: string;
};

/** The six free tools, in the order Rao recommends using them. */
export const TOOLS: Tool[] = [
  {
    path: "/retirement-simulator",
    name: "60-Second Retirement Simulator",
    question: "How long could my retirement money last?",
    summary:
      "Enter your savings, income and retirement age to see a year-by-year estimate.",
    action: "Start my free check",
  },
  {
    path: "/cost-of-living-comparison",
    name: "Cost-of-Living Comparison",
    question: "Would my income go further in another city?",
    summary:
      "Compare everyday prices, rent and utilities between more than 9,000 cities.",
    action: "Compare living costs",
  },
  {
    path: "/money-stretch",
    name: "Money Stretch Calculator",
    question: "Could spending part of the year away lower my costs?",
    summary:
      "Compare your costs at home with a few months somewhere less expensive.",
    action: "Calculate my money stretch",
  },
  {
    path: "/equity-access-comparison",
    name: "Home-Equity Access Tool",
    question: "Could my home help support my retirement?",
    summary:
      "See a home equity line of credit and a reverse mortgage side by side.",
    action: "Explore home equity",
  },
  {
    path: "/budget-calculator",
    name: "Budget Planner",
    question: "Will my income cover my living costs?",
    summary: "Add up what comes in and what goes out, monthly and yearly.",
    action: "Plan my budget",
  },
  {
    path: "/net-worth-calculator",
    name: "Net Worth Calculator",
    question: "What do I own, and what do I owe?",
    summary:
      "List your assets and debts to see where you stand today.",
    action: "Calculate my net worth",
  },
];

/** The other pages on the site, grouped the way the menu shows them. */
export const MENU = {
  seasonal: [
    { path: "/how-poc-works", name: "How the Proof of Concept works", note: "The scope, the limits and the aim" },
    { path: "/poc-fit", name: "Proof of Concept fit check", note: "See if it could suit you" },
    { path: "/readiness-checklist", name: "Readiness checklist", note: "What to have in place first" },
    { path: "/vijayawada-base", name: "Why Vijayawada is the base", note: "Where seasonal stays begin" },
    { path: "/personas", name: "Eight retirement personas", note: "Do you see yourself here?" },
  ],
  learn: [
    { path: "/about", name: "About Rao Movva", note: "His career and credentials" },
    { path: "/resources", name: "Video series", note: "Short videos from Rao" },
    { path: "/book-landing", name: "Retire How? the book", note: "Canadian and U.S. benefits compared" },
    { path: "/ecosystem", name: "DollarFar and RetireHow", note: "How the two services fit together" },
    { path: "/listen", name: "Listen to our song", note: "From retirement anxiety to clarity" },
  ],
};

export type Video = { id: string; title: string; label?: string };

export const SONG: Video = { id: "iFOWSJOMBEs", label: "Music video", title: "Cost Escape™: From Retirement Anxiety to Clarity" };

/** Thumbnails are in img/videos, named by YouTube id. */
export const VIDEOS: Video[] = [
  { id: "_q0iS0_YNGw", label: "Episode 1", title: "The Retirement Shift: Why Retirement Planning Has Changed" },
  { id: "Bfp7ibaWvsI", label: "Episode 2", title: "How Long Does Your Retirement Money Last?" },
  { id: "x2qgIbo0m44", label: "Episode 3", title: "The Place You Live Changes What Retirement Costs" },
  { id: "Az9BuWX06mY", label: "Episode 4", title: "How the Cost Escape™ Dividend Makes Your Money Go Further" },
  { id: "ezx-9vvaLlk", label: "Episode 5", title: "Can Your Home Help Support Your Retirement?" },
  { id: "ne5yfiHwb9M", label: "Founder interview", title: "Could Travel Help Your Retirement Money Go Further?" },
  { id: "cQMDwx_KuOk", label: "Cost Escape™", title: "Cost Escape™ Explained: How to Make Your Retirement Money Go Further" },
  { id: "om8FOb87EZ8", label: "DollarFar and RetireHow", title: "Connecting West to East, for a Richer Life at a Lower Cost" },
];
