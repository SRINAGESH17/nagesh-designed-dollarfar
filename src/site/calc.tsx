import { ReactNode, useId, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Info } from "lucide-react";
import { Tooltip } from "antd";

/** Screen parts shared by all six calculators. They display figures and never work any out. */
export const dollars = (n: number) =>
  Number.isFinite(n) ? `${n < 0 ? "−" : ""}$${Math.abs(Math.round(n)).toLocaleString("en-CA")}` : "—";

export function Calc({ form, result }: { form: ReactNode; result: ReactNode }) {
  return (
    <div className="c-calc">
      <section className="c-form" aria-label="Your numbers">{form}</section>
      <section className="c-result" aria-label="Your result">{result}</section>
    </div>
  );
}

export function Group({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <fieldset className="c-group">
      <legend>{title}</legend>
      {note && <p className="c-note">{note}</p>}
      <div className="c-fields">{children}</div>
    </fieldset>
  );
}

/** Opens and closes on screen. Printed reports always include what is inside. */
export function Fold({ title, side, open: first = false, children, className = "" }: { title: ReactNode; side?: ReactNode; open?: boolean; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(first);
  const id = useId();
  return (
    <div className={`c-fold ${className}`}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span>{title}</span>{side && <em>{side}</em>}<ChevronDown size={22} aria-hidden="true" />
      </button>
      <div id={id} className={open ? "c-fold-in" : "c-fold-in is-shut"}>{children}</div>
    </div>
  );
}

export function Field({ id, label, help, before, after, children }: { id: string; label: ReactNode; help?: string; before?: string; after?: string; children: ReactNode }) {
  return (
    <div className="c-field">
      <div className="c-label">
        <label htmlFor={id}>{label}</label>
        {help && <Tooltip title={help} trigger={["hover", "focus", "click"]}><button type="button" aria-label={`Help with ${typeof label === "string" ? label : "this box"}`}><Info size={18} aria-hidden="true" /></button></Tooltip>}
      </div>
      <div className="c-box">
        {before && <span aria-hidden="true">{before}</span>}
        {children}
        {after && <span aria-hidden="true">{after}</span>}
      </div>
    </div>
  );
}

/** The answer in words, before any table or chart. */
export function Verdict({ good, title, children }: { good?: boolean; title: ReactNode; children?: ReactNode }) {
  return (
    <div className={good === undefined ? "c-verdict" : good ? "c-verdict is-good" : "c-verdict is-short"} role="status">
      <p className="c-eyebrow">Your answer</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function Stats({ items }: { items: [string, ReactNode, string?][] }) {
  return (
    <dl className="c-stats">
      {items.map(([label, value, note]) => (
        <div key={label}><dt>{label}</dt><dd>{value}{note && <small>{note}</small>}</dd></div>
      ))}
    </dl>
  );
}

/** Horizontal bars for comparing a few amounts on one scale. */
export function Bars({ items, text = dollars }: { items: { label: string; value: number; tone?: string }[]; text?: (n: number) => string }) {
  const top = Math.max(...items.map((i) => Math.abs(i.value) || 0), 1);
  return (
    <ul className="c-bars">
      {items.map((i) => (
        <li key={i.label}>
          <span>{i.label}</span><strong>{text(i.value)}</strong>
          <i aria-hidden="true"><b className={i.tone} style={{ width: `${((Math.abs(i.value) || 0) / top) * 100}%` }} /></i>
        </li>
      ))}
    </ul>
  );
}

/** From a result straight to the person who can explain it. */
export function TalkLink() {
  const { pathname } = useLocation();
  return (
    <Link className="c-talk no-print" to="/human-guidance" state={{ from: pathname }}>
      <span><strong>Not sure what this means for you?</strong> Go through this result with Rao, C$199 for two sessions.</span>
      <ArrowRight aria-hidden="true" />
    </Link>
  );
}

/** On a phone the answer sits below the boxes, so take the visitor to it. */
export const showResult = () =>
  requestAnimationFrame(() => {
    const answer = document.querySelector(".c-result");
    if (answer && answer.getBoundingClientRect().top > window.innerHeight * 0.6) answer.scrollIntoView({ block: "start" });
  });
