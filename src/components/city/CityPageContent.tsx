"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, ArrowRight, Zap, Wrench } from "lucide-react";
import { company } from "@/data/company";
import CallConfirmModal from "@/components/layout/CallConfirmModal";
import { formatServicePrice } from "@/data/service-pricing";
import type { CityArrivalNote } from "@/data/cityContent";

interface City {
  slug: string;
  name: string;
  region: string;
}

interface Service {
  slug: string;
  name: string;
  shortDescription: string;
}

interface CityPageContentProps {
  city: City;
  mainServices: Service[];
  nearbyCities: City[];
  arrivalNote?: CityArrivalNote;
}

export default function CityPageContent({
  city,
  mainServices,
  nearbyCities,
  arrivalNote,
}: CityPageContentProps) {
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);

  const commonProblems = [
    "Toilette verstopft",
    "Abfluss läuft nicht ab",
    "Dusche verstopft",
    "Waschbecken blockiert",
    "Küchenabfluss verstopft",
    "Geruch aus dem Abfluss",
  ];

  return (
    <>
      {/* Call Confirmation Modal */}
      <CallConfirmModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
        source={`city_page_${city.slug}`}
      />

      {/* Hero Section - Emergency Style */}
      <section className="light-page-hero relative pt-24 md:pt-28 pb-10 md:pb-14 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-primary to-red-500" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-white/60 mb-4">
              <Link href="/" className="hover:text-primary transition-colors">
                Startseite
              </Link>
              <span>/</span>
              <span className="text-primary font-medium">{city.name}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight">
              <span className="text-white">Rohrreinigung </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">
                {city.name}
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-white/90 mb-6 font-medium">
              {formatServicePrice("rohrreinigung")}. Nennen Sie uns die
              Einsatzadresse, damit wir Anfahrt und Termin mit Ihnen abstimmen
              können.
            </p>

            {/* MAIN CTA - Phone */}
            <div className="max-w-md mx-auto mb-6">
              <a
                href={`tel:${company.contact.phone}`}
                data-tracking-source={`city_page_${city.slug}_hero`}
                data-tracking-event="direct_call_click"
                className="block w-full group relative"
              >
                <div className="absolute inset-0 bg-primary blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />
                <div className="relative bg-gradient-to-r from-primary to-cyan-500 rounded-2xl px-6 py-5 flex items-center justify-center gap-4 transition-transform group-hover:scale-[1.02] shadow-2xl">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-white/90 text-sm font-medium">
                      Amberger Servicenummer
                    </p>
                    <p className="text-white text-2xl md:text-3xl font-black">
                      {company.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
              </a>

              <Link href="/kontakt" className="block mt-3">
                <div className="w-full h-12 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold rounded-xl backdrop-blur-sm flex items-center justify-center gap-2 transition-all">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Rückruf anfordern
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 30L60 27C120 24 240 18 360 18C480 18 600 24 720 30C840 36 960 42 1080 39C1200 36 1320 24 1380 18L1440 12V60H0V30Z"
              fill="white"
              className="dark:fill-gray-900"
            />
          </svg>
        </div>
      </section>

      {/* Quick Problem Selector */}
      <section className="py-8 md:py-10 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">
            Was ist Ihr Problem?
          </h2>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {commonProblems.map((problem) => (
              <button
                key={problem}
                onClick={() => setIsCallModalOpen(true)}
                className="px-4 py-2.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white transition-all flex items-center gap-2"
              >
                <Wrench className="w-4 h-4" />
                {problem}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-10 md:py-14 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Unsere Leistungen in {city.name}
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {mainServices.map((service) => {
              return (
                <Link
                  key={service.slug}
                  href={`/service/${service.slug}`}
                  className="group bg-white dark:bg-gray-900 rounded-xl p-4 hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 hover:border-primary/30"
                >
                  <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                    {service.shortDescription}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold text-lg">
                      {formatServicePrice(service.slug)}
                    </span>
                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
            {arrivalNote?.title ||
              `Was wir für den Einsatz in ${city.name} wissen müssen`}
          </h2>
          <p className="mb-5 text-gray-700 dark:text-gray-300">
            {arrivalNote?.body ||
              "Teilen Sie uns Straße, Hausnummer und den betroffenen Ablauf mit. Sagen Sie bitte auch, ob Abwasser zurückstaut und wer den Zugang zum Gebäude öffnen kann."}
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            Vor der Beauftragung klären wir mit Ihnen, welche Kosten für die
            Anfahrt und die vorgesehenen Arbeiten anfallen. Bei einem
            unerwarteten Besuch können Sie den Termin über die Amberger
            Servicenummer prüfen.
          </p>
          <Link
            href="/faq#termin-pruefen"
            className="mt-4 inline-block font-semibold text-primary underline"
          >
            So prüfen Sie einen Termin
          </Link>
        </div>
      </section>

      {/* Nearby Cities */}
      {nearbyCities.length > 0 && (
        <section className="py-8 md:py-12 bg-gray-50 dark:bg-gray-800/50">
          <div className="container mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Weitere Orte im Einsatzgebiet
            </h2>
            <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
              {nearbyCities.map((nearbyCity) => (
                <Link
                  key={nearbyCity.slug}
                  href={`/${nearbyCity.slug}`}
                  className="px-4 py-2 bg-white dark:bg-gray-900 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white transition-colors border border-gray-200 dark:border-gray-700"
                >
                  {nearbyCity.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA Section */}
      <section className="py-10 md:py-14 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Verstopfung in {city.name}?
          </h2>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Beschreiben Sie uns das Problem. Wir besprechen die
            Einsatzmöglichkeit und die nächsten Schritte mit Ihnen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href={`tel:${company.contact.phone}`}
              data-tracking-source={`city_page_${city.slug}_final`}
              data-tracking-event="direct_call_click"
              className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-5 h-5" />
              Jetzt anrufen
            </a>
            <Link
              href="/kontakt"
              className="flex-1 h-14 border-2 border-white/40 text-white hover:bg-white/10 font-semibold rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <Zap className="w-5 h-5 text-yellow-400" />
              Rückruf anfordern
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
