import assert from "node:assert/strict";
import { afterEach, mock, test } from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";

// Utilise le compilateur du projet, y compris sur un Node sans support TypeScript natif.
const source = await readFile(new URL("../lib/prix.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
const { deviseDuPays, localiserPrix } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

afterEach(() => mock.restoreAll());
const espaces = (texte) => texte.replace(/\s/g, " ");

test("la devise suit le pays, y compris hors de la zone euro", () => {
  for (const [pays, devise] of Object.entries({ CM: "XAF", SN: "XOF", FR: "EUR", BE: "EUR", DE: "EUR", GB: "GBP", CH: "CHF", CA: "CAD", MA: "MAD", US: "USD" })) {
    assert.equal(deviseDuPays(pays), devise);
  }
  assert.equal(deviseDuPays(" fr "), "EUR");
  assert.equal(deviseDuPays(null), "XAF");
  assert.equal(deviseDuPays("XX"), "XAF");
});

test("le tarif normal reste à 13 000 FCFA et vaut 19,82 euros sans appel réseau", async () => {
  const reseau = mock.method(globalThis, "fetch", () => { throw new Error("Appel inattendu"); });
  for (const pays of ["CM", "SN", null, "XX"]) {
    assert.equal(espaces((await localiserPrix(13000, pays)).texte), "13 000 FCFA");
  }
  assert.deepEqual(await localiserPrix(13000, "FR"), { texte: "19,82 €", devise: "EUR", converti: true });
  assert.equal(reseau.mock.callCount(), 0);
});

test("une devise variable utilise le taux reçu et conserve la base de 13 000 FCFA", async () => {
  const reseau = mock.method(globalThis, "fetch", async () => Response.json({ base: "EUR", quote: "GBP", rate: 0.85 }));
  const prix = await localiserPrix(13000, "GB");
  assert.equal(prix.devise, "GBP");
  assert.match(prix.texte, /^16,85/);
  assert.equal(prix.converti, true);
  assert.equal(reseau.mock.calls[0].arguments[0], "https://api.frankfurter.dev/v2/rate/EUR/GBP");
});

test("un changement du prix de base se répercute aussi sur les conversions", async () => {
  assert.equal(espaces((await localiserPrix(26000, "FR")).texte), "39,64 €");
});

test("un service indisponible ou trop lent laisse un prix EUR valide", async () => {
  mock.method(globalThis, "fetch", async () => { throw new DOMException("Délai dépassé", "TimeoutError"); });
  assert.equal((await localiserPrix(13000, "CA")).devise, "EUR");
});

test("une erreur HTTP ne remplace jamais le prix par un montant incorrect", async () => {
  mock.method(globalThis, "fetch", async () => new Response(null, { status: 503 }));
  assert.equal(espaces((await localiserPrix(13000, "US")).texte), "19,82 €");
});

test("les taux invalides et les mauvaises paires de devises sont rejetés", async () => {
  const reponses = [null, {}, { base: "EUR", quote: "GBP", rate: 0 }, { base: "EUR", quote: "GBP", rate: -1 }, { base: "EUR", quote: "GBP", rate: "0.85" }, { base: "USD", quote: "GBP", rate: 0.85 }, { base: "EUR", quote: "USD", rate: 1.1 }];
  mock.method(globalThis, "fetch", async () => Response.json(reponses.shift()));
  while (reponses.length) {
    assert.equal((await localiserPrix(13000, "GB")).devise, "EUR");
  }
});
