import { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  HelpCircle,
  Euro,
  Clock,
  Shield,
  AlertTriangle,
  Wrench,
  Camera,
  Building2,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";
import { allFAQ } from "@/data/faq-database";

const title = "Häufige Fragen zur Rohrreinigung in Amberg";
const description =
  "Antworten zu Amberger Startpreisen, Anfahrt, Kamerainspektion und Notdienst. So prüfen Sie einen Termin oder eine Rechnung über die offizielle Rufnummer.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/faq" },
  alternates: {
    canonical: "/faq",
  },
};

const faqCategories = [
  { id: "kosten", title: "Kosten und Rechnung", icon: Euro, color: "emerald" },
  { id: "ablauf", title: "Termin und Ablauf", icon: Clock, color: "primary" },
  { id: "notfall", title: "Bei Rückstau", icon: AlertTriangle, color: "red" },
  { id: "technik", title: "Kamera und Reinigung", icon: Camera, color: "blue" },
  { id: "probleme", title: "Häufige Probleme", icon: Wrench, color: "amber" },
  {
    id: "b2b",
    title: "Für Hausverwaltungen",
    icon: Building2,
    color: "purple",
  },
  { id: "service", title: "Nach dem Einsatz", icon: Shield, color: "primary" },
  { id: "region", title: "Einsatzgebiet", icon: MapPin, color: "emerald" },
].map((group) => ({
  ...group,
  questions: allFAQ.filter((item) => item.category === group.id),
}));

export default function FAQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="light-page-hero pt-24 md:pt-28 pb-12 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-white/50 mb-4">
              <Link href="/" className="hover:text-primary">
                Startseite
              </Link>
              <span>/</span>
              <span className="text-white/70">Häufige Fragen</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Häufige Fragen zur{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">
                Rohrreinigung
              </span>
            </h1>
            <p className="text-lg text-white/80 mb-8">
              Wie Sie für Amberg einen Termin vereinbaren, Kosten klären und
              einen Besuch oder eine Rechnung überprüfen.
            </p>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-2">
              {faqCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-colors"
                >
                  {category.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {faqCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.id}
                  id={category.id}
                  className="mb-12 scroll-mt-24"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        category.color === "emerald"
                          ? "bg-emerald-100 dark:bg-emerald-900/30"
                          : category.color === "primary"
                            ? "bg-primary/20"
                            : category.color === "red"
                              ? "bg-red-100 dark:bg-red-900/30"
                              : category.color === "blue"
                                ? "bg-blue-100 dark:bg-blue-900/30"
                                : category.color === "amber"
                                  ? "bg-amber-100 dark:bg-amber-900/30"
                                  : category.color === "purple"
                                    ? "bg-purple-100 dark:bg-purple-900/30"
                                    : "bg-gray-100 dark:bg-gray-800"
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${
                          category.color === "emerald"
                            ? "text-emerald-600"
                            : category.color === "primary"
                              ? "text-primary"
                              : category.color === "red"
                                ? "text-red-600"
                                : category.color === "blue"
                                  ? "text-blue-600"
                                  : category.color === "amber"
                                    ? "text-amber-600"
                                    : category.color === "purple"
                                      ? "text-purple-600"
                                      : "text-gray-600"
                        }`}
                      />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {category.title}
                    </h2>
                  </div>

                  {/* Questions */}
                  <div className="space-y-4">
                    {category.questions.map((faq) => (
                      <details
                        key={faq.id}
                        id={faq.id}
                        open={
                          faq.contactLink ||
                          faq.id === "kamera-vor-auftrag" ||
                          undefined
                        }
                        className="group scroll-mt-24 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden"
                      >
                        <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors list-none">
                          <h3 className="font-semibold text-gray-900 dark:text-white pr-4">
                            {faq.question}
                          </h3>
                          <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform shrink-0" />
                        </summary>
                        <div className="px-5 pb-5 pt-2">
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {faq.fullAnswer}
                          </p>
                          {faq.contactLink && (
                            <Link
                              href="/kontakt"
                              className="mt-3 inline-block font-semibold text-primary underline"
                            >
                              Offizielle Kontaktdaten für Amberg
                            </Link>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Still have questions CTA */}
      <section className="py-12 md:py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <HelpCircle className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ihre Frage nicht dabei?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Nennen Sie uns die Einsatzadresse und Ihr Anliegen, damit wir Ihre
              Frage zuordnen können.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white h-14 px-8 shadow-lg"
              >
                <Link href={`tel:${company.contact.phone}`}>
                  <Phone className="w-5 h-5 mr-2" />
                  {company.contact.phoneDisplay}
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8">
                <Link href="/kontakt">Nachricht schreiben</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Schema.org FAQ Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqCategories.flatMap((category) =>
              category.questions.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.fullAnswer,
                },
              })),
            ),
          }),
        }}
      />
    </>
  );
}
