/** Facts that appear in more than one place. Change them here only. */
export const SESSION_PRICE = "CAD$199";
/** Home 2 and Home 3 are earlier drafts and keep their original wording and price format. */
export const DRAFT_PRICE = "C$199";
export const isDraftHome = (pathname: string) => pathname === "/home-2" || pathname === "/home-3";
export const CONTACT_EMAIL = "rao.movva@retirehow.com";
export const CONTACT_PHONE = "+1 (289) 815-3631";
export const CONTACT_PHONE_HREF = "tel:+12898153631";
export const RETIREHOW_URL = "https://retirehow.com";
export const SITE_URL = "https://dollarfar.com";

export type Tool = {
  path: string;
  name: string;
  /** Shorter name for the tabs above each tool. */
  tab: string;
  question: string;
  summary: string;
  action: string;
};

/** The eight free tools. The menu, tabs, cards and footer all use this order. */
export const TOOLS: Tool[] = [
  {
    path: "/retirement-simulator",
    name: "60-Second Retirement Simulator",
    tab: "Retirement Simulator",
    question: "How long could my retirement savings last?",
    summary: "Enter your savings, income and retirement age to see how long your money could support your retirement.",
    action: "Start my free check",
  },
  {
    path: "/cost-of-living-comparison",
    name: "Cost-of-Living Comparison",
    tab: "Cost of Living",
    question: "Would my money go further in another city?",
    summary: "Compare everyday prices, rent and utilities between any two of more than 9,000 cities.",
    action: "Compare living costs",
  },
  {
    path: "/simple-money-stretch",
    name: "Simple Money Stretch",
    tab: "Simple Money Stretch",
    question: "Could spending part of the year away lower my costs?",
    summary: "Compare your everyday expenses at home with the cost of spending a few months somewhere less expensive.",
    action: "Try the simple version",
  },
  {
    path: "/equity-access-comparison",
    name: "Home-Equity Access Tool",
    tab: "Home Equity",
    question: "Could my home help support my retirement?",
    summary: "Compare a home equity line of credit with a reverse mortgage, and see how much of your home’s value you’d have left.",
    action: "Explore home equity",
  },
  {
    path: "/budget-calculator",
    name: "Budget Planner",
    tab: "Budget Planner",
    question: "Will my income cover my living costs?",
    summary: "Add up your income and expenses to see what’s left each month and each year.",
    action: "Plan my budget",
  },
  {
    path: "/net-worth-calculator",
    name: "Net Worth Calculator",
    tab: "Net Worth",
    question: "What do I own, and what do I owe?",
    summary: "Add up your assets and debts to calculate your net worth and understand your financial position.",
    action: "Calculate my net worth",
  },
  {
    path: "/money-stretch",
    name: "Comprehensive Money Stretch",
    tab: "Comprehensive Money Stretch",
    question: "How much longer could my savings last if I spent part of the year away?",
    summary: "See, year by year, how one to six months away each year could change how long your savings last.",
    action: "Try the detailed version",
  },
  {
    path: "/retirement-projection-tool",
    name: "Cost Escape Retirement Projection Tool",
    tab: "Retirement Projection",
    question: "Will my pensions and savings cover my retirement?",
    summary: "Combine your government benefits, pensions and savings to see how much of your spending they could cover each year. Then test whether time away could help.",
    action: "Build my projection",
  },
];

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
