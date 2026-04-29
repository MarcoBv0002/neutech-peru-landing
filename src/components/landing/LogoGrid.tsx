import Image from "next/image";

type LogoGridProps = {
  logos: readonly {
    name: string;
    logo: string;
  }[];
  compact?: boolean;
};

export function LogoGrid({ logos, compact = false }: LogoGridProps) {
  return (
    <div
      className={`grid grid-cols-2 border-l border-t border-neutral-200 bg-white md:grid-cols-4 ${
        compact ? "lg:grid-cols-2" : "lg:grid-cols-7"
      }`}
    >
      {logos.map((item) => (
        <div
          key={item.name}
          className="flex min-h-28 items-center justify-center border-b border-r border-neutral-200 p-5"
        >
          <Image
            src={item.logo}
            alt={item.name}
            width={220}
            height={90}
            className="max-h-14 w-full object-contain grayscale transition duration-300 hover:grayscale-0"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
