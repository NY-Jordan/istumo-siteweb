"use client";

import { useState } from "react";

type Option = { id: string; label: string; reponse: string };

/**
 * Question facultative « Pour qui veux-tu créer ton premier site ? ».
 * Boutons radio natifs : Tab pour entrer dans le groupe, flèches pour changer de choix.
 */
export default function ChoixProjet({
  question,
  options,
  lienAchat,
  texteAchat,
}: {
  question: string;
  options: Option[];
  lienAchat: string;
  texteAchat: string;
}) {
  const [choix, setChoix] = useState<string | null>(null);
  const actif = options.find((o) => o.id === choix);

  return (
    <fieldset>
      <legend className="mx-auto text-center font-serif text-[1.55rem] font-medium leading-tight">{question}</legend>
      <p className="mt-1 text-center text-[13px] text-muted">Facultatif : choisis ce qui te ressemble.</p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {options.map((o) => (
          <label key={o.id} className="relative block">
            <input
              type="radio"
              name="projet"
              value={o.id}
              checked={choix === o.id}
              onChange={() => setChoix(o.id)}
              className="peer sr-only"
            />
            <span className="flex min-h-14 cursor-pointer items-center justify-center rounded-2xl border border-border bg-surface px-2 py-2 text-center text-[13px] font-semibold leading-tight transition-colors hover:border-or peer-checked:border-sombre peer-checked:bg-sombre peer-checked:text-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-or-texte motion-reduce:transition-none sm:text-sm">
              {o.label}
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1 -top-1 hidden size-5 items-center justify-center rounded-full bg-or-clair text-[11px] font-bold text-sombre ring-2 ring-background peer-checked:flex"
            >
              ✓
            </span>
          </label>
        ))}
      </div>

      <div aria-live="polite" className="mt-3">
        {actif && (
          <div key={actif.id} className="apparait rounded-2xl border border-or/50 bg-surface px-4 py-3 text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-or-texte">{actif.label}</p>
            <p className="mt-1 text-[15px] leading-snug">{actif.reponse}</p>
            <a
              href={lienAchat}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-or-texte underline decoration-or/50 underline-offset-4 hover:decoration-or"
            >
              {texteAchat}
              <span aria-hidden="true" className="ml-1">→</span>
              <span className="sr-only">(ouvre Chariow dans un nouvel onglet)</span>
            </a>
          </div>
        )}
      </div>
    </fieldset>
  );
}
