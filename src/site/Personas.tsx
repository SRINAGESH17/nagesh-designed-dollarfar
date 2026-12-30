import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { TOOLS } from "./config";
import { PERSONAS, PERSONAS_PDF } from "./personas";

/** Eight people with eight worries. Each card opens the free tool to start with. */
export default function Personas() {
  return (
    <>
      <div className="h-head">
        <h2 className="s-h2">Do you see yourself here?</h2>
        <p className="s-lead">Eight kinds of retirees, and the free tool each could start with.</p>
      </div>
      <ul className="x-eight">
        {PERSONAS.map((p) => (
          <li key={p.name}>
            <Link to={p.tool}>
              <img src={p.photo} alt="" loading="lazy" width={705} height={673} />
              <span className="x-name">{p.name}</span>
              <h3>“{p.thought}”</h3>
              <span className="x-tool"><strong>{TOOLS.find((t) => t.path === p.tool)!.name}</strong>{p.why}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="x-under">
        <a className="s-link" href={PERSONAS_PDF} target="_blank" rel="noreferrer"><FileText size={20} aria-hidden="true" /> Read about all eight (PDF)</a>
        <p className="s-note">Example situations with illustrative pictures, not real clients.</p>
      </div>
    </>
  );
}
