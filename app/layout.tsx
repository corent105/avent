import type { Metadata, Viewport } from "next";
import { RECIPIENT } from "@/lib/calendar-config";
import "./globals.css";

export const metadata: Metadata = {
  title: `Calendrier de l'Avent de ${RECIPIENT}`,
  description: "Une petite surprise chaque jour jusqu'à Noël.",
  // Lien privé : on demande aux moteurs de recherche de ne pas l'indexer.
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#2a1626",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
