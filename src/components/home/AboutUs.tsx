import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";

export default function AboutUs() {
  return (
    <section className="bg-gray-50 px-4 py-16 dark:bg-gray-800">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Rohrreinigung Kraft für die Amberg-Region
          </h2>
          <p className="mt-4 leading-relaxed">
            Wir reinigen Abflüsse, Hausanschlüsse und Kanäle in Amberg,
            Kümmersbruck, Sulzbach-Rosenberg und Umgebung. Für die
            Einsatzplanung hilft uns die genaue Adresse. Sagen Sie uns am
            Telefon auch, ob nur ein Ablauf betroffen ist oder ob das Wasser an
            mehreren Stellen zurückkommt.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <MapPin className="h-5 w-5 shrink-0 text-primary" />
            <Link href="/staedte" className="underline">
              Orte im Einsatzgebiet ansehen
            </Link>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Phone className="h-5 w-5 shrink-0 text-primary" />
            <Link
              href={`tel:${company.contact.phone}`}
              className="font-semibold underline"
            >
              {company.contact.phoneDisplay}
            </Link>
          </div>
        </div>
        <Image
          src="/work/mitarbeiter.jpg"
          alt="Mitarbeiter von Rohrreinigung Kraft bei der Arbeit"
          width={600}
          height={400}
          sizes="(max-width: 768px) 100vw, 480px"
          className="h-auto w-full rounded-2xl object-cover shadow-lg"
        />
      </div>
    </section>
  );
}
