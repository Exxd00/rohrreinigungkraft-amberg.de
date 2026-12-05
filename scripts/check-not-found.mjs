import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const { parse } = require("next/dist/compiled/node-html-parser");
const origin = process.env.TEST_SITE_ORIGIN || "http://127.0.0.1:3000";
const links = [
  ["/leistungen", "Leistungen ansehen"],
  ["/kontakt", "Kontakt aufnehmen"],
  ["/", "Zur Startseite"],
];

// Inspect the HTTP response before any browser scripts can fill in missing content.
for (const path of ["/preise", "/pricing", "/unbekannter-ort", "/service/xxx", "/service/unbekannt/detail"]) {
  test(`server renders a German 404 for ${path}`, async () => {
    const response = await fetch(new URL(path, origin), { redirect: "manual" });
    assert.equal(response.status, 404);
    const document = parse(await response.text());
    assert.equal(document.querySelector("html")?.getAttribute("lang"), "de");
    const titles = document.querySelectorAll("title").map((title) => title.textContent);
    assert.deepEqual(titles, ["Seite nicht gefunden | Rohrreinigung Kraft Amberg"]);

    const directives = document.querySelectorAll('meta[name="robots"]').flatMap((meta) =>
      meta.getAttribute("content").toLowerCase().split(/[\s,]+/),
    );
    assert.ok(directives.includes("noindex"));
    assert.ok(!directives.includes("index") && !directives.includes("all"));

    const main = document.querySelector("main");
    assert.equal(main?.querySelector("h1")?.textContent.trim(), "Seite nicht gefunden");
    for (const [href, label] of links) {
      assert.equal(main.querySelector(`a[href="${href}"]`)?.textContent.trim(), label);
    }
  });
}
