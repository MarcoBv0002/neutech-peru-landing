import "@fontsource/open-sans/400.css";
import "@fontsource/open-sans/600.css";
import "@fontsource/open-sans/700.css";
import "@fontsource/oswald/500.css";
import "@fontsource/oswald/600.css";
import type { Metadata } from "next";
import "./globals.css";
import { neutechLanding } from "@/content/neutechLanding";

export const metadata: Metadata = {
  title: neutechLanding.metadata.title,
  description: neutechLanding.metadata.description,
  keywords: [...neutechLanding.metadata.keywords],
  metadataBase: new URL("https://neutechperu.com"),
  openGraph: {
    title: neutechLanding.metadata.title,
    description: neutechLanding.metadata.description,
    url: "https://neutechperu.com",
    siteName: "NEUTECH Perú",
    locale: "es_PE",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-PE">
      <body>{children}</body>
    </html>
  );
}
