import type { Metadata } from "next";

const title = "Bilder und Videos aus der Rohrreinigung";
const description =
  "Blick in Abflüsse und Kanäle. Fotos und Videos zeigen Ablagerungen, Reinigung und Kamerabefahrung bei Rohrreinigung Kraft.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/arbeiten",
    locale: "de_DE",
    type: "website",
  },
  alternates: {
    canonical: "/arbeiten",
  },
};

export default function ArbeitenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
