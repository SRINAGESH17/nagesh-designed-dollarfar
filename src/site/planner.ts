/** Works out a short, ordered list of tools from the visitor's answers. */
export type Answers = { stage?: string; worry?: string; home?: string; tried?: string[] };
export type Question = { key: "worry" | "stage" | "home" | "tried"; ask: string; many?: boolean; options: { value: string; label: string }[] };

export const QUESTIONS: Question[] = [
  { key: "worry", ask: "What worries you most about retirement?", options: [
    { value: "last", label: "Running out of money" },
    { value: "bills", label: "Paying my monthly bills" },
    { value: "prices", label: "Living costs where I am now" },
    { value: "unsure", label: "I don’t know where I stand" },
  ] },
  { key: "stage", ask: "Where are you on the way to retirement?", options: [
    { value: "far", label: "More than 10 years away" },
    { value: "near", label: "Within 10 years" },
    { value: "retired", label: "Already retired" },
  ] },
  { key: "home", ask: "Do you own your home?", options: [
    { value: "yes", label: "Yes, or partly" },
    { value: "no", label: "No, I rent or live with family" },
  ] },
  { key: "tried", ask: "What have you already tried?", many: true, options: [
    { value: "sums", label: "A spreadsheet or online calculator" },
    { value: "bank", label: "Talking to my bank or an advisor" },
    { value: "cut", label: "Cutting my spending" },
    { value: "read", label: "Reading articles or watching videos" },
    { value: "none", label: "Nothing yet" },
  ] },
];

const REASONS: Record<string, (a: Answers) => string> = {
  "/retirement-simulator": (a) => a.stage === "retired"
    ? "See how long today’s savings could last at the rate you spend now."
    : "See if your savings could last, and what retiring earlier or later changes.",
  "/budget-calculator": (a) => a.stage === "retired"
    ? "Add up what comes in and goes out, so you know what a month really costs."
    : "Work out what a month of your life costs. Every other answer depends on it.",
  "/cost-of-living-comparison": () => "Compare prices where you live with a city you’re curious about.",
  "/equity-access-comparison": () => "You own a home, so compare two ways it could provide income.",
  "/simple-money-stretch": () => "Test what a few months away each year would save after travel.",
  "/net-worth-calculator": () => "List what you own and owe to find your starting point.",
};

/** The visitor's worry in words, and what happens if it is left alone. */
export const POINTS: Record<string, [string, string]> = {
  last: ["You need to know how long your money lasts", "Without that number, it’s easy to spend too much early on, or to go without for years when you didn’t need to."],
  bills: ["You need to see where each month goes", "A gap that looks small this month is still there next month, and it grows as prices rise."],
  prices: ["Where you live may be your biggest cost", "Rent, food and utilities tend to go up over time. If your income doesn’t, your savings have to cover the difference."],
  unsure: ["You need a starting point", "Until you know what you own and owe, every other retirement decision is a guess."],
};

/** Says back what they have tried, so the next step feels like progress and not a repeat. */
export function triedLine(tried: string[] = []) {
  if (tried.length > 1) return "You’ve already put work into this. This time, start with one number of your own, then decide if you want help with it.";
  return {
    sums: "You’ve already done some sums. Now test what changes them.",
    bank: "You’ve already asked for help. See the numbers yourself first, so your next conversation starts from facts.",
    cut: "You’ve already cut back. Find out if it was enough, or more than you needed.",
    read: "You’ve done the reading. Now try it with your own numbers.",
  }[tried[0]] ?? "That’s fine. This one step is enough for today.";
}

export function makePlan(a: Answers) {
  const first = { last: "/retirement-simulator", bills: "/budget-calculator", prices: "/cost-of-living-comparison", unsure: "/net-worth-calculator" }[a.worry ?? "last"]!;
  const order = [
    first,
    "/retirement-simulator",
    ...(a.worry === "prices" ? ["/simple-money-stretch"] : []),
    ...(a.home === "yes" && a.stage !== "far" ? ["/equity-access-comparison"] : []),
    "/budget-calculator",
    "/net-worth-calculator",
  ];
  return [...new Set(order)].slice(0, 3).map((path) => ({ path, reason: REASONS[path](a) }));
}
