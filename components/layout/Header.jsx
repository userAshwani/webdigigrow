"use client";

import { usePathname } from "next/navigation";

const serviceRoutes = [
  "/services",
  "/business-consulting",
  "/boost-productivity",
  "/data-analysis",
  "/financial-growth-consulting",
  "/creative-brand-strategy",
  "/digital-marketing-solutions"
];

function isExact(pathname, route) {
  return pathname === route;
}

function isRouteGroup(pathname, routes) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export default function Header() {
  const pathname = usePathname() || "/";

  return (
    <>
        <header className="main-header">
          <div className="main-menu__top">
            <div className="main-menu__top-inner">
              <ul className="list-unstyled main-menu__contact-list">
                <li>
                  <div className="icon">
                    <i className="icon-email-1" />
                  </div>
                  <div className="text">
                    <p><a href="mailto:info@webdigigrow.com">info@webdigigrow.com</a>
                    </p>
                  </div>
                </li>
                <li>
                  <div className="icon">
                    <i className="icon-phone-call-1" />
                  </div>
                  <div className="text">
                    <p><a href="tel:+917303763053">+91 7303763053</a>, <a href="tel:+918218228524">+91
                        8218228524</a></p>
                  </div>
                </li>
                <li>
                  <div className="icon">
                    <i className="icon-pin" />
                  </div>
                  <div className="text">
                    <p>Ashok vihar, Shiv Market 110052</p>
                  </div>
                </li>
              </ul>
              <p className="main-menu__top-welcome-text">Websites, Apps, Automation &amp; Marketing That Scale Revenue</p>
              <div className="main-menu__top-right">
                <p className="main-menu__social-title">Connect:</p>
                <div className="main-menu__social">
                  <a href="https://www.facebook.com/webdigigrow" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f" /></a>
                  <a href="https://www.linkedin.com/company/webdigigrow" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in" /></a>
                  <a href="https://www.instagram.com/webdigigrow/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" /></a>
                  <a href="https://twitter.com/webdigigrow" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter" /></a>
                </div>
              </div>
            </div>
          </div>
          <nav className="main-menu">
            <div className="main-menu__wrapper">
              <div className="main-menu__wrapper-inner">
                <div className="main-menu__left">
                  <div className="main-menu__logo">
                    <a href="/"><img src="/assets/img/webdigigrow.png" alt="WebDigiGrow - Enterprise Software & Digital Marketing Agency" /></a>
                  </div>
                </div>
                <div className="main-menu__main-menu-box">
                  <a href="#" className="mobile-nav__toggler"><i className="fa fa-bars" /></a>
                  <ul className="main-menu__list">
                    <li className={isExact(pathname, "/") ? "current" : undefined}>
                      <a href="/">Home</a>
                    </li>
                    <li className={isExact(pathname, "/about") ? "current" : undefined}>
                      <a href="/about">About</a>
                    </li>
                    <li className={`dropdown${isRouteGroup(pathname, serviceRoutes) ? " current" : ""}`}>
                      <a href="/services">Services</a>
                      <ul className="shadow-box">
                        <li className={isExact(pathname, "/business-consulting") ? "current" : undefined}><a href="/business-consulting">Website Development</a></li>
                        <li className={isExact(pathname, "/boost-productivity") ? "current" : undefined}><a href="/boost-productivity">App Development</a></li>
                        <li className={isExact(pathname, "/data-analysis") ? "current" : undefined}><a href="/data-analysis">CRM Development</a></li>
                        <li className={isExact(pathname, "/financial-growth-consulting") ? "current" : undefined}><a href="/financial-growth-consulting">Custom Software Development</a>
                        </li>
                        <li className={isExact(pathname, "/creative-brand-strategy") ? "current" : undefined}><a href="/creative-brand-strategy">Branding &amp; Design</a></li>
                        <li className={isExact(pathname, "/digital-marketing-solutions") ? "current" : undefined}><a href="/digital-marketing-solutions">Digital Marketing &amp; SEO</a>
                        </li>
                      </ul>
                    </li>
                    <li className="dropdown">
                      <a href="/projects">Industries</a>
                      <ul className="shadow-box">
                        <li><a href="/projects">Healthcare &amp; Pharma</a></li>
                        <li><a href="/projects">Retail &amp; Ecommerce</a></li>
                        <li><a href="/projects">Education &amp; Learning</a></li>
                        <li><a href="/projects">Real Estate</a></li>
                        <li><a href="/projects">B2B Services</a></li>
                      </ul>
                    </li>
                    <li className={isExact(pathname, "/projects") ? "current" : undefined}>
                      <a href="/projects">Portfolio</a>
                    </li>
                    <li className={isExact(pathname, "/faq") ? "current" : undefined}>
                      <a href="/faq">Process</a>
                    </li>
                    <li className={isRouteGroup(pathname, ["/blog"]) ? "current" : undefined}>
                      <a href="/blog">Insights</a>
                    </li>
                    <li className={isExact(pathname, "/contact") ? "current" : undefined}>
                      <a href="/contact">Contact</a>
                    </li>
                  </ul>
                </div>
                <div className="main-menu__right">
                  <div className="main-menu__call">
                    <div className="main-menu__call-icon">
                      <i className="icon-phone-call-1" />
                    </div>
                    <div className="main-menu__call-content">
                      <p className="main-menu__call-sub-title">Talk to Expert</p>
                      <h5 className="main-menu__call-number"><a href="tel:+917303763053">+91
                          7303763053</a><span> / </span><a href="tel:+918218228524">8218228524</a>
                      </h5>
                    </div>
                  </div>
                  <div className="main-menu__search-cart-box">
                    <div className="main-menu__search-cart-box">
                      <div className="main-menu__search-box">
                        <a href="#" className="main-menu__search searcher-toggler-box fal fa-search" />
                      </div>
                      <div className="main-menu__cart-box">
                        <a href="/cart" className="main-menu__cart">
                          <span className="fal fa-shopping-cart" />
                          <span className="main-menu__cart-count">02</span>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="main-menu__nav-sidebar-icon">
                    <a className="navSidebar-button" href="#">
                      <span className="icon-dots-menu-one" />
                      <span className="icon-dots-menu-two" />
                      <span className="icon-dots-menu-three" />
                    </a>
                  </div>
                  <div className="main-menu__btn-box">
                    <a className="thm-btn" href="/contact">Get A Quote
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </header>
        
    </>
  );
}
