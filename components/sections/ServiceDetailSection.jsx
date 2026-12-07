import { servicePageList } from '@/data/servicePages';

export default function ServiceDetailSection({ service }) {
  return (
    <section className="service-details">
      <div className="container">
        <div className="row">
          <div className="col-xl-4 col-lg-5">
            <div className="service-details__sidebar">
              <div className="service-details__services-box">
                <h3 className="service-details__services-title">Our Services</h3>
                <ul className="service-details__services-list list-unstyled">
                  {servicePageList.map((item) => (
                    <li key={item.route} className={item.route === service.route ? 'active' : undefined}>
                      <a href={item.route}>
                        {item.menuLabel}
                        <span className="fas fa-arrow-right" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="service-details__sidebar-contact">
                <div
                  className="service-details__sidebar-contact-bg"
                  style={{ backgroundImage: 'url(/assets/images/backgrounds/service-details-sidebar-contact-bg.jpg)' }}
                />
                <div className="service-details__sidebar-contact-content">
                  <div className="icon">
                    <span className="icon-phone-call" />
                  </div>
                  <h3>
                    <a href="tel:+917303763053">+91 73037 63053</a>
                    <a href="mailto:info@webdigigrow.com">info@webdigigrow.com</a>
                  </h3>
                  <p>
                    Need help choosing
                    <br />
                    the right service?
                  </p>
                  <div className="service-details__sidebar-contact-btn-box">
                    <a className="thm-btn" href="/contact">
                      Contact Us
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </a>
                  </div>
                </div>
              </div>
              <div className="service-details__sidebar-download-box">
                <h3 className="service-details__services-title">Quick Actions</h3>
                <div className="service-details__sidebar-single-download">
                  <ul className="clearfix list-unstyled">
                    <li>
                      <div className="content-box">
                        <div className="icon">
                          <span className="far fa-envelope" />
                        </div>
                        <div className="text-box">
                          <h2>
                            <a href="/contact">Request Quote</a>
                          </h2>
                          <p>
                            <a href="/contact">Start project</a>
                          </p>
                        </div>
                      </div>
                      <div className="btn-box">
                        <a href="/contact">
                          <span className="far fa-arrow-right" />
                        </a>
                      </div>
                    </li>
                    <li>
                      <div className="content-box">
                        <div className="icon">
                          <span className="fab fa-whatsapp" />
                        </div>
                        <div className="text-box">
                          <h2>
                            <a href="https://wa.me/917303763053?text=Hello%20WebDigiGrow%2C%20I%20want%20to%20discuss%20a%20service.">WhatsApp</a>
                          </h2>
                          <p>
                            <a href="https://wa.me/917303763053?text=Hello%20WebDigiGrow%2C%20I%20want%20to%20discuss%20a%20service.">Chat now</a>
                          </p>
                        </div>
                      </div>
                      <div className="btn-box">
                        <a href="https://wa.me/917303763053?text=Hello%20WebDigiGrow%2C%20I%20want%20to%20discuss%20a%20service.">
                          <span className="far fa-arrow-right" />
                        </a>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-8 col-lg-7">
            <div className="service-details__left">
              <div className="service-details__img">
                <img src={service.image} alt={`${service.title} by WebDigiGrow`} />
              </div>
              <h3 className="service-details__title-1">{service.title}</h3>
              <p className="service-details__text-1">{service.intro}</p>
              <p className="service-details__text-2">{service.body}</p>
              <ul className="service-details__points-list list-unstyled">
                {service.points.map((point) => (
                  <li key={point}>
                    <div className="icon">
                      <span className="icon-checked" />
                    </div>
                    <p>{point}</p>
                  </li>
                ))}
              </ul>
              <div className="service-details__img-box">
                <div className="row">
                  {service.featureCards.map((card) => (
                    <div className="col-xl-6" key={card.title}>
                      <div className="service-details__img-box-single">
                        <div className="service-details__img-box-img">
                          <img src={card.image} alt="" />
                        </div>
                        <div className="service-details__img-box-content">
                          <div className="service-details__img-box-content-icon-and-title">
                            <div className="service-details__img-box-content-icon">
                              <span className={card.icon} />
                            </div>
                            <h3 className="service-details__img-box-content-title">{card.title}</h3>
                          </div>
                          <p className="service-details__img-box-content-text">{card.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="service-details__faq-box">
                <div className="faq-one__right">
                  <div className="accrodion-grp" data-grp-name={`${service.route}-faq`}>
                    {service.faqs.map(([question, answer], index) => (
                      <div
                        className={`accrodion wow fadeInLeft${index === 0 ? ' active' : ''}`}
                        data-wow-delay={`${index * 100}ms`}
                        data-wow-duration="1500ms"
                        key={question}
                      >
                        <div className="accrodion-title">
                          <h4>{question}</h4>
                        </div>
                        <div className="accrodion-content">
                          <div className="inner">
                            <p>{answer}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
