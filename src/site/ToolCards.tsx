import { Link } from "react-router-dom";
import { ArrowRight, Home, MapPin, PiggyBank, Plane, Scale, Wallet } from "lucide-react";
import { TOOLS } from "./config";

const ICONS = [PiggyBank, MapPin, Plane, Home, Wallet, Scale];

/** The six tools as six questions. */
export default function ToolCards() {
  return (
    <ul className="t-cards">
      {TOOLS.map((t, i) => {
        const Icon = ICONS[i];
        return (
          <li key={t.path}>
            <Link to={t.path}>
              <Icon size={30} strokeWidth={1.75} aria-hidden="true" />
              <h3>{t.question}</h3>
              <p>{t.summary}</p>
              <strong>{t.name}</strong>
              <ArrowRight className="t-go" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
