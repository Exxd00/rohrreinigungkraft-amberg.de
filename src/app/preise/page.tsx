import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";
import { privatePackages } from "@/data/packages";

const title = "Preise für Rohrreinigung in Amberg";
const description =
  "Startpreise inklusive MwSt. für Rohrreinigung, Kamerabefahrung und Wartung in der Amberg-Region. Erfahren Sie, wie wir Anfahrt und Leistungsumfang mit Ihnen klären.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/preise",
    locale: "de_DE",
    type: "website",
  },
  alternates: { canonical: "/preise" },
};

const servicePrices = Object.entries(company.pricing.services);
const offers = [
  ...servicePrices.map(([key, item]) => ({
    name: item.label,
    from: item.from,
    unit: key === "wartungsvertrag" ? "je Einheit und Monat" : undefined,
  })),
  ...privatePackages.map((item) => ({
    name: item.name,
    from: item.from,
    unit: undefined,
  })),
];

const catalog = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "@id": `${company.seo.domain}/preise#angebote`,
  name: "Leistungen und Pakete für Amberg",
  itemListElement: offers.map((offer) => ({
    "@type": "Offer",
    seller: { "@id": `${company.seo.domain}/#organization` },
    itemOffered: { "@type": "Service", name: offer.name },
    priceSpecification: {
      "@type": offer.unit ? "UnitPriceSpecification" : "PriceSpecification",
      minPrice: offer.from,
      priceCurrency: "EUR",
      valueAddedTaxIncluded: true,
      unitText: offer.unit,
    },
  })),
};

export default function PreisePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalog) }}
      />
      <section className="light-page-hero bg-slate-900 px-4 pb-14 pt-28 text-white md:pt-36">
        <div className="mx-auto max-w-4xl">
          <Link className="text-sm underline" href="/">
            Startseite
          </Link>
          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            Was kostet die Rohrreinigung in Amberg?
          </h1>
          <p className="mt-5 max-w-2xl text-lg">
            Alle Startpreise enthalten die gesetzliche Mehrwertsteuer. Der Preis
            für Ihren Auftrag richtet sich nach Zugang, Arbeitsumfang und
            benötigter Technik.
          </p>
        </div>
      </section>

      <section id="angebote" className="mx-auto max-w-4xl px-4 py-12">
        <h2 className="text-2xl font-bold">
          Startpreise für einzelne Leistungen
        </h2>
        <dl className="mt-5 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 dark:divide-slate-700 dark:border-slate-700">
          {servicePrices.map(([key, item]) => (
            <div
              key={key}
              className="flex items-start justify-between gap-4 px-4 py-3 odd:bg-sky-50/50 dark:odd:bg-slate-800"
            >
              <dt>{item.label}</dt>
              <dd className="shrink-0 text-right">
                <strong>ab {item.from} €</strong>
                {key === "wartungsvertrag" && (
                  <span className="block text-xs">je Einheit und Monat</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm">
          Alle Beträge inkl. MwSt. Die Bedingungen für Anfahrt und einen Einsatz
          außerhalb regulärer Zeiten besprechen wir vor der Terminvereinbarung.
        </p>
      </section>

      <section className="bg-sky-50 px-4 py-12 dark:bg-slate-800">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold">Leistungspakete</h2>
          <p className="mt-3">
            Die folgenden Startpreise gelten für die jeweils beschriebenen
            Pakete und enthalten die MwSt.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {privatePackages.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl bg-white p-5 dark:bg-slate-900"
              >
                <h3 className="font-semibold">{item.name}</h3>
                <p className="mt-2 text-xl font-bold text-primary">
                  ab {item.from} €
                </p>
                <p className="my-3 text-sm">{item.description}</p>
                <Link
                  href={`tel:${company.contact.phone}`}
                  className="inline-flex items-center gap-2 text-sm font-medium underline"
                >
                  <Phone className="h-4 w-4" />
                  Paket anfragen
                </Link>
              </article>
            ))}
          </div>
          <Link
            href="/hausverwaltung"
            className="mt-6 inline-flex items-center gap-2 font-semibold underline"
          >
            Informationen für Hausverwaltungen{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-8 px-4 py-12">
        <div>
          <h2 className="text-2xl font-bold">Wann lohnt sich die Kamera?</h2>
          <p className="mt-3">
            Wenn eine Leitung wiederholt verstopft, können Aufnahmen zeigen, ob
            etwa Wurzeln oder eine beschädigte Rohrwand den Durchfluss
            behindern. Die TV-Inspektion ist ab{" "}
            {company.pricing.services.kameraInspektion.from} € inkl. MwSt.
            erhältlich. Das Diagnose-Paket umfasst zusätzlich Dokumentation und
            einen schriftlichen Befund. Wir erläutern die Fragestellung, den
            Umfang und die Kosten, bevor Sie die Untersuchung beauftragen.
          </p>
          <Link
            href="/faq#kamera-vor-auftrag"
            className="mt-2 inline-block text-primary underline"
          >
            Fragen vor der Kamerabefahrung
          </Link>
        </div>
        <div>
          <h2 className="text-2xl font-bold">
            Termin oder Rechnung abgleichen
          </h2>
          <p className="mt-3">
            Wenn ein Besuch überraschend kommt oder Ihnen eine Rechnungsposition
            unbekannt ist, rufen Sie unsere Amberger Rufnummer{" "}
            {company.contact.phoneDisplay} an. Halten Sie den vereinbarten
            Termin oder die Rechnungsnummer bereit.
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-primary underline">
            <Link href="/faq#termin-pruefen">Termin prüfen</Link>
            <Link href="/faq#rechnung-pruefen">Rechnung prüfen</Link>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={`tel:${company.contact.phone}`}>
              <Phone className="mr-2 h-4 w-4" />
              {company.contact.phoneDisplay}
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/kontakt">Rückruf anfordern</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
