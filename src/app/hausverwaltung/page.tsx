import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, FileText, Phone, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

const title = "Rohrreinigung für Hausverwaltungen und Gewerbe in Amberg";
const description = "Einen Einsatz für ein Objekt in der Region Amberg anfragen. Termine, Zugang, Dokumentation und Wartung stimmen wir mit der Verwaltung ab.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/hausverwaltung" },
  openGraph: { title, description, url: "/hausverwaltung" },
};

const services = [
  {
    icon: Wrench,
    name: "Einzelauftrag",
    text: "Melden Sie, welche Abläufe betroffen sind, ob Wasser zurückstaut und wer vor Ort Zugang zu den Räumen hat.",
    href: "/preise",
    link: "Startpreise für einzelne Leistungen",
  },
  {
    icon: FileText,
    name: "Rahmenvertrag",
    text: "Für mehrere Liegenschaften können Sie Ansprechpartner, Auftragsfreigabe, Leistungsnachweise und Rechnungsanschrift mit uns vereinbaren.",
    href: "/kontakt?type=b2b",
    link: "Konditionen anfragen",
  },
  {
    icon: Calendar,
    name: "Wartungsvertrag",
    text: `Ab ${company.pricing.services.wartungsvertrag.from} € inkl. MwSt. je Einheit und Monat. Welche Leitungen geprüft werden und in welchen Abständen, halten wir im Angebot fest.`,
    href: "/service/wartungsvertrag",
    link: "Wartung im Detail",
  },
];

export default function HausverwaltungPage() {
  return (
    <>
      <section className="light-page-hero bg-slate-900 px-4 pb-14 pt-28 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-5 text-3xl font-bold md:text-5xl">
            Rohrreinigung für Hausverwaltungen und Gewerbe
          </h1>
          <p className="mb-7 text-lg">
            Für ein Mehrfamilienhaus, einen Gastronomiebetrieb oder mehrere Objekte in der Region Amberg
            können Sie eine Reinigung oder regelmäßige Wartung anfragen. Nennen Sie uns die Objektadresse
            und die Person, die den Auftrag freigibt.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild><Link href="/kontakt?type=b2b">Angebot anfragen</Link></Button>
            <a className="inline-flex items-center gap-2 underline" href={`tel:${company.contact.phone}`}>
              <Phone className="h-4 w-4" /> {company.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
      <section className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
        <h2 className="mb-8 text-2xl font-bold">Welche Leistung braucht Ihr Objekt?</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, name, text, href, link }) => (
            <article key={name} className="rounded-2xl border bg-card p-6">
              <Icon className="mb-5 h-7 w-7 text-primary" aria-hidden="true" />
              <h3 className="mb-3 text-xl font-bold">{name}</h3>
              <p className="mb-5 leading-relaxed">{text}</p>
              <Link className="font-semibold underline" href={href}>{link}</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-muted px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 text-2xl font-bold">Einen Einsatz abstimmen</h2>
          <p className="mb-4">
            Teilen Sie uns mit, wann der Technikraum zugänglich ist und ob Mieter oder Beschäftigte
            informiert werden müssen. Vor der Beauftragung besprechen wir Termin, Leistungsumfang,
            Anfahrtsbedingungen und die voraussichtlichen Kosten.
          </p>
          <p>
            Für Rückfragen zum Auftrag erreichen Sie die Amberger Servicenummer unter{" "}
            <a className="font-semibold underline" href={`tel:${company.contact.phone}`}>{company.contact.phoneDisplay}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
