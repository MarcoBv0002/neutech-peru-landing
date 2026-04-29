import type { NeutechLandingContent } from "@/content/neutechLanding";
import Image from "next/image";

type FooterProps = {
  content: NeutechLandingContent;
};

export function Footer({ content }: FooterProps) {
  return (
    <footer className="bg-neutech-black text-white">
      <div className="section-shell grid gap-10 py-14 lg:grid-cols-[1.2fr_1fr_0.8fr]">
        <div>
          <Image
            src="/assets/neutech/logo-neutech.png"
            alt="NEUTECH Perú"
            width={240}
            height={60}
            className="h-12 w-auto brightness-0 invert"
          />
          <p className="mt-6 max-w-md text-sm leading-7 text-white/68">
            Soluciones de seguridad, tecnología e innovación industrial para proteger lo que más importa.
          </p>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold uppercase">Links internos</h3>
          <nav className="mt-5 grid grid-cols-2 gap-3 text-sm text-white/70">
            {content.navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold uppercase">Redes sociales</h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {content.socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-bold uppercase text-white/72 transition hover:border-white hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        Copyright 2026 NEUTECH Perú. Todos los derechos reservados.
      </div>
    </footer>
  );
}
