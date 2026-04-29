import { BellRing, Cable, Headphones, RadioTower } from "lucide-react";
import Image from "next/image";
import { CTAButton } from "./CTAButton";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppButton } from "./WhatsAppButton";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type MonitoringSectionProps = {
  monitoring: NeutechLandingContent["monitoring"];
  contact: NeutechLandingContent["contact"];
};

const eventIcons = [BellRing, RadioTower, Cable, Headphones];

export function MonitoringSection({ monitoring, contact }: MonitoringSectionProps) {
  return (
    <section id="central-monitoreo" className="relative overflow-hidden bg-[#06101d] py-20 text-white md:py-28">
      <div className="absolute inset-0 opacity-35">
        <Image
          src={monitoring.image}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(4,107,210,0.35),transparent_34%),linear-gradient(90deg,#06101d_0%,rgba(6,16,29,0.92)_45%,rgba(6,16,29,0.78)_100%)]" />

      <div className="section-shell relative">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeading title={monitoring.title} description={monitoring.subtitle} inverse />
            <p className="mt-7 text-base leading-8 text-white/72">{monitoring.description}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {monitoring.stats.map((stat) => (
                <div key={stat.label} className="rounded-md border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="font-display text-3xl font-semibold uppercase text-neutech-amber">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold uppercase text-white/62">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                number={contact.whatsappNumber}
                message={contact.defaultMessage}
                label="Solicitar monitoreo"
              />
              <CTAButton href="#contacto" variant="secondary">
                Ver contacto
              </CTAButton>
            </div>
          </div>

          <div className="rounded-md border border-white/10 bg-black/35 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.42)] backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutech-amber">Panel FireLink</p>
                <h3 className="mt-2 font-display text-2xl font-semibold uppercase">Eventos conectados</h3>
              </div>
              <span className="rounded-full bg-neutech-red px-3 py-1 text-xs font-bold uppercase">Activo</span>
            </div>
            <div className="mt-4 grid gap-3">
              {monitoring.eventGroups.map((event, index) => {
                const Icon = eventIcons[index] ?? BellRing;
                return (
                  <article key={event.title} className="rounded bg-white/[0.06] p-4 transition hover:bg-white/[0.1]">
                    <div className="flex items-start gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-neutech-blue">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <div>
                        <h4 className="font-display text-xl font-semibold uppercase">{event.title}</h4>
                        <p className="mt-2 text-sm leading-7 text-white/66">{event.description}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-md border border-white/10 bg-white/[0.04] p-7">
            <h3 className="font-display text-3xl font-semibold uppercase">Soporte y acompañamiento tecnológico</h3>
            <div className="mt-6 grid gap-3">
              {monitoring.capabilities.map((capability) => (
                <div key={capability} className="flex items-start gap-3 text-sm text-white/74">
                  <span className="mt-2 size-2 rounded-full bg-neutech-red" />
                  <span>{capability}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {monitoring.diagnostics.map((item, index) => (
              <div key={item} className="rounded-md border border-white/10 bg-white/[0.04] p-5">
                <p className="font-display text-4xl font-semibold text-neutech-blue">{String(index + 1).padStart(2, "0")}</p>
                <h4 className="mt-5 font-display text-lg font-semibold uppercase leading-tight">{item}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
