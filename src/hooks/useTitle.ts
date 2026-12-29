import { SEO } from "../site/seo";

/** Public pages take their title from site/seo.ts; other pages set it here. */
export default function useTitle(title: string) {
  if (SEO[window.location.pathname.replace(/(.)\/$/, "$1")]) return;
  document.title = title;
}
