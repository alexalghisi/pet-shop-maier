import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Rețetă furaj găini ouătoare: proteină și calciu",
  description:
    "Două rețete de furaj pentru găini ouătoare, cu șroturi și cu concentrat proteic, cu proteina și calciul calculate rând cu rând din compoziția ingredientelor.",
  label: "Rețetă de furaj pentru găini ouătoare, calculată",
  blurb:
    "Două rețete cu proteina și calciul calculate rând cu rând, și ce rămâne neacoperit de calcul.",
  cluster: "retete",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hranire-gaini-ouatoare", "/furaj-combinat", "/porumb-boabe"],
};

/**
 * Feedipedia datasheets read on 2026-12-19 (same tables as calculator-reteta-furaj.tsx):
 * dry matter % as fed, crude protein % of DM, calcium g/kg DM, lysine and methionine as
 * % of the protein.
 */
export const FEEDS = {
  porumb: { dm: 86.3, cpDm: 9.4, caDm: 0.5, lys: 3.1, met: 2.1 },
  grau: { dm: 87.0, cpDm: 12.6, caDm: 0.7, lys: 2.9, met: 1.6 },
  tarate: { dm: 87.0, cpDm: 17.3, caDm: 1.4, lys: 4.0, met: 1.5 },
  srotSoia: { dm: 87.7, cpDm: 49.5, caDm: 3.9, lys: 6.2, met: 1.4 },
  srotFloare: { dm: 88.9, cpDm: 31.3, caDm: 4.3, lys: 3.6, met: 2.3 },
} as const;
type FeedKey = keyof typeof FEEDS;

/** Calcium carbonate: 387 g Ca per kg as fed (INRAE-CIRAD-AFZ feed tables). */
export const CARBONATE_CA = 38.7;

/** Crude protein, % as fed, two decimals (same rounding as the calculator page). */
export const protein = (k: FeedKey) => Math.round(FEEDS[k].dm * FEEDS[k].cpDm) / 100;
/** Calcium, % as fed, three decimals. */
export const calcium = (k: FeedKey) => Math.round(FEEDS[k].dm * FEEDS[k].caDm) / 1000;
/** Lysine and methionine, % as fed. */
export const lysine = (k: FeedKey) => (protein(k) * FEEDS[k].lys) / 100;
export const methionine = (k: FeedKey) => (protein(k) * FEEDS[k].met) / 100;

/**
 * Laying-hen requirements as % of the diet at 100, 110 and 120 g of feed per day, read on
 * 2026-12-19 from the Merck Veterinary Manual table (adapted from NRC 1994).
 */
export const NEEDS = {
  intake: [100, 110, 120],
  brown: {
    protein: [18.0, 16.4, 15.0],
    calcium: [4.0, 3.64, 3.33],
    lysine: [0.84, 0.76, 0.7],
    methionine: [0.36, 0.33, 0.3],
  },
  white: {
    protein: [15.0, 13.6, 12.5],
    calcium: [3.3, 3.0, 2.75],
    lysine: [0.69, 0.63, 0.58],
    methionine: [0.3, 0.27, 0.25],
  },
} as const;

/** The target used for the recipes: brown-egg layer eating 110 g a day. */
export const TARGET = { protein: 16.4, calcium: 3.64, lysine: 0.76, methionine: 0.33, intake: 110 };

export type Line = { name: string; kg: number; cp: number; ca: number; lys?: number; met?: number };

const feedLine = (name: string, k: FeedKey, kg: number): Line => ({
  name,
  kg,
  cp: protein(k),
  ca: calcium(k),
  lys: lysine(k),
  met: methionine(k),
});

/** A line without amino acids, for recipes where they cannot be totalled. */
const plainLine = (name: string, k: FeedKey, kg: number): Line => ({
  name,
  kg,
  cp: protein(k),
  ca: calcium(k),
});

/** What each line brings to 100 kg of mix, and the totals (percent of the mix). */
export function totals(lines: Line[]) {
  const kg = lines.reduce((s, l) => s + l.kg, 0);
  const sum = (pick: (l: Line) => number) => lines.reduce((s, l) => s + l.kg * pick(l), 0) / kg;
  return {
    kg,
    protein: sum((l) => l.cp),
    calcium: sum((l) => l.ca),
    lysine: sum((l) => l.lys ?? 0),
    methionine: sum((l) => l.met ?? 0),
  };
}

/** Recipe with oilseed meals, kg per 100 kg. The premix line counts as zero protein and calcium. */
export const mealRecipe = (): Line[] => [
  feedLine("Porumb boabe, măcinat", "porumb", 41),
  feedLine("Grâu boabe, măcinat", "grau", 20),
  feedLine("Șrot de soia", "srotSoia", 21),
  feedLine("Șrot de floarea-soarelui", "srotFloare", 7),
  { name: "Carbonat de calciu furajer", kg: 10, cp: 0, ca: CARBONATE_CA, lys: 0, met: 0 },
  { name: "Premix vitamino-mineral și sare", kg: 1, cp: 0, ca: 0, lys: 0, met: 0 },
];

/** Cereal base of the concentrate recipe: two parts maize, one part wheat. */
export const cerealBase = () => ({
  cp: (2 * protein("porumb") + protein("grau")) / 3,
  ca: (2 * calcium("porumb") + calcium("grau")) / 3,
});

/**
 * Concentrate recipe: kg of concentrate, cereal base and calcium carbonate per 100 kg that
 * hit both targets. Two linear equations (protein, calcium) after replacing the cereal share
 * with 100 − concentrate − carbonate. Null when a share comes out negative.
 */
export function concentrateRecipe(
  concCp: number,
  concCa: number,
  target = { protein: TARGET.protein, calcium: TARGET.calcium },
) {
  const g = cerealBase();
  // c·(concCp − g.cp) − k·g.cp = 100·(Tp − g.cp)
  // c·(concCa − g.ca) + k·(CARBONATE_CA − g.ca) = 100·(Tca − g.ca)
  const a11 = concCp - g.cp;
  const a12 = -g.cp;
  const a21 = concCa - g.ca;
  const a22 = CARBONATE_CA - g.ca;
  const b1 = 100 * (target.protein - g.cp);
  const b2 = 100 * (target.calcium - g.ca);
  const det = a11 * a22 - a12 * a21;
  if (det === 0) return null;
  const concentrate = (b1 * a22 - a12 * b2) / det;
  const carbonate = (a11 * b2 - a21 * b1) / det;
  const cereals = 100 - concentrate - carbonate;
  if (concentrate < 0 || carbonate < 0 || cereals < 0) return null;
  return { concentrate, carbonate, cereals };
}

/** Assumed label of the concentrate in the worked example (not a specific product). */
const CONC = { cp: 30, ca: 4 };

/** The concentrate recipe as weighed: whole kilograms, two parts maize to one part wheat. */
export function concentrateLines(): Line[] {
  const r = concentrateRecipe(CONC.cp, CONC.ca)!;
  const conc = Math.ceil(r.concentrate);
  const carb = Math.ceil(r.carbonate);
  const cereals = 100 - conc - carb;
  const wheat = Math.round(cereals / 3);
  return [
    plainLine("Porumb boabe, măcinat", "porumb", cereals - wheat),
    plainLine("Grâu boabe, măcinat", "grau", wheat),
    {
      name: `Concentrat proteic (${CONC.cp} % proteină, ${CONC.ca} % calciu pe etichetă)`,
      kg: conc,
      cp: CONC.cp,
      ca: CONC.ca,
    },
    { name: "Carbonat de calciu furajer", kg: carb, cp: 0, ca: CARBONATE_CA },
  ];
}

const f = (n: number, d = 2) => n.toFixed(d).replace(".", ",");

const recipeRows = (lines: Line[]) => {
  const t = totals(lines);
  return [
    ...lines.map((l) => [
      l.name,
      `${l.kg} kg`,
      `${f(l.cp)} %`,
      f((l.kg * l.cp) / 100),
      `${f(l.ca, l.ca < 1 ? 3 : 1)} %`,
      f((l.kg * l.ca) / 100, 3),
    ]),
    ["Total", `${t.kg} kg`, "", `${f(t.protein)} %`, "", `${f(t.calcium)} %`],
  ];
};

export default function page(): GuideBody {
  const meal = mealRecipe();
  const mt = totals(meal);
  const conc = concentrateLines();
  const ct = totals(conc);
  const cereal = totals([
    feedLine("Porumb", "porumb", 60),
    feedLine("Grâu", "grau", 30),
    feedLine("Tărâțe", "tarate", 10),
  ]);
  const day = (pct: number, intake = TARGET.intake) => (pct * intake) / 100;
  const brown = NEEDS.brown;
  const white = NEEDS.white;
  const variants = [0, 4, 8].map((ca) => ({ ca, r: concentrateRecipe(CONC.cp, ca)! }));

  const feedNames: [string, FeedKey][] = [
    ["Porumb boabe", "porumb"],
    ["Grâu boabe", "grau"],
    ["Tărâțe de grâu", "tarate"],
    ["Șrot de soia (tip 44–46)", "srotSoia"],
    ["Șrot de floarea-soarelui (nedecorticat)", "srotFloare"],
  ];

  return {
    intro: `După tabelul de cerințe citat mai jos, o găină cu ouă maro care mănâncă ${TARGET.intake} g pe zi are nevoie de un furaj cu ${f(TARGET.protein, 1)} % proteină și ${f(TARGET.calcium)} % calciu. Rețeta cu șroturi de mai jos iese la ${f(mt.protein)} % proteină și ${f(mt.calcium)} % calciu, cu fiecare rând calculat; un amestec doar din cereale rămâne la ${f(cereal.protein, 1)} % și ${f(cereal.calcium)} %.`,
    sections: [
      {
        h: "Ținta: câtă proteină și cât calciu trebuie să aibă furajul",
        p: `Procentul necesar depinde de cât mănâncă găina. Tabelul de cerințe din Merck Veterinary Manual, adaptat după NRC (Nutrient Requirements of Poultry, 1994), dă aceeași nevoie zilnică la orice consum: la găinile cu ouă maro, ${f(day(brown.protein[0], 100), 0)} g de proteină și ${f(day(brown.calcium[0], 100), 1)} g de calciu pe zi; la cele cu ouă albe, ${f(day(white.protein[0], 100), 0)} g de proteină și ${f(day(white.calcium[0], 100), 1)} g de calciu. O găină care mănâncă mai puțin are nevoie de un furaj mai concentrat.`,
        more: [
          `Rețetele de aici țintesc linia pentru ouă maro la ${TARGET.intake} g pe zi: ${f(TARGET.protein, 1)} % proteină și ${f(TARGET.calcium)} % calciu. Manualul precizează că valorile NRC sunt cele mai recente publicate și că trebuie citite ca nevoi minime. Tabelul are doar două linii, ouă albe și ouă maro; nu dă valori separate pentru rasele grele.`,
        ],
        table: {
          caption: "Cerințe pentru găini ouătoare, în procente din furaj, după consumul zilnic",
          head: ["Consum pe zi", "100 g", "110 g", "120 g"],
          rows: [
            ["Proteină, ouă maro", ...brown.protein.map((v) => `${f(v, 1)} %`)],
            ["Calciu, ouă maro", ...brown.calcium.map((v) => `${f(v)} %`)],
            ["Lizină, ouă maro", ...brown.lysine.map((v) => `${f(v)} %`)],
            ["Metionină, ouă maro", ...brown.methionine.map((v) => `${f(v)} %`)],
            ["Proteină, ouă albe", ...white.protein.map((v) => `${f(v, 1)} %`)],
            ["Calciu, ouă albe", ...white.calcium.map((v) => `${f(v)} %`)],
          ],
          note: "Sursa: Merck Veterinary Manual, tabelul „Nutrient Requirements of Laying Hens at Different Feed Intakes”, adaptat după NRC 1994.",
        },
      },
      {
        h: "Compoziția ingredientelor folosite în calcul",
        p: "Valorile sunt mediile din fișele Feedipedia, trecute de la substanța uscată la produsul ca atare (înmulțite cu procentul de substanță uscată), exact ca în pagina cu pătratul lui Pearson. Pentru carbonatul de calciu, tabelele INRAE-CIRAD-AFZ dau 387 g de calciu la kilogram, adică 38,7 %.",
        table: {
          caption: "Proteină și calciu în produsul ca atare",
          head: ["Ingredient", "Proteină brută", "Calciu", "Lizină", "Metionină"],
          rows: [
            ...feedNames.map(([name, k]) => [
              name,
              `${f(protein(k))} %`,
              `${f(calcium(k), 3)} %`,
              `${f(lysine(k))} %`,
              `${f(methionine(k))} %`,
            ]),
            ["Carbonat de calciu", "0 %", `${f(CARBONATE_CA, 1)} %`, "0 %", "0 %"],
          ],
          note: "Calculat din fișele Feedipedia (substanță uscată, proteină, calciu, lizină și metionină ca procent din proteină) și din fișa „Calcium carbonate” a tabelelor INRAE-CIRAD-AFZ.",
        },
      },
      {
        h: "De ce un amestec doar din cereale nu ajunge la țintă",
        p: `Proteina unui amestec este media ponderată a ingredientelor, deci nu poate depăși ingredientul cel mai bogat. Porumbul are ${f(protein("porumb"))} %, grâul ${f(protein("grau"))} %, tărâțele ${f(protein("tarate"))} %: oricum le-ai combina, rezultatul stă sub ${f(protein("tarate"))} %, iar ținta este ${f(TARGET.protein, 1)} %.`,
        more: [
          `Un amestec de 60 kg porumb, 30 kg grâu și 10 kg tărâțe are ${f(cereal.protein)} % proteină și ${f(cereal.calcium, 3)} % calciu. La ${TARGET.intake} g pe zi, găina primește ${f(day(cereal.protein), 1)} g de proteină din cele ${f(day(TARGET.protein), 0)} g necesare și ${f(day(cereal.calcium), 2)} g de calciu din ${f(day(TARGET.calcium), 1)} g.`,
          "La calciu diferența nu se poate acoperi cu nicio cereală sau șrot: cel mai bogat ingredient vegetal din tabel are sub 0,4 %. Calciul vine dintr-o sursă minerală, în rețetă sau separat.",
        ],
      },
      {
        h: "Rețeta cu șroturi, rând cu rând",
        p: "Cantitățile sunt în kilograme la 100 kg de amestec. Coloanele „aport” arată câte puncte procentuale aduce fiecare rând: kilogramele înmulțite cu procentul ingredientului și împărțite la 100.",
        more: [
          `Rezultatul: ${f(mt.protein)} % proteină și ${f(mt.calcium)} % calciu. La ${TARGET.intake} g pe zi înseamnă ${f(day(mt.protein), 1)} g de proteină și ${f(day(mt.calcium), 1)} g de calciu; la 120 g pe zi, consumul folosit de calculatorul de furaje al site-ului, ${f(day(mt.protein, 120), 1)} g și ${f(day(mt.calcium, 120), 1)} g. Calciul iese peste ținta de ${f(TARGET.calcium)} %, la nivelul pe care tabelul îl dă pentru un consum de 100 g pe zi (${f(brown.calcium[0])} %); fiecare kilogram de carbonat scos din rețetă și înlocuit cu porumb îl coboară cu aproximativ ${f((CARBONATE_CA - calcium("porumb")) / 100)} puncte.`,
          "Rândul de premix și sare este socotit cu zero proteină și zero calciu, pentru că doza și compoziția lui sunt cele de pe eticheta produsului cumpărat. Un procent este doar locul rezervat în rețetă; dacă eticheta premixului cere altă doză, diferența se ia din porumb.",
        ],
        table: {
          caption: "Rețeta cu șroturi, la 100 kg",
          head: ["Ingredient", "Cantitate", "Proteină", "Aport proteină", "Calciu", "Aport calciu"],
          rows: recipeRows(meal),
          note: "Calculat în codul paginii din tabelul de compoziție; totalurile sunt verificate prin test.",
        },
      },
      {
        h: "Rețeta cu concentrat proteic",
        p: `Concentratul proteic ține locul șroturilor, iar compoziția lui se citește de pe sac, pentru că diferă de la un produs la altul. Calculul de mai jos pleacă de la o etichetă presupusă, nu de la un produs anume: ${CONC.cp} % proteină brută și ${CONC.ca} % calciu. Cerealele sunt două părți porumb la o parte grâu.`,
        more: [
          `Cu aceste valori rezultă ${f(ct.protein)} % proteină și ${f(ct.calcium)} % calciu. Pentru concentratul tău, înlocuiești în tabel proteina și calciul cu cele de pe sac și refaci înmulțirile.`,
          `Cât carbonat de calciu mai trebuie depinde de calciul concentratului. Pentru ținta de ${f(TARGET.protein, 1)} % proteină și ${f(TARGET.calcium)} % calciu, cu un concentrat de ${CONC.cp} % proteină: ${variants.map((v) => `la ${v.ca} % calciu pe etichetă, ${f(v.r.concentrate, 1)} kg concentrat și ${f(v.r.carbonate, 1)} kg carbonat`).join("; ")}.`,
          "Dacă sacul concentratului indică o cotă de includere pentru ouătoare, aceea se respectă: Regulamentul (CE) nr. 767/2009 cere la articolul 17 ca eticheta unui furaj complementar să aibă instrucțiuni de folosire. În acest caz calculul de aici servește doar ca verificare a proteinei și a calciului.",
        ],
        table: {
          caption: "Rețeta cu concentrat, la 100 kg (etichetă presupusă)",
          head: ["Ingredient", "Cantitate", "Proteină", "Aport proteină", "Calciu", "Aport calciu"],
          rows: recipeRows(conc),
          note: "Cantitățile sunt rotunjite la kilograme întregi din soluția exactă a celor două ecuații (proteină și calciu).",
        },
      },
      {
        h: "Limitele metodei: aminoacizi, fosfor, vitamine",
        p: `Proteina brută și calciul sunt doar două dintre cerințe. Pentru rețeta cu șroturi se pot calcula și doi aminoacizi din fișele Feedipedia: lizina iese la ${f(mt.lysine)} %, peste cerința de ${f(TARGET.lysine)} %, dar metionina iese la ${f(mt.methionine)} %, sub cerința de ${f(TARGET.methionine)} %. O rețetă corectă la proteină poate fi deci deficitară la un aminoacid.`,
        list: [
          "Metionina care lipsește se acoperă dintr-un premix care o conține sau prin înlocuirea rețetei cu un furaj complet; calculul de aici nu o rezolvă.",
          "Fosforul disponibil, sodiul și vitaminele nu sunt calculate. Manualul le dă cerințe separate, iar în rețetă ele depind de premix și de sare.",
          "Compozițiile sunt medii. Proteina porumbului european variază în fișa Feedipedia între 7,2 și 12,4 % din substanța uscată; o analiză a lotului tău, dacă există, bate tabelul.",
          "La rețeta cu concentrat, aminoacizii nu pot fi calculați fără valorile de pe eticheta concentratului.",
          "Cerințele sunt pentru găini în ouat. Pentru pui și tineret manualul are tabele separate, iar rețeta de aici nu li se potrivește.",
        ],
        more: [
          "Furajul complet cumpărat la sac are aceste valori declarate pe etichetă (proteină, calciu, fosfor, sodiu, lizină, metionină), ceea ce face comparația cu o rețetă de casă simplă: pui cifrele alături.",
        ],
      },
    ],
    faqs: [
      {
        q: "Câtă proteină trebuie să aibă furajul pentru găini ouătoare?",
        a: `Depinde de consum. După tabelul Merck Veterinary Manual (adaptat după NRC 1994), o găină cu ouă maro are nevoie de circa ${f(day(brown.protein[0], 100), 0)} g de proteină pe zi: ${f(brown.protein[0], 1)} % la 100 g de furaj, ${f(brown.protein[1], 1)} % la 110 g, ${f(brown.protein[2], 1)} % la 120 g. Pentru găinile cu ouă albe valorile sunt ${f(white.protein[0], 1)} %, ${f(white.protein[1], 1)} % și ${f(white.protein[2], 1)} %.`,
      },
      {
        q: "Cât carbonat de calciu se pune la 100 kg de furaj pentru ouătoare?",
        a: `În rețeta cu șroturi de aici, 10 kg la 100 kg, ceea ce duce amestecul la ${f(mt.calcium)} % calciu. Din carbonat vin ${f((10 * CARBONATE_CA) / 100, 2)} puncte procentuale, restul din celelalte ingrediente. Dacă folosești un concentrat care are deja calciu, cantitatea scade; vezi calculul din secțiunea despre concentrat.`,
      },
      {
        q: "Pot face furaj de ouătoare doar din porumb, grâu și tărâțe?",
        a: `Nu ajunge la țintă. Un amestec 60/30/10 are ${f(cereal.protein)} % proteină și ${f(cereal.calcium, 3)} % calciu, față de ${f(TARGET.protein, 1)} % și ${f(TARGET.calcium)} %. Trebuie o sursă de proteină (șrot sau concentrat) și una de calciu.`,
      },
      {
        q: "Rețeta de casă înlocuiește furajul complet de ouătoare?",
        a: `La proteină și calciu ajunge la cifrele din tabelul de cerințe, dacă ingredientele tale sunt aproape de medii. La metionină rețeta cu șroturi rămâne sub cerință (${f(mt.methionine)} % față de ${f(TARGET.methionine)} %), iar vitaminele, sodiul și fosforul disponibil depind în întregime de premixul adăugat.`,
      },
    ],
    sources: [
      {
        label:
          "Merck Veterinary Manual – Nutritional Requirements of Poultry, tabelul „Nutrient Requirements of Laying Hens at Different Feed Intakes”",
        href: "https://www.merckvetmanual.com/poultry/nutrition-and-management-poultry/nutritional-requirements-of-poultry",
        note: "adaptat după NRC, Nutrient Requirements of Poultry, 1994",
      },
      {
        label: "Feedipedia – Maize grain (tabelul „Maize grain, Europe”)",
        href: "https://www.feedipedia.org/node/556",
      },
      { label: "Feedipedia – Wheat grain", href: "https://www.feedipedia.org/node/223" },
      { label: "Feedipedia – Wheat bran", href: "https://www.feedipedia.org/node/726" },
      {
        label: "Feedipedia – Soybean meal (tabelul „low protein, type 44-46 and similar”)",
        href: "https://www.feedipedia.org/node/674",
      },
      {
        label: "Feedipedia – Sunflower meal (tabelul „solvent-extracted, non-dehulled”)",
        href: "https://www.feedipedia.org/node/732",
      },
      {
        label: "Tabelele INRAE-CIRAD-AFZ – Calcium carbonate",
        href: "https://www.feedtables.com/content/calcium-carbonate",
        note: "calciu 387 g/kg",
      },
      {
        label: "Regulamentul (CE) nr. 767/2009, articolul 17 și anexa VI capitolul II",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02009R0767-20181226",
        note: "versiunea consolidată din 26.12.2018: instrucțiunile de folosire și constituenții analitici declarați pe etichetă",
      },
      {
        label: "Consumul de 120 g pe zi",
        note: "constanta calculatorului de furaje al site-ului pentru o găină ouătoare",
      },
      {
        label: "Calcul propriu",
        note: "mediile ponderate și sistemul de două ecuații din codul paginii, verificate prin test",
      },
    ],
    related: [
      { to: "/calculator-reteta-furaj", label: "Calculator rețetă furaj: pătratul lui Pearson" },
      { to: "/hranire-gaini-ouatoare", label: "Hrănirea găinilor ouătoare" },
      { to: "/furaj-combinat", label: "Furaj combinat la sac de 30 kg" },
      { to: "/furaje-gaini", label: "Furaje pentru găini" },
      { to: "/eticheta-furaj-cum-o-citesti", label: "Cum citești eticheta unui sac de furaj" },
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
