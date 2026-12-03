"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { company } from "@/data/company";
import { getCompleteTrackingData, trackCTAClick } from "@/lib/tracking";
import {
  CheckCircle,
  Clock,
  Loader2,
  Phone,
  Send,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

interface FormData {
  name: string;
  phone: string;
  city: string;
  service: string;
  message: string;
}

export default function ContactForm() {
  const router = useRouter();
  const pendingSubmissionRef = useRef<{
    fingerprint: string;
    eventId: string;
  } | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    city: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [website, setWebsite] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);

    // Get complete tracking data including GCLID, source, etc.
    const trackingData = getCompleteTrackingData();
    const fingerprint = JSON.stringify({
      formData,
      website,
    });
    const eventId =
      pendingSubmissionRef.current?.fingerprint === fingerprint
        ? pendingSubmissionRef.current.eventId
        : crypto.randomUUID();
    pendingSubmissionRef.current = { fingerprint, eventId };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          email: "",
          // Include tracking data for Google Sheets
          gclid: trackingData.gclid,
          gbraid: trackingData.gbraid,
          wbraid: trackingData.wbraid,
          eventId,
          website,
          source: trackingData.source,
          medium: trackingData.medium,
          campaign: trackingData.campaign,
          landingPage: trackingData.landingPage,
          currentPage: trackingData.currentPage,
          referrer: trackingData.referrer,
          requestType: "contact",
        }),
      });

      const result = await response.json();
      const sheetConfirmed =
        result?.success === true &&
        result?.sheet === "📞 Alle Anfragen" &&
        Number.isSafeInteger(result?.row) &&
        result.row >= 3 &&
        result?.eventId === eventId &&
        typeof result?.deduplicated === "boolean";

      if (response.ok && sheetConfirmed) {
        pendingSubmissionRef.current = null;
        sessionStorage.setItem("form_submitted", "true");
        sessionStorage.setItem("kraft_form_event_id", eventId);
        router.push("/thank-you");
      } else {
        console.error("Form submission failed:", result);
        const errorMsg =
          result.details ||
          result.error ||
          "Google Sheets hat die Anfrage nicht bestätigt";
        alert(
          `Fehler: ${errorMsg}\n\nBitte rufen Sie uns direkt an: ${company.contact.phoneDisplay}`,
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert(
        `Verbindungsfehler. Bitte rufen Sie uns an: ${company.contact.phoneDisplay}`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    "Toilette verstopft",
    "Rohrreinigung",
    "Kanalreinigung",
    "Abflussreinigung",
    "Notdienst",
    "Dusche verstopft",
    "Waschbecken verstopft",
    "Kamera-Inspektion",
    "Sonstiges",
  ];

  return (
    <section
      id="kontakt"
      className="py-12 md:py-16 soft-blue-section dark:bg-gray-800/50"
    >
      <div className="container mx-auto px-2 md:px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-3 lg:gap-8">
            {/* Form */}
            <div className="liquid-glass rounded-3xl p-5 md:p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-primary ring-1 ring-sky-200">
                  <Send className="h-5 w-5" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  Rückruf für Amberg anfordern
                </h2>
              </div>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>Schildern Sie uns kurz, welcher Ablauf betroffen ist.</span>
              </p>

              <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>
                {/* Service Selection */}
                <div className="space-y-1">
                  <Label
                    htmlFor="service"
                    className="text-sm md:text-base font-medium"
                  >
                    Was ist das Problem? *
                  </Label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full h-11 md:h-12 px-3 md:px-4 rounded-lg md:rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm md:text-base"
                  >
                    <option value="">Bitte wählen...</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name Field */}
                <div className="space-y-1">
                  <Label
                    htmlFor="name"
                    className="text-sm md:text-base font-medium"
                  >
                    Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ihr Name"
                    required
                    className="h-11 md:h-12 rounded-lg md:rounded-xl text-sm md:text-base"
                  />
                </div>

                {/* Phone & City - Grid */}
                <div className="grid grid-cols-1 min-[430px]:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label
                      htmlFor="phone"
                      className="text-sm md:text-base font-medium"
                    >
                      Telefon *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0176..."
                      required
                      className="h-11 md:h-12 rounded-lg md:rounded-xl text-sm md:text-base"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label
                      htmlFor="city"
                      className="text-sm md:text-base font-medium"
                    >
                      Ort *
                    </Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="z.B. Amberg"
                      required
                      className="h-11 md:h-12 rounded-lg md:rounded-xl text-sm md:text-base"
                    />
                  </div>
                </div>

                {/* Problem Description */}
                <div className="space-y-1">
                  <Label
                    htmlFor="message"
                    className="text-sm md:text-base font-medium"
                  >
                    Beschreibung{" "}
                    <span className="text-gray-400 text-xs md:text-sm">
                      (optional)
                    </span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Beschreiben Sie kurz das Problem..."
                    rows={2}
                    className="resize-none rounded-lg md:rounded-xl text-sm md:text-base min-h-[60px] md:min-h-[70px]"
                  />
                </div>

                <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400 md:text-sm">
                    Wir verwenden Ihre Angaben zur Bearbeitung Ihrer Anfrage. Einzelheiten finden Sie in der{" "}
                    <Link
                      href="/datenschutz"
                      className="text-primary underline hover:no-underline"
                    >
                      Datenschutzerklärung
                    </Link>.
                </p>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 md:h-14 gradient-primary text-white text-base md:text-lg font-semibold rounded-lg md:rounded-xl btn-shimmer disabled:opacity-50"
                  onClick={() =>
                    trackCTAClick("contact_form_submit", "contact_form")
                  }
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Wird gesendet...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4 md:w-5 md:h-5" />
                      Anfrage senden
                    </span>
                  )}
                </Button>
              </form>
            </div>

            {/* Right Side - Contact Info & Pricing */}
            <div className="space-y-3 md:space-y-4">
              {/* Emergency Call Box */}
              <div className="bg-gradient-to-br from-primary to-accent rounded-lg md:rounded-2xl p-4 md:p-5 text-white">
                <div className="flex items-center gap-2 mb-2 md:mb-3">
                  <Clock className="w-5 h-5" />
                  <span className="text-base md:text-lg font-bold">
                    Termin telefonisch abstimmen
                  </span>
                </div>
                <a
                  href={`tel:${company.contact.phone}`}
                  data-tracking-source="contact_form"
                  className="flex items-center gap-3 p-3 bg-white/10 backdrop-blur rounded-lg md:rounded-xl hover:bg-white/20 transition-colors mb-2 md:mb-3"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm opacity-80">
                      Jetzt anrufen
                    </p>
                    <p className="text-lg md:text-xl font-bold">
                      {company.contact.phoneDisplay}
                    </p>
                  </div>
                </a>
                <p className="text-xs md:text-sm opacity-80 text-center">
                  Einsatzgebiet Amberg und Umgebung
                </p>
              </div>

              {/* Pricing Hints */}
              <div className="bg-white dark:bg-gray-900 rounded-lg md:rounded-xl p-3 md:p-4 border border-gray-100 dark:border-gray-700">
                <h4 className="font-bold text-gray-900 dark:text-white mb-2 md:mb-3 flex items-center gap-2 text-sm md:text-base">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  Kosten vor dem Auftrag
                </h4>

                {/* Trust Messages */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>
                      Zweck und Kosten einer Diagnose vorab besprechen
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>Kein Arbeitsbeginn ohne Ihre Zustimmung</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>
                      Faire Abrechnung nach tatsächlichem Aufwand
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2 md:p-3 text-center">
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                      Rohrreinigung
                    </p>
                    <p className="font-bold text-gray-900 dark:text-white text-base md:text-lg">
                      ab {company.pricing.services.rohrreinigung.from} €
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2 md:p-3 text-center">
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                      Toilette
                    </p>
                    <p className="font-bold text-gray-900 dark:text-white text-base md:text-lg">
                      ab {company.pricing.services.toiletteVerstopft.from} €
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Startpreise inkl. gesetzlicher MwSt. <Link href="/preise" className="underline">Alle Preise und Bedingungen</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
