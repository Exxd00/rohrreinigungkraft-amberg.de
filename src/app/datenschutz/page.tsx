import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/data/company";

const title = "Datenschutz | Rohrreinigung Kraft Amberg";
const description = "Wie Rohrreinigung Kraft Anfragen aus dem Raum Amberg bearbeitet, welche Dienste die Website nutzt und wie Sie Ihre Datenschutzrechte ausüben.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/datenschutz" },
  openGraph: { title, description, url: "/datenschutz", type: "website", locale: "de_DE" },
};

export default function DatenschutzPage() {
  return (
    <article className="min-h-screen bg-slate-50 px-4 pb-16 pt-28 text-slate-800 dark:bg-gray-900 dark:text-slate-200">
      <div className="mx-auto max-w-3xl space-y-8 rounded-2xl bg-white p-6 leading-relaxed shadow-sm dark:bg-gray-800 md:p-10 [&_a]:font-medium [&_a]:underline [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_section_p+p]:mt-3">
        <header>
          <h1 className="mb-2 text-3xl font-bold md:text-4xl">Datenschutzerklärung</h1>
          <p>Stand 4. Dezember 2026</p>
        </header>
        <section>
          <h2>Wer für Ihre Daten verantwortlich ist</h2>
          <address className="not-italic">
            {company.legal.inhaber}, {company.name}<br />
            {company.address.street}, {company.address.zip} {company.address.city}<br />
            Telefon für das Einsatzgebiet Amberg {company.contact.phoneDisplay}<br />
            <a className="break-all" href={`mailto:${company.contact.email}`}>{company.contact.email}</a>
          </address>
        </section>
        <section>
          <h2>Aufruf der Website</h2>
          <p>Unser Hostinganbieter Vercel Inc. verarbeitet die technischen Daten, die Ihr Browser bei einem Aufruf übermittelt. Dazu gehören die IP-Adresse, der Zeitpunkt, die angeforderte Seite sowie Angaben zu Browser und Betriebssystem. Diese Daten dienen der Auslieferung, Fehlerdiagnose und Sicherheit der Website. Dafür besteht ein berechtigtes Interesse nach Art. 6 Abs. 1 Buchst. f DSGVO.</p>
        </section>
        <section>
          <h2>Kontakt und Rückruf</h2>
          <p>Bei einer Anfrage per Formular, E-Mail oder Telefon verwenden wir Ihre Angaben, um Ihnen zu antworten, einen Termin zu vereinbaren oder den Auftrag auszuführen. Das Kontaktformular benötigt Name, Telefonnummer, Einsatzort und gewünschte Leistung. Sie können eine Beschreibung des Problems ergänzen. Für den Rückruf genügt Ihre Telefonnummer.</p>
          <p>Formular- und Rückrufanfragen werden mit Zeitstempel und Vorgangskennung in Google Sheets über Google Apps Script erfasst. Resend (Plus Five Five, Inc.) stellt die Benachrichtigung mit Ihren Angaben an unser betriebliches Postfach zu. Diese Verarbeitung erfolgt auch, wenn Sie die optionale Messung ablehnen.</p>
          <p>Bei einer Anfrage zu einem Auftrag ist Art. 6 Abs. 1 Buchst. b DSGVO die Grundlage. Bei sonstigen Anliegen oder einem Kontakt im Namen eines Unternehmens liegt unser berechtigtes Interesse in der Bearbeitung Ihrer Nachricht nach Art. 6 Abs. 1 Buchst. f DSGVO. Wir benötigen die Angaben, solange wir Ihre Anfrage bearbeiten oder Ansprüche klären müssen. Für aufbewahrungspflichtige Geschäftsunterlagen gelten die gesetzlichen Fristen nach Art. 6 Abs. 1 Buchst. c DSGVO.</p>
        </section>
        <section>
          <h2>Einstellungen auf Ihrem Gerät</h2>
          <p>Der Browser merkt sich die Anzeigeeinstellung für den Hell- oder Dunkelmodus. Ihre Datenschutzentscheidung wird im lokalen Browserspeicher und in einem Cookie mit einem Jahr Laufzeit gespeichert. Nach erfolgreicher Formularanfrage erlaubt ein fünf Minuten gültiges Cookie den Aufruf der Bestätigungsseite. Die unbedingt erforderlichen Speicherzugriffe für die gewünschten Funktionen beruhen auf § 25 Abs. 2 Nr. 2 TDDDG.</p>
        </section>
        <section>
          <h2>Optionale Reichweiten- und Werbemessung</h2>
          <p>Mit Ihrer Zustimmung laden wir den Google-Tag für Google Analytics 4. Wir messen Seitenaufrufe, Klicks auf Telefonnummern und erfolgreiche Formular- oder Rückrufanfragen. Für die Zuordnung zu einer Anzeige können Klickkennungen von Google Ads und Kampagnenparameter, Einstiegsseite und Verweisquelle gespeichert und mit dem Vorgang in Google Sheets erfasst werden. Ein Telefonklick zeigt, dass die Rufnummer ausgewählt wurde. Ob ein Gespräch zustande kam, geht daraus nicht hervor.</p>
          <p>Google erhält unter anderem technische Geräte- und Browserdaten, die IP-Adresse, Seitenadressen, Ereignisse und Online-Kennungen. Die Einwilligung umfasst Analyse- und Werbespeicherung sowie die Verwendung von Daten für Werbezwecke und personalisierte Werbung durch Google. Rechtsgrundlagen sind Art. 6 Abs. 1 Buchst. a DSGVO und § 25 Abs. 1 TDDDG.</p>
          <p>Sie können Ihre Wahl über die Datenschutz-Einstellungen am Seitenende jederzeit mit Wirkung für die Zukunft ändern. Beim Ablehnen werden die von dieser Website erreichbaren Mess-Cookies von Google und die lokal gespeicherten Zuordnungsdaten entfernt.</p>
        </section>
        <section>
          <h2>Videos von YouTube</h2>
          <p>Einige Aufnahmen werden von YouTube bereitgestellt. Erst wenn Sie den jeweiligen Player ausdrücklich laden, verbindet sich Ihr Browser mit YouTube. Dabei werden unter anderem die IP-Adresse, Angaben zum Browser und das gewählte Video an Google übermittelt. Ist Ihr Browser bei Google angemeldet, kann Google die Wiedergabe Ihrem Konto zuordnen. Grundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 Buchst. a DSGVO und für optionale Zugriffe auf Ihr Gerät § 25 Abs. 1 TDDDG. Beim erneuten Öffnen der Seite können Sie erneut entscheiden, ob Sie den Player laden.</p>
        </section>
        <section>
          <h2>Dienstleister und Übermittlungen in Drittländer</h2>
          <p>Bei der Nutzung von Vercel, Resend und Google-Diensten können Daten auch in den USA verarbeitet werden. Für Übermittlungen dorthin kommen je nach Empfänger der Angemessenheitsbeschluss für zertifizierte Teilnehmer am EU-US Data Privacy Framework oder die EU-Standardvertragsklauseln zum Einsatz. Weitere Auskünfte zu den für Ihre Daten geltenden Garantien erhalten Sie unter der oben genannten E-Mail-Adresse.</p>
          <ul className="list-disc space-y-1 pl-6">
            <li><a href="https://vercel.com/legal/dpa">Vercel – Bedingungen zur Datenverarbeitung</a></li>
            <li><a href="https://resend.com/legal/dpa">Resend – Bedingungen zur Datenverarbeitung</a></li>
            <li><a href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung von Google</a></li>
            <li><a href="https://policies.google.com/privacy/frameworks?hl=de">Google – Schutz bei internationalen Datenübermittlungen</a></li>
          </ul>
        </section>
        <section>
          <h2>Ihre Rechte</h2>
          <p>Sie können Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen, soweit die gesetzlichen Voraussetzungen vorliegen. Einer Verarbeitung auf Grundlage berechtigter Interessen können Sie aus Gründen widersprechen, die sich aus Ihrer besonderen Situation ergeben. Eine erteilte Einwilligung können Sie jederzeit für die Zukunft widerrufen.</p>
          <p>Wenden Sie sich dafür an die oben genannte Kontaktadresse. Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren, etwa beim <a href="https://www.lda.bayern.de/de/beschwerde.html">Bayerischen Landesamt für Datenschutzaufsicht</a>.</p>
        </section>
        <nav className="flex flex-wrap gap-6 border-t pt-5" aria-label="Weitere Informationen">
          <Link href="/impressum">Impressum</Link>
          <Link href="/kontakt">Kontakt aufnehmen</Link>
        </nav>
      </div>
    </article>
  );
}
