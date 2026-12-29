type Page = { title: string; description: string };
/** Search titles and descriptions. Pages not listed here are kept out of search. */
export const SEO: Record<string, Page> = {
  "/": { title: "DollarFar | Free Canadian retirement tools", description: "See how long your retirement money could last. Six free tools for savings, budget, home equity and cost of living, with personal help if you want it." },
  "/tools": { title: "Free retirement tools | DollarFar", description: "Six free tools for retirement savings, living costs, budgeting, home equity and net worth. See your results without signing up." },
  "/retirement-simulator": { title: "How long could my retirement money last? | DollarFar", description: "Enter your savings, income and retirement age to see a free year-by-year estimate of how long your retirement money could last." },
  "/cost-of-living-comparison": { title: "Compare the cost of living between cities | DollarFar", description: "Compare everyday prices, rent and utilities between more than 9,000 cities around the world." },
  "/money-stretch": { title: "Money Stretch Calculator | DollarFar", description: "Compare your living costs at home with spending part of the year somewhere less expensive." },
  "/equity-access-comparison": { title: "HELOC and reverse mortgage comparison | DollarFar", description: "Compare the long-term cost of a home equity line of credit and a reverse mortgage side by side." },
  "/budget-calculator": { title: "Budget planner | DollarFar", description: "Add up your income and expenses to see whether your money covers your living costs." },
  "/net-worth-calculator": { title: "Net worth calculator | DollarFar", description: "List what you own and what you owe to see your net worth today." },
  "/human-guidance": { title: "Guided retirement sessions with Rao Movva | DollarFar", description: "Two 30-minute online sessions to help you understand your DollarFar results. C$199 for both. Education only, with nothing to sell." },
  "/about": { title: "About Rao Movva | DollarFar", description: "Rao Movva founded DollarFar after a career at Scotiabank, RBC and TD." },
  "/resources": { title: "Retirement videos and book | DollarFar", description: "Short videos about retirement money, and Rao Movva’s book Retire How? about Canadian and U.S. retirement benefits." },
  "/book-landing": { title: "Retire How? The book by Rao Movva | DollarFar", description: "A plain-English guide to retirement benefits in Canada and the United States." },
  "/contact": { title: "Contact DollarFar", description: "Send a question to DollarFar by form, email or phone." },
  "/privacy-policy": { title: "Privacy policy | DollarFar", description: "What personal information DollarFar collects, why, and the choices you have." },
  "/terms-and-condition": { title: "Terms of use | DollarFar", description: "The terms for using DollarFar.com and RetireHow.com." },
  "/refund-policy": { title: "Refund policy | DollarFar", description: "How refunds work for purchases on DollarFar.com." },
  "/accessibility": { title: "Accessibility | DollarFar", description: "How DollarFar is built to be usable by everyone, and how to tell us about a problem." },
};
