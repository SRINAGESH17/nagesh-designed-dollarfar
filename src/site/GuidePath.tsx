import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const STEPS = [
  { to: "/#start", title: "Name your question", note: "Four quick taps" },
  { to: "/tools", title: "See your number", note: "Free, no account" },
  { to: "/human-guidance", title: "Talk it through with Rao", note: "Optional, CAD$199" },
];

/** The one path through the site. Shown wherever a visitor might ask "what now?" */
export default function GuidePath({ current }: { current: 1 | 2 | 3 }) {
  return (
    <nav className="g-path no-print" aria-label="Your path on DollarFar">
      <ol>
        {STEPS.map((s, i) => {
          const n = i + 1;
          return (
            <li key={s.title} className={n < current ? "is-done" : n === current ? "is-now" : undefined}>
              <Link to={s.to} aria-current={n === current ? "step" : undefined}>
                <b>{n < current ? <Check size={18} aria-hidden="true" /> : n}</b>
                <span><strong>{s.title}</strong><small>{s.note}</small></span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
