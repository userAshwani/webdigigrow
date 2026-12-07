"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { business, whatsappLink } from "@/data/business";
import { services } from "@/data/services";

const links = [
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
  const headerRef = useRef(null);

  // Sticky shadow plus the reading-progress line, written as a CSS variable
  // once per frame so scrolling never re-renders the header.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty("--progress", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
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
      <header ref={headerRef} className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <span className="scroll-progress" aria-hidden="true" />
        <div className="container site-header__inner">
          <Link href="/" className="site-header__brand" aria-label="WebDigiGrow home">
            <Logo height={50} priority />
          </Link>

          <nav className="nav" aria-label="Main">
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
              Get Free Quote <Icon name="arrowUpRight" className="btn__arrow" />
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
              <Logo height={40} />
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
              Get Free Quote <Icon name="arrowUpRight" className="btn__arrow" />
            </button>
            <a className="btn btn--blue btn--block" href={`tel:${business.phone}`}>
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
