import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { auteur, email, liens, produit, temoignages } from "@/lib/infos";

export default function Home() {
  // Vrai si la photo a été déposée dans public/images/
  const photoExiste = fs.existsSync(path.join(process.cwd(), "public", auteur.photo));
  // Les avis fictifs (exemple: true) ne sont jamais affichés sur le site en ligne.
  const avis = temoignages.filter((t) => !t.exemple || process.env.NODE_ENV !== "production");

  return (
    <main className="mx-auto flex h-dvh w-full max-w-[440px] flex-col items-center justify-center px-5 text-center">
      {/* Photo */}
      {photoExiste ? (
        <Image
          src={auteur.photo}
          alt={auteur.photoAlt}
          width={96}
          height={96}
          priority
          className="size-20 court:size-14 shrink-0 rounded-full object-cover ring-1 ring-or ring-offset-4 ring-offset-background"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex size-20 court:size-14 shrink-0 items-center justify-center rounded-full bg-sombre font-serif text-4xl court:text-2xl text-or-clair ring-1 ring-or ring-offset-4 ring-offset-background"
        >
          i
        </div>
      )}

      {/* Nom + expérience */}
      <h1 className="mt-4 court:mt-2 font-serif text-3xl court:text-2xl font-medium">{auteur.nom}</h1>
      <p className="mt-1 font-mono text-[13px] text-muted">{auteur.bio}</p>

      {/* E-mail pour les questions */}
      <p className="mt-3 court:mt-1.5 text-sm text-muted">
        Une question ?{" "}
        <a
          href={`mailto:${email}`}
          className="font-mono text-[13px] text-or-texte underline decoration-or/50 underline-offset-4 hover:decoration-or"
        >
          {email}
        </a>
      </p>

      {/* Le produit, en grand */}
      <a
        href={produit.lien}
        target="_blank"
        rel="noopener"
        className="group mt-6 court:mt-3 block w-full shrink-0 overflow-hidden rounded-2xl border border-or bg-sombre text-left text-background shadow-[0_16px_40px_-20px_rgb(62_44_34/0.6)]"
      >
        <Image
          src={produit.image}
          alt={produit.imageAlt}
          width={760}
          height={560}
          priority
          sizes="440px"
          className="h-auto max-h-[24dvh] court:max-h-[16dvh] w-full object-cover"
        />
        <div className="px-5 py-4 court:py-3">
          <p className="font-serif text-xl leading-tight">{produit.titre}</p>
          <p className="mt-1 text-sm text-creme-doux">{produit.sousTitre}</p>
          <p className="mt-3 court:mt-2 flex items-center justify-between font-mono text-sm text-or-clair">
            <span>{produit.prix}</span>
            <span>
              {produit.bouton}
              <span aria-hidden="true" className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">
                →
              </span>
            </span>
          </p>
        </div>
        <span className="sr-only">(ouvre Chariow dans un nouvel onglet)</span>
      </a>

      {/* Autres liens */}
      <ul className="mt-3 court:mt-2 w-full shrink-0 space-y-3">
        {liens.map((l) => (
          <li key={l.titre}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener"
              className="flex min-h-12 court:min-h-11 items-center justify-center rounded-full border border-border bg-surface px-6 font-medium transition-colors hover:border-or"
            >
              {l.titre}
            </a>
          </li>
        ))}
      </ul>

      {/* Témoignages : bandeau à faire glisser */}
      {avis.length > 0 && (
        <section aria-labelledby="titre-avis" className="mt-5 court:mt-3 w-full shrink-0">
          <h2 id="titre-avis" className="flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-or-texte">
            <span aria-hidden="true" className="text-[8px] text-or">◆</span>
            Ils l’ont lu
            <span aria-hidden="true" className="text-[8px] text-or">◆</span>
          </h2>
          <ul
            tabIndex={0}
            aria-label="Témoignages, faites glisser pour en voir plus"
            className="-mx-5 mt-3 court:mt-2 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {avis.map((t) => (
              <li
                key={t.nom + t.texte}
                className="w-[78%] shrink-0 snap-center rounded-xl border border-border bg-surface px-4 py-2.5 court:py-2 text-left"
              >
                <p className="font-serif text-base leading-snug italic line-clamp-2">« {t.texte} »</p>
                <p className="mt-1.5 truncate font-mono text-[11px] text-muted">
                  {t.nom ? `${t.nom} · ${t.activite}` : t.activite}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
