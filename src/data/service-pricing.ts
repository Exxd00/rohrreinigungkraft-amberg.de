import { company } from "./company.ts";

const branchPrices = company.pricing.services;

const priceBySlug: Partial<Record<string, { from: number }>> = {
  rohrreinigung: branchPrices.rohrreinigung,
  kanalreinigung: branchPrices.kanalreinigung,
  abflussreinigung: branchPrices.abflussreinigung,
  "toilette-verstopft": branchPrices.toiletteVerstopft,
  "rohrreinigung-notdienst": branchPrices.notdienst,
  "kamera-inspektion": branchPrices.kameraInspektion,
  dichtheitspruefung: branchPrices.dichtheitspruefung,
  rohrsanierung: branchPrices.rohrsanierung,
  wartungsvertrag: branchPrices.wartungsvertrag,
};

export function getServicePrice(slug: string): number | undefined {
  return priceBySlug[slug]?.from;
}

export function formatServicePrice(slug: string): string {
  const price = getServicePrice(slug);
  if (price === undefined) return "Preis nach Einschätzung";
  const unit = slug === "wartungsvertrag" ? " je Einheit und Monat" : "";
  return `ab ${price} €${unit} inkl. MwSt.`;
}
