import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Moon, Sun } from "lucide-react";
import { useThemeContext } from "../context/ThemeContext";
import { useBooking } from "../context/BookingContext";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/team", label: "Team" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const { applyTheme, isDark } = useThemeContext();
  const { openBooking } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const actionsRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (actionsRef.current && !actionsRef.current.contains(e.target)) setDropOpen(false);
      if (e.key === "Escape") setDropOpen(false);
    };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onDoc);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onDoc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen((v) => !v);
  };

  return (
    <>
      <header className="navbar" id="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand" aria-label="Moldrivo home">
            <img src="/Assets/moldrivo-logo.jpg" alt="Moldrivo logo" />
            <span>Moldrivo<small>Software Agency</small></span>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className="nav-link">
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions" ref={actionsRef}>
            <button
              className="icon-btn"
              id="theme-toggle-site"
              aria-label="Theme"
              onClick={(e) => {
                e.stopPropagation();
                setDropOpen((v) => !v);
              }}
            >
              {isDark ? <Moon size={22} /> : <Sun size={22} />}
            </button>
            <div className={`theme-dropdown${dropOpen ? " open" : ""}`}>
              <button className="theme-option" onClick={() => applyTheme("dark")}>🌙 Dark</button>
              <button className="theme-option" onClick={() => applyTheme("light")}>☀️ Light</button>
              <button className="theme-option" onClick={() => applyTheme("system")}>⚙️ System</button>
            </div>
            <Link to="/contact" className="btn btn-primary btn-sm">Get Started</Link>
            <button
              className="icon-btn menu-toggle"
              id="menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={toggleMenu}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <nav className={`mobile-menu${menuOpen ? " open" : ""}`} id="mobile-menu" aria-label="Mobile">
        {NAV_LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setMenuOpen(false)}>
            {l.label}
          </NavLink>
        ))}
        <div className="menu-foot">
          <Link to="/contact" className="btn btn-primary" onClick={() => setMenuOpen(false)}>Get Started</Link>
          <button type="button" className="btn btn-ghost" onClick={() => { setMenuOpen(false); openBooking(); }}>
            Book Meeting
          </button>
        </div>
      </nav>
    </>
  );
}