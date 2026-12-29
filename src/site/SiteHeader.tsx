import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "./img/dollarfar-logo-navy.png";
import { MENU, RETIREHOW_URL, TOOLS } from "./config";

type Group = { id: string; label: string; items: { path: string; name: string; note: string }[]; home?: string };

const GROUPS: Group[] = [
  { id: "tools", label: "Free tools", home: "/tools", items: TOOLS.map((t) => ({ path: t.path, name: t.name, note: t.question })) },
  { id: "seasonal", label: "Seasonal living", items: MENU.seasonal },
  { id: "learn", label: "Learn", items: MENU.learn },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const { pathname } = useLocation();
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setGroup(null);
  }, [pathname]);

  useEffect(() => {
    const outside = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setGroup(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (group) {
        document.getElementById(`${group}-button`)?.focus();
        setGroup(null);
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
  }, [group, menuOpen]);

  return (
    <header ref={header} className="s-header no-print">
      <div className="s-wrap s-header-in">
        <Link to="/" className="s-logo" aria-label="DollarFar home">
          <img src={logo} alt="" width={89} height={68} />
        </Link>
        <Link className="s-btn s-btn-main s-book-small" to="/human-guidance">Book a meeting</Link>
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
          <NavLink className="s-nav-link" to="/" end>Home</NavLink>
          {GROUPS.map((g) => {
            const open = group === g.id;
            const here = pathname === g.home || g.items.some((i) => pathname.startsWith(i.path));
            return (
              <div key={g.id} className={`s-drop s-drop-${g.id}`}>
                <button
                  id={`${g.id}-button`}
                  type="button"
                  className={here ? "s-nav-link is-on" : "s-nav-link"}
                  aria-expanded={open}
                  aria-controls={`${g.id}-menu`}
                  onClick={() => setGroup(open ? null : g.id)}
                >
                  {g.label} <ChevronDown size={18} aria-hidden="true" />
                </button>
                <ul id={`${g.id}-menu`} hidden={!open}>
                  {g.items.map((i) => (
                    <li key={i.path}>
                      <NavLink to={i.path}><strong>{i.name}</strong><span>{i.note}</span></NavLink>
                    </li>
                  ))}
                  {g.id === "tools" && <li className="s-drop-all"><NavLink to="/tools" end>See all six tools together</NavLink></li>}
                  {g.id === "seasonal" && <li><a href={RETIREHOW_URL}><strong>Visit RetireHow</strong><span>Our service for seasonal stays</span></a></li>}
                </ul>
              </div>
            );
          })}
          <NavLink className="s-nav-link" to="/contact">Contact</NavLink>
          <NavLink className="s-btn s-btn-main" to="/human-guidance">Book a meeting</NavLink>
        </nav>
      </div>
    </header>
  );
}
