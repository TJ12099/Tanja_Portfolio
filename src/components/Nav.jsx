import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Spark } from "./Marks.jsx";
import { profile } from "../data/site.js";
import { scrollToSection } from "../scroll.js";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const home = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  function go(id) {
    close();
    if (!home) {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    scrollToSection(id);
  }

  function goHome(event) {
    event.preventDefault();
    close();
    if (!home) {
      navigate("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (
    home ||
    /\/work\/(nexus|karin-bronkhorst|elmas|riakona-electrical)/.test(
      location.pathname,
    )
  )
    return null;

  return (
    <header className={`nav ${!home || solid || open ? "nav-solid" : ""}`}>
      <div className="wrap nav-bar">
        <a className="brand" href="#/" onClick={goHome}>
          <Spark />
          <span>{profile.name}</span>
        </a>

        <nav
          id="site-menu"
          className={`nav-links ${open ? "is-open" : ""}`}
          aria-label="Primary"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href="#/"
              onClick={(event) => {
                event.preventDefault();
                go(link.href.slice(1));
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            className="btn btn-sage"
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              go("contact");
            }}
          >
            Get in touch
          </a>
        </nav>

        <button
          className={`nav-toggle ${open ? "is-open" : ""}`}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
    </header>
  );
}
