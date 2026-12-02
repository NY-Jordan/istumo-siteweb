import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { headers } from "next/headers";
import { localiserPrix, type PrixLocalise } from "@/lib/prix";
import BoutonFlottant from "@/components/BoutonFlottant";
import ChoixProjet from "@/components/ChoixProjet";
import CodePromo from "@/components/CodePromo";
import {
  apercuAmis,
  auteur,
  chiffres,
  email,
  jordanStudio,
  liens,
  outils,
  produit,
  produitGratuit,
  projection,
  promo,
  temoignages,
  vente,
} from "@/lib/infos";

// Délai d'apparition (en ms) pour l'animation en cascade.
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const nouvelOnglet = { target: "_blank", rel: "noopener" } as const;

/** Bouton d'achat principal (réutilisé en haut et en bas de page). */
function BoutonAchat({ id, prix }: { id?: string; prix: string }) {
  return (
    <a
      id={id}
      href={produit.lien}
      {...nouvelOnglet}
      className="reflet group relative flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-sombre px-6 text-[17px] font-semibold text-background shadow-[0_14px_30px_-14px_rgb(62_44_34/0.8)] ring-1 ring-or transition-transform hover:scale-[1.02] active:scale-[0.98] motion-reduce:transition-none"
    >
      {vente.bouton} · {prix}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
        →
      </span>
      <span className="sr-only">(ouvre Chariow dans un nouvel onglet)</span>
    </a>
  );
}

/** Prix affiché au-dessus des boutons d'achat. */
function Prix({ prix, centre = false }: { prix: PrixLocalise; centre?: boolean }) {
  return (
    <div className={centre ? "text-center" : ""}>
      <p>
        <span className="font-serif text-[2.6rem] font-semibold leading-none lining-nums text-foreground">
          <span className="sr-only">Prix : </span>
          {prix.texte}
        </span>
      </p>
      {(prix.converti || promo.actif) && (
        <p className="mt-2 text-sm text-muted">
          {prix.converti && <>Équivalent indicatif · montant final confirmé sur Chariow. </>}
          {promo.actif && (
            <span className="font-semibold text-or-texte">
              Profitez du code promo <span className="break-all font-mono">{promo.code}</span> : −{promo.reduction}.
            </span>
          )}
        </p>
      )}
    </div>
  );
}

export default async function Home() {
  const pays = (await headers()).get("x-vercel-ip-country");
  const prix = await localiserPrix(produit.prixXaf, pays);
  const texteAchat = `${vente.bouton} · ${prix.texte}`;
  // Vrai si la photo a été déposée dans public/images/
  const photoExiste = fs.existsSync(path.join(process.cwd(), "public", auteur.photo));
  // Les avis fictifs (exemple: true) ne s'affichent que pendant l'aperçu entre amis.
  const avis = temoignages.filter((t) => !t.exemple || apercuAmis);

  return (
    <>
    {promo.actif && (
      <CodePromo
        code={promo.code}
        reduction={promo.reduction}
        places={promo.places}
        dureeHeures={promo.dureeHeures}
      />
    )}
    <main className="mx-auto w-full max-w-[440px] px-5 pb-32 pt-6 md:max-w-[680px] lg:max-w-[1040px] lg:pt-12">
      {/* ---------- 1) Premier écran : promesse + achat, puis couverture ---------- */}
      <section
        aria-labelledby="titre-principal"
        className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14"
      >
        <div className="apparait" style={d(0)}>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-or-texte">{vente.surtitre}</p>
          <h1
            id="titre-principal"
            className="mt-3 font-serif text-[2.15rem] font-medium leading-[1.06] tracking-[-0.01em] sm:text-[2.5rem] lg:text-[3.1rem]"
          >
            {vente.titre}
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-muted lg:text-lg">{vente.description}</p>

          <div className="mt-6">
            <Prix prix={prix} />
            <div className="mt-3 lg:max-w-[420px]">
              <BoutonAchat id="achat-principal" prix={prix.texte} />
            </div>
            <p className="mt-2 text-[12px] text-muted">
              {promo.actif && (
                <>
                  <span className="font-semibold text-or-texte">
                    −{promo.reduction} avec le code {promo.code}
                  </span>{" "}
                  ·{" "}
                </>
              )}
              Paiement sur Chariow · guide numérique
            </p>
          </div>

          <a
            href={jordanStudio.url}
            {...nouvelOnglet}
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-medium text-or-texte underline decoration-or/50 underline-offset-4 hover:decoration-or"
          >
            {jordanStudio.texte}
            <span aria-hidden="true">↗</span>
            <span className="sr-only">(nouvel onglet)</span>
          </a>

          {/* Identité de l'auteur, discrète */}
          <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
            {photoExiste ? (
              <Image
                src={auteur.photo}
                alt={auteur.photoAlt}
                width={40}
                height={40}
                className="size-9 rounded-full object-cover ring-1 ring-or"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sombre font-serif text-lg text-or-clair ring-1 ring-or"
              >
                i
              </div>
            )}
            <p className="text-[13px] leading-snug text-muted">
              Par <span className="font-semibold text-foreground">{auteur.nom}</span> · {auteur.bio}
            </p>
          </div>
        </div>

        <figure className="apparait mt-8 lg:mt-0" style={d(160)}>
          <Image
            src={produit.image}
            alt={produit.imageAlt}
            width={760}
            height={560}
            priority
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 640px, 400px"
            className="h-auto w-full rounded-3xl border border-border bg-surface"
          />
          <figcaption className="mt-2 text-center text-[12px] text-muted">
            Couverture du guide « {produit.titre} »
          </figcaption>
        </figure>
      </section>

      <div className="mx-auto max-w-[560px]">
        {/* ---------- 2) Question facultative ---------- */}
        <section aria-label="Se projeter" className="apparait mt-10 lg:mt-16" style={d(240)}>
          <ChoixProjet
            question={projection.question}
            options={projection.options}
            lienAchat={produit.lien}
            texteAchat={texteAchat}
          />
        </section>

        {/* ---------- 3) Ce que tu obtiens ---------- */}
        <section aria-labelledby="titre-contenu" className="mt-12">
          <h2 id="titre-contenu" className="text-center font-serif text-[1.75rem] font-medium leading-tight">
            Ce que tu obtiens
          </h2>
          <ul className="mt-4 space-y-2.5">
            {chiffres.map((c) => (
              <li
                key={c.unite}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface px-4 py-3"
              >
                <span className="w-14 shrink-0 text-center font-serif text-[2.4rem] font-semibold leading-none lining-nums text-or-texte">
                  {c.valeur}
                </span>
                <p className="text-[15px] leading-snug">
                  <span className="font-semibold">{c.unite}</span> {c.texte}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Preuve : le projet Élégance Coiffure ---------- */}
        <section
          aria-labelledby="titre-projet"
          className="mt-8 overflow-hidden rounded-3xl bg-sombre px-5 py-6 text-background shadow-[0_16px_40px_-20px_rgb(62_44_34/0.6)]"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-or-clair">Le projet du guide</p>
          <h2 id="titre-projet" className="mt-1 font-serif text-[1.7rem] leading-tight">
            Le site vitrine d’Élégance Coiffure
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-creme-doux">
            Tout au long du guide, tu construis ce site avec Claude, du premier prompt à la mise en ligne, sans rien
            installer sur ton ordinateur.
          </p>
          <ul aria-label="Outils utilisés" className="mt-4 flex flex-wrap gap-1.5">
            {outils.map((o) => (
              <li key={o} className="rounded-full border border-or/40 px-2.5 py-1 text-[12px] text-creme-doux">
                {o}
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-2xl bg-white/[0.06] px-4 py-3 ring-1 ring-white/10">
            <p className="text-[14px] leading-snug text-creme-doux">
              Envie de voir des sites terminés ? Découvre mes modèles et réalisations.
            </p>
            <a
              href={jordanStudio.url}
              {...nouvelOnglet}
              className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-or-clair underline decoration-or-clair/50 underline-offset-4 hover:decoration-or-clair"
            >
              {jordanStudio.texte}
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </div>
        </section>

        {/* ---------- 4) Rappel de l'achat ---------- */}
        <section id="achat-final" aria-labelledby="titre-achat" className="mt-10 text-center">
          <h2 id="titre-achat" className="font-serif text-[1.6rem] font-medium leading-tight">
            Prêt à publier ton premier site ?
          </h2>
          <div className="mt-3">
            <Prix prix={prix} centre />
          </div>
          <div className="mt-3">
            <BoutonAchat prix={prix.texte} />
          </div>
          <p className="mt-2 text-[12px] text-muted">
            {produit.points.join(" · ")} · paiement sur Chariow
          </p>
        </section>

        {/* ---------- Témoignages (uniquement s'il y en a de réels) ---------- */}
        {avis.length > 0 && (
          <section aria-labelledby="titre-avis" className="mt-12">
            <h2
              id="titre-avis"
              className="flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-or-texte"
            >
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

        {/* Séparateur */}
        <div aria-hidden="true" className="my-10 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-or-texte">
            Pour découvrir l’IA
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        {/* ---------- 5) Guide GRATUIT, distinct ---------- */}
        <section id="gratuit" aria-labelledby="titre-gratuit" className="relative">
          <div
            aria-hidden="true"
            className="absolute -right-1 -top-3 z-10 rotate-[-4deg] rounded-lg bg-bleu px-3 py-1 font-sans text-sm font-extrabold uppercase tracking-wide text-white ring-2 ring-white"
          >
            Gratuit
          </div>

          <div className="overflow-hidden rounded-3xl bg-nuit text-left text-white shadow-[0_24px_50px_-24px_rgb(11_13_20/0.9)] ring-1 ring-white/10">
            <a href={produitGratuit.lien} {...nouvelOnglet} tabIndex={-1} aria-hidden="true" className="group block overflow-hidden">
              <Image
                src={produitGratuit.image}
                alt=""
                width={1920}
                height={640}
                sizes="(min-width: 768px) 560px, 400px"
                className="aspect-[5/2] w-full object-cover object-right transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </a>

            <div className="px-5 pb-5 pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bleu-clair">Guide offert · Gratuit</p>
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

              <details className="mt-4 rounded-2xl bg-white/[0.06] ring-1 ring-white/10 open:bg-white/[0.09]">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
                  Ce que tu vas apprendre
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
                {...nouvelOnglet}
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full border border-bleu-clair/60 px-6 text-base font-semibold text-white transition-colors hover:bg-bleu motion-reduce:transition-none"
              >
                {produitGratuit.bouton}
                <span aria-hidden="true">↓</span>
                <span className="sr-only">(ouvre Chariow dans un nouvel onglet)</span>
              </a>
              <p className="mt-2 text-center text-[12px] text-white/55">Aucune carte bancaire · téléchargement immédiat</p>
            </div>
          </div>
        </section>

        {/* ---------- Autres liens + contact ---------- */}
        <ul className="mt-10 space-y-3 text-center">
          {liens.map((l) => (
            <li key={l.titre}>
              <a
                href={l.url}
                {...nouvelOnglet}
                className="flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-6 font-medium transition-all hover:-translate-y-0.5 hover:border-or hover:shadow-md motion-reduce:transition-none"
              >
                {l.titre}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-sm text-muted">
          Une question ?{" "}
          <a
            href={`mailto:${email}`}
            className="font-mono text-[13px] text-or-texte underline decoration-or/50 underline-offset-4 hover:decoration-or"
          >
            {email}
          </a>
        </p>
      </div>

      <BoutonFlottant
        cible="achat-principal"
        masquerSi="achat-final"
        lien={produit.lien}
        texte="Acheter le guide"
        prix={prix.texte}
      />
    </main>
    </>
  );
}
