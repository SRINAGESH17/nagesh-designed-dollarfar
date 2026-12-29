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

export type Video = { id: string; title: string };
export const VIDEOS: Video[] = [
  { id: "Bfp7ibaWvsI", title: "How Long Does Your Retirement Money Last?" },
  { id: "ezx-9vvaLlk", title: "Can Your Home Help Support Your Retirement?" },
  { id: "x2qgIbo0m44", title: "The Place You Live Changes What Retirement Costs" },
  { id: "_q0iS0_YNGw", title: "The Retirement Shift: Why Retirement Planning Has Changed" },
  { id: "ne5yfiHwb9M", title: "Could Travel Help Your Retirement Money Go Further?" },
  { id: "cQMDwx_KuOk", title: "Cost Escape™ Explained: How to Make Your Retirement Money Go Further" },
];
