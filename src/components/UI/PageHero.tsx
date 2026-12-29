import { Link, NavLink } from "react-router-dom";
import { TOOLS } from "../../site/config";

type TPageHeroProps = {
  title: string;
  description: string;
  image?: string;
};

/** Heading for every tool, with quick access to the other tools. */
export default function PageHero({ data }: { data: TPageHeroProps }) {
  return (
    <section className="s-toolhero">
      <div className="s-wrap">
        <Link to="/tools" className="s-back no-print">All free tools</Link>
        <h1>{data.title}</h1>
        <p className="s-lead">{data.description}</p>
        <nav className="s-toolnav no-print" aria-label="Switch tool">
          {TOOLS.map((t) => (
            <NavLink key={t.path} to={t.path}>{t.name.replace(" Calculator", "").replace("60-Second ", "")}</NavLink>
          ))}
        </nav>
      </div>
    </section>
  );
}
