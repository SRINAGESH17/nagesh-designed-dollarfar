/** Works out a short, ordered list of tools from the visitor's answers. */
export type Answers = { stage?: string; worry?: string; home?: string; away?: string };
export type Question = { key: keyof Answers; ask: string; options: { value: string; label: string }[] };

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
  { key: "away", ask: "Would you spend part of the year somewhere warmer or less expensive?", options: [
    { value: "yes", label: "Yes, I’d like to" },
    { value: "maybe", label: "Maybe, if the numbers work" },
    { value: "no", label: "No, I’m staying put" },
  ] },
];

const REASONS: Record<string, (a: Answers) => string> = {
  "/retirement-simulator": (a) => a.stage === "retired"
    ? "See how long today’s savings could last at the rate you spend now."
    : "See if your savings could last, and what retiring earlier or later changes.",
  "/budget-calculator": (a) => a.stage === "retired"
    ? "Add up what comes in and goes out, so you know what you can safely spend."
    : "Work out what a month of your life costs. Every other answer depends on it.",
  "/cost-of-living-comparison": () => "Compare prices where you live with a city you’re curious about.",
  "/equity-access-comparison": () => "You own a home, so compare two ways it could provide income.",
  "/money-stretch": () => "Test what a few months away each year would save after travel.",
  "/net-worth-calculator": () => "List what you own and owe to find your starting point.",
};

/** Puts the visitor's worry into words before suggesting anything. */
export const POINTS: Record<string, [string, string]> = {
  last: ["You need to know how long your money lasts", "The worry usually comes from not having a number. Once you see an age, you can test what moves it."],
  bills: ["You need to see where each month goes", "A gap that looks small each month adds up over 20 years or more. A budget shows its size."],
  prices: ["Where you live may be the biggest cost", "Rent, food and utilities rise with prices around you. Comparing places shows how much is down to location."],
  unsure: ["You need a starting point", "You can’t plan from a guess. List what you own and owe once, and the rest gets easier."],
};

export function makePlan(a: Answers) {
  const first = { last: "/retirement-simulator", bills: "/budget-calculator", prices: "/cost-of-living-comparison", unsure: "/net-worth-calculator" }[a.worry ?? "last"]!;
  const order = [
    first,
    "/retirement-simulator",
    ...(a.away === "yes" ? ["/money-stretch"] : []),
    ...(a.home === "yes" && a.stage !== "far" ? ["/equity-access-comparison"] : []),
    ...(a.away === "maybe" ? ["/money-stretch"] : []),
    "/budget-calculator",
    "/net-worth-calculator",
  ];
  return [...new Set(order)].slice(0, 3).map((path) => ({ path, reason: REASONS[path](a) }));
}
