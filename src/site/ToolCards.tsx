import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import retirement from "./img/tools/retirement.webp";
import city from "./img/tools/city.webp";
import simpleStretch from "./img/tools/simple-stretch.webp";
import home from "./img/tools/home.webp";
import budget from "./img/tools/budget.webp";
import netWorth from "./img/tools/net-worth.webp";
import fullStretch from "./img/tools/full-stretch.webp";
import projection from "./img/tools/projection.webp";
import { TOOLS } from "./config";

const PHOTOS: Record<string, string> = {
  "/retirement-simulator": retirement,
  "/cost-of-living-comparison": city,
  "/simple-money-stretch": simpleStretch,
  "/equity-access-comparison": home,
  "/budget-calculator": budget,
  "/net-worth-calculator": netWorth,
  "/money-stretch": fullStretch,
  "/retirement-projection-tool": projection,
};

/** The eight tools as eight questions. */
export default function ToolCards() {
  return (
    <ul className="t-cards">
      {TOOLS.map((t) => (
        <li key={t.path}>
          <Link to={t.path}>
            <img src={PHOTOS[t.path]} alt="" width={480} height={282} loading="lazy" />
            <h3>{t.question}</h3>
            <p>{t.summary}</p>
            <strong>{t.name}<ArrowRight aria-hidden="true" /></strong>
          </Link>
        </li>
      ))}
    </ul>
  );
}
