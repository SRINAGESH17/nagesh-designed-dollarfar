/** The prepared answers behind "Ask DollarFar". Edit or add to them here. */
export type Answer = { q: string; a: string; words: string; on?: string; to?: [string, string] };

export const ANSWERS: Answer[] = [
  { q: "Where should I start?", a: "Start with the Retirement Simulator. It shows how long your savings could last. If you don’t know your savings or debts yet, start with the Net Worth Calculator.", words: "start begin first which tool help new", to: ["/retirement-simulator", "Open the simulator"] },
  { q: "What happens in a meeting with Rao?", a: "Rao will explain your results and confirm the assumptions behind them with you. Together, you will consider the options available to you. There are two online meetings of 30 minutes each, and you have 12 months to use them.", words: "meeting session rao talk happens call guidance included", to: ["/human-guidance", "See what the meetings offer"] },
  { q: "Why should I talk to Rao?", a: "For 24 years across Scotiabank, RBC and TD, he heard clients ask whether their money would support the life they had planned. He looks at both halves of that question: your income, and what life costs. He has no investments or insurance to sell you.", words: "rao who experience trust qualified background bank credentials why", to: ["/about", "See his full story"] },
  { q: "How much is a meeting?", a: "CAD$199 in total for two 30-minute meetings. It is one payment and it doesn’t renew.", words: "cost price much pay fee 199 charge money session meeting tax", to: ["/human-guidance", "See what’s included"] },
  { q: "How do I book, or book my second session?", a: "Choose a time, add your details, then pay. For your second meeting, use the same email address and you won’t be asked to pay again.", words: "book booking second appointment schedule time calendar", to: ["/human-guidance", "Choose a time"] },
  { q: "Can I get a refund?", a: "Please read the refund policy before you pay. If anything is unclear, contact us first.", words: "refund cancel money back reschedule", to: ["/refund-policy", "Read the refund policy"] },
  { q: "Is this financial advice?", a: "No. The tools and sessions are for education. For advice about your own situation, speak with a licensed professional.", words: "advice advisor licensed recommend invest investment tax insurance" },
  { q: "Are the tools free?", a: "Yes, all eight. You see your results on the page without an account. We ask for contact details only if you choose to print or save a report.", words: "free tools account sign cost pay", to: ["/tools", "See all eight tools"] },
  { q: "Are my numbers saved?", a: "What you type in a calculator is used to work out your result on the page. The Budget Planner also keeps your entries in your own browser. We store your contact details only when you save a report, contact us or book.", words: "privacy save saved data numbers private store personal", to: ["/privacy-policy", "Read the privacy policy"] },
  { q: "What does “savings needed” mean?", a: "It is the estimated amount you’d want saved on the day you retire to cover your spending up to the age you entered, after any pension.", words: "needed nest egg target savings retirement required", on: "/retirement-simulator" },
  { q: "Which growth rate should I use?", a: "Nobody knows future growth. Try a lower and a higher rate and look at how far the result moves. A wide gap means you should plan with more room.", words: "growth rate return investment interest percent inflation", on: "/retirement-simulator" },
  { q: "Does the simulator include CPP and OAS?", a: "Only if you add them. Put your expected yearly CPP, OAS and workplace pension together in “Yearly pension at retirement”.", words: "cpp oas pension government benefits social security", on: "/retirement-simulator" },
  { q: "Where do the city prices come from?", a: "They come from a cost-of-living data service that collects prices reported by people in each city. Treat them as a guide, and check rent and health costs yourself.", words: "city prices data source accurate cost living", on: "/cost-of-living-comparison" },
  { q: "What is the Cost Escape™ Dividend?", a: "It is what you could keep each year by living part of the year somewhere with lower costs, after flights, insurance and the bills at home.", words: "dividend cost escape money stretch save saving months away abroad", to: ["/money-stretch", "Work out mine"], on: "/money-stretch" },
  { q: "What is the difference between a HELOC and a reverse mortgage?", a: "With a home equity line of credit you usually pay the interest each month, so the debt grows more slowly. With a reverse mortgage you make no regular payments, and the interest is added to the debt.", words: "heloc reverse mortgage home equity loan difference house", on: "/equity-access-comparison" },
  { q: "What if my costs change every month?", a: "Use an average. Add up the last three months and divide by three, or enter a yearly amount and set the frequency to yearly.", words: "budget change month average frequency irregular", on: "/budget-calculator" },
  { q: "Should I count my home?", a: "Yes, enter what it could sell for today, and put the mortgage under what you owe. Remember that you can’t spend home value until you sell or borrow against it.", words: "home house property mortgage net worth count", on: "/net-worth-calculator" },
  { q: "What is seasonal living?", a: "Spending part of the year somewhere with lower costs. Check whether the numbers work here first. Our sister service, RetireHow, helps with supported stays.", words: "seasonal retirehow india vijayawada abroad winter travel snowbird", to: ["/#seasonal", "About seasonal living"] },
];

/** Best matches first. Every shared word counts; words in the question count double. */
export function findAnswers(text: string): Answer[] {
  const words = text.toLowerCase().match(/[a-z0-9]{3,}/g) ?? [];
  const skip = new Set(["the", "and", "what", "how", "does", "can", "you", "for", "are", "with", "this", "that", "will", "have", "should", "would", "about", "when", "why", "who"]);
  const useful = words.filter((w) => !skip.has(w));
  return ANSWERS
    .map((a) => {
      const q = a.q.toLowerCase();
      return { a, score: useful.reduce((n, w) => n + (q.includes(w) ? 2 : 0) + (a.words.split(" ").includes(w) ? 1 : 0), 0) };
    })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, 3)
    .map((x) => x.a);
}
