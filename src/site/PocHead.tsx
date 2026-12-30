import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

export const POC_PAGES = [
  { path: "/how-poc-works", name: "How it works" },
  { path: "/vijayawada-base", name: "Why Vijayawada" },
  { path: "/readiness-checklist", name: "Readiness checklist" },
  { path: "/poc-fit", name: "Check your fit" },
];

/** Heading for the four Proof of Concept pages, with tabs like the calculators have. */
export default function PocHead({ title }: { title: string }) {
  const tabs = useRef<HTMLElement>(null);
  useEffect(() => {
    const open = tabs.current?.querySelector<HTMLElement>(".active");
    if (tabs.current && open) tabs.current.scrollLeft = open.offsetLeft - tabs.current.offsetLeft - 24;
  }, []);
  return (
    <section className="s-toolhero x-pochead">
      <div className="s-wrap">
        <p>Proof of Concept (POC): seasonal living in Vijayawada</p>
        <h1>{title}</h1>
        <nav ref={tabs} className="s-toolnav no-print" aria-label="Proof of Concept pages">
          {POC_PAGES.map((p) => <NavLink key={p.path} to={p.path}>{p.name}</NavLink>)}
        </nav>
      </div>
    </section>
  );
}
