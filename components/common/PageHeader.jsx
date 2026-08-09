export default function PageHeader({ title, current }) {
  const label = current || title;

  return (
    <section className="page-header">
      <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }} />
      <div className="page-header__shape-1">
        <img src="/assets/images/shapes/page-header-shape-1.png" alt="" />
      </div>
      <div className="container">
        <div className="page-header__inner">
          <h3>{title}</h3>
          <div className="thm-breadcrumb__inner">
            <ul className="thm-breadcrumb list-unstyled">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <span>/</span>
              </li>
              <li>{label}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
