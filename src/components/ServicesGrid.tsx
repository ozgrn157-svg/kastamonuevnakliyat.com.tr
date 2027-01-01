import Link from "next/link";
import { services } from "@/lib/site";
import { Icon, ServiceGlyph } from "./Icons";
import Reveal from "./Reveal";

export default function ServicesGrid() {
  return (
    <div className="services-grid">
      {services.map((s, i) => (
        <Reveal key={s.slug} delay={i * 90}>
          <Link href={`/hizmetlerimiz/${s.slug}`} className="service-card" style={{ height: "100%" }}>
            <span className="service-icon" aria-hidden="true">
              <ServiceGlyph slug={s.slug} />
            </span>
            <h3>{s.title}</h3>
            <p>{s.short}</p>
            <span className="more">
              Detayları İncele <Icon name="arrow" size={14} />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
