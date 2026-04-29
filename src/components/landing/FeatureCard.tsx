import {
  ArrowUpRight,
  BellRing,
  Camera,
  Flame,
  Leaf,
  LockKeyhole,
  MonitorCheck,
  ShieldCheck,
  Sprout,
  Wrench
} from "lucide-react";
import Image from "next/image";

type IconKey =
  | "alarm"
  | "camera"
  | "fire"
  | "leaf"
  | "lock"
  | "monitoring"
  | "shield"
  | "sprinkler"
  | "tool";

const iconMap = {
  alarm: BellRing,
  camera: Camera,
  fire: Flame,
  leaf: Leaf,
  lock: LockKeyhole,
  monitoring: MonitorCheck,
  shield: ShieldCheck,
  sprinkler: Sprout,
  tool: Wrench
};

type FeatureCardProps = {
  image?: string;
  title: string;
  description: string;
  bullets?: readonly string[];
  href?: string;
  icon?: IconKey;
  ctaLabel?: string;
  dark?: boolean;
};

export function FeatureCard({
  image,
  title,
  description,
  bullets,
  href,
  icon,
  ctaLabel = "Más información",
  dark = false
}: FeatureCardProps) {
  const Icon = icon ? iconMap[icon] : null;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-md border transition duration-300 ${
        dark
          ? "border-white/10 bg-white/[0.04] text-white hover:border-neutech-blue/70"
          : "border-neutral-200 bg-white text-neutech-ink shadow-[0_18px_50px_rgba(18,18,18,0.08)] hover:-translate-y-1 hover:border-neutech-blue/40"
      }`}
    >
      {image ? (
        <div className="relative aspect-[1.28] overflow-hidden bg-neutral-100">
          <Image
            src={image}
            alt={title}
            width={900}
            height={700}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          {Icon ? (
            <span className="grid size-12 place-items-center rounded-full bg-neutech-blue text-white">
              <Icon aria-hidden="true" className="size-5" strokeWidth={2.2} />
            </span>
          ) : null}
          {href ? (
            <span className="grid size-10 place-items-center rounded-full border border-current/15 text-current/75 transition group-hover:bg-neutech-red group-hover:text-white">
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          ) : null}
        </div>
        <h3 className="font-display text-2xl font-semibold uppercase leading-tight">{title}</h3>
        <p className={`mt-4 text-sm leading-7 ${dark ? "text-white/68" : "text-neutral-600"}`}>{description}</p>
        {bullets?.length ? (
          <ul className="mt-5 grid gap-2 text-sm">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-neutech-red" />
                <span className={dark ? "text-white/78" : "text-neutral-700"}>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {href ? (
          <a
            href={href}
            className={`mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase transition ${
              dark ? "text-neutech-amber hover:text-white" : "text-neutech-red hover:text-neutech-blue"
            }`}
          >
            {ctaLabel}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
