import type { Metadata } from "next";
import Link from "next/link";

const title = "Seite nicht gefunden | Rohrreinigung Kraft Amberg";
const description = "Unter dieser Adresse gibt es keine Seite. Hier finden Sie unsere Leistungen und den Kontakt für Amberg.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  // Next adds noindex to the 404 response. Clear the layout's index directive.
  robots: null,
  openGraph: { title, description, locale: "de_DE", type: "website" },
};

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="px-4 pb-20 pt-24 sm:pt-36">
      <div className="mx-auto max-w-2xl rounded-2xl border border-sky-200 bg-card px-5 py-6 shadow-sm dark:border-sky-800 sm:p-10">
        <p className="mb-2 text-sm font-bold text-sky-800 dark:text-sky-300">Fehler 404</p>
        <h1 id="not-found-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Seite nicht gefunden
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>
        <nav aria-label="Weiterführende Links" className="mt-5">
          <div className="grid gap-2 sm:flex sm:flex-wrap">
            <Link href="/leistungen" className="rounded-lg bg-sky-800 px-4 py-3 text-center font-semibold text-white hover:bg-sky-900">
              Leistungen ansehen
            </Link>
            <Link href="/kontakt" className="rounded-lg border border-sky-800 px-4 py-3 text-center font-semibold text-sky-800 hover:bg-sky-50 dark:border-sky-300 dark:text-sky-300 dark:hover:bg-sky-950">
              Kontakt aufnehmen
            </Link>
          </div>
          <Link href="/" className="mt-2 inline-flex min-h-11 items-center font-semibold text-sky-800 underline underline-offset-4 dark:text-sky-300">
            Zur Startseite
          </Link>
        </nav>
      </div>
    </section>
  );
}
