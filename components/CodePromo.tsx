"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Code promo de lancement.
 * - À l'arrivée (une fois par session), une fenêtre présente le code.
 * - Ensuite, un bandeau reste collé en haut de la page avec le code et le compte à rebours.
 * Le compte à rebours démarre à la première visite et est mémorisé dans le navigateur :
 * recharger la page ne le remet pas à zéro. Une fois écoulé, l'offre disparaît.
 */
export default function CodePromo({
  code,
  reduction,
  prixAvecCode,
  places,
  dureeHeures,
  lienAchat,
}: {
  code: string;
  reduction: string;
  prixAvecCode: string;
  places: number;
  dureeHeures: number;
  lienAchat: string;
}) {
  const [fin, setFin] = useState<number | null>(null);
  const [maintenant, setMaintenant] = useState(() => Date.now());
  const [copie, setCopie] = useState(false);
  const fenetre = useRef<HTMLDialogElement>(null);

  // Début de l'offre pour ce visiteur (première visite), chrono, puis ouverture à l'arrivée.
  useEffect(() => {
    const cleDebut = `promo-debut-${code}`;
    let debut = Number(localStorage.getItem(cleDebut));
    if (!debut) {
      debut = Date.now();
      localStorage.setItem(cleDebut, String(debut));
    }
    const finOffre = debut + dureeHeures * 3600_000;

    const tic = () => {
      setFin(finOffre);
      setMaintenant(Date.now());
    };
    const premier = requestAnimationFrame(tic);
    const chrono = setInterval(tic, 1000);

    // Laisse la page apparaître avant d'ouvrir la fenêtre (une fois par session).
    const cleVu = `promo-vu-${code}`;
    let ouverture: ReturnType<typeof setTimeout> | undefined;
    if (finOffre > Date.now() && !sessionStorage.getItem(cleVu)) {
      ouverture = setTimeout(() => {
        sessionStorage.setItem(cleVu, "1");
        fenetre.current?.showModal();
      }, 700);
    }

    return () => {
      cancelAnimationFrame(premier);
      clearInterval(chrono);
      clearTimeout(ouverture);
    };
  }, [code, dureeHeures]);

  if (fin === null) return null;
  const reste = fin - maintenant;
  if (reste <= 0) return null;

  const h = Math.floor(reste / 3600_000);
  const m = Math.floor((reste % 3600_000) / 60_000);
  const s = Math.floor((reste % 60_000) / 1000);
  const deux = (n: number) => String(n).padStart(2, "0");
  const chrono = `${deux(h)}:${deux(m)}:${deux(s)}`;
  const chronoLisible = `${h} h ${m} min`;

  async function copier() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Ancien navigateur : sélection manuelle.
      const champ = document.createElement("textarea");
      champ.value = code;
      document.body.appendChild(champ);
      champ.select();
      document.execCommand("copy");
      champ.remove();
    }
    setCopie(true);
    setTimeout(() => setCopie(false), 2000);
  }

  const boutonCopier = (clair = false) => (
    <button
      type="button"
      onClick={copier}
      className={`min-h-9 shrink-0 rounded-full px-3.5 text-[13px] font-bold transition-colors motion-reduce:transition-none ${
        clair ? "bg-sombre text-background hover:bg-foreground" : "bg-or-clair text-sombre hover:bg-background"
      }`}
    >
      {copie ? "Copié ✓" : "Copier"}
    </button>
  );

  return (
    <>
      {/* ---------- Bandeau permanent en haut de page ---------- */}
      <div
        role="region"
        aria-label="Code promo de lancement"
        className="sticky top-0 z-30 bg-sombre text-background shadow-[0_8px_20px_-12px_rgb(62_44_34/0.8)]"
      >
        <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-2 text-[13px]">
          <p className="font-semibold">
            <span aria-hidden="true">🎁 </span>
            <span className="text-or-clair">−{reduction}</span> avec le code
          </p>
          <span className="rounded-md border border-dashed border-or-clair/70 px-2 py-0.5 font-mono text-[13px] tracking-wider">
            {code}
          </span>
          {boutonCopier()}
          <p className="text-creme-doux">
            Expire dans{" "}
            <span className="font-mono font-semibold tabular-nums text-background" aria-hidden="true">
              {chrono}
            </span>
            <span className="sr-only">{chronoLisible}</span> · {places} places
          </p>
        </div>
      </div>

      {/* ---------- Fenêtre affichée à l'arrivée ---------- */}
      <dialog
        ref={fenetre}
        aria-labelledby="titre-promo"
        onClick={(e) => e.target === fenetre.current && fenetre.current?.close()}
        className="m-auto w-[min(92vw,400px)] rounded-3xl bg-background p-0 text-foreground shadow-[0_30px_60px_-20px_rgb(62_44_34/0.7)] ring-1 ring-or backdrop:bg-sombre/60 backdrop:backdrop-blur-[2px]"
      >
        <div className="relative px-6 pb-6 pt-7 text-center">
          <button
            type="button"
            onClick={() => fenetre.current?.close()}
            aria-label="Fermer"
            className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full text-xl text-muted hover:bg-surface"
          >
            ×
          </button>

          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-or-texte">Offre de lancement</p>
          <h2 id="titre-promo" className="mt-2 font-serif text-[1.9rem] font-medium leading-tight">
            Voici ton code promo : <span className="text-or-texte">−{reduction}</span>
          </h2>
          <p className="mt-2 text-[15px] leading-snug text-muted">
            Réservé aux <strong className="text-foreground">{places} premières personnes</strong>. Le guide passe à{" "}
            <strong className="text-foreground">{prixAvecCode}</strong>.
          </p>

          <div className="mt-5 flex items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-or bg-surface py-2 pl-4 pr-2">
            <span className="font-mono text-lg font-semibold tracking-wider">{code}</span>
            {boutonCopier(true)}
          </div>

          <p className="mt-4 text-[14px] text-muted">
            Expire dans{" "}
            <span className="font-mono text-[17px] font-semibold tabular-nums text-foreground" aria-hidden="true">
              {chrono}
            </span>
            <span className="sr-only">{chronoLisible}</span>
          </p>

          <a
            href={lienAchat}
            target="_blank"
            rel="noopener"
            onClick={copier}
            className="mt-5 flex min-h-13 items-center justify-center gap-2 rounded-full bg-sombre px-6 font-semibold text-background ring-1 ring-or transition-transform hover:scale-[1.02] active:scale-[0.98] motion-reduce:transition-none"
          >
            Copier le code et acheter
            <span aria-hidden="true">→</span>
            <span className="sr-only">(ouvre Chariow dans un nouvel onglet)</span>
          </a>
          <p className="mt-2 text-[12px] text-muted">Colle le code au moment du paiement sur Chariow.</p>
        </div>
      </dialog>
    </>
  );
}
