import { useEffect, useState } from "react";
import Icon from "../icons.jsx";
import { SERVICES, SITE } from "../data.js";
import { useActiveSection, useOfficeStatus, useScrollProgress } from "../hooks.js";

const NAV = [
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "gallery", label: "Projects" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export function ProgressBar() {
  const progress = useScrollProgress();
  return <div className="progress" style={{ transform: `scaleX(${progress / 100})` }} aria-hidden="true" />;
}

export function TopBar() {
  const status = useOfficeStatus();
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <span className={`status ${status.open ? "is-open" : ""}`}>
          <span className="status-dot" aria-hidden="true" />
          {status.label}
        </span>
        <span className="topbar-emergency">
          <Icon name="bolt" size={14} /> 24/7 emergency line
        </span>
        <a className="topbar-phone" href={`tel:${SITE.phone}`}>
          <Icon name="phone" size={14} /> {SITE.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

export function Header({ onMenu, menuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Hi-Ampere Electrical home">
          <img src="/white2.png" alt="" width="36" height="36" className="brand-mark" />
          <span className="brand-text">
            <strong>Hi-Ampere</strong>
            <small>Electrical Ltd.</small>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? "is-active" : ""}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="btn btn-ghost btn-sm hide-sm" href={`tel:${SITE.phone}`}>
            <Icon name="phone" size={16} /> Call
          </a>
          <a className="btn btn-primary btn-sm" href="#contact">
            Get a quote
          </a>
          <button
            type="button"
            className="menu-toggle"
            onClick={onMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <Icon name={menuOpen ? "close" : "plus"} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileMenu({ open, onClose }) {
  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  return (
    <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <nav className="mobile-menu-links" aria-label="Mobile">
        {NAV.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} onClick={onClose} style={{ "--i": i }}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className="btn btn-primary btn-block" href={`tel:${SITE.phone}`} onClick={onClose}>
        <Icon name="phone" size={18} /> Call {SITE.phoneDisplay}
      </a>
      <a className="btn btn-ghost btn-block" href="#services" onClick={onClose}>
        Browse services
      </a>
    </div>
  );
}

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        className="whatsapp"
        href={SITE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <Icon name="whatsapp" size={26} className="icon-fill" />
      </a>
      <button
        type="button"
        className={`to-top ${showTop ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <Icon name="chevronUp" size={20} />
      </button>
      <a className="sticky-call" href={`tel:${SITE.phone}`}>
        <Icon name="phone" size={18} /> Call now · 24/7 emergency
      </a>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand">
            <img src="/white2.png" alt="" width="36" height="36" className="brand-mark" />
            <span className="brand-text">
              <strong>Hi-Ampere</strong>
              <small>Electrical Ltd.</small>
            </span>
          </div>
          <p>Licensed, insured and ESA-certified electrical services for homes and businesses across Canada.</p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Services</h3>
          <ul>
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.key}>
                <a href="#services">{s.short}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="footer-contact">
            <li>
              <Icon name="phone" size={16} />
              <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
            </li>
            <li>
              <Icon name="mail" size={16} />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <Icon name="pin" size={16} />
              <span>{SITE.address}</span>
            </li>
          </ul>
          <dl className="hours">
            <div>
              <dt>Mon – Fri</dt>
              <dd>7:00 – 20:00</dd>
            </div>
            <div>
              <dt>Saturday</dt>
              <dd>8:00 – 18:00</dd>
            </div>
            <div className="hours-emergency">
              <dt>Emergency</dt>
              <dd>24/7</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Hi-Ampere Electrical Ltd. All rights reserved.</span>
        <span>ESA certified · Licensed &amp; insured</span>
      </div>
    </footer>
  );
}
