import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getChoice, loadAnalytics, OPEN_CONSENT_EVENT, saveChoice } from "./consent";

export default function ConsentBanner() {
  const [open, setOpen] = useState(() => getChoice() === null);
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    if (getChoice() === "yes") loadAnalytics();
    const show = () => {
      setOpen(true);
      setTimeout(() => box.current?.focus(), 0);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, show);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, show);
  }, []);

  if (!open) return null;
  const choose = (choice: "yes" | "no") => {
    saveChoice(choice);
    setOpen(false);
  };

  return (
    <section ref={box} tabIndex={-1} className="s-consent no-print" aria-label="Analytics choice">
      <p>
        <strong>May we record how you use this site?</strong> We use Microsoft
        Clarity to find and fix problems. It stays off unless you agree, and the
        tools work either way. <Link to="/privacy-policy">Privacy policy</Link>
      </p>
      <div className="s-row">
        <button type="button" className="s-btn s-btn-line" onClick={() => choose("no")}>No, thank you</button>
        <button type="button" className="s-btn s-btn-line" onClick={() => choose("yes")}>Yes, allow</button>
      </div>
    </section>
  );
}
