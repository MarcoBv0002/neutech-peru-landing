import { ArrowRight } from "lucide-react";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  target?: "_blank";
  rel?: string;
  className?: string;
};

const variants = {
  primary:
    "bg-neutech-red text-white shadow-[0_18px_40px_rgba(211,59,50,0.28)] hover:bg-[#eb4036]",
  secondary:
    "border border-white/35 bg-white/10 text-white backdrop-blur hover:border-white hover:bg-white/20",
  dark: "bg-neutech-blue-dark text-white shadow-[0_18px_38px_rgba(4,107,210,0.2)] hover:bg-neutech-ink",
  ghost: "border border-neutech-blue/20 bg-white text-neutech-ink hover:border-neutech-blue hover:text-neutech-blue"
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  target,
  rel,
  className = ""
}: CTAButtonProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold uppercase tracking-normal transition duration-300 ${variants[variant]} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2.4} />
    </a>
  );
}
