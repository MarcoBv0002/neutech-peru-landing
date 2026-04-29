import { FeatureCard } from "./FeatureCard";
import { SectionHeading } from "./SectionHeading";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type ServicesSectionProps = {
  services: NeutechLandingContent["services"];
};

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="servicios" className="bg-[#f5f7fa] py-20 md:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Nuestros servicios"
          title="Servicios diseñados para resultados sostenibles"
          description="Acompañamos el ciclo completo: consultoría, proyectos, mantenimiento, analítica y capacitación."
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <FeatureCard
              key={service.title}
              image={service.image}
              title={service.title}
              description={service.description}
              href="#contacto"
              icon="tool"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
