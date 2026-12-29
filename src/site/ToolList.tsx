import { Link } from "react-router-dom";
import { TOOLS } from "./config";

export default function ToolList() {
  return (
    <ul className="s-tools">
      {TOOLS.map((t) => (
        <li key={t.path}>
          <h3>{t.question}</h3>
          <p>{t.summary}</p>
          <Link className="s-link" to={t.path} aria-label={`${t.action}: ${t.name}`}>{t.action}</Link>
        </li>
      ))}
    </ul>
  );
}
