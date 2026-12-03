import { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/home/ContactForm";
import { company } from "@/data/company";

const title = "Kontakt und Servicenummer für Amberg | Rohrreinigung Kraft";
const description = `Rohrreinigung in der Region Amberg anfragen oder einen angekündigten Einsatz prüfen. Unsere Servicenummer lautet ${company.contact.phoneDisplay}.`;
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/kontakt" },
  alternates: {
    canonical: "/kontakt",
  },
};

export default function KontaktPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-8 bg-gradient-to-br from-[#F8FBFF] via-white to-[#E8F4FF] dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="text-gradient">Kontakt für die Region Amberg</span>
            </h1>
            <p id="servicenummer" className="scroll-mt-24 text-lg text-gray-600 dark:text-gray-300">
              Unsere Servicenummer für Amberg, Kümmersbruck und Sulzbach-Rosenberg
              lautet <strong>{company.contact.phoneDisplay}</strong>. Unter dieser Nummer
              können Sie auch einen angekündigten Besuch oder eine Rechnung prüfen lassen.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
              <Link className="underline" href="/faq#termin-pruefen">Termin prüfen</Link>
              <Link className="underline" href="/faq#rechnung-pruefen">Rechnung prüfen</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Component */}
      <ContactForm />

      <p className="px-4 pb-12 text-center">
        <Link className="underline" href="/staedte">Orte im Einsatzgebiet ansehen</Link>
      </p>
    </>
  );
}
