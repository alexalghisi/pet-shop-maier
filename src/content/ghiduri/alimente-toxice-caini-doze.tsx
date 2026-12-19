import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Alimente toxice pentru câini: doze pe kilogram",
  description:
    "Câte grame de ciocolată, xilitol, ceapă sau nuci macadamia înseamnă risc pentru un câine de 5, 10, 20 sau 40 kg, calculat din pragurile MSD Veterinary Manual.",
  label: "Alimente toxice pentru câini: doze pe kilogram",
  blurb:
    "Grame de ciocolată, xilitol, ceapă și macadamia la care apar semne, pe greutatea câinelui.",
  cluster: "caini",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/hrana-caini", "/cum-alegi-hrana-caini"],
};

/**
 * Methylxanthines (theobromine + caffeine), mg per gram of product.
 * MSD Veterinary Manual, "Chocolate Toxicosis in Animals", table "Methylxanthine Content of
 * Various Types of Chocolate". For dark chocolate the table gives 5.3–5.6 mg/g; the upper
 * end is used, so the computed quantity is the smaller (more cautious) one.
 */
export const MG_PER_G = {
  milk: 2.3,
  dark: 5.6,
  unsweetened: 15.5,
  cocoaPowder: 28.5,
  white: 0.04,
} as const;

/** MSD: a bar labelled with a cocoa percentage holds about 15.5 mg/g × that percentage. */
export const barMgPerG = (cocoaPercent: number) => (MG_PER_G.unsweetened * cocoaPercent) / 100;

/** Dose thresholds for dogs, mg of methylxanthines per kg of body weight (same MSD topic). */
export const DOSE = { mild: 20, cardiac: 40, seizures: 60 } as const;

/** Other thresholds read from MSD, per kg of body weight. */
export const XYLITOL_HYPOGLYCEMIA_MG_KG = 100;
export const XYLITOL_LIVER_MG_KG = 500;
export const ONION_RAW_G_KG: [number, number] = [15, 30];
export const MACADAMIA_G_KG = 2.4;
/** MSD: milk chocolate, potentially lethal at about 62 g per kg. */
export const MILK_CHOCOLATE_LETHAL_G_KG = 62;
/** MSD: more than one grape or raisin per 4.5 kg of body weight may already pose a risk. */
export const GRAPE_KG_PER_BERRY = 4.5;

export const WEIGHTS = [5, 10, 20, 40] as const;

/** Smallest whole number of grapes that is more than one per 4.5 kg of body weight. */
export const grapesOverGuide = (kg: number) => Math.floor(kg / GRAPE_KG_PER_BERRY) + 1;

/** Grams of a product that deliver `mgPerKg` to a dog of `kg`, at `mgPerG` in the product. */
export const gramsForDose = (kg: number, mgPerKg: number, mgPerG: number) =>
  (kg * mgPerKg) / mgPerG;

/** Grams of a substance at a threshold given directly in g (or mg) per kg of body weight. */
export const perBodyWeight = (kg: number, perKg: number) => kg * perKg;

/** Whole grams, rounded down: the table must never show more than the threshold allows. */
const g = (n: number) => `${Math.floor(n)} g`;
const dec = (n: number, d = 1) => n.toFixed(d).replace(".", ",");

const chocolateRows = (mgPerKg: number): string[][] =>
  (
    [
      ["Ciocolată cu lapte", MG_PER_G.milk],
      ["Ciocolată neagră obișnuită", MG_PER_G.dark],
      ["Tabletă cu 70% cacao", barMgPerG(70)],
      ["Ciocolată de menaj neîndulcită", MG_PER_G.unsweetened],
      ["Cacao pudră", MG_PER_G.cocoaPowder],
    ] as const
  ).map(([name, mgPerG]) => [
    name,
    `${dec(mgPerG)} mg/g`,
    ...WEIGHTS.map((kg) => g(gramsForDose(kg, mgPerKg, mgPerG))),
  ]);

const chocolateHead = ["Produs", "Metilxantine", ...WEIGHTS.map((kg) => `Câine de ${kg} kg`)];

export default function page(): GuideBody {
  const milk10 = Math.floor(gramsForDose(10, DOSE.mild, MG_PER_G.milk));
  const dark10 = Math.floor(gramsForDose(10, DOSE.mild, MG_PER_G.dark));
  const cocoa10 = Math.floor(gramsForDose(10, DOSE.mild, MG_PER_G.cocoaPowder));
  const whiteMild10 = Math.floor(gramsForDose(10, DOSE.mild, MG_PER_G.white) / 1000);

  return {
    intro: `La un câine de 10 kg, primele semne de intoxicație pot apărea după aproximativ ${milk10} g de ciocolată cu lapte, ${dark10} g de ciocolată neagră sau ${cocoa10} g de cacao pudră. Cifrele de mai jos sunt calculate din pragurile publicate de MSD Veterinary Manual și arată de la ce cantitate suni la veterinar, nu ce cantitate este „permisă”.`,
    sections: [
      {
        h: "Ciocolata: de la câte grame apar primele semne",
        p: "Ciocolata este toxică prin teobromină și cofeină, numite împreună metilxantine. MSD Veterinary Manual arată că semne ușoare (vărsături, diaree, sete mare) pot apărea la câini de la 20 mg de metilxantine pe kilogram de greutate corporală. Cantitatea de ciocolată care duce acolo depinde de tip: cu cât are mai multă cacao, cu atât ajunge mai puțină.",
        more: [
          `Calculul este o împărțire: greutatea câinelui × 20 mg, împărțit la conținutul produsului în mg pe gram. Pentru 10 kg și ciocolată cu lapte: 10 × 20 = 200 mg, iar 200 : 2,3 = ${milk10} g, adică mai puțin de o tabletă de 100 g.`,
          `Pentru tabletele pe care scrie procentul de cacao, același manual dă regula 15,5 mg/g înmulțit cu procentul: o tabletă cu 70% cacao are în jur de ${dec(barMgPerG(70))} mg/g. Ciocolata albă are doar 0,04 mg/g, deci metilxantinele nu sunt problema ei (ar fi nevoie de aproximativ ${whiteMild10} kg pentru pragul de 20 mg/kg la un câine de 10 kg); rămâne grăsimea, despre care sursa spune că poate declanșa pancreatită la animalele predispuse.`,
        ],
        table: {
          caption: "Cantitatea de la care pot apărea semne ușoare (20 mg/kg)",
          head: chocolateHead,
          rows: chocolateRows(DOSE.mild),
          note: "Calculat: greutate × 20 mg/kg ÷ conținutul în mg/g din tabelul MSD Veterinary Manual; rotunjit în jos la gram. Conținutul real variază de la un producător la altul.",
        },
      },
      {
        h: "Praguri pentru inimă și convulsii",
        p: "Aceeași sursă dă două praguri mai sus: efecte asupra inimii la 40–50 mg/kg și convulsii de la 60 mg/kg. Tabelele următoare repetă calculul pentru 40 și 60 mg/kg.",
        more: [
          `Pentru ciocolata cu lapte, manualul indică și o cantitate potențial letală: aproximativ ${MILK_CHOCOLATE_LETHAL_G_KG} g pe kilogram de greutate corporală, adică în jur de ${perBodyWeight(10, MILK_CHOCOLATE_LETHAL_G_KG)} g la un câine de 10 kg. Tot acolo se precizează că sensibilitatea diferă mult de la un câine la altul și că semne grave pot apărea la doze mult mai mici decât cele letale, așa că pragurile sunt orientative.`,
          "Semnele apar de obicei la 6–12 ore după ce câinele a mâncat ciocolata: întâi sete, vărsături, diaree, balonare și neliniște, apoi agitație, urinări dese, mers nesigur, tremurături și convulsii. Teobromina se elimină încet (timp de înjumătățire de 17,5 ore la câine), iar în cazurile grave semnele pot dura până la 72 de ore.",
        ],
        table: {
          caption: "Efecte asupra inimii (de la 40 mg/kg)",
          head: chocolateHead,
          rows: chocolateRows(DOSE.cardiac),
          note: "Calculat la fel ca tabelul anterior, cu 40 mg/kg.",
        },
      },
      {
        h: "Cantitatea de la care pot apărea convulsii",
        p: "La 60 mg/kg calculul dă de trei ori cantitățile din primul tabel. Un câine mic ajunge aici cu foarte puțină cacao sau ciocolată de menaj.",
        table: {
          caption: "Convulsii (de la 60 mg/kg)",
          head: chocolateHead,
          rows: chocolateRows(DOSE.seizures),
          note: "Calculat la fel, cu 60 mg/kg. Dacă nu știi tipul ciocolatei, citește rândul cu ciocolata cea mai concentrată pe care o aveai în casă.",
        },
      },
      {
        h: "Xilitol, ceapă, usturoi și nuci macadamia",
        p: "Pentru aceste alimente MSD Veterinary Manual dă praguri direct pe kilogram de greutate corporală, așa că tabelul este o simplă înmulțire.",
        list: [
          `Xilitol (îndulcitor din gume, bomboane și unele creme de arahide „fără zahăr”, dar și din paste de dinți sau siropuri): dozele de peste aproximativ ${XYLITOL_HYPOGLYCEMIA_MG_KG} mg/kg au fost asociate cu hipoglicemie, iar peste ${XYLITOL_LIVER_MG_KG} mg/kg unii câini fac insuficiență hepatică gravă. Semnele de hipoglicemie pot apărea în 30 de minute sau pot întârzia 12–18 ore, dacă produsul eliberează xilitolul lent.`,
          `Ceapă: la câini au apărut semne după ${ONION_RAW_G_KG[0]}–${ONION_RAW_G_KG[1]} g de ceapă crudă pe kilogram. Contează și ceapa gătită, deshidratată sau praf; formele concentrate (fulgi, praf, supe la plic) sunt cele mai des implicate. Usturoiul este de 3–5 ori mai toxic decât ceapa. Efectul este distrugerea globulelor roșii, iar semnele (slăbiciune, gingii palide, urină închisă la culoare) apar abia după câteva zile.`,
          `Nuci macadamia: câinii au făcut semne de la ${dec(MACADAMIA_G_KG)} g/kg. În cel mult 12 ore apar slăbiciune, vărsături, mers nesigur, tremurături sau temperatură crescută; sursa descrie sindromul ca fiind de obicei ușor, cu revenire în 12–48 de ore.`,
        ],
        table: {
          caption: "Praguri pe greutatea câinelui",
          head: ["Substanță și prag", ...WEIGHTS.map((kg) => `${kg} kg`)],
          rows: [
            [
              `Xilitol, hipoglicemie (${XYLITOL_HYPOGLYCEMIA_MG_KG} mg/kg)`,
              ...WEIGHTS.map(
                (kg) => `${dec(perBodyWeight(kg, XYLITOL_HYPOGLYCEMIA_MG_KG) / 1000)} g`,
              ),
            ],
            [
              `Xilitol, ficat (${XYLITOL_LIVER_MG_KG} mg/kg)`,
              ...WEIGHTS.map((kg) => `${dec(perBodyWeight(kg, XYLITOL_LIVER_MG_KG) / 1000)} g`),
            ],
            [
              `Ceapă crudă (${ONION_RAW_G_KG[0]} g/kg)`,
              ...WEIGHTS.map((kg) => g(perBodyWeight(kg, ONION_RAW_G_KG[0]))),
            ],
            [
              `Nuci macadamia (${dec(MACADAMIA_G_KG)} g/kg)`,
              ...WEIGHTS.map((kg) => g(perBodyWeight(kg, MACADAMIA_G_KG))),
            ],
          ],
          note: "Calculat: greutate × pragul din MSD Veterinary Manual. Cantitatea de xilitol dintr-un produs se citește de pe ambalaj; dacă nu este trecută, tratează situația ca și cum pragul ar fi depășit.",
        },
      },
      {
        h: "Strugurii și stafidele nu au o doză sigură",
        p: "Pentru struguri, stafide și tamarind nu există un prag sub care riscul să fie exclus. MSD Veterinary Manual explică de ce: substanța bănuită, acidul tartric, se găsește în cantități foarte diferite de la un fruct la altul, iar câinii îl elimină greu. Ca orientare, sursa spune că mai mult de o boabă de strugure sau o stafidă la 4,5 kg de greutate corporală poate fi deja un risc pentru rinichi.",
        more: [
          `Socotit pe greutate, la un câine de 5 kg limita este depășită deja de a ${grapesOverGuide(5)}-a boabă, iar la unul de 20 kg de a ${grapesOverGuide(20)}-a. Cei mai mulți câini afectați varsă sau au diaree în 6–12 ore, iar insuficiența renală se instalează în 24–72 de ore. Nu aștepta semnele: sună la veterinar imediat ce știi că a mâncat.`,
        ],
      },
      {
        h: "Ce spui veterinarului la telefon",
        p: "La toate aceste intoxicații, diagnosticul pornește de la istoricul expunerii și de la semnele câinelui, deci informația exactă scurtează drumul. Pregătește-o înainte să suni:",
        list: [
          "greutatea câinelui, cât de exact o știi;",
          "ce a mâncat, cu numele de pe ambalaj; la ciocolată, tipul și procentul de cacao; la produsele „fără zahăr”, dacă apare xilitol în lista de ingrediente;",
          "cât lipsește, în grame, tablete, bucăți sau boabe; dacă nu știi, spune cantitatea maximă posibilă;",
          "când s-a întâmplat, măcar cu aproximație;",
          "ce semne are acum: vărsături, diaree, agitație, tremurături, slăbiciune, mers nesigur;",
          "ce alte boli are și ce tratamente primește.",
        ],
      },
      {
        h: "Ce nu faci acasă",
        p: "Ia ambalajul cu tine la cabinet. Nu încerca acasă să îi provoci voma și nu îi da nimic „ca antidot”: decizia aparține medicului, iar la xilitol sursa precizează că provocarea vomei se face doar sub supraveghere veterinară, pentru că hipoglicemia se poate instala foarte repede.",
        more: [
          "Dacă este noapte sau zi liberă, caută un cabinet veterinar cu program de urgență; pragurile din tabele nu țin loc de consult.",
        ],
      },
    ],
    faqs: [
      {
        q: "Câinele a mâncat o bucățică de ciocolată cu lapte. Este grav?",
        a: `Depinde de greutatea lui și de cantitate. După pragul de 20 mg/kg din MSD Veterinary Manual, semne ușoare pot apărea de la aproximativ ${Math.floor(gramsForDose(5, DOSE.mild, MG_PER_G.milk))} g la un câine de 5 kg și de la ${Math.floor(gramsForDose(20, DOSE.mild, MG_PER_G.milk))} g la unul de 20 kg. Sub aceste cantități semnele sunt mai puțin probabile, dar sensibilitatea diferă de la un câine la altul; dacă apar vărsături sau agitație, sună la veterinar.`,
      },
      {
        q: "De ce este cacaoa mai periculoasă decât ciocolata cu lapte?",
        a: `Are de peste douăsprezece ori mai multe metilxantine: 28,5 mg pe gram, față de 2,3 mg pe gram. La un câine de 10 kg, pragul de 20 mg/kg înseamnă ${cocoa10} g de cacao pudră, dar ${milk10} g de ciocolată cu lapte.`,
      },
      {
        q: "Câte boabe de struguri poate mânca un câine?",
        a: "Nu există o cantitate dovedită ca sigură. MSD Veterinary Manual spune că mai mult de o boabă sau o stafidă la 4,5 kg de greutate corporală poate fi deja un risc pentru rinichi, așa că strugurii și stafidele nu se dau deloc.",
      },
      {
        q: "Ceapa gătită din mâncare este la fel de toxică?",
        a: "Da. Sursa menționează intoxicații după ceapă și usturoi crude, gătite, deshidratate sau sub formă de praf. La câini au apărut semne după 15–30 g de ceapă crudă pe kilogram, iar semnele de anemie apar după câteva zile, nu imediat.",
      },
      {
        q: "Cât xilitol este periculos pentru un câine?",
        a: `Peste aproximativ 100 mg pe kilogram apare riscul de hipoglicemie, adică ${dec(perBodyWeight(5, XYLITOL_HYPOGLYCEMIA_MG_KG) / 1000)} g la un câine de 5 kg și ${dec(perBodyWeight(20, XYLITOL_HYPOGLYCEMIA_MG_KG) / 1000)} g la unul de 20 kg. Peste 500 mg/kg este amenințat și ficatul.`,
      },
    ],
    sources: [
      {
        label:
          "MSD Veterinary Manual, „Chocolate Toxicosis in Animals” (conținutul de metilxantine pe tipuri de ciocolată; pragurile de 20, 40–50 și 60 mg/kg; 62 g/kg pentru ciocolata cu lapte)",
        href: "https://www.msdvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals",
      },
      {
        label: "MSD Veterinary Manual, „Xylitol Toxicosis in Dogs” (100 mg/kg și 500 mg/kg)",
        href: "https://www.msdvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs",
      },
      {
        label:
          "MSD Veterinary Manual, „Garlic and Onion (Allium spp) Toxicosis in Animals” (15–30 g/kg de ceapă crudă la câini)",
        href: "https://www.msdvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals",
      },
      {
        label: "MSD Veterinary Manual, „Macadamia Nut Toxicosis in Dogs” (2,4 g/kg)",
        href: "https://www.msdvetmanual.com/toxicology/food-hazards/macadamia-nut-toxicosis-in-dogs",
      },
      {
        label:
          "MSD Veterinary Manual, „Grape, Raisin, and Tamarind (Vitis spp, Tamarindus spp) Toxicosis in Dogs”",
        href: "https://www.msdvetmanual.com/toxicology/food-hazards/grape-raisin-and-tamarind-vitis-spp-tamarindus-spp-toxicosis-in-dogs",
      },
      {
        label: "Calcul propriu",
        note: "gramele din tabele: greutate × prag ÷ conținut, verificate prin test",
      },
    ],
    related: [
      { to: "/hrana-caini", label: "Hrană pentru câini" },
      { to: "/cum-alegi-hrana-caini", label: "Cum alegi hrana pentru câini" },
      { to: "/calculator-hrana-caini", label: "Calculator hrană câini: grame pe zi" },
      {
        to: "/calorii-carbohidrati-hrana-uscata",
        label: "Calorii și carbohidrați în hrana uscată",
      },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
