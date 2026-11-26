import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import BoutonFlottant from "@/components/BoutonFlottant";
import { accroche, apercuAmis, auteur, email, liens, produit, produitGratuit, temoignages } from "@/lib/infos";

// Délai d'apparition (en ms) pour l'animation en cascade.
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Home() {
  // Vrai si la photo a été déposée dans public/images/
  const photoExiste = fs.existsSync(path.join(process.cwd(), "public", auteur.photo));
  // Les avis fictifs (exemple: true) ne s'affichent que pendant l'aperçu entre amis.
  const avis = temoignages.filter((t) => !t.exemple || apercuAmis);

  return (
    <main className="mx-auto w-full max-w-[440px] px-5 pb-28 pt-8 text-center">
      {/* ---------- En-tête : photo, nom, accroche ---------- */}
      <header className="apparait flex flex-col items-center" style={d(0)}>
        {photoExiste ? (
          <Image
            src={auteur.photo}
            alt={auteur.photoAlt}
            width={80}
            height={80}
            priority
            className="size-16 rounded-full object-cover ring-1 ring-or ring-offset-4 ring-offset-background"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-16 items-center justify-center rounded-full bg-sombre font-serif text-3xl text-or-clair ring-1 ring-or ring-offset-4 ring-offset-background"
          >
            i
          </div>
        )}
        <p className="mt-3 font-serif text-xl font-medium">{auteur.nom}</p>
        <p className="font-mono text-[12px] text-muted">{auteur.bio}</p>
      </header>

      <div className="apparait mt-6" style={d(120)}>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-or-texte">{accroche.surtitre}</p>
        <h1 className="mt-2 font-serif text-[2.35rem] font-medium leading-[1.05]">
          {accroche.titre}
          <br />
          <span className="italic text-or-texte">{accroche.titreAccent}</span>
        </h1>
      </div>

      {/* ---------- 1) Le guide GRATUIT ---------- */}
      <section id="gratuit" aria-labelledby="titre-gratuit" className="apparait relative mt-8" style={d(240)}>
        {/* Halo bleu derrière la carte */}
        <div aria-hidden="true" className="halo absolute -inset-3 -z-10 rounded-[2rem] bg-bleu/30 blur-2xl" />

        {/* Badge GRATUIT, en grand */}
        <div
          aria-hidden="true"
          className="rebond reflet absolute -right-2 -top-4 z-10 rounded-xl bg-bleu px-4 py-2 font-sans text-xl font-extrabold uppercase tracking-wide text-white shadow-[0_10px_24px_-8px_rgb(47_91_255/0.8)] ring-2 ring-white"
        >
          Gratuit
        </div>

        <div className="overflow-hidden rounded-3xl bg-nuit text-left text-white shadow-[0_24px_50px_-24px_rgb(11_13_20/0.9)] ring-1 ring-white/10">
          <a href={produitGratuit.lien} target="_blank" rel="noopener" tabIndex={-1} className="group block overflow-hidden">
            <Image
              src={produitGratuit.image}
              alt={produitGratuit.imageAlt}
              width={1920}
              height={640}
              priority
              sizes="440px"
              className="aspect-[3/2] w-full object-cover object-right transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
            />
          </a>

          <div className="px-5 pb-5 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bleu-clair">Guide offert · 0 FCFA</p>
            <h2 id="titre-gratuit" className="mt-1 text-2xl font-extrabold leading-tight tracking-tight">
              {produitGratuit.titre}
            </h2>
            <p className="mt-1 text-sm text-white/70">{produitGratuit.sousTitre}</p>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {produitGratuit.points.map((p) => (
                <li key={p} className="rounded-full border border-white/20 px-2.5 py-1 text-[12px] text-white/85">
                  {p}
                </li>
              ))}
            </ul>

            {/* Contenu dépliable */}
            <details className="group/d mt-4 rounded-2xl bg-white/[0.06] ring-1 ring-white/10 open:bg-white/[0.09]">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
                Ce que vous allez apprendre
                <span aria-hidden="true" className="chevron text-bleu-clair transition-transform duration-300">
                  ▾
                </span>
              </summary>
              <ol className="space-y-2 px-4 pb-4 text-[13px] text-white/80">
                {produitGratuit.contenu.map((c, i) => (
                  <li key={c} className="flex gap-3">
                    <span className="font-mono text-bleu-clair">{String(i + 1).padStart(2, "0")}</span>
                    {c}
                  </li>
                ))}
                <li className="mt-3 border-t border-white/10 pt-3 text-white/90">✦ {produitGratuit.bonus}</li>
              </ol>
            </details>

            <a
              href={produitGratuit.lien}
              target="_blank"
              rel="noopener"
              className="reflet group relative mt-4 flex min-h-13 items-center justify-center gap-2 rounded-full bg-bleu px-6 text-base font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] motion-reduce:transition-none"
            >
              {produitGratuit.bouton}
              <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">
                ↓
              </span>
              <span className="sr-only">(ouvre Chariow dans un nouvel onglet)</span>
            </a>
            <p className="mt-2 text-center text-[12px] text-white/55">Aucune carte bancaire · téléchargement immédiat</p>
          </div>
        </div>
      </section>

      {/* Séparateur */}
      <div aria-hidden="true" className="apparait my-9 flex items-center gap-3" style={d(360)}>
        <span className="h-px flex-1 bg-border" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-or-texte">Envie d’aller plus loin ?</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      {/* ---------- 2) Le guide PAYANT ---------- */}
      <section aria-labelledby="titre-payant" className="apparait" style={d(420)}>
        <a
          href={produit.lien}
          target="_blank"
          rel="noopener"
          className="group block overflow-hidden rounded-3xl border border-or bg-sombre text-left text-background shadow-[0_16px_40px_-20px_rgb(62_44_34/0.6)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
        >
          <div className="overflow-hidden">
            <Image
              src={produit.image}
              alt={produit.imageAlt}
              width={760}
              height={560}
              sizes="440px"
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
            />
          </div>
          <div className="px-5 pb-5 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-or-clair">Le guide complet</p>
            <h2 id="titre-payant" className="mt-1 font-serif text-[1.7rem] leading-tight">
              {produit.titre}
            </h2>
            <p className="mt-1 text-sm text-creme-doux">{produit.sousTitre}</p>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {produit.points.map((p) => (
                <li key={p} className="rounded-full border border-or/40 px-2.5 py-1 text-[12px] text-creme-doux">
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-end justify-between gap-3">
              <p className="leading-none">
                {produit.ancienPrix && (
                  <span className="block whitespace-nowrap font-mono text-[13px] text-creme-doux/70 line-through">
                    <span className="sr-only">Ancien prix : </span>
                    {produit.ancienPrix}
                  </span>
                )}
                <span className="mt-1 block whitespace-nowrap font-serif text-3xl text-or-clair">
                  <span className="sr-only">Prix : </span>
                  {produit.prix}
                </span>
              </p>
              <span className="flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-or-clair px-4 text-sm font-semibold text-sombre transition-colors group-hover:bg-background">
                {produit.bouton}
                <span aria-hidden="true" className="ml-1.5 inline-block transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                  →
                </span>
              </span>
            </div>
          </div>
          <span className="sr-only">(ouvre Chariow dans un nouvel onglet)</span>
        </a>
      </section>

      {/* ---------- Témoignages qui défilent ---------- */}
      {avis.length > 0 && (
        <section aria-labelledby="titre-avis" className="apparait mt-10" style={d(520)}>
          <h2 id="titre-avis" className="flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-or-texte">
            <span aria-hidden="true" className="text-[8px] text-or">◆</span>
            Ils l’ont lu
            <span aria-hidden="true" className="text-[8px] text-or">◆</span>
          </h2>
          <div className="-mx-5 mt-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <ul className="defile flex w-max gap-3 px-5" tabIndex={0} aria-label="Témoignages (pause au survol)">
              {[...avis, ...avis].map((t, i) => (
                <li
                  key={i}
                  aria-hidden={i >= avis.length}
                  className="w-[260px] shrink-0 rounded-2xl border border-border bg-surface px-4 py-3 text-left"
                >
                  <p className="font-serif text-base italic leading-snug">« {t.texte} »</p>
                  <p className="mt-1.5 truncate font-mono text-[11px] text-muted">
                    {t.nom ? `${t.nom} · ${t.activite}` : t.activite}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- Autres liens + contact ---------- */}
      <ul className="apparait mt-10 space-y-3" style={d(600)}>
        {liens.map((l) => (
          <li key={l.titre}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener"
              className="flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-6 font-medium transition-all hover:-translate-y-0.5 hover:border-or hover:shadow-md motion-reduce:transition-none"
            >
              {l.titre}
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-muted">
        Une question ?{" "}
        <a
          href={`mailto:${email}`}
          className="font-mono text-[13px] text-or-texte underline decoration-or/50 underline-offset-4 hover:decoration-or"
        >
          {email}
        </a>
      </p>

      <BoutonFlottant cible="gratuit" lien={produitGratuit.lien} texte={produitGratuit.bouton} />
    </main>
  );
}
