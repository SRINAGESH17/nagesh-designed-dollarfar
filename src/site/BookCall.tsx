import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CalendarDays } from "lucide-react";

export const HOMES = ["/", "/home-2", "/home-3"];

/** Floating button on the left. The right side is for Ask DollarFar, and later Tawk. */
export default function BookCall() {
  const { pathname } = useLocation();
  const [early, setEarly] = useState(true);
  useEffect(() => {
    const look = () => setEarly(window.scrollY < window.innerHeight * 0.6);
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, [pathname]);
  // Not needed on the booking page, or before scrolling, when the header and page already offer it.
  if (pathname === "/human-guidance" || early) return null;
  return (
    <Link className="x-call no-print" to="/human-guidance" state={{ from: pathname }}>
      <CalendarDays size={22} aria-hidden="true" /> Book a meeting
    </Link>
  );
}
