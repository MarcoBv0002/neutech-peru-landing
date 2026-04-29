import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppButton } from "./WhatsAppButton";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type AboutSectionProps = {
  about: NeutechLandingContent["about"];
  contact: NeutechLandingContent["contact"];
};

export function AboutSection({ about, contact }: AboutSectionProps) {
  return (
    <section id="nosotros" className="overflow-hidden bg-[#f5f7fa] py-20 md:py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative">
          <div className="absolute -left-8 top-10 h-56 w-32 bg-neutech-red" />
          <Image
            src={about.image}
            alt="Equipo NEUTECH Perú"
            width={1024}
            height={1024}
            className="relative aspect-[0.86] w-full rounded-md object-cover shadow-[0_28px_70px_rgba(18,18,18,0.22)]"
            loading="lazy"
          />
          <div className="absolute -bottom-8 right-4 grid gap-3 rounded-md bg-neutech-black p-5 text-white shadow-2xl sm:right-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutech-amber">con la confianza de</p>
            <div className="flex items-end gap-2">
              <span className="font-display text-5xl font-semibold">0+</span>
              <span className="pb-2 text-sm font-bold uppercase text-white/72">grandes empresas</span>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-7 grid gap-4 text-base leading-8 text-neutral-600">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {about.metrics.map((metric) => (
              <div key={metric.label} className="rounded-md bg-white p-5 shadow-[0_16px_42px_rgba(18,18,18,0.08)]">
                <p className="font-display text-5xl font-semibold text-neutech-red">{metric.value}</p>
                <p className="mt-2 text-sm font-bold uppercase text-neutech-ink">{metric.label}</p>
                <p className="mt-1 text-xs text-neutral-500">{metric.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="rounded-md bg-white p-6">
              <h3 className="font-display text-2xl font-semibold uppercase text-neutech-ink">Misión</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-7 text-neutral-600">
                {about.mission.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-neutech-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md bg-neutech-blue-dark p-6 text-white">
              <h3 className="font-display text-2xl font-semibold uppercase">Visión</h3>
              <p className="mt-4 text-sm leading-7 text-white/72">{about.vision}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            {about.differentials.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm font-semibold text-neutech-ink">
                <span className="mt-2 size-2 rounded-full bg-neutech-red" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-9">
            <WhatsAppButton
              number={contact.whatsappNumber}
              message={contact.defaultMessage}
              label="Contáctanos"
              variant="dark"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
