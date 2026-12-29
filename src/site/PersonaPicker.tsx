import { useState } from "react";
import { Link } from "react-router-dom";
import { PERSONAS } from "./personas";

export default function PersonaPicker() {
  const [n, setN] = useState(0);
  const person = PERSONAS[n];
  return (
    <div className="r-pick">
      <div className="r-big">
        {PERSONAS.map((p, i) => <img key={p.name} src={p.photo} alt="" className={i === n ? "is-on" : undefined} loading="lazy" />)}
      </div>
      <div>
        <div aria-live="polite" key={n} className="p-in">
          <p className="r-quote">“{person.thought}”</p>
          <p><strong>{person.name}.</strong> {person.about}</p>
        </div>
        <ul className="r-faces" aria-label="Choose a person">
          {PERSONAS.map((p, i) => (
            <li key={p.name}>
              <button type="button" aria-pressed={i === n} aria-label={p.name} onClick={() => setN(i)}><img src={p.photo} alt="" loading="lazy" /></button>
            </li>
          ))}
        </ul>
        <p className="s-note">Example situations with illustrative pictures.</p>
        <div className="s-row">
          <Link className="s-btn s-btn-main" to="/#start">Find my first step</Link>
          <Link className="s-link" to="/personas">Read all eight</Link>
        </div>
      </div>
    </div>
  );
}
