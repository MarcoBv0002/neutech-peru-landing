import { FeatureCard } from "./FeatureCard";
import { SectionHeading } from "./SectionHeading";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type SolutionsSectionProps = {
  solutions: NeutechLandingContent["solutions"];
};

const solutionIcons = ["monitoring", "alarm", "sprinkler", "fire", "camera", "lock", "leaf"] as const;

export function SolutionsSection({ solutions }: SolutionsSectionProps) {
  return (
    <section id="soluciones" className="bg-neutech-black py-20 text-white md:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Nuestras soluciones"
          title="Tecnología que resuelve, innovación que transforma"
          description="Soluciones integrales para proteger instalaciones, equipos críticos y continuidad operativa."
          inverse
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <FeatureCard
              key={solution.title}
              image={solution.image}
              title={solution.title}
              description={solution.description}
              bullets={solution.bullets}
              href={solution.href}
              icon={solutionIcons[index]}
              dark
            />
          ))}
        </div>
      </div>
    </section>
  );
}
