"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { FormEvent } from "react";
import { buildWhatsAppUrl, WhatsAppButton } from "./WhatsAppButton";
import type { NeutechLandingContent } from "@/content/neutechLanding";

type ContactSectionProps = {
  contact: NeutechLandingContent["contact"];
};

export function ContactSection({ contact }: ContactSectionProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const composedMessage = [
      "Hola NEUTECH, deseo solicitar información.",
      name ? `Nombre: ${name}` : "",
      company ? `Empresa: ${company}` : "",
      phone ? `Celular: ${phone}` : "",
      email ? `Correo: ${email}` : "",
      message ? `Mensaje: ${message}` : contact.defaultMessage
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(contact.whatsappNumber, composedMessage), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contacto" className="bg-[#f5f7fa] py-20 md:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-neutech-red">Contacto</p>
          <h2 className="font-display text-5xl font-semibold uppercase leading-[0.98] text-neutech-ink">{contact.title}</h2>
          <p className="mt-6 text-base leading-8 text-neutral-600">{contact.description}</p>

          <div className="mt-8 grid gap-4">
            <div className="flex gap-4 rounded-md bg-white p-5 shadow-[0_16px_42px_rgba(18,18,18,0.08)]">
              <MapPin className="size-5 shrink-0 text-neutech-blue" />
              <div>
                <p className="text-xs font-bold uppercase text-neutral-500">Dirección</p>
                <p className="mt-1 text-sm font-semibold text-neutech-ink">{contact.address}</p>
              </div>
            </div>
            <div className="flex gap-4 rounded-md bg-white p-5 shadow-[0_16px_42px_rgba(18,18,18,0.08)]">
              <Phone className="size-5 shrink-0 text-neutech-blue" />
              <div>
                <p className="text-xs font-bold uppercase text-neutral-500">Teléfonos</p>
                {contact.phones.map((phone) => (
                  <p key={phone} className="mt-1 text-sm font-semibold text-neutech-ink">
                    {phone}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex gap-4 rounded-md bg-white p-5 shadow-[0_16px_42px_rgba(18,18,18,0.08)]">
              <Mail className="size-5 shrink-0 text-neutech-blue" />
              <div>
                <p className="text-xs font-bold uppercase text-neutral-500">Correos</p>
                {contact.emails.map((email) => (
                  <p key={email} className="mt-1 text-sm font-semibold text-neutech-ink">
                    {email}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <WhatsAppButton
              number={contact.whatsappNumber}
              message={contact.defaultMessage}
              label="Contactar por WhatsApp"
              variant="dark"
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-md bg-white p-6 shadow-[0_22px_60px_rgba(18,18,18,0.12)] md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-neutech-ink">
              Nombre
              <input
                name="name"
                type="text"
                required
                className="min-h-12 rounded border border-neutral-200 px-4 text-sm font-normal outline-none transition focus:border-neutech-blue"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-neutech-ink">
              Empresa
              <input
                name="company"
                type="text"
                className="min-h-12 rounded border border-neutral-200 px-4 text-sm font-normal outline-none transition focus:border-neutech-blue"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-neutech-ink">
              Celular
              <input
                name="phone"
                type="tel"
                required
                className="min-h-12 rounded border border-neutral-200 px-4 text-sm font-normal outline-none transition focus:border-neutech-blue"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-neutech-ink">
              Correo corporativo
              <input
                name="email"
                type="email"
                className="min-h-12 rounded border border-neutral-200 px-4 text-sm font-normal outline-none transition focus:border-neutech-blue"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-neutech-ink md:col-span-2">
              Mensaje
              <textarea
                name="message"
                rows={7}
                className="rounded border border-neutral-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-neutech-blue"
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-neutech-red px-6 text-sm font-bold uppercase text-white transition hover:bg-[#eb4036] md:w-auto"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
}
