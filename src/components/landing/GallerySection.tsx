"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type GallerySectionProps = {
  gallery: NeutechLandingContent["gallery"];
};

export function GallerySection({ gallery }: GallerySectionProps) {
  const [activeTab, setActiveTab] = useState<string>(gallery.tabs[0]?.label ?? "");
  const current = gallery.tabs.find((tab) => tab.label === activeTab) ?? gallery.tabs[0];

  return (
    <section id="galeria" className="bg-white py-20 md:py-28">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-neutech-red">Galería</p>
            <h2 className="font-display text-4xl font-semibold uppercase leading-[0.98] text-neutech-ink md:text-5xl">
              Proyectos, mantenimiento y capacitación en campo
            </h2>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {gallery.tabs.map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTab(tab.label)}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-xs font-bold uppercase transition ${
                  activeTab === tab.label
                    ? "border-neutech-blue bg-neutech-blue text-white"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-neutech-blue"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {current?.items.length ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {current.items.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-md bg-neutech-black text-white">
                <div className="relative aspect-[1.35] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={900}
                    height={670}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  {String(item.type) === "video" ? (
                    <span className="absolute left-5 top-5 grid size-12 place-items-center rounded-full bg-neutech-red">
                      <Play aria-hidden="true" className="size-5 fill-white" />
                    </span>
                  ) : null}
                  <h3 className="absolute bottom-5 left-5 right-5 font-display text-2xl font-semibold uppercase leading-tight">
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-md border border-dashed border-neutral-300 bg-[#f5f7fa] p-8 text-center">
            <p className="font-display text-2xl font-semibold uppercase text-neutech-ink">Videos pendientes de carga</p>
            <p className="mt-3 text-sm text-neutral-600">La estructura queda preparada para incorporar videos oficiales.</p>
          </div>
        )}
      </div>
    </section>
  );
}
