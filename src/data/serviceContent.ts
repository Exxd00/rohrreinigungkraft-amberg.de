import { diagnosisPackagePriceFrom } from "./packages.ts";
import { formatServicePrice } from "./service-pricing.ts";

interface ServiceGuide {
  title: string;
  body: string;
  preparation: string;
  faq: { question: string; answer: string }[];
}

const guides: Record<string, ServiceGuide> = {
  "toilette-verstopft": {
    title: "Wenn das Wasser nach dem Spülen steigt",
    body: "Spülen Sie nicht erneut. Läuft das Wasser auch in der Dusche oder im Bodenablauf hoch, sagen Sie uns das beim Anruf. Dann kommt neben dem WC-Anschluss auch eine gemeinsame Leitung als Ursache infrage.",
    preparation:
      "Halten Sie den Bereich um das WC frei. Teilen Sie uns mit, ob ein Gegenstand hineingefallen ist oder ob Reinigungsmittel im Becken stehen.",
    faq: [
      {
        question: "Was kostet die Hilfe bei einer verstopften Toilette?",
        answer: `Für das Entstopfen einer Toilette gilt ${formatServicePrice("toilette-verstopft")}. Den Umfang, die Anfahrt und gegebenenfalls anfallende Zuschläge besprechen wir vor der Beauftragung.`,
      },
      {
        question: "Ist die Toilette nach der Reinigung wieder nutzbar?",
        answer:
          "Vor Ort lässt sich durch einen Spülversuch prüfen, wie das Wasser abläuft. Zeigen sich weiter Auffälligkeiten, besprechen wir die nächsten Schritte mit Ihnen.",
      },
    ],
  },
  "rohrreinigung-notdienst": {
    title: "Was der Notdienst wissen muss",
    body: "Wenn Abwasser austritt, nutzen Sie die betroffenen Abläufe nicht weiter. Beschreiben Sie beim Anruf zuerst, wo das Wasser austritt und ob der Pegel steigt. Anschließend klären wir die Einsatzadresse, den Zugang und die Verfügbarkeit.",
    preparation:
      "Nennen Sie eine Rufnummer für Rückfragen und sorgen Sie dafür, dass die vereinbarte Ansprechperson erreichbar ist. In einer Wohnanlage sollte auch die Hausverwaltung von einem Rückstau erfahren.",
    faq: [
      {
        question: "Wie erfahre ich, wann jemand kommt?",
        answer:
          "Mit der Adresse und der aktuellen Einsatzlage können wir Ihnen am Telefon sagen, ob ein Einsatz möglich ist und mit welcher Ankunftszeit Sie rechnen können.",
      },
      {
        question: "Was kostet ein Notdiensteinsatz?",
        answer: `Für den Notdienst gilt ${formatServicePrice("rohrreinigung-notdienst")}. Die Kosten für die konkrete Leistung, Anfahrt und mögliche Zuschläge erfahren Sie vor der Beauftragung.`,
      },
    ],
  },
  kanalreinigung: {
    title: "Wenn mehrere Abläufe gleichzeitig betroffen sind",
    body: "Gluckert das WC, sobald die Waschmaschine abpumpt, oder steigt Wasser aus dem Bodenablauf, kann die Störung in einem gemeinsam genutzten Leitungsabschnitt liegen. Eine Spülung über einen geeigneten Zugang kann Ablagerungen lösen und austragen.",
    preparation:
      "Teilen Sie uns mit, wo ein Revisionszugang liegt und ob mehrere Wohnungen betroffen sind. Lassen Sie Schachtdeckel geschlossen und Schächte für die Untersuchung durch Fachpersonal frei.",
    faq: [
      {
        question: "Wird bei der Kanalreinigung immer eine Kamera eingesetzt?",
        answer:
          "Ob eine Kamera sinnvoll ist, hängt vom Befund ab. Etwa bei wiederkehrenden Blockaden kann sie einen Versatz oder Wurzeln sichtbar machen. Zweck, Umfang und Preis erklären wir, bevor Sie die zusätzliche Untersuchung beauftragen.",
      },
      {
        question: "Welches Reinigungsverfahren passt zu meiner Leitung?",
        answer:
          "Dafür sind der erreichbare Leitungsabschnitt, sein Zustand und die Art der Ablagerung wichtig. Vor den Arbeiten besprechen wir, ob Spültechnik oder eine mechanische Reinigung infrage kommt.",
      },
    ],
  },
  "kamera-inspektion": {
    title: "Welche Frage soll die Kamera klären?",
    body: "Wenn eine Leitung trotz Reinigung erneut verstopft, können Aufnahmen zeigen, ob etwa Wurzeln, ein Rohrversatz oder eine sichtbare Schadstelle den Durchfluss behindern. Vor dem Auftrag erklären wir, welchen Abschnitt wir untersuchen wollen, welche Bilder möglich sind und was die Befahrung kosten soll.",
    preparation:
      "Nennen Sie uns bekannte Revisionsöffnungen und frühere Störungen. Wenn Sie Bilder oder einen schriftlichen Bericht benötigen, vereinbaren Sie die Dokumentation ausdrücklich. Eine Reparatur beauftragen Sie gesondert.",
    faq: [
      {
        question: "Was kostet die Kamera-Inspektion?",
        answer: `Die TV-Inspektion kostet ${formatServicePrice("kamera-inspektion")}. Das Diagnosepaket mit schriftlichem Befundbericht kostet ab ${diagnosisPackagePriceFrom} € inkl. MwSt. Sie entscheiden nach der Erläuterung über die Beauftragung.`,
      },
      {
        question: "Kann die Kamera jede Schadstelle zeigen?",
        answer:
          "Sicht und Reichweite hängen vom Zugang, von Bögen und vom Zustand der Leitung ab. Bei einer vollständig blockierten oder mit Wasser gefüllten Leitung kann eine Reinigung nötig sein. Deren Umfang und Preis besprechen wir mit Ihnen separat.",
      },
    ],
  },
  abflussreinigung: {
    title: "Einzelnen Ablauf oder gemeinsame Leitung eingrenzen",
    body: "Ein langsam ablaufendes Waschbecken kann auf Rückstände im Siphon hindeuten. Läuft zugleich Wasser in der Dusche hoch, liegt die Ursache möglicherweise weiter hinten. Beschreiben Sie, was beim Benutzen der verschiedenen Abläufe passiert.",
    preparation:
      "Räumen Sie den Bereich um den Ablauf frei. Falls Sie Reiniger verwendet haben, nennen Sie das Mittel und mischen Sie keine weiteren Produkte hinzu.",
    faq: [
      {
        question: "Muss der Ablauf freigelegt werden?",
        answer:
          "Oft ist ein Zugang über den Ablauf oder Siphon möglich. Wenn zusätzliche Arbeiten nötig werden, erläutern wir den Grund und die Kosten vor Ihrer Freigabe.",
      },
      {
        question: "Wie kann ich neuen Ablagerungen vorbeugen?",
        answer:
          "Ein Sieb hält Haare und grobe Speisereste zurück. Lassen Sie Fett abkühlen und entsorgen Sie es getrennt, damit es sich nicht in der Leitung ablagert.",
      },
    ],
  },
  rohrreinigung: {
    title: "Wo sitzt die Verstopfung?",
    body: "Entscheidend ist, ob der Durchfluss nur an einer Stelle stockt oder mehrere Abläufe reagieren. Je nach Zugang und Rohrzustand kommen eine mechanische Spirale oder eine Spülung infrage. Nach der Reinigung wird der Ablauf geprüft.",
    preparation:
      "Nennen Sie betroffene Räume, das Stockwerk und bekannte Revisionsöffnungen. Berichten Sie auch, wann die Leitung zuletzt gereinigt wurde und ob sich das Problem wiederholt.",
    faq: [
      {
        question: "Wie lange dauert eine Rohrreinigung?",
        answer:
          "Der Zeitbedarf hängt von der Lage der Blockade, vom Zugang und vom gewählten Verfahren ab. Vor Ort lässt sich der Aufwand genauer eingrenzen.",
      },
      {
        question: "Wie wird eine wiederkehrende Blockade abgeklärt?",
        answer:
          "Nach der Reinigung kann eine Kamerabefahrung sinnvoll sein, wenn die Ursache weiter unklar ist. Wir erläutern Fragestellung und Kosten, bevor Sie eine solche Untersuchung freigeben.",
      },
    ],
  },
  "dusche-verstopft": {
    title: "Wenn das Wasser in der Duschwanne stehen bleibt",
    body: "Entfernen Sie erreichbare Haare aus dem Sieb. Läuft das Wasser weiterhin langsam ab oder steigt es beim Benutzen des Waschbeckens, kann die Blockade hinter dem Duschablauf sitzen.",
    preparation:
      "Halten Sie Sieb und Ablauf zugänglich. Teilen Sie uns mit, ob eine bodengleiche Dusche, eine Rinne oder eine Duschwanne eingebaut ist.",
    faq: [
      {
        question: "Muss ich die Duschrinne ausbauen?",
        answer:
          "Belassen Sie fest verbaute Teile an ihrem Platz. Welcher Zugang sich für die Reinigung eignet, kann vor Ort geprüft werden.",
      },
    ],
  },
  "bodenablauf-verstopft": {
    title: "Rückstau am Bodenablauf beobachten",
    body: "Steigt im Keller Wasser aus dem Ablauf, nutzen Sie angeschlossene Wasch- oder Spülmaschinen nicht weiter. Ein wiederholt trocken riechender Ablauf und ein tatsächlicher Rückstau haben unterschiedliche Ursachen.",
    preparation:
      "Teilen Sie uns mit, ob Wasser aus dem Ablauf drückt oder von außen zufließt. Betreten Sie überflutete Räume bei möglicher elektrischer Gefahr nicht.",
    faq: [
      {
        question: "Welche Angaben helfen bei einem Bodenablauf?",
        answer:
          "Nennen Sie die Lage des Ablaufs, wann Sie die Störung bemerkt haben und welche anderen Abläufe betroffen sind. Wichtig ist auch, ob eine Rückstauklappe bekannt ist.",
      },
    ],
  },
  "waschbecken-verstopft": {
    title: "Siphon und Anschlussleitung unterscheiden",
    body: "Haare, Seife oder Fremdkörper können den Durchfluss bereits am Ventil oder im Siphon bremsen. Treten im benachbarten Ablauf ebenfalls Geräusche oder Rückstau auf, kann die Störung weiter in der Leitung liegen.",
    preparation:
      "Halten Sie den Unterschrank zugänglich. Erwähnen Sie beim Anruf, ob der Siphon bereits geöffnet oder ein chemisches Mittel eingefüllt wurde.",
    faq: [
      {
        question: "Wie wird nach der Reinigung geprüft?",
        answer:
          "Bei laufendem Wasser lässt sich kontrollieren, ob das Becken abläuft und die zugänglichen Verbindungen dicht sind.",
      },
    ],
  },
};

export function getServiceGuide(slug: string): ServiceGuide | undefined {
  return guides[slug];
}
