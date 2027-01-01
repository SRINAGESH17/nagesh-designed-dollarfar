import { Link, useLocation } from "react-router-dom";
import worry from "./img/couple-planning.webp";
import plan from "./img/net-worth.webp";
import rao from "./img/rao-movva.webp";
import arrival from "./img/season-arrival.webp";
import bridge from "./img/vijayawada-bridge.webp";
import { DRAFT_PRICE, isDraftHome, SESSION_PRICE } from "./config";

const STEPS = [
  { photo: worry, thought: "Will our savings last?", title: "Start with a free tool", text: "Type in a few numbers and see an age, not a guess. Nobody asks you to sign up.", to: "/retirement-simulator", link: "Check how long it could last" },
  { photo: plan, thought: "What could we change?", title: "Plan where you can save", text: "Try a budget, or see what a few months somewhere less expensive could do for your savings.", to: "/money-stretch", link: "See how far your money stretches" },
  { photo: rao, thought: "Can someone go through this with us?", title: "Book a meeting with Rao", text: `Two online meetings for ${SESSION_PRICE} to review your results and consider the options available to you.`, to: "/human-guidance", link: "See how a meeting works" },
  { photo: arrival, thought: "Could we try it before we decide?", title: "Test it for a season", text: "Our Proof of Concept is a supported stay of one to three months in Vijayawada. It’s optional.", to: "/how-poc-works", link: "See the Proof of Concept" },
];

const DRAFT_TEXT = `Two online sessions for ${DRAFT_PRICE}. Bring your result and leave with your next steps written down.`;

/** The visitor's own story, from the first worry to trying a season away. Home 2 and Home 3 keep the earlier text and photo. */
export default function Journey() {
  const draft = isDraftHome(useLocation().pathname);
  return (
    <div className="x-journey">
      <div className="h-head">
        <h2 className="s-h2">Your journey, one question at a time</h2>
        <p className="s-lead">You can stop at any step.</p>
      </div>
      <div className="x-road">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M14 12.5C14 26 86 24 86 37.5C86 51 14 49 14 62.5C14 76 86 74 86 87.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <img src={draft && s.photo === arrival ? bridge : s.photo} alt="" loading="lazy" />
              <div>
                <p className="x-think">“{s.thought}”</p>
                <h3><span>{i + 1}.</span> {s.title}</h3>
                <p>{draft && s.photo === rao ? DRAFT_TEXT : s.text}</p>
                <Link className="s-link" to={s.to}>{s.link}</Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
