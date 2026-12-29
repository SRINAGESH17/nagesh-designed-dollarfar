import { Link } from "react-router-dom";
import PageHead from "./PageHead";
import { PERSONAS } from "./personas";
import pdf from "../presentations/Eight Personas Presentation.pdf";

export default function PersonasPage() {
  return (
    <>
      <PageHead title="Do you see yourself here?">
        Eight kinds of people, and the same quiet questions about retirement.
      </PageHead>
      <section className="s-sec">
        <div className="s-wrap">
          <ul className="h-people">
            {PERSONAS.map((p) => (
              <li key={p.name}>
                <img src={p.photo} alt="" loading="lazy" />
                <h2>“{p.thought}”</h2>
                <p><strong>{p.name}</strong></p>
                <p>{p.about}</p>
              </li>
            ))}
          </ul>
          <p className="s-note">These are example situations with illustrative pictures, not real clients.</p>
          <div className="s-row">
            <Link className="s-btn s-btn-main" to="/retirement-simulator">Check my own numbers</Link>
            <Link className="s-btn s-btn-line" to="/poc-fit">Take the fit check</Link>
          </div>
          <p style={{ marginTop: "1.5rem" }}><a className="s-link" href={pdf} target="_blank" rel="noreferrer">Full personas presentation (PDF, 1 MB, opens in a new tab)</a></p>
        </div>
      </section>
    </>
  );
}
