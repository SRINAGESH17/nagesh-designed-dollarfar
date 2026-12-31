import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import rao from "./img/rao-movva.webp";
import { SESSION_PRICE, TOOLS } from "./config";
import { topicFor } from "./sessions";

/** Shown under every tool: the meeting for this result, then the next free tool. */
export default function ToolNext() {
  const { pathname } = useLocation();
  const i = TOOLS.findIndex((t) => pathname === t.path || pathname.startsWith(t.path + "/"));
  if (i < 0) return null;
  const next = TOOLS[(i + 1) % TOOLS.length];
  const topic = topicFor(pathname)![1];
  return (
    <aside className="n-next no-print" aria-label="Next steps">
      <div className="s-wrap">
        <div className="n-meet">
          <img src={rao} width={720} height={968} alt="Rao Movva" loading="lazy" />
          <div>
            <h2 className="s-h2">Go through this result with Rao</h2>
            <p>People often want to know what sits behind the number. You could ask him:</p>
            <ul className="s-ticks">{topic.ask.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
          <div className="n-deal">
            <p><strong>{SESSION_PRICE}</strong> for two 30-minute online meetings</p>
            <Link className="s-btn s-btn-main" to="/human-guidance" state={{ from: pathname }}>Book a meeting</Link>
            <p>Education, not financial advice.</p>
          </div>
        </div>
        <Link className="n-tool" to={next.path}>
          <span><small>Next free tool</small><strong>{next.question}</strong>{next.name}</span>
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
