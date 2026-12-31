/** What to bring to Rao, for each tool. Used beside results and on the booking page. */
export const TOPICS: Record<string, { from: string; ask: string[] }> = {
  "/retirement-simulator": {
    from: "Retirement Simulator",
    ask: ["Which of my assumptions changes the result most?", "What happens if I retire two years earlier or later?", "Where do CPP, OAS and my pension fit in?"],
  },
  "/cost-of-living-comparison": {
    from: "Cost-of-Living Comparison",
    ask: ["What would these prices mean for my own spending?", "Which costs stay the same wherever I live?", "How does this change how long my savings last?"],
  },
  "/money-stretch": {
    from: "Comprehensive Money Stretch",
    ask: ["Are my home and away costs realistic?", "What would I still pay for at home while I’m away?", "What should I check with a tax or insurance professional first?"],
  },
  "/simple-money-stretch": {
    from: "Simple Money Stretch",
    ask: ["Are my home and away costs realistic?", "Is the saving big enough to be worth the travel?", "What would I still pay for at home while I’m away?"],
  },
  "/retirement-projection-tool": {
    from: "Cost Escape Retirement Projection Tool",
    ask: ["Which assumption changes my projection most?", "When should I start CPP, OAS or my pension?", "What are my options if there is a shortfall?"],
  },
  "/equity-access-comparison": {
    from: "Home-Equity Access Tool",
    ask: ["What do these two options cost over time?", "How would the payments fit my monthly income?", "Which questions should I take to a lender?"],
  },
  "/budget-calculator": {
    from: "Budget Planner",
    ask: ["Which of these costs will change when I retire?", "What does this budget mean for my savings?", "Where are the trade-offs worth looking at?"],
  },
  "/net-worth-calculator": {
    from: "Net Worth Calculator",
    ask: ["How much of this could pay for retirement?", "What does my home change in the picture?", "Which number should I look at next?"],
  },
};

export const topicFor = (path: string) =>
  Object.entries(TOPICS).find(([p]) => path === p || path.startsWith(p + "/"));
