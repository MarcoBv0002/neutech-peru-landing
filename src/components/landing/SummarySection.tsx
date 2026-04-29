import { MonitorCheck, ShieldCheck, Wrench } from "lucide-react";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type SummarySectionProps = {
  cards: NeutechLandingContent["summaryCards"];
};

const icons = {
  monitoring: MonitorCheck,
  shield: ShieldCheck,
  tool: Wrench
};

export function SummarySection({ cards }: SummarySectionProps) {
  return (
    <section className="bg-white py-12 md:-mt-10 md:py-0">
      <div className="section-shell relative z-10 grid gap-4 md:grid-cols-3">
        {cards.map((card) => {
          const Icon = icons[card.icon as keyof typeof icons];
          return (
            <a
              key={card.title}
              href={card.href}
              className="group min-h-72 rounded-md border border-neutral-200 bg-white p-7 shadow-[0_20px_55px_rgba(18,18,18,0.1)] transition duration-300 hover:-translate-y-1 hover:border-neutech-blue"
            >
              <span className="grid size-14 place-items-center rounded-full bg-neutech-blue text-white">
                <Icon aria-hidden="true" className="size-6" strokeWidth={2.2} />
              </span>
              <h2 className="mt-7 font-display text-2xl font-semibold uppercase leading-tight text-neutech-ink">
                {card.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-neutral-600">{card.description}</p>
              <span className="mt-6 inline-flex text-sm font-bold uppercase text-neutech-red transition group-hover:text-neutech-blue">
                Ver sección
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
