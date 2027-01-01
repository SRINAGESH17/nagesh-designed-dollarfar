import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../site/site.css";
import "../site/guide.css";
import SiteHeader from "../site/SiteHeader";
import SiteFooter from "../site/SiteFooter";
import ConsentBanner from "../site/ConsentBanner";
import AskDollarFar from "../site/AskDollarFar";
import BookCall from "../site/BookCall";
import ToolNext from "../site/ToolNext";
import { isDraftHome } from "../site/config";
import useSeo from "../site/useSeo";
import { SEO } from "../site/seo";

const area = (path: string) => (path.startsWith("/budget-calculator") ? "/budget-calculator" : path);

export default function MainLayout() {
  const { pathname, hash, key } = useLocation();
  const path = pathname.replace(/(.)\/$/, "$1");
  const page = SEO[path] ?? SEO[area(path)];
  const content = useRef<HTMLElement>(null);
  const previous = useRef(area(path));

  useSeo(
    page?.title ?? "DollarFar",
    page?.description ?? SEO["/"].description,
    page ? area(path) : path,
    Boolean(page),
  );

  // The public site has one light design that meets contrast requirements.
  useEffect(() => document.documentElement.classList.remove("dark"), []);

  // New page: start at the top and tell screen readers. Moving between the
  // steps of the budget planner keeps the visitor's place.
  useEffect(() => {
    if (previous.current === area(path)) return;
    previous.current = area(path);
    window.scrollTo({ top: 0, behavior: "instant" });
    content.current?.focus({ preventScroll: true });
  }, [path]);

  // Links such as /human-guidance#book: wait for the page, then go to the part named.
  useEffect(() => {
    if (!hash) return;
    let tries = 0;
    const find = setInterval(() => {
      const part = document.getElementById(hash.slice(1));
      if (part) part.scrollIntoView();
      if (part || ++tries > 40) clearInterval(find);
    }, 50);
    return () => clearInterval(find);
  }, [hash, key]);

  return (
    <div id="report" className="s-site">
      <a className="s-skip" href="#content">Skip to main content</a>
      <SiteHeader />
      <main id="content" ref={content} tabIndex={-1}>
        <Suspense fallback={<p className="s-loading" role="status">Loading…</p>}>
          <Outlet />
        </Suspense>
        <ToolNext />
      </main>
      <SiteFooter />
      <BookCall />
      {/* Only the Home 2 and Home 3 drafts keep this. Tawk chat will take its place on the main site. */}
      {isDraftHome(path) && <AskDollarFar />}
      <ConsentBanner />
      <ToastContainer />
    </div>
  );
}
