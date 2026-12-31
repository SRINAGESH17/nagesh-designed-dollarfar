import { CalendarDays, ExternalLink, Wallet } from "lucide-react";
import beach from "./img/winter-beach.webp";
import beachSmall from "./img/winter-beach-small.webp";
import { RETIREHOW_URL } from "./config";

/** A house with a heart, in the same line style as the other icons. */
const HouseHeart = ({ size, strokeWidth }: { size: number; strokeWidth: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 11 12 3l9.5 8M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9" />
    <path d="M12 17.2c-1.9-1.3-3.1-2.4-3.1-3.8a1.7 1.7 0 0 1 3.1-1 1.7 1.7 0 0 1 3.1 1c0 1.4-1.2 2.5-3.1 3.8Z" />
  </svg>
);

const FACTS = [
  { Icon: CalendarDays, title: "Stay one to three months", text: "Choose any time between December and February" },
  { Icon: Wallet, title: "CAD$2,800–5,300 a month", text: "Per person, at cost, no mark‑up" },
  { Icon: HouseHeart, title: "Help while you are there", text: "Vetted housing, local SIM, transport and clinic introductions" },
];

/** Seasonal living on the main home page. RetireHow runs it, so the button goes to their site. */
export default function WinterBanner() {
  return (
    <section id="seasonal" className="w-beach">
      <div className="w-sky">
        <img src={beach} srcSet={`${beachSmall} 1400w, ${beach} 2400w`} sizes="(max-width: 640px) 1400px, 100vw" width={2400} height={1062} loading="lazy" alt="A couple sitting together on a beach, watching the sun go down over the sea" />
        <div className="s-wrap"><h2>Try a winter in Vijayawada before you decide anything</h2></div>
      </div>
      <div className="s-wrap w-facts">
        <ul>
          {FACTS.map(({ Icon, title, text }) => (
            <li key={title}><span><Icon size={30} strokeWidth={1.9} aria-hidden /></span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
        <a className="s-btn s-btn-main" href={RETIREHOW_URL} target="_blank" rel="noopener">
          Visit RetireHow.com <ExternalLink size={22} aria-hidden="true" /><span className="w-tab"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
