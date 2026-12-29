import { useEffect } from "react";
import { SITE_URL } from "./config";

const setMeta = (selector: string, create: () => HTMLElement, value: string, attr: string) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const meta = (key: "name" | "property", id: string) => () => {
  const el = document.createElement("meta");
  el.setAttribute(key, id);
  return el;
};

/** Page title, description, canonical address and search visibility. */
export default function useSeo(title: string, description: string, path: string, index = true) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', meta("name", "description"), description, "content");
    setMeta('meta[property="og:title"]', meta("property", "og:title"), title, "content");
    setMeta('meta[property="og:description"]', meta("property", "og:description"), description, "content");
    setMeta('meta[property="og:url"]', meta("property", "og:url"), SITE_URL + path, "content");
    setMeta('meta[name="robots"]', meta("name", "robots"), index ? "index,follow" : "noindex,follow", "content");
    setMeta('link[rel="canonical"]', () => {
      const el = document.createElement("link");
      el.setAttribute("rel", "canonical");
      return el;
    }, SITE_URL + path, "href");
  }, [title, description, path, index]);
}
