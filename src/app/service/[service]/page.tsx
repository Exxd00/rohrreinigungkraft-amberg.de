import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getNearbyCities } from "@/data/cities";
import { company } from "@/data/company";
import { getServiceGuide } from "@/data/serviceContent";
import { formatServicePrice, getServicePrice } from "@/data/service-pricing";
import {
  getAllServiceSlugs,
  getServiceBySlug,
  getServicesByCategory,
} from "@/data/services";

interface ServicePageProps {
  params: Promise<{ service: string }>;
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((service) => ({ service }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Leistung nicht gefunden" };
  const path = `/service/${slug}`;
  const title = `${service.name} in Amberg und Umgebung`;
  const description = `${service.shortDescription}. ${formatServicePrice(slug)}. Termin und Anfahrt in der Region Amberg unter ${company.contact.phoneDisplay} klären.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const guide = getServiceGuide(slug);
  const related = getServicesByCategory(service.category)
    .filter((other) => other.slug !== slug)
    .slice(0, 4);
  const price = getServicePrice(slug);
  const priceText = formatServicePrice(slug);
  const url = `${company.seo.domain}/service/${slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: service.name,
    description: service.longDescription,
    provider: { "@id": `${company.seo.domain}/#organization` },
    areaServed: { "@type": "Place", name: "Amberg und Umgebung" },
    serviceType: service.name,
    ...(price === undefined
      ? {}
      : {
          offers: {
            "@type": "Offer",
            description: priceText,
            priceSpecification: {
              "@type":
                slug === "wartungsvertrag"
                  ? "UnitPriceSpecification"
                  : "PriceSpecification",
              minPrice: price,
              priceCurrency: "EUR",
              valueAddedTaxIncluded: true,
              ...(slug === "wartungsvertrag"
                ? { unitText: "je Einheit und Monat" }
                : {}),
            },
          },
        }),
  };
  const faqSchema = guide && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <section className="light-page-hero bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-12 text-white md:pt-28">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <nav
            aria-label="Brotkrumennavigation"
            className="mb-5 flex flex-wrap items-center justify-center gap-2 text-sm text-white/80"
          >
            <Link href="/" className="underline">
              Startseite
            </Link>
            <span>/</span>
            <Link href="/leistungen" className="underline">
              Leistungen
            </Link>
          </nav>
          <h1 className="mb-4 text-3xl font-bold md:text-5xl">
            {service.name} in Amberg und Umgebung
          </h1>
          <p className="mb-5 text-lg text-white/90">
            {service.shortDescription}
          </p>
          <p className="mb-2 text-2xl font-bold">{priceText}</p>
          <p className="mb-7 text-white/80">
            Umfang, Anfahrt und mögliche Zuschläge besprechen wir vor der
            Beauftragung.
          </p>
          <div className="mx-auto flex max-w-md flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-14 bg-primary px-6 text-lg text-white"
            >
              <Link href={`tel:${company.contact.phone}`}>
                <Phone className="mr-2 h-5 w-5" />
                {company.contact.phoneDisplay}
              </Link>
            </Button>
            <Link
              href="/kontakt"
              className="inline-flex h-14 items-center justify-center rounded-xl border border-white/40 px-6 font-semibold"
            >
              Rückruf anfordern
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 dark:bg-gray-900">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-4 text-2xl font-bold">
            {guide?.title || service.name + " im Überblick"}
          </h2>
          <p className="mb-4 leading-relaxed text-gray-700 dark:text-gray-300">
            {guide?.body || service.longDescription}
          </p>
          {guide ? (
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              {guide.preparation}
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 rounded-lg bg-gray-50 p-3 dark:bg-gray-800"
                >
                  <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-primary" />{" "}
                  {feature}
                </li>
              ))}
            </ul>
          )}
          {service.category === "Notdienst" && (
            <Link
              href="/faq#termin-pruefen"
              className="mt-4 inline-block font-semibold text-primary underline"
            >
              Einen unangekündigten Besuch prüfen
            </Link>
          )}
          {service.category === "Inspektion" && (
            <Link
              href="/faq#kamera-vor-auftrag"
              className="mt-4 inline-block font-semibold text-primary underline"
            >
              Wann eine Kamera hilft und wie Sie die Kosten klären
            </Link>
          )}
        </div>
      </section>

      {guide && (
        <section className="bg-gray-50 py-12 dark:bg-gray-800/50">
          <div className="container mx-auto max-w-3xl space-y-3 px-4">
            <h2 className="mb-5 text-2xl font-bold">
              Fragen zu {service.name}
            </h2>
            {guide.faq.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-xl border bg-white dark:bg-gray-900"
              >
                <summary className="flex cursor-pointer list-none justify-between gap-4 p-4 font-semibold">
                  {question}
                  <ChevronDown className="h-5 w-5 shrink-0 group-open:rotate-180" />
                </summary>
                <p className="px-4 pb-4">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="py-10">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-4 text-xl font-bold">Einsatzorte in der Region</h2>
          <div className="flex flex-wrap gap-2">
            {getNearbyCities(50)
              .slice(0, 6)
              .map((city) => (
                <Link
                  key={city.slug}
                  href={`/${city.slug}`}
                  className="rounded-full border px-4 py-2 hover:text-primary"
                >
                  {city.name}
                </Link>
              ))}
          </div>
          {related.length > 0 && (
            <>
              <h2 className="mb-4 mt-8 text-xl font-bold">
                Weitere Leistungen
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {related.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/service/${other.slug}`}
                    className="rounded-xl border p-4"
                  >
                    <span className="block font-semibold">{other.name}</span>
                    <span className="text-sm text-primary">
                      {formatServicePrice(other.slug)}
                    </span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="bg-slate-900 py-12 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="mb-5 text-2xl font-bold">
            Einsatz für {service.name} anfragen
          </h2>
          <Button asChild size="lg" className="h-14 bg-primary px-6 text-white">
            <Link href={`tel:${company.contact.phone}`}>
              <Phone className="mr-2 h-5 w-5" />
              Jetzt anrufen: {company.contact.phoneDisplay}
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
