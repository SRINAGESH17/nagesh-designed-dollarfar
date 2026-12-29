import { useState } from "react";
import { Link } from "react-router-dom";
import { TOOLS } from "./config";

type Option = { worry: string; tool: string; obstacle: string; bring: string; after: string };

const OPTIONS: Option[] = [
  {
    worry: "Running out of money",
    tool: "/retirement-simulator",
    obstacle: "It is hard to picture savings, pensions and rising prices together over 20 or 30 years.",
    bring: "Your savings, income, yearly savings and the age you would like to retire.",
    after: "/budget-calculator",
  },
  {
    worry: "Paying my monthly bills",
    tool: "/budget-calculator",
    obstacle: "Small regular costs are easy to miss until they are added up in one place.",
    bring: "Your monthly income, housing costs and usual bills.",
    after: "/cost-of-living-comparison",
  },
  {
    worry: "Living costs where I am now",
    tool: "/cost-of-living-comparison",
    obstacle: "The same income can cover very different things from one city to another.",
    bring: "Your city, and one you would like to compare it with.",
    after: "/money-stretch",
  },
  {
    worry: "Having most of my money in my home",
    tool: "/equity-access-comparison",
    obstacle: "Borrowing against a home can help with income, but the debt grows in different ways.",
    bring: "Your home’s value, any mortgage left, and the monthly amount you would want.",
    after: "/retirement-simulator",
  },
  {
    worry: "Affording winters somewhere warmer",
    tool: "/money-stretch",
    obstacle: "Costs at home continue while you are away, so both places need to be counted.",
    bring: "Your monthly costs at home and away, and your travel costs.",
    after: "/cost-of-living-comparison",
  },
  {
    worry: "I don’t know where I stand",
    tool: "/net-worth-calculator",
    obstacle: "It is difficult to plan without knowing today’s starting point.",
    bring: "Rough values for what you own and what you owe.",
    after: "/retirement-simulator",
  },
];

const find = (path: string) => TOOLS.find((t) => t.path === path)!;

export default function StartQuestion() {
  const [picked, setPicked] = useState<Option | null>(null);
  const tool = picked && find(picked.tool);

  return (
    <div className="s-two s-ask">
      <div>
        <h2 className="s-h2" id="worry">What worries you most about retirement?</h2>
        <p className="s-note">Choose one and we’ll suggest where to start. Your answer isn’t saved or sent.</p>
        <fieldset aria-labelledby="worry">
          {OPTIONS.map((o) => (
            <label key={o.worry}>
              <input type="radio" name="worry" checked={picked === o} onChange={() => setPicked(o)} />
              {o.worry}
            </label>
          ))}
        </fieldset>
      </div>
      <div className="s-answer" aria-live="polite">
        {picked && tool ? (
          <>
            <h3>{tool.question}</h3>
            <p>{picked.obstacle}</p>
            <dl>
              <dt>Free tool to use</dt>
              <dd>{tool.name}</dd>
              <dt>What you’ll need</dt>
              <dd>{picked.bring}</dd>
            </dl>
            <Link className="s-btn s-btn-main" to={tool.path}>{tool.action}</Link>
            <p className="s-note">
              Afterwards, try the <Link className="s-link" to={picked.after}>{find(picked.after).name}</Link>.
            </p>
          </>
        ) : (
          <>
            <h3>Your suggested tool will appear here</h3>
            <p>
              Not sure? Begin with the retirement simulator. It brings your
              savings, income and time together.
            </p>
            <Link className="s-btn s-btn-line" to="/retirement-simulator">Open the retirement simulator</Link>
          </>
        )}
      </div>
    </div>
  );
}
