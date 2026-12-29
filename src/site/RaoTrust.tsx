import { Link } from "react-router-dom";
import rao from "./img/rao-movva.webp";

const PATH = [
  ["India", "Started on a stock exchange floor"],
  ["Scotiabank, RBC and TD", "More than 24 years in Canadian banking, as private banker, financial planner and wealth advisor"],
  ["RetireHow Inc.", "Founded the company behind DollarFar, and wrote the book Retire How?"],
];
const LETTERS = [
  ["PFP®", "Personal Financial Planner"],
  ["CIM®", "Chartered Investment Manager"],
  ["CIWM", "Certified International Wealth Manager"],
  ["FCSI®", "Fellow of the Canadian Securities Institute"],
];

/** Who Rao is, and why someone can speak freely with him. */
export default function RaoTrust({ link = true }: { link?: boolean }) {
  return (
    <div className="w-rao">
      <figure>
        <img src={rao} width={720} height={968} loading="lazy" alt="Rao Movva" />
        <figcaption><strong>Rao Movva</strong> Founder, DollarFar and RetireHow</figcaption>
      </figure>
      <div>
        <h2 className="s-h2">The person you’ll be talking to</h2>
        <ol className="w-path">{PATH.map(([a, b]) => <li key={a}><strong>{a}</strong>{b}</li>)}</ol>
        <dl className="w-letters">{LETTERS.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        <p className="w-vow">DollarFar doesn’t sell investments or insurance, and it doesn’t manage money. A meeting is only about understanding your numbers.</p>
        {link && <Link className="s-link" to="/about">More about Rao</Link>}
      </div>
    </div>
  );
}
