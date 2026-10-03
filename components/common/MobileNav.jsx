export default function MobileNav() {
  return (
    <>
        <div className="mobile-nav__wrapper" data-lenis-prevent="">
          <div className="mobile-nav__overlay mobile-nav__toggler" />
          {/* /.mobile-nav__overlay */}
          <div className="mobile-nav__content">
            <span className="mobile-nav__close mobile-nav__toggler"><i className="fa fa-times" /></span>
            <div className="logo-box">
              <a href="/" aria-label="logo image"><img src="/assets/img/webdigigrow.png" width={150} alt="WebDigiGrow - Enterprise Software & Digital Marketing Agency" /></a>
            </div>
            {/* /.logo-box */}
            <div className="mobile-nav__container" />
            {/* /.mobile-nav__container */}
            <ul className="mobile-nav__contact list-unstyled">
              <li>
                <i className="fa fa-envelope" />
                <a href="mailto:info@webdigigrow.com">info@webdigigrow.com</a>
              </li>
              <li>
                <i className="fas fa-phone" />
                <a href="tel:+917303763053">+91 7303763053</a>
              </li>
              <li>
                <i className="fas fa-phone" />
                <a href="tel:+917417958042">+91 7417958042</a>
              </li>
            </ul>{/* /.mobile-nav__contact */}
            <div className="mobile-nav__top">
              <div className="mobile-nav__social">
                <a href="https://www.facebook.com/webdigigrow" target="_blank" rel="noopener noreferrer" className="fab fa-facebook-square" />
                <a href="https://www.linkedin.com/company/webdigigrow" target="_blank" rel="noopener noreferrer" className="fab fa-linkedin-in" />
                <a href="https://www.instagram.com/webdigigrow/" target="_blank" rel="noopener noreferrer" className="fab fa-instagram" />
                <a href="https://twitter.com/webdigigrow" target="_blank" rel="noopener noreferrer" className="fab fa-twitter" />
              </div>{/* /.mobile-nav__social */}
            </div>{/* /.mobile-nav__top */}
          </div>
          {/* /.mobile-nav__content */}
        </div>
        {/* /.mobile-nav__wrapper */}
        
    </>
  );
}
