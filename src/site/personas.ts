import savers from "./img/cost-of-living.webp";
import owners from "./img/home-equity.webp";
import solo from "./img/net-worth.webp";
import comfort from "./img/seasonal.webp";
import b from "./img/personas/roots-returners.webp";
import c from "./img/personas/cultural-traveller.webp";
import d from "./img/personas/teacher-friends.webp";
import e from "./img/personas/wellness-couple.webp";
import f from "./img/personas/professionals.webp";
import g from "./img/personas/trial-movers.webp";

/** DollarFar: people at home with a money question. Each leads to the tool that answers it. */
export const MONEY_PEOPLE = [
  { photo: savers, name: "The careful savers", thought: "We did the right things, but will it be enough?", about: "They have moderate savings and see living costs rising.", tool: "/retirement-simulator" },
  { photo: comfort, name: "The comfort seekers", thought: "We want comfort, just not at any cost.", about: "They live well and want to spend more wisely.", tool: "/budget-calculator" },
  { photo: owners, name: "The homeowners", thought: "Our home is worth a lot. Our income isn’t.", about: "Most of what they own is in their house.", tool: "/equity-access-comparison" },
  { photo: solo, name: "The fresh starter", thought: "I have accounts everywhere. Where do I really stand?", about: "She needs one clear picture before she decides anything.", tool: "/net-worth-calculator" },
];

/** RetireHow: people looking for a supported stay. From Rao's personas presentation. */
export const STAY_PEOPLE = [
  { photo: g, name: "Trial movers" },
  { photo: b, name: "Returning to their roots" },
  { photo: d, name: "Friends who winter together" },
  { photo: e, name: "Wellness-focused couples" },
  { photo: c, name: "Immersive travellers" },
  { photo: f, name: "Working professionals" },
];
