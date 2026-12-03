import type { Metadata } from "next";

const title = "Leistungen für die Rohrreinigung in Amberg";
const description =
  "Leistungsverzeichnis für Amberg und Umgebung. Suchen Sie nach einem Problem oder wählen Sie Rohrreinigung, Kanalreinigung, Notdienst oder Inspektion.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/leistungen" },
  alternates: {
    canonical: "/leistungen",
  },
};

export default function LeistungenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
