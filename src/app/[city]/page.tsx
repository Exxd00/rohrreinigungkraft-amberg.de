import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cities, getCityBySlug, getAllCitySlugs } from "@/data/cities";
import { getMainServices } from "@/data/services";
import { company } from "@/data/company";
import { getCityArrivalNote } from "@/data/cityContent";
import { formatServicePrice } from "@/data/service-pricing";
import CityPageContent from "@/components/city/CityPageContent";

interface CityPageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return getAllCitySlugs().map((slug) => ({
    city: slug,
  }));
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);

  if (!city) {
    return {
      title: "Stadt nicht gefunden",
    };
  }

  const title = `Rohrreinigung in ${city.name} – Preise und Termin`;
  const description = `Rohrreinigung in ${city.name} ${formatServicePrice("rohrreinigung")}. Einsatz und Anfahrt über die Nummer für Amberg klären: ${company.contact.phoneDisplay}.`;
  return {
    title,
    description,
    alternates: { canonical: `/${city.slug}` },
    openGraph: { title, description, url: `/${city.slug}` },
  };
}

export default async function CityPage({ params }: CityPageProps) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);

  if (!city) {
    notFound();
  }

  const mainServices = getMainServices();
  const nearbyCities = cities
    .filter((c) => c.slug !== city.slug && c.region === city.region)
    .slice(0, 6);

  const url = `${company.seo.domain}/${city.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: `Rohrreinigung in ${city.name}`,
    provider: { "@id": `${company.seo.domain}/#organization` },
    areaServed: {
      "@type": "Place",
      name: city.name,
      containedInPlace: { "@type": "AdministrativeArea", name: city.region },
    },
    serviceType: "Rohrreinigung",
    offers: {
      "@type": "Offer",
      description: formatServicePrice("rohrreinigung"),
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: company.pricing.services.rohrreinigung.from,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: true,
      },
    },
  };
  const arrivalNote = getCityArrivalNote(citySlug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CityPageContent
        city={city}
        mainServices={mainServices}
        nearbyCities={nearbyCities}
        arrivalNote={arrivalNote}
      />
    </>
  );
}
