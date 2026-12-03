import type { Metadata } from "next";

const title = "Einsatzgebiet um Amberg – Städte und Gemeinden";
const description =
  "Finden Sie Ihren Einsatzort für eine Rohrreinigung in Amberg und Umgebung. Suchen Sie nach Orten und klären Sie die Anfahrt für Ihre Adresse.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/staedte" },
  alternates: {
    canonical: "/staedte",
  },
};

export default function StaedteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
