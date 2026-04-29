import { Download } from "lucide-react";
import Image from "next/image";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type HeroSectionProps = {
  hero: NeutechLandingContent["hero"];
  contact: NeutechLandingContent["contact"];
};

const socialMarks = [
  { label: "Facebook", mark: "f" },
  { label: "Instagram", mark: "◎" },
  { label: "Twitter", mark: "x" },
  { label: "Youtube", mark: "▶" }
];

export function HeroSection({ hero, contact }: HeroSectionProps) {
  return (
    <section id="inicio" className="hero-min-height relative overflow-hidden bg-neutech-black text-white">
      <div className="absolute inset-0">
        <Image
          src={hero.backgrounds[0]}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-black/5" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/65 to-transparent" />
      </div>

      <div className="section-shell hero-min-height relative grid items-center py-16">
        <div className="max-w-[930px] reveal-up lg:ml-4">
          <p className="mb-8 font-display text-4xl font-semibold uppercase tracking-[0.16em] text-[#ff3f36] md:text-5xl">
            {hero.kicker}
          </p>
          <h1 className="font-display text-[clamp(3.75rem,8.5vw,6.55rem)] font-semibold uppercase leading-[0.98] tracking-normal">
            <span className="flex flex-wrap items-center gap-8 md:whitespace-nowrap">
              <span>{hero.displayTitle[0]}</span>
              <span aria-hidden="true" className="hidden h-[50px] w-[210px] shrink-0 bg-gradient-to-r from-[#ff3f36] to-transparent md:block" />
            </span>
            <span className="block md:whitespace-nowrap">{hero.displayTitle[1]}</span>
            <span className="block md:whitespace-nowrap">{hero.displayTitle[2]}</span>
          </h1>
          <p className="mt-8 max-w-[650px] text-base font-semibold leading-8 text-white md:text-lg">{hero.subtitle}</p>
          <p className="mt-2 text-base font-semibold leading-8 text-white">{hero.supportText}</p>

          <div className="mt-7">
            <a
              href={hero.ctas.brochure.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-3 bg-[#ff3f36] px-7 text-sm font-extrabold uppercase tracking-[0.08em] text-white transition hover:bg-neutech-red"
            >
              <Download aria-hidden="true" className="size-4" />
              <span>{hero.ctas.brochure.label}</span>
            </a>
          </div>
        </div>

        <div className="absolute right-[15.8%] top-[20%] hidden h-[220px] w-px bg-white/25 xl:block" />
        <div className="absolute right-[15.8%] top-[67%] hidden h-[220px] w-px bg-white/25 xl:block" />

        <div className="absolute right-[15.05%] top-[54%] hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex">
          {socialMarks.map((item) => (
            <a
              key={item.label}
              href="#"
              aria-label={item.label}
              className="grid size-8 place-items-center rounded-full border border-[#ff3f36] bg-white/10 text-[13px] font-bold text-white transition hover:bg-[#ff3f36]"
            >
              {item.mark}
            </a>
          ))}
        </div>

        <div className="absolute bottom-0 left-[61.5%] hidden h-12 w-48 bg-[#ff3f36] xl:block">
          <div className="mx-auto mt-5 size-8 rounded-full bg-white" />
        </div>

        <div className="sr-only">
          <a href={`https://wa.me/${contact.whatsappNumber}`}>WhatsApp NEUTECH</a>
          <span>{hero.title}</span>
        </div>
      </div>
    </section>
  );
}
