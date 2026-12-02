// Parité officielle : https://www.beac.int/ (1 EUR = 655,957 XAF).
const XAF_PAR_EURO = 655.957;

// Pays couverts par l'affichage localisé. Un pays inconnu conserve le prix XAF.
const paysParDevise: Record<string, string> = {
  XAF: "CM CF CG GA GQ TD",
  XOF: "BJ BF CI GW ML NE SN TG",
  EUR: "AD AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MC ME MT NL PT SI SK SM VA XK AX BL GF GP MF MQ PM RE TF YT",
  GBP: "GB GG IM JE",
  CHF: "CH LI",
  CAD: "CA",
  USD: "US AS EC GU MP PR SV TC TL VG VI",
  DKK: "DK FO GL",
  NOK: "NO SJ",
  SEK: "SE",
  PLN: "PL",
  CZK: "CZ",
  HUF: "HU",
  RON: "RO",
  ISK: "IS",
  ALL: "AL",
  BAM: "BA",
  RSD: "RS",
  MKD: "MK",
  MDL: "MD",
  UAH: "UA",
  TRY: "TR",
  MAD: "MA EH",
  DZD: "DZ",
  TND: "TN",
  EGP: "EG",
  MRU: "MR",
  GNF: "GN",
  CDF: "CD",
  RWF: "RW",
  BIF: "BI",
  MGA: "MG",
  MUR: "MU",
  KMF: "KM",
  GHS: "GH",
  NGN: "NG",
  KES: "KE",
  ZAR: "ZA",
  AUD: "AU CX CC NF",
  NZD: "NZ CK NU TK",
  BRL: "BR",
  MXN: "MX",
  INR: "IN",
  JPY: "JP",
  CNY: "CN",
  AED: "AE",
  SAR: "SA",
};

export function deviseDuPays(pays: string | null): string {
  const code = pays?.trim().toUpperCase();
  return Object.entries(paysParDevise).find(([, pays]) => pays.split(" ").includes(code ?? ""))?.[0] ?? "XAF";
}

export function formaterPrix(montant: number, devise: string): string {
  if (devise === "XAF" || devise === "XOF") {
    return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(montant)} FCFA`;
  }
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: devise }).format(montant);
}

export type PrixLocalise = { texte: string; devise: string; converti: boolean };

/** Une seule conversion par page, partagée par tous les boutons d'achat. */
export async function localiserPrix(montantXaf: number, pays: string | null): Promise<PrixLocalise> {
  const devise = deviseDuPays(pays);
  const resultat = (montant: number, monnaie: string): PrixLocalise => ({
    texte: formaterPrix(montant, monnaie),
    devise: monnaie,
    converti: monnaie !== "XAF",
  });
  if (devise === "XAF" || devise === "XOF") return resultat(montantXaf, devise);

  const euros = montantXaf / XAF_PAR_EURO;
  if (devise === "EUR") return resultat(euros, devise);

  try {
    // Taux de référence quotidiens, mis en cache ; aucune donnée visiteur transmise.
    // https://frankfurter.dev/#rate
    const reponse = await fetch(`https://api.frankfurter.dev/v2/rate/EUR/${devise}`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(2500),
    });
    if (!reponse.ok) throw new Error("Taux indisponible");
    const taux: unknown = await reponse.json();
    if (
      typeof taux !== "object" || taux === null ||
      !("rate" in taux) || typeof taux.rate !== "number" ||
      !Number.isFinite(taux.rate) || taux.rate <= 0 ||
      !("base" in taux) || taux.base !== "EUR" ||
      !("quote" in taux) || taux.quote !== devise
    ) throw new Error("Taux invalide");
    return resultat(euros * taux.rate, devise);
  } catch {
    // Si le service est indisponible, afficher l'équivalent EUR connu, jamais un taux inventé.
    return resultat(euros, "EUR");
  }
}
