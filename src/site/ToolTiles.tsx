import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TOOLS } from "./config";

/** Each drawing shows what the tool works out. */
const PICTURES: Record<string, ReactNode> = {
  "/retirement-simulator": (
    <svg viewBox="0 0 320 120" preserveAspectRatio="none"><path d="M0 100 C70 92 120 40 165 18 C215 24 270 70 320 112 V120 H0Z" fill="#a83f00" opacity=".28" /><path d="M0 100 C70 92 120 40 165 18 C215 24 270 70 320 112" fill="none" stroke="#12304a" strokeWidth="5" vectorEffect="non-scaling-stroke" /></svg>
  ),
  "/cost-of-living-comparison": (
    <svg viewBox="0 0 200 110"><g fill="#7fd1cd"><rect x="10" y="10" width="20" height="100" /><rect x="35" y="34" width="20" height="76" /><rect x="60" y="22" width="20" height="88" /></g><g fill="#f5a04f"><rect x="120" y="54" width="20" height="56" /><rect x="145" y="70" width="20" height="40" /><rect x="170" y="61" width="20" height="49" /></g></svg>
  ),
  "/money-stretch": (
    <svg viewBox="0 0 200 110">{Array.from({ length: 12 }, (_, i) => <rect key={i} x={(i % 6) * 33 + 2} y={Math.floor(i / 6) * 48 + 10} width="27" height="40" rx="5" fill={i < 2 || i === 11 ? "#f28b3c" : "#12304a"} />)}</svg>
  ),
  "/equity-access-comparison": (
    <svg viewBox="0 0 200 110"><path d="M100 4 180 56H20Z" fill="#fff" /><path d="M36 56h128v54H36z" fill="#ffd9a8" /><path d="M36 82h128v28H36z" fill="#f28b3c" /></svg>
  ),
  "/budget-calculator": (
    <svg viewBox="0 0 200 110"><rect y="18" width="196" height="30" rx="5" fill="#0d6464" /><g><rect y="62" width="74" height="30" rx="5" fill="#a83f00" /><rect x="78" y="62" width="44" height="30" rx="5" fill="#d2691e" /><rect x="126" y="62" width="30" height="30" rx="5" fill="#f28b3c" /></g></svg>
  ),
  "/net-worth-calculator": (
    <svg viewBox="0 0 200 110"><path d="M100 24V104M70 106h60" stroke="#fff" strokeWidth="6" /><path d="M30 44 170 20" stroke="#fff" strokeWidth="6" /><circle cx="34" cy="66" r="24" fill="#f5a04f" /><circle cx="168" cy="34" r="14" fill="#7fd1cd" /></svg>
  ),
};

export default function ToolTiles() {
  return (
    <ul className="h-tiles">
      {TOOLS.map((t) => (
        <li key={t.path}>
          <Link to={t.path}>
            <h3>{t.question}</h3>
            <p>{t.summary}</p>
            <span className="h-pic" aria-hidden="true">{PICTURES[t.path]}</span>
            <span className="h-go">{t.action} <ArrowRight aria-hidden="true" size={20} /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
