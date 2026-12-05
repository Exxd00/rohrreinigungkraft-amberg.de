import { company } from "./company.ts";

type Category =
  | "nachweise"
  | "ablauf"
  | "notfall"
  | "technik"
  | "probleme"
  | "b2b"
  | "service"
  | "region";

export interface FAQItem {
  id: string;
  question: string;
  fullAnswer: string;
  category: Category;
  contactLink?: boolean;
}

const phone = company.contact.phoneDisplay;

export const allFAQ: FAQItem[] = [
  {
    id: "zusatzarbeit",
    category: "ablauf",
    question: "Was passiert, wenn weitere Arbeiten nötig werden?",
    fullAnswer:
      "Lassen Sie sich den Befund und den nächsten Arbeitsschritt erläutern. Sie entscheiden, ob die Arbeiten fortgesetzt werden.",
  },
  {
    id: "rechnung-pruefen",
    category: "nachweise",
    contactLink: true,
    question: "Wie prüfe ich eine unerwartete Rechnung?",
    fullAnswer: `Wenn Sie die Rechnung keinem Einsatz zuordnen können, wählen Sie selbst die auf unserer Amberger Kontaktseite veröffentlichte Nummer ${phone}. Halten Sie Rechnungsnummer, Einsatzdatum und Einsatzadresse bereit. Damit können wir prüfen, ob der Einsatz bei uns erfasst wurde und die Rechnung von uns stammt.`,
  },
  {
    id: "termin-pruefen",
    category: "ablauf",
    contactLink: true,
    question:
      "Jemand steht unangekündigt vor der Tür. Wie prüfe ich den Termin?",
    fullAnswer: `Bitten Sie die Person, vor der Tür zu warten. Wählen Sie selbst unsere offizielle Nummer für Amberg, ${phone}, über die Kontaktseite. Nennen Sie uns die Einsatzadresse, die vereinbarte Uhrzeit und den Namen, mit dem sich die Person vorgestellt hat. Geben Sie erst Zugang zur Wohnung oder zum Keller, wenn der Besuch mit uns geklärt ist.`,
  },
  {
    id: "ankunft",
    category: "ablauf",
    question: "Wann kann jemand bei mir sein?",
    fullAnswer:
      "Nennen Sie uns die Adresse und schildern Sie, ob Wasser austritt oder mehrere Abläufe betroffen sind. Am Telefon erfahren Sie, ob ein Einsatz möglich ist und welche Ankunftszeit sich nach der aktuellen Einsatzlage abzeichnet.",
  },
  {
    id: "vorbereiten",
    category: "ablauf",
    question: "Was kann ich für den Termin vorbereiten?",
    fullAnswer:
      "Halten Sie den betroffenen Ablauf und einen bekannten Revisionszugang frei, soweit diese sicher zugänglich sind. Sagen Sie uns, seit wann das Problem besteht und ob bereits ein Reiniger eingefüllt wurde. Bei Gemeinschaftsleitungen hilft ein Kontakt zur Hausverwaltung.",
  },
  {
    id: "rueckstau",
    category: "notfall",
    question: "Was mache ich, wenn Abwasser im Bad hochkommt?",
    fullAnswer:
      "Nutzen Sie die betroffenen Abläufe nicht weiter und stellen Sie angeschlossene Wasch- oder Spülmaschinen ab, wenn das sicher möglich ist. Halten Sie Abstand zum Abwasser und informieren Sie in einem Mehrfamilienhaus auch die anderen Betroffenen.",
  },
  {
    id: "notfall-anfrage",
    category: "notfall",
    question: "Welche Informationen braucht der Notdienst?",
    fullAnswer:
      "Nennen Sie Ort, Straße und eine Rückrufnummer. Beschreiben Sie, ob der Wasserstand steigt, welche Abläufe betroffen sind und wie der Zugang zum Gebäude möglich ist. Am Telefon erfahren Sie, ob wir den Einsatz übernehmen können.",
  },
  {
    id: "kamera-vor-auftrag",
    category: "technik",
    question: "Wann hilft eine Kamera bei der Ursachenklärung?",
    fullAnswer: `Kehrt eine Verstopfung an derselben Stelle wieder, kann eine Kamera etwa einen Rohrversatz oder eingewachsene Wurzeln sichtbar machen. Vor Ihrer Entscheidung erklären wir die konkrete Fragestellung und den geplanten Untersuchungsumfang. Sie geben die Untersuchung gesondert frei.`,
  },
  {
    id: "spirale-hochdruck",
    category: "technik",
    question: "Wann kommen Spirale oder Hochdruck zum Einsatz?",
    fullAnswer:
      "Bei einer örtlichen Blockade kann die Spirale einen Pfropfen mechanisch lösen. Eine Spülung kann gelöste Ablagerungen aus längeren Leitungen austragen. Für die Wahl sind Rohrmaterial, Zustand und Zugang entscheidend.",
  },
  {
    id: "wiederkehrende-verstopfung",
    category: "probleme",
    question: "Warum verstopft derselbe Ablauf immer wieder?",
    fullAnswer:
      "Neben Rückständen im Siphon können tiefer sitzende Ablagerungen, ein Versatz oder Wurzeln den Abfluss behindern. Notieren Sie, wie schnell die Störung nach einer Reinigung zurückkehrt und ob Nachbarabläufe gluckern. Das hilft bei der Eingrenzung.",
  },
  {
    id: "kuechenabfluss",
    category: "probleme",
    question: "Wie vermeide ich Fettablagerungen im Küchenabfluss?",
    fullAnswer:
      "Wischen Sie fettige Pfannen und Teller vor dem Spülen aus. Speisereste und Kaffeesatz gehören nicht in den Ausguss. Ein Sieb fängt größere Reste ab und lässt sich nach dem Spülen leeren.",
  },
  {
    id: "wartung",
    category: "b2b",
    question: "Wie planen wir die Wartung mehrerer Wohneinheiten?",
    fullAnswer: `Nennen Sie die betroffenen Leitungen und klären Sie, wer den Zugang zu den einzelnen Wohnungen ermöglichen kann. Gemeinsam legen wir die vorgesehenen Arbeiten und die passenden Intervalle fest.`,
  },
  {
    id: "verwaltung",
    category: "b2b",
    question:
      "Welche Informationen braucht die Hausverwaltung für den Auftrag?",
    fullAnswer:
      "Hilfreich sind die Objektadresse, die betroffenen Wohnungen, der Kontakt für den Zugang und der zuständige Ansprechpartner für den Auftrag. Wenn Sie einen Bericht für die Eigentümer benötigen, vereinbaren Sie den Umfang bei der Auftragserteilung.",
  },
  {
    id: "rueckfrage",
    category: "service",
    question: "Wie melde ich eine Rückfrage nach der Reinigung?",
    fullAnswer: `Rufen Sie uns für Amberg unter ${phone} an. Nennen Sie Einsatzdatum, Adresse und, falls vorhanden, Ihre Rechnungsnummer. Beschreiben Sie, was seit dem Termin passiert ist, damit wir den Vorgang zuordnen und die nächsten Schritte mit Ihnen besprechen können.`,
  },
  {
    id: "einsatzgebiet",
    category: "region",
    question: "Für welche Orte kann ich einen Einsatz anfragen?",
    fullAnswer:
      "Das Einsatzgebiet umfasst Amberg und das Umland, darunter Kümmersbruck, Ammerthal und Sulzbach-Rosenberg. In der Ortsübersicht finden Sie weitere Städte und Gemeinden. Für eine konkrete Adresse klären wir die Einsatzmöglichkeit telefonisch.",
  },
];
