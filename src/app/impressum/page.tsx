import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/data/company";

const title = "Impressum | Rohrreinigung Kraft Amberg";
const description = "Geschäftsanschrift und Inhaber von Rohrreinigung Kraft sowie die Kontaktdaten für Anfragen im Einsatzgebiet Amberg.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/impressum" },
  openGraph: { title, description, url: "/impressum", type: "website", locale: "de_DE" },
};

export default function ImpressumPage() {
  return (
    <article className="min-h-screen bg-slate-50 px-4 pb-16 pt-28 text-slate-800 dark:bg-gray-900 dark:text-slate-200">
      <div className="mx-auto max-w-3xl space-y-8 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800 md:p-10">
        <header>
          <h1 className="mb-2 text-3xl font-bold md:text-4xl">Impressum</h1>
          <p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</p>
        </header>
        <section>
          <h2 className="mb-2 text-xl font-bold">Anbieter und Geschäftsanschrift</h2>
          <address className="not-italic">
            {company.name}<br />
            {company.legal.inhaber} (Einzelunternehmer)<br />
            {company.address.street}<br />
            {company.address.zip} {company.address.city}<br />
            {company.address.country}
          </address>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold">Kontakt für das Einsatzgebiet Amberg</h2>
          <p>Telefon <a className="font-medium underline" href={`tel:${company.contact.phone}`}>{company.contact.phoneDisplay}</a></p>
          <p>E-Mail <a className="break-all font-medium underline" href={`mailto:${company.contact.email}`}>{company.contact.email}</a></p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold">Umsatzsteuer-Identifikationsnummer</h2>
          <p>{company.legal.ustIdNr} gemäß § 27a UStG</p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold">Verbraucherstreitbeilegung</h2>
          <p>Wir sind weder verpflichtet noch bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
        </section>
        <nav className="flex flex-wrap gap-6 border-t pt-5 font-medium underline" aria-label="Weitere Informationen">
          <Link href="/datenschutz">Datenschutzerklärung</Link>
          <Link href="/kontakt">Kontakt aufnehmen</Link>
        </nav>
      </div>
    </article>
  );
}
