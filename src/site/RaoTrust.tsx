import { Link } from "react-router-dom";
import rao from "./img/rao-movva.webp";
import { PROOF } from "./rao";

/** Four facts that show where his experience comes from. */
export function Proof() {
  return <dl className="w-proof">{PROOF.map((p) => <div key={p.big}><dt>{p.small}</dt><dd>{p.big}</dd></div>)}</dl>;
}

/** The earlier introduction to Rao. Used only on the Home 2 and Home 3 drafts. */
export default function RaoTrust() {
  return (
    <div className="w-rao">
      <figure>
        <img src={rao} width={720} height={968} loading="lazy" alt="Rao Movva" />
        <figcaption><strong>Rao Movva</strong> Founder, DollarFar and RetireHow</figcaption>
      </figure>
      <div>
        <h2 className="s-h2">He advised multimillionaires. Now he’ll go through your numbers.</h2>
        <p className="s-lead">
          For 24 years Rao worked inside Scotiabank, RBC and TD, helping
          entrepreneurs, executives and wealthy families plan their money. You
          get that experience, without needing a private banker’s minimum.
        </p>
        <Proof />
        <p className="s-note">Rankings and amounts are as Rao reports them on LinkedIn.</p>
        <p className="w-vow">DollarFar doesn’t sell investments or insurance, and it doesn’t manage money. A meeting is only about understanding your numbers.</p>
        <Link className="s-btn s-btn-line" to="/about">See Rao’s full story</Link>
      </div>
    </div>
  );
}
