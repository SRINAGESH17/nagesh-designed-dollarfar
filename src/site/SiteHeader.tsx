import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "./img/dollarfar-logo-navy.png";
import { TOOLS } from "./config";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const { pathname } = useLocation();
  const header = useRef<HTMLElement>(null);
  const toolsButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const onTool = pathname === "/tools" || TOOLS.some((t) => pathname.startsWith(t.path));

  useEffect(() => {
    setMenuOpen(false);
    setToolsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const outside = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setToolsOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (toolsOpen) {
        setToolsOpen(false);
        toolsButton.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [toolsOpen, menuOpen]);

  return (
    <header ref={header} className="s-header no-print">
      <div className="s-wrap s-header-in">
        <Link to="/" className="s-logo" aria-label="DollarFar home">
          <img src={logo} alt="" width={89} height={68} />
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="s-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />} Menu
        </button>
        <nav id="site-nav" className={menuOpen ? "s-nav is-open" : "s-nav"} aria-label="Main">
          <div className="s-drop">
            <button
              ref={toolsButton}
              type="button"
              className={onTool ? "s-nav-link is-on" : "s-nav-link"}
              aria-expanded={toolsOpen}
              aria-controls="tools-menu"
              onClick={() => setToolsOpen(!toolsOpen)}
            >
              Free tools <ChevronDown size={18} aria-hidden="true" />
            </button>
            <ul id="tools-menu" hidden={!toolsOpen}>
              {TOOLS.map((t) => (
                <li key={t.path}>
                  <NavLink to={t.path}>{t.name}</NavLink>
                </li>
              ))}
              <li><NavLink to="/tools" end>See all six tools</NavLink></li>
            </ul>
          </div>
          <NavLink className="s-nav-link" to="/human-guidance">Guided sessions</NavLink>
          <NavLink className="s-nav-link" to="/about">About Rao</NavLink>
          <NavLink className="s-nav-link" to="/resources">Videos and book</NavLink>
          <NavLink className="s-nav-link" to="/contact">Contact</NavLink>
          <Link className="s-btn s-btn-main" to="/retirement-simulator">Start my free check</Link>
        </nav>
      </div>
    </header>
  );
}
