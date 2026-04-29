"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type HeaderProps = {
  content: NeutechLandingContent;
};

const desktopItems = [
  { label: "Inicio", href: "#inicio", hasMenu: true },
  { label: "Soluciones", href: "#soluciones", hasMenu: true },
  { label: "Servicios", href: "#servicios", hasMenu: true },
  { label: "Cental de Monitoreo", href: "#central-monitoreo", hasMenu: true },
  { label: "Galeria", href: "#galeria", hasMenu: false },
  { label: "Contacto", href: "#contacto", hasMenu: false }
];

export function Header({ content }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white">
      <div className="section-shell grid min-h-[var(--header-height)] grid-cols-[auto_auto] items-center justify-between gap-4 lg:grid-cols-[330px_1fr]">
        <a href="#inicio" aria-label="NEUTECH Perú inicio" className="flex items-center lg:pl-1">
          <Image
            src="/assets/neutech/logo-neutech.png"
            alt="NEUTECH Perú"
            width={240}
            height={60}
            priority
            className="h-[42px] w-auto"
          />
        </a>

        <nav aria-label="Menú principal" className="hidden h-full items-center justify-center gap-9 lg:flex">
          {desktopItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`flex h-full items-center gap-2 border-b-[3px] px-1 text-base font-normal text-neutral-800 transition hover:text-neutech-red ${
                index === 0 ? "border-neutral-700" : "border-transparent"
              }`}
            >
              <span>{item.label}</span>
              {item.hasMenu ? <ChevronDown aria-hidden="true" className="size-4 fill-current stroke-[3]" /> : null}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-full border border-neutral-200 text-neutech-ink lg:hidden"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-neutral-200 bg-white lg:hidden">
          <nav aria-label="Menú móvil" className="section-shell grid py-4">
            {content.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-neutral-100 py-4 text-sm font-semibold text-neutral-700"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
