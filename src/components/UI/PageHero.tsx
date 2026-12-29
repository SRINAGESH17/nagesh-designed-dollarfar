import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { TOOLS } from "../../site/config";
import GuidePath from "../../site/GuidePath";

type TPageHeroProps = {
  title: string;
  description: string;
  image?: string;
};

/** Heading for every tool, with the path and quick access to the other tools. */
export default function PageHero({ data }: { data: TPageHeroProps }) {
  const tabs = useRef<HTMLElement>(null);

  // On a phone the tabs scroll sideways, so bring the open tool into view.
  useEffect(() => {
    const row = tabs.current;
    const open = row?.querySelector<HTMLElement>(".active");
    if (row && open) row.scrollLeft = open.offsetLeft - row.offsetLeft - 24;
  }, []);

  return (
    <section className="s-toolhero">
      <div className="s-wrap">
        <GuidePath current={2} />
        <h1>{data.title}</h1>
        <p className="s-lead">{data.description}</p>
        <nav ref={tabs} className="s-toolnav no-print" aria-label="Switch tool">
          {TOOLS.map((t) => (
            <NavLink key={t.path} to={t.path}>{t.name.replace(" Calculator", "").replace("60-Second ", "")}</NavLink>
          ))}
        </nav>
      </div>
    </section>
  );
}
