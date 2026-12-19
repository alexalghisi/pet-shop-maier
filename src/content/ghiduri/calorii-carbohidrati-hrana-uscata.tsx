import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Cum calculezi caloriile și carbohidrații din hrana uscată",
  description:
    "Formula extractivelor neazotate și ecuația FEDIAF pentru energia metabolizabilă, cu un exemplu lucrat pas cu pas și comparația pe substanță uscată între uscat și umed.",
  label: "Calorii și carbohidrați în hrana uscată",
  blurb:
    "Din procentele de pe etichetă: carbohidrați prin diferență, kcal la 100 g și comparația uscat–umed.",
  cluster: "caini",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/cum-alegi-hrana-caini", "/hrana-pisici"],
};

/** Declared analytical constituents, % of the food as sold. */
export type Label = { protein: number; fat: number; fibre: number; ash: number; moisture: number };
export type Species = "dog" | "cat";

/**
 * Two made-up labels, used only to show the arithmetic. They are not products on the shelf.
 */
export const DRY_EXAMPLE: Label = { protein: 24, fat: 12, fibre: 2.5, ash: 7, moisture: 10 };
export const WET_EXAMPLE: Label = { protein: 9, fat: 6, fibre: 0.5, ash: 2.5, moisture: 80 };

/**
 * Nitrogen-free extract, % as sold: what is left after the five declared constituents.
 * FEDIAF Scientific Advisory Board, Carbohydrate Expert Review (2019), "Labelling of
 * carbohydrates in pet food".
 */
export const nfe = (l: Label) => 100 - (l.protein + l.fat + l.fibre + l.ash + l.moisture);

/** Dry matter, % of the food as sold. */
export const dryMatter = (l: Label) => 100 - l.moisture;

/** A constituent expressed on dry matter, %. */
export const onDryMatter = (value: number, l: Label) => (value / dryMatter(l)) * 100;

/**
 * Metabolisable energy by the four steps of FEDIAF Nutritional Guidelines 2025,
 * annex 7.2.2.2 a) (predictive equations, NRC 2006), kcal per 100 g as sold.
 */
export function energySteps(l: Label, species: Species = "dog") {
  const carbs = nfe(l);
  // 1. gross energy
  const ge = 5.7 * l.protein + 9.4 * l.fat + 4.1 * (carbs + l.fibre);
  // 2. energy digestibility, from crude fibre on dry matter
  const fibreDm = onDryMatter(l.fibre, l);
  const digestibility = species === "dog" ? 91.2 - 1.43 * fibreDm : 87.9 - 0.88 * fibreDm;
  // 3. digestible energy
  const de = (ge * digestibility) / 100;
  // 4. metabolisable energy
  const me = de - (species === "dog" ? 1.04 : 0.77) * l.protein;
  return { nfe: carbs, ge, fibreDm, digestibility, de, me };
}

/** kcal of metabolisable energy per kg of food as sold. */
export const kcalPerKg = (l: Label, species: Species = "dog") => energySteps(l, species).me * 10;

/** Grams of a constituent per 1000 kcal of metabolisable energy. */
export const per1000kcal = (value: number, l: Label, species: Species = "dog") =>
  (value / energySteps(l, species).me) * 1000;

/** FEDIAF annex 7.2.2: 1 MJ = 239 kcal. */
export const KCAL_PER_MJ = 239;

const d1 = (n: number) => n.toFixed(1).replace(".", ",");
const d2 = (n: number) => n.toFixed(2).replace(".", ",");
const int = (n: number) => String(Math.round(n));
const pct = (n: number) => `${d1(n)}%`;

export default function page(): GuideBody {
  const dry = DRY_EXAMPLE;
  const wet = WET_EXAMPLE;
  const sd = energySteps(dry, "dog");
  const sw = energySteps(wet, "dog");
  const sc = energySteps(dry, "cat");
  const dryAt14 = nfe({ ...dry, moisture: 14 });
  const dryAt8 = nfe({ ...dry, moisture: 8 });

  const compare = (name: string, f: (l: Label, s: ReturnType<typeof energySteps>) => string) => [
    name,
    f(dry, sd),
    f(wet, sw),
  ];

  return {
    intro: `Carbohidrații nu apar pe eticheta hranei pentru câini și pisici, dar se pot estima scăzând din 100 proteina, grăsimea, fibra, cenușa și umiditatea. Pe o etichetă cu 24% proteină, 12% grăsime, 2,5% fibră, 7% cenușă și 10% umiditate rămân ${pct(sd.nfe)} carbohidrați și, după ecuația FEDIAF, aproximativ ${int(sd.me)} kcal la 100 g.`,
    sections: [
      {
        h: "Ce scrie pe etichetă și ce lipsește",
        p: "La „constituenți analitici” o hrană pentru câini sau pisici declară, în procente din produsul așa cum este în sac, proteina brută, grăsimea brută, fibra brută și cenușa brută. Analiza FEDIAF despre carbohidrați (2019) precizează că umiditatea nu este obligatorie la hrana uscată: dacă nu apare, este sub 14%.",
        more: [
          "Nicio rubrică nu măsoară amidonul și zaharurile. Aceeași analiză arată cum se obține o estimare: prin diferență. Rezultatul se numește extractive neazotate, prescurtat NFE în textele în engleză.",
          "Dacă energia nu este declarată pe sac, se poate estima din aceleași procente, cu ecuația din ghidul nutrițional FEDIAF.",
        ],
      },
      {
        h: "Formula extractivelor neazotate",
        p: "Extractive neazotate (%) = 100 − (proteină brută + grăsime brută + fibră brută + cenușă + umiditate). Toate valorile se iau de pe etichetă, în procente din produsul ca atare.",
        more: [
          `Exemplul de lucru este o etichetă ipotetică de hrană uscată, aleasă doar pentru calcul, nu un produs anume: proteină 24%, grăsime 12%, fibră 2,5%, cenușă 7%, umiditate 10%. Suma lor este ${d1(100 - sd.nfe)}, deci extractivele neazotate sunt 100 − ${d1(100 - sd.nfe)} = ${pct(sd.nfe)}.`,
          `Umiditatea schimbă rezultatul punct cu punct. Dacă pe aceeași etichetă umiditatea nu ar fi declarată, ai ști doar că este sub 14%: cu 14% ar ieși ${pct(dryAt14)} carbohidrați, cu 8% ar ieși ${pct(dryAt8)}. Când lipsește, spune intervalul, nu o singură cifră.`,
          "FEDIAF avertizează că cifra este o estimare prin exces: analiza de fibră brută prinde doar o parte din fibrele alimentare, iar restul ajunge, prin diferență, la „carbohidrați”. Extractivele neazotate supraestimează deci, de regulă, carbohidrații digestibili (în principal amidon).",
        ],
      },
      {
        h: "Energia metabolizabilă, în patru pași",
        p: "Ghidul nutrițional FEDIAF (ediția 2025, anexa 7.2.2.2) dă pentru hrana preparată, uscată sau umedă, un calcul în patru pași, preluat din NRC 2006. Același ghid notează că, la hrana uscată, aceste ecuații estimează energia mai exact decât metoda Atwater modificată, de aceea ele sunt aplicate aici. Calculul pentru eticheta ipotetică, la câine:",
        list: [
          `Energia brută: 5,7 × proteina + 9,4 × grăsimea + 4,1 × (extractive neazotate + fibră) = 5,7 × 24 + 9,4 × 12 + 4,1 × ${d1(sd.nfe + dry.fibre)} = ${d1(sd.ge)} kcal la 100 g.`,
          `Digestibilitatea energiei la câine: 91,2 − 1,43 × fibra brută raportată la substanța uscată. Fibra pe substanța uscată este 2,5 ÷ 90 × 100 = ${d2(sd.fibreDm)}%, deci digestibilitatea este ${d1(sd.digestibility)}%.`,
          `Energia digestibilă: ${d1(sd.ge)} × ${d1(sd.digestibility)} ÷ 100 = ${d1(sd.de)} kcal.`,
          `Energia metabolizabilă la câine: energia digestibilă − 1,04 × proteina = ${d1(sd.de)} − ${d2(1.04 * dry.protein)} = ${d1(sd.me)} kcal la 100 g, adică aproximativ ${int(kcalPerKg(dry))} kcal/kg.`,
        ],
      },
      {
        h: "Pisici, limite și unități de măsură",
        p: `Pentru pisici ghidul dă alți coeficienți: digestibilitatea este 87,9 − 0,88 × fibra pe substanța uscată, iar la ultimul pas se scade 0,77 × proteina. Aceeași etichetă ar da la pisică ${d1(sc.me)} kcal la 100 g.`,
        more: [
          "Două limite, din aceeași sursă: la hrana pentru câini cu peste 8% fibră brută în substanța uscată, din care o parte mare este fermentescibilă, ecuația poate subestima energia, iar măsurarea prin teste de hrănire rămâne metoda de referință. Calculul tău rămâne așadar o estimare; dacă energia este declarată pe sac, pornește de la ea.",
          `Dacă pe sac energia este scrisă în MJ/kg, o transformi cu 1 MJ = ${KCAL_PER_MJ} kcal: 15 MJ/kg înseamnă ${int(15 * KCAL_PER_MJ)} kcal/kg.`,
        ],
      },
      {
        h: "Uscat față de umed: compară pe substanța uscată",
        p: "O conservă cu 9% proteină nu este mai săracă în proteină decât o hrană uscată cu 24%: are 80% apă. FEDIAF numește hrană uscată produsul cu cel mult 14% umiditate și hrană umedă pe cel cu cel puțin 60%. Ca să le compari, împarți fiecare valoare la substanța uscată (100 − umiditatea) și înmulțești cu 100.",
        more: [
          `A doua etichetă ipotetică este una de hrană umedă: proteină 9%, grăsime 6%, fibră 0,5%, cenușă 2,5%, umiditate 80%. Extractivele neazotate sunt ${pct(sw.nfe)}, iar substanța uscată este 20%. Raportat la ea, proteina este 9 ÷ 20 × 100 = ${pct(onDryMatter(wet.protein, wet))}, față de ${pct(onDryMatter(dry.protein, dry))} la hrana uscată din exemplu.`,
          "A doua cale de comparație este raportarea la energie: grame la 1000 kcal. Ea arată ce primește câinele pentru aceeași cantitate de calorii, indiferent câtă apă are produsul; tabelele de recomandări FEDIAF sunt date atât la 100 g de substanță uscată, cât și la 1000 kcal.",
        ],
        table: {
          caption: "Două etichete ipotetice, comparate (calcul pentru câine)",
          head: ["Mărime", "Hrană uscată (exemplu)", "Hrană umedă (exemplu)"],
          rows: [
            compare(
              "Proteină / grăsime / fibră / cenușă / umiditate, ca atare",
              (l) =>
                `${d1(l.protein)} / ${d1(l.fat)} / ${d1(l.fibre)} / ${d1(l.ash)} / ${d1(l.moisture)}%`,
            ),
            compare("Extractive neazotate, ca atare", (_l, s) => pct(s.nfe)),
            compare("Substanță uscată", (l) => pct(dryMatter(l))),
            compare("Proteină pe substanța uscată", (l) => pct(onDryMatter(l.protein, l))),
            compare("Grăsime pe substanța uscată", (l) => pct(onDryMatter(l.fat, l))),
            compare("Extractive neazotate pe substanța uscată", (l, s) =>
              pct(onDryMatter(s.nfe, l)),
            ),
            compare("Energie metabolizabilă la 100 g ca atare", (_l, s) => `${d1(s.me)} kcal`),
            compare("Energie metabolizabilă la kg ca atare", (_l, s) => `${int(s.me * 10)} kcal`),
            compare("Proteină la 1000 kcal", (l) => `${int(per1000kcal(l.protein, l))} g`),
            compare(
              "Extractive neazotate la 1000 kcal",
              (l, s) => `${int(per1000kcal(s.nfe, l))} g`,
            ),
          ],
          note: "Calculat din cele două etichete ipotetice, cu formula extractivelor neazotate și ecuația în patru pași din ghidul FEDIAF 2025; formulele sunt verificate prin test.",
        },
      },
      {
        h: "Ce poți și ce nu poți conclude din cifre",
        p: "Calculul îți spune câte calorii are aproximativ un kilogram de hrană și, aproximativ, cât din ea este amidon și zaharuri (de regulă, o estimare prin exces). Cu numărul de kcal/kg poți socoti porția zilnică și costul pe zi.",
        list: [
          "Poți compara două hrane între ele, pe substanța uscată sau la 1000 kcal, fără ca apa să încurce.",
          "Poți verifica dacă energia declarată pe sac este în zona celei calculate; o diferență mare cere o privire atentă la valorile citite.",
          "Nu poți afla cât amidon este exact: pentru asta ar fi nevoie de o analiză de amidon, pe care eticheta nu o cuprinde.",
          "Nu poți judeca digestibilitatea reală sau calitatea ingredientelor; în ecuație, digestibilitatea depinde doar de fibra brută.",
        ],
      },
      {
        h: "Cât de bine se digeră amidonul",
        p: "Analiza FEDIAF despre carbohidrați notează că amidonul gătit este digerat aproape complet de câini și, într-o măsură puțin mai mică, de pisici, și că un gram de carbohidrați digestibili aduce aproximativ 3,5–4 kcal de energie metabolizabilă. Procentul de extractive neazotate este deci o informație despre compoziție, nu un verdict asupra hranei.",
      },
    ],
    faqs: [
      {
        q: "Cum aflu câți carbohidrați are hrana uscată a câinelui?",
        a: `Scazi din 100 procentele de proteină, grăsime, fibră, cenușă și umiditate de pe etichetă. Pentru 24, 12, 2,5, 7 și 10 rezultă ${pct(sd.nfe)}. Este o estimare prin exces a carbohidraților digestibili, numită extractive neazotate.`,
      },
      {
        q: "Ce fac dacă umiditatea nu este trecută pe sac?",
        a: `La hrana uscată umiditatea nu este obligatorie pe etichetă și, când lipsește, este sub 14%. Calculul cu 14% îți dă limita de jos a carbohidraților; orice umiditate mai mică urcă rezultatul cu tot atâtea puncte. În exemplul de aici, între 14% și 8% umiditate intervalul este ${pct(dryAt14)}–${pct(dryAt8)}.`,
      },
      {
        q: "Câte calorii are un kilogram de hrană uscată?",
        a: `Depinde de compoziție. Eticheta ipotetică din exemplu (24% proteină, 12% grăsime) dă aproximativ ${int(kcalPerKg(dry))} kcal/kg după ecuația FEDIAF pentru câini. Mai multă grăsime înseamnă mai multe calorii: fiecare procent de grăsime intră în energia brută cu 9,4 kcal la 100 g, față de 5,7 pentru proteină și 4,1 pentru carbohidrați.`,
      },
      {
        q: "De ce pare hrana umedă mai săracă în proteină?",
        a: `Pentru că procentele de pe etichetă includ apa. Raportată la substanța uscată, conserva ipotetică cu 9% proteină are ${pct(onDryMatter(wet.protein, wet))} proteină, mai mult decât hrana uscată din exemplu, care are ${pct(onDryMatter(dry.protein, dry))}.`,
      },
      {
        q: "Este metoda aceeași pentru pisici?",
        a: "Formula carbohidraților este aceeași. La energie, ghidul FEDIAF dă pentru pisici alți coeficienți la digestibilitate (87,9 − 0,88 × fibra pe substanța uscată) și la corecția pentru proteină (0,77 în loc de 1,04).",
      },
    ],
    sources: [
      {
        label:
          "FEDIAF, Nutritional Guidelines for Complete and Complementary Pet Food for Cats and Dogs, ediția septembrie 2025: definițiile din capitolul 1 și anexa 7.2.2 (tabelul VII-5 și ecuațiile predictive pentru energia metabolizabilă)",
        href: "https://europeanpetfood.org/wp-content/uploads/2025/09/FEDIAF-Nutritional-Guidelines_2025-ONLINE.pdf",
        note: "document în limba engleză",
      },
      {
        label:
          "FEDIAF Scientific Advisory Board, Carbohydrate Expert Review (septembrie 2019): secțiunea „Labelling of carbohydrates in pet food”, formula extractivelor neazotate",
        href: "https://europeanpetfood.org/wp-content/uploads/2022/03/FEDIAF_Carbohydrates-OnlineK.pdf",
        note: "document în limba engleză",
      },
      {
        label: "Etichetele din exemple",
        note: "valori ipotetice, alese pentru calcul; nu descriu un produs din magazin",
      },
      {
        label: "Calcul propriu",
        note: "extractive neazotate, substanță uscată și energie, verificate prin test",
      },
    ],
    related: [
      { to: "/cum-alegi-hrana-caini", label: "Cum alegi hrana pentru câini" },
      { to: "/calculator-hrana-caini", label: "Calculator hrană câini: grame pe zi" },
      { to: "/hrana-caini", label: "Hrană pentru câini" },
      { to: "/hrana-pisici", label: "Hrană pentru pisici" },
      { to: "/alimente-toxice-caini-doze", label: "Alimente toxice pentru câini: doze" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
