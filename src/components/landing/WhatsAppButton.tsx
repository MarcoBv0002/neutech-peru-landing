import { MessageCircle } from "lucide-react";

type WhatsAppButtonProps = {
  number: string;
  message: string;
  label: string;
  variant?: "light" | "dark";
  className?: string;
};

export function buildWhatsAppUrl(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppButton({
  number,
  message,
  label,
  variant = "light",
  className = ""
}: WhatsAppButtonProps) {
  const style =
    variant === "dark"
      ? "bg-neutech-blue-dark text-white hover:bg-neutech-blue"
      : "bg-white text-neutech-ink hover:bg-neutech-amber";

  return (
    <a
      href={buildWhatsAppUrl(number, message)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold uppercase tracking-normal shadow-[0_18px_38px_rgba(0,0,0,0.16)] transition duration-300 ${style} ${className}`}
    >
      <MessageCircle aria-hidden="true" className="size-4" strokeWidth={2.4} />
      <span>{label}</span>
    </a>
  );
}
