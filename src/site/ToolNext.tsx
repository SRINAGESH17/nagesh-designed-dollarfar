import { Link, useLocation } from "react-router-dom";
import { SESSION_PRICE, TOOLS } from "./config";

/** Shown under every tool: one sensible next tool, and optional personal help. */
export default function ToolNext() {
  const { pathname } = useLocation();
  const i = TOOLS.findIndex((t) => pathname === t.path || pathname.startsWith(t.path + "/"));
  if (i < 0) return null;
  const next = TOOLS[(i + 1) % TOOLS.length];
  return (
    <aside className="s-next no-print" aria-label="Next steps">
      <div className="s-wrap s-two">
        <div>
          <h2>{next.question}</h2>
          <p>{next.summary}</p>
          <Link className="s-btn s-btn-line" to={next.path}>{next.action}</Link>
        </div>
        <div>
          <h2>Want help understanding your result?</h2>
          <p>
            Go through it with Rao Movva in two 30-minute online sessions.{" "}
            {SESSION_PRICE} for both.
          </p>
          <Link className="s-btn s-btn-line" to="/human-guidance">See how sessions work</Link>
        </div>
      </div>
    </aside>
  );
}
