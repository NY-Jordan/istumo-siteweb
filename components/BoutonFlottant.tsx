"use client";

import { useEffect, useState } from "react";

/**
 * Bouton « Télécharger gratuitement » qui apparaît en bas de l'écran
 * dès que la carte du guide gratuit n'est plus visible.
 */
export default function BoutonFlottant({ cible, lien, texte }: { cible: string; lien: string; texte: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = document.getElementById(cible);
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting && e.boundingClientRect.top < 0), {
      threshold: 0,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [cible]);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-20 px-5 pb-[calc(env(safe-area-inset-bottom,0px)+14px)] pt-3 transition-all duration-300 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <a
        href={lien}
        target="_blank"
        rel="noopener"
        tabIndex={visible ? 0 : -1}
        className="mx-auto flex min-h-13 max-w-[440px] items-center justify-center gap-2 rounded-full bg-bleu px-6 font-semibold text-white shadow-[0_12px_30px_-10px_rgb(47_91_255/0.7)] transition-transform active:scale-[0.98]"
      >
        <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-bleu">0 FCFA</span>
        {texte}
      </a>
    </div>
  );
}
