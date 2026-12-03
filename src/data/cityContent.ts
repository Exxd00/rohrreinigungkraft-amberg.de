export interface CityArrivalNote {
  title: string;
  body: string;
}

const arrivalNotes: Record<string, CityArrivalNote> = {
  amberg: {
    title: "Zugang in Amberg abstimmen",
    body: "Liegt das Gebäude in der Altstadt oder hat es einen Eingang zum Innenhof? Nennen Sie uns beim Anruf die Zufahrt, den Hauseingang und das Geschoss. Bei einem Mehrfamilienhaus hilft auch die Information, ob weitere Wohnungen betroffen sind.",
  },
  kuemmersbruck: {
    title: "Einsatzadresse in Kümmersbruck angeben",
    body: "Geben Sie neben Straße und Hausnummer auch den Ortsteil an, etwa Haselmühl. Wenn sich der Zugang zur Leitung im Keller oder auf dem Grundstück befindet, klären Sie, wer vor Ort öffnen kann.",
  },
  ammerthal: {
    title: "Den betroffenen Ablauf in Ammerthal beschreiben",
    body: "Läuft nur das Waschbecken langsam ab oder steigt Wasser auch im Bodenablauf? Nennen Sie beim Anruf die betroffenen Räume und die genaue Adresse. So lässt sich klären, was beim Termin zuerst geprüft werden sollte.",
  },
  "sulzbach-rosenberg": {
    title: "Termin in Sulzbach-Rosenberg vorbereiten",
    body: "Teilen Sie uns mit, über welchen Eingang oder welche Zufahrt die Leitung erreichbar ist. In einer Wohnanlage hilft der Kontakt zur Hausverwaltung, wenn ein gemeinsamer Keller oder Revisionsschacht geöffnet werden muss.",
  },
};

export function getCityArrivalNote(slug: string): CityArrivalNote | undefined {
  return arrivalNotes[slug];
}
