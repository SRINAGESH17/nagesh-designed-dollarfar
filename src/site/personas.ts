import savers from "./img/cost-of-living.webp";
import comfort from "./img/seasonal.webp";
import roots from "./img/personas/roots-returners.webp";
import culture from "./img/personas/cultural-traveller.webp";
import friends from "./img/personas/teacher-friends.webp";
import wellness from "./img/personas/wellness-couple.webp";
import work from "./img/personas/professionals.webp";
import trial from "./img/personas/trial-movers.webp";

export { default as PERSONAS_PDF } from "../presentations/Eight Personas Presentation.pdf";

/** Rao's eight retirement personas, in the order of his presentation, each with the free tool to start with. */
export const PERSONAS = [
  { photo: savers, name: "Moderate-savings couple", thought: "We did the right things. Will it be enough?", tool: "/retirement-simulator", why: "See how long your savings could last" },
  { photo: roots, name: "Returning to their roots", thought: "We want time in India, without the uncertainty.", tool: "/cost-of-living-comparison", why: "Compare your city with one in India" },
  { photo: culture, name: "Immersive cultural traveller", thought: "We want to live somewhere, not just visit.", tool: "/money-stretch", why: "See what time away could save" },
  { photo: friends, name: "Retired teacher friends", thought: "We don’t want another winter feeling isolated.", tool: "/budget-calculator", why: "Plan the cost of a shared season" },
  { photo: wellness, name: "Wellness-focused couple", thought: "Staying well is now our priority.", tool: "/net-worth-calculator", why: "Know what you have before you plan" },
  { photo: work, name: "Professionals on India projects", thought: "Work travels easily. Life setup doesn’t.", tool: "/cost-of-living-comparison", why: "Compare living costs before you go" },
  { photo: trial, name: "Trial movers", thought: "We’re interested, but cautious.", tool: "/money-stretch", why: "Test the numbers before the move" },
  { photo: comfort, name: "Comfort at a fair cost", thought: "We want comfort, just not at any cost.", tool: "/equity-access-comparison", why: "See if your home could help pay" },
];
