import assert from "node:assert/strict";
import test from "node:test";
import {
  formatServicePrice,
  getServicePrice,
} from "../data/service-pricing.ts";
import { getAllServiceSlugs } from "../data/services.ts";

test("only services with published Amberg tariffs receive a starting price", () => {
  const tariffs = new Map<string, number>([
    ["abflussreinigung", 69],
    ["toilette-verstopft", 79],
    ["rohrreinigung", 89],
    ["rohrreinigung-notdienst", 99],
    ["kamera-inspektion", 129],
    ["kanalreinigung", 149],
    ["dichtheitspruefung", 179],
    ["rohrsanierung", 299],
    ["wartungsvertrag", 29],
  ]);
  const slugs = getAllServiceSlugs();
  for (const [slug, price] of tariffs) {
    assert.ok(slugs.includes(slug), `Missing service: ${slug}`);
    assert.equal(getServicePrice(slug), price);
    const unit = slug === "wartungsvertrag" ? " je Einheit und Monat" : "";
    assert.equal(formatServicePrice(slug), `ab ${price} €${unit} inkl. MwSt.`);
  }
  for (const slug of [...slugs, "unbekannte-leistung"]) {
    if (tariffs.has(slug)) continue;
    assert.equal(getServicePrice(slug), undefined, slug);
    assert.equal(formatServicePrice(slug), "Preis nach Einschätzung", slug);
  }
});
