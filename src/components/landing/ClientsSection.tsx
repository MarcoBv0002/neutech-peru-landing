import { LogoGrid } from "./LogoGrid";
import { SectionHeading } from "./SectionHeading";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type ClientsSectionProps = {
  clients: NeutechLandingContent["clients"];
  brands: NeutechLandingContent["brands"];
};

export function ClientsSection({ clients, brands }: ClientsSectionProps) {
  return (
    <section id="clientes" className="bg-white py-20 md:py-28">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading
            eyebrow="Clientes y marcas"
            title="Empresas que confían en nuestra experiencia"
            description="Presencia en operaciones industriales, educación, salud, retail, seguros y sectores críticos a nivel nacional."
          />
          <div className="rounded-md bg-neutech-black p-7 text-white">
            <p className="text-sm uppercase tracking-[0.18em] text-neutech-amber">respaldo técnico</p>
            <p className="mt-4 text-sm leading-7 text-white/70">
              La lista final de fabricantes y respaldos queda preparada para validación comercial.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <LogoGrid logos={clients} />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.4fr_0.6fr] lg:items-center">
          <div>
            <h3 className="font-display text-3xl font-semibold uppercase text-neutech-ink">Marcas / respaldos</h3>
            <p className="mt-3 text-sm leading-7 text-neutral-600">
              Estructura lista para incorporar fabricantes certificados y aliados tecnológicos confirmados.
            </p>
          </div>
          <LogoGrid logos={brands} compact />
        </div>
      </div>
    </section>
  );
}
