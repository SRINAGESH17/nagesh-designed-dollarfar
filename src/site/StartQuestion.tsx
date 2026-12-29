import { useState } from "react";
import { Link } from "react-router-dom";
import { TOOLS } from "./config";
import couple from "./img/couple-planning.webp";
import city from "./img/cost-of-living.webp";
import home from "./img/home-equity.webp";
import worth from "./img/net-worth.webp";
import seasonal from "./img/seasonal.webp";

type Option = { worry: string; tool: string; obstacle: string; bring: string; after: string; photo: string };

const OPTIONS: Option[] = [
  {
    worry: "Running out of money",
    tool: "/retirement-simulator",
    obstacle: "It is hard to picture savings, pensions and rising prices together over 20 or 30 years.",
    bring: "Your savings, income, yearly savings and the age you would like to retire.",
    after: "/budget-calculator",
    photo: couple,
  },
  {
    worry: "Paying my monthly bills",
    tool: "/budget-calculator",
    obstacle: "Small regular costs are easy to miss until they are added up in one place.",
    bring: "Your monthly income, housing costs and usual bills.",
    after: "/cost-of-living-comparison",
    photo: worth,
  },
  {
    worry: "Living costs where I am now",
    tool: "/cost-of-living-comparison",
    obstacle: "The same income can cover very different things from one city to another.",
    bring: "Your city, and one you would like to compare it with.",
    after: "/money-stretch",
    photo: city,
  },
  {
    worry: "Having most of my money in my home",
    tool: "/equity-access-comparison",
    obstacle: "Borrowing against a home can help with income, but the debt grows in different ways.",
    bring: "Your home’s value, any mortgage left, and the monthly amount you would want.",
    after: "/retirement-simulator",
    photo: home,
  },
  {
    worry: "Affording winters somewhere warmer",
    tool: "/money-stretch",
    obstacle: "Costs at home continue while you are away, so both places need to be counted.",
    bring: "Your monthly costs at home and away, and your travel costs.",
    after: "/cost-of-living-comparison",
    photo: seasonal,
  },
  {
    worry: "I don’t know where I stand",
    tool: "/net-worth-calculator",
    obstacle: "It is difficult to plan without knowing today’s starting point.",
    bring: "Rough values for what you own and what you owe.",
    after: "/retirement-simulator",
    photo: worth,
  },
];

const find = (path: string) => TOOLS.find((t) => t.path === path)!;

export default function StartQuestion() {
  const [picked, setPicked] = useState<Option>(OPTIONS[0]);
  const tool = find(picked.tool);

  return (
    <div className="h-ask">
      <div className="s-ask">
        <h2 className="s-h2" id="worry">What worries you most about retirement?</h2>
        <p className="s-note">Choose one and see where to start. Your answer isn’t saved or sent.</p>
        <fieldset aria-labelledby="worry">
          {OPTIONS.map((o) => (
            <label key={o.worry}>
              <input type="radio" name="worry" checked={picked === o} onChange={() => setPicked(o)} />
              {o.worry}
            </label>
          ))}
        </fieldset>
      </div>
      <div className="h-reply">
        <img key={picked.photo} src={picked.photo} alt="" />
        <div className="h-reply-text" aria-live="polite">
          <h3>{tool.question}</h3>
          <p>{picked.obstacle}</p>
          <p><strong>Have ready:</strong> {picked.bring}</p>
          <div className="s-row">
            <Link className="s-btn s-btn-main" to={tool.path}>{tool.action}</Link>
            <Link className="s-link" to={picked.after}>Then try: {find(picked.after).name}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
