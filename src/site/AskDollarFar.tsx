import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MessageCircleQuestion, X } from "lucide-react";
import { HOMES } from "./BookCall";
import { ANSWERS, Answer, findAnswers } from "./answers";

/** Question box and prepared answers. Nothing typed here is sent anywhere. */
export function AskPanel() {
  const { pathname } = useLocation();
  const id = useId();
  const [text, setText] = useState("");
  const [found, setFound] = useState<Answer[] | null>(null);
  const here = ANSWERS.filter((a) => a.on && pathname.startsWith(a.on));
  const first = [...here, ...ANSWERS.filter((a) => !a.on)].slice(0, 5);

  const ask = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) setFound(findAnswers(text));
  };

  return (
    <div className="q-panel">
      <form onSubmit={ask}>
        <label htmlFor={id}>Your question</label>
        <div>
          <input id={id} value={text} onChange={(e) => setText(e.target.value)} placeholder="For example: how do I book?" autoComplete="off" />
          <button type="submit" className="s-btn s-btn-dark">Ask</button>
        </div>
      </form>
      <div aria-live="polite">
        {found === null ? (
          <ul className="q-first">
            {first.map((a) => <li key={a.q}><button type="button" onClick={() => { setText(a.q); setFound([a]); }}>{a.q}</button></li>)}
          </ul>
        ) : found.length ? (
          <div className="q-found">
            {found.map((a) => (
              <div key={a.q}>
                <h3>{a.q}</h3>
                <p>{a.a}</p>
                {a.to && <Link className="s-link" to={a.to[0]}>{a.to[1]}</Link>}
              </div>
            ))}
          </div>
        ) : <p className="q-none">We don’t have a prepared answer for that. Send it to us and a person will reply.</p>}
      </div>
      <div className="q-foot">
        {found && <button type="button" className="s-link" onClick={() => { setFound(null); setText(""); }}>See common questions</button>}
        <Link className="s-link" to="/contact">Ask a person</Link>
      </div>
      <p className="q-small">These are answers we prepared, not a live chat or AI. What you type stays on this page.</p>
    </div>
  );
}

/** The same help, one tap away on every page. */
export default function AskDollarFar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const button = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLElement>(null);

  // On a phone the button waits until the first questions have scrolled away, so it never covers them.
  const [early, setEarly] = useState(true);
  useEffect(() => {
    const look = () => setEarly(window.scrollY < window.innerHeight);
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    box.current?.focus();
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);

  return (
    <div className={`q-float no-print${early && !open && HOMES.includes(pathname) ? " is-early" : ""}`}>
      {open && (
        <section ref={box} id="ask-box" tabIndex={-1} aria-label="Ask DollarFar" className="q-box">
          <h2>Ask DollarFar</h2>
          <AskPanel key={pathname} />
        </section>
      )}
      <button ref={button} type="button" className="q-open" aria-expanded={open} aria-controls={open ? "ask-box" : undefined} onClick={() => setOpen(!open)}>
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircleQuestion size={24} aria-hidden="true" />}
        <span>{open ? "Close" : "Ask DollarFar"}</span>
      </button>
    </div>
  );
}
