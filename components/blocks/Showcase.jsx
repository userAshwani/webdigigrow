import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { showcase } from "@/data/content";

export default function Showcase({ heading = true }) {
  return (
    <section className="section" id="work">
      <div className="container">
        {heading ? (
          <SectionHead
            align="row"
            eyebrow="What we build"
            title="Websites, apps and systems for real businesses"
            intro="Clinics, shops, service businesses and startups: here is the kind of work we deliver."
          >
            <Link className="btn btn--ghost" href="/projects">
              See our work <Icon name="arrowRight" size={18} className="btn__arrow" />
            </Link>
          </SectionHead>
        ) : null}
        <div className="grid grid-4 showcase">
          {showcase.map((item, i) => (
            <Link key={item.title} href={item.href} className="showcase__item" data-reveal style={{ "--delay": `${i * 90}ms` }}>
              <span className="showcase__img">
                <Image src={item.image} alt={item.alt} width={400} height={530} sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 25vw" />
              </span>
              <span className="showcase__meta">
                <small>{item.category}</small>
                <strong>{item.title}</strong>
              </span>
              <span className="showcase__go">
                <Icon name="arrowUpRight" size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
