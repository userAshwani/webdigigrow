"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { business, whatsappLink } from "@/data/business";
import { services } from "@/data/services";

const links = [
  { href: "/projects", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" }
];

const servicePaths = new Set([...services.map((s) => s.path), "/services"]);

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = (href) => (pathname === href ? "page" : undefined);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <ul className="topbar__list">
            <li>
              <Icon name="mapPin" size={14} /> {business.serviceAreaLabel}
            </li>
            <li>
              <Icon name="clock" size={14} /> Mon–Sat, 10am–7pm
            </li>
          </ul>
          <ul className="topbar__list">
            <li>
              <a href={`mailto:${business.email}`}>
                <Icon name="mail" size={14} /> {business.email}
              </a>
            </li>
            <li className="topbar__social">
              <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="WebDigiGrow on Facebook">
                <Icon name="facebook" size={14} />
              </a>
              <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="WebDigiGrow on Instagram">
                <Icon name="instagram" size={14} />
              </a>
              <a href={business.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="WebDigiGrow on LinkedIn">
                <Icon name="linkedin" size={14} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container site-header__inner">
          <Link href="/" aria-label="WebDigiGrow home">
            <Logo />
          </Link>

          <nav className="nav" aria-label="Main">
            <Link href="/" className="nav__link" aria-current={current("/")}>
              Home
            </Link>
            <div className="nav__item">
              <Link
                href="/services"
                className={`nav__link${servicePaths.has(pathname) ? " is-active" : ""}`}
                aria-current={current("/services")}
              >
                Services <Icon name="chevronDown" size={16} />
              </Link>
              <div className="mega">
                {services.map((s) => (
                  <Link key={s.path} href={s.path} className={`mega__link${s.featured ? " mega__link--featured" : ""}`}>
                    <span className="mega__icon">
                      <Icon name={s.icon} size={20} />
                    </span>
                    <span>
                      <strong>{s.name}</strong>
                      <small>{s.menuNote}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="nav__link" aria-current={current(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-call" href={`tel:${business.phone}`}>
              <span className="header-call__icon">
                <Icon name="phone" size={18} />
              </span>
              <span>
                <small>Call or WhatsApp</small>
                <strong>{business.phoneDisplay}</strong>
              </span>
            </a>
            <button type="button" className="btn btn--primary btn--sm" data-quote>
              Get Free Quote
            </button>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="site-drawer"
              onClick={() => setOpen(true)}
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      <div id="site-drawer" className={`drawer${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <button type="button" className="drawer__backdrop" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} />
        <div className="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer__head">
            <Link href="/" aria-label="WebDigiGrow home">
              <Logo size={34} />
            </Link>
            <button type="button" className="menu-toggle" style={{ display: "grid" }} aria-label="Close menu" onClick={() => setOpen(false)}>
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav className="drawer__nav" aria-label="Mobile">
            <Link href="/" aria-current={current("/")}>
              Home
            </Link>
            <details open={servicePaths.has(pathname)}>
              <summary>
                Services <Icon name="chevronDown" size={18} />
              </summary>
              <div className="drawer__sub">
                {services.map((s) => (
                  <Link key={s.path} href={s.path} aria-current={current(s.path)}>
                    <Icon name={s.icon} size={18} /> {s.name}
                  </Link>
                ))}
                <Link href="/services" aria-current={current("/services")}>
                  <Icon name="arrowRight" size={18} /> All services
                </Link>
              </div>
            </details>
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="drawer__foot">
            <button type="button" className="btn btn--primary btn--block" data-quote onClick={() => setOpen(false)}>
              Get Free Quote
            </button>
            <a className="btn btn--dark btn--block" href={`tel:${business.phone}`}>
              <Icon name="phone" size={18} /> {business.phoneDisplay}
            </a>
            <a className="btn btn--wa btn--block" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp Us
            </a>
            <p>{business.serviceAreaLabel}</p>
          </div>
        </div>
      </div>
    </>
  );
}
