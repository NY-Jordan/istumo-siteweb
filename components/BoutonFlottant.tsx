"use client";

import { useEffect, useState } from "react";

/**
 * Bouton d'achat qui apparaît en bas de l'écran dès que le bouton principal
 * (id `cible`) a été dépassé au défilement. Il se cache quand un autre bouton
 * d'achat (id `masquerSi`) est visible, pour ne pas faire doublon.
 */
export default function BoutonFlottant({
  cible,
  masquerSi,
  lien,
  texte,
  prix,
}: {
  cible: string;
  masquerSi?: string;
  lien: string;
  texte: string;
  prix: string;
}) {
  const [depasse, setDepasse] = useState(false);
  const [autreVisible, setAutreVisible] = useState(false);

  useEffect(() => {
    const el = document.getElementById(cible);
    const autre = masquerSi ? document.getElementById(masquerSi) : null;
    if (!el) return;
    const obs = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (e.target === el) setDepasse(!e.isIntersecting && e.boundingClientRect.top < 0);
        else setAutreVisible(e.isIntersecting);
      }
    });
    obs.observe(el);
    if (autre) obs.observe(autre);
    return () => obs.disconnect();
  }, [cible, masquerSi]);

  const visible = depasse && !autreVisible;

  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-20 px-5 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] pt-3 transition-all duration-300 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <a
        href={lien}
        target="_blank"
        rel="noopener"
        tabIndex={visible ? 0 : -1}
        className={`mx-auto flex min-h-13 max-w-[440px] items-center justify-between gap-3 rounded-full bg-sombre py-1.5 pl-6 pr-1.5 font-semibold text-background shadow-[0_12px_30px_-10px_rgb(62_44_34/0.75)] ring-1 ring-or transition-transform active:scale-[0.98] motion-reduce:transition-none ${
          visible ? "pointer-events-auto" : ""
        }`}
      >
        {texte}
        <span className="whitespace-nowrap rounded-full bg-or-clair px-3.5 py-2 text-sm font-bold text-sombre">{prix}</span>
        <span className="sr-only">(ouvre Chariow dans un nouvel onglet)</span>
      </a>
    </div>
  );
}
