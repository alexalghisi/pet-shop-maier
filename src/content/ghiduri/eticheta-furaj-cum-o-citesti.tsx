import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Cum citești eticheta unui sac de furaj",
  description:
    "Ce trebuie să scrie pe eticheta unui sac de furaj după Regulamentul (CE) 767/2009: tipul furajului, constituenții analitici, aditivii, lotul, termenul și toleranțele.",
  label: "Cum citești eticheta unui sac de furaj",
  blurb:
    "Mențiunile obligatorii de pe sac, pe articole din Regulamentul 767/2009, și ce îți spune fiecare.",
  cluster: "depozitare",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/furaje-man", "/furaj-combinat", "/depozitare-furaje"],
};

type Band = { upTo: number; below: number; above: number; relative: boolean };

/**
 * Tolerances from annex IV part A of Regulation (EC) No 767/2009 (consolidated 26.12.2018),
 * for feed for food-producing animals. `relative` bands are percentages of the declared value,
 * the others are absolute percentage points.
 */
export const TOLERANCES: Record<"protein" | "calcium" | "fibre" | "ash", [Band, Band, Band]> = {
  protein: [
    { upTo: 8, below: 1, above: 1, relative: false },
    { upTo: 24, below: 12.5, above: 12.5, relative: true },
    { upTo: Infinity, below: 3, above: 3, relative: false },
  ],
  calcium: [
    { upTo: 1, below: 0.3, above: 0.6, relative: false },
    { upTo: 5, below: 30, above: 60, relative: true },
    { upTo: Infinity, below: 1.5, above: 3, relative: false },
  ],
  fibre: [
    { upTo: 10, below: 1.75, above: 1.75, relative: false },
    { upTo: 20, below: 17.5, above: 17.5, relative: true },
    { upTo: Infinity, below: 3.5, above: 3.5, relative: false },
  ],
  ash: [
    { upTo: 8, below: 2, above: 1, relative: false },
    { upTo: 32, below: 25, above: 12.5, relative: true },
    { upTo: Infinity, below: 8, above: 4, relative: false },
  ],
};

/**
 * Lowest and highest analysed value still within tolerance for a declared percentage.
 * Band edges: "< 8", "8-24", "> 24" in the annex, so the middle band includes both ends.
 */
export function toleranceRange(kind: keyof typeof TOLERANCES, declared: number) {
  const [low, mid, high] = TOLERANCES[kind];
  const band = declared < low.upTo ? low : declared <= mid.upTo ? mid : high;
  const below = band.relative ? (declared * band.below) / 100 : band.below;
  const above = band.relative ? (declared * band.above) / 100 : band.above;
  return { min: declared - below, max: declared + above };
}

const f = (n: number, d = 2) =>
  n
    .toFixed(d)
    .replace(/\.?0+$/, "")
    .replace(".", ",");

const EXAMPLES: [string, keyof typeof TOLERANCES, number][] = [
  ["Proteine brute", "protein", 16],
  ["Proteine brute", "protein", 30],
  ["Fibre brute", "fibre", 5],
  ["Cenușă brută", "ash", 12],
  ["Calciu", "calcium", 0.9],
  ["Calciu", "calcium", 3.5],
];

export default function page(): GuideBody {
  const p16 = toleranceRange("protein", 16);
  const ca35 = toleranceRange("calcium", 3.5);

  return {
    intro:
      "Eticheta unui sac de furaj are o structură fixată de Regulamentul (CE) nr. 767/2009: tipul furajului, cine răspunde de el, lotul, cantitatea, aditivii, compoziția și constituenții analitici. De pe ea afli pentru ce animal este furajul, dacă se dă singur sau în amestec și până când este garantat.",
    sections: [
      {
        h: "Primul lucru de citit: tipul furajului",
        p: "Articolul 15 litera (a) cere ca eticheta să spună ce fel de produs este în sac: materie primă pentru furaje, furaj complet sau furaj complementar. De această mențiune depinde cum îl folosești, iar definițiile sunt la articolul 3 din regulament.",
        list: [
          "Materie primă pentru furaje: un produs vegetal, animal sau mineral dat ca atare ori folosit la prepararea furajelor combinate – de exemplu boabe de cereale, tărâțe, șroturi.",
          "Furaj combinat: un amestec de cel puțin două materii prime, cu sau fără aditivi. Este fie complet, fie complementar.",
          "Furaj complet: prin compoziție, este suficient pentru rația zilnică. Se dă singur.",
          "Furaj complementar: are un conținut ridicat de anumite substanțe și este suficient pentru rația zilnică numai împreună cu alte furaje. Un concentrat făcut să fie amestecat cu cereale intră aici.",
          "Furaj mineral: un furaj complementar cu cel puțin 40 % cenușă brută.",
        ],
        more: [
          "Versiunea consolidată în limba română folosește în unele anexe și formulările „hrană completă pentru animale” și „hrană complementară pentru animale”; înseamnă același lucru. Un furaj complementar dat singur, ca și cum ar fi complet, este greșeala pe care această mențiune o previne.",
        ],
      },
      {
        h: "Mențiunile obligatorii pe orice sac",
        p: "Tot articolul 15 enumeră ce trebuie să apară pe eticheta oricărei materii prime și a oricărui furaj combinat, indiferent de specie.",
        list: [
          "Numele sau denumirea comercială și adresa operatorului care răspunde de etichetare – litera (b).",
          "Numărul de autorizare al acestuia, „în cazul în care este disponibil” – litera (c). Regulamentul trimite la autorizările acordate după Regulamentele (CE) nr. 1774/2002 și nr. 183/2005; nu toți operatorii au un asemenea număr, deci lipsa lui nu este în sine o neregulă.",
          "Numărul de referință al lotului – litera (d). Este legătura cu o anumită șarjă de fabricație și primul lucru cerut la o reclamație.",
          "Cantitatea netă, în unități de masă la produsele solide – litera (e).",
          "Lista aditivilor, sub titlul „Aditivi” – litera (f).",
          "Conținutul de apă, atunci când depășește pragul din anexa I punctul 6: 14 % la furajele obișnuite, 5 % sau 10 % la furajele minerale, 7 % la înlocuitorii de lapte – litera (g).",
        ],
        more: [
          "Articolul 14 cere ca aceste mențiuni să fie vizibile, lizibile, de neșters și scrise cel puțin în limba oficială a țării în care se vinde produsul. Articolul 12 pune răspunderea pentru prezența și exactitatea lor pe operatorul care introduce furajul pe piață pentru prima dată sau sub al cărui nume se vinde.",
        ],
      },
      {
        h: "Ce are în plus eticheta unui furaj combinat",
        p: "Pentru furajele combinate, articolul 17 adaugă informațiile de care ai nevoie ca să le folosești corect.",
        list: [
          "Specia sau categoria de animale pentru care este făcut – alineatul (1) litera (a).",
          "Instrucțiunile de folosire – litera (b). La un furaj complementar cu aditivi peste nivelurile admise în furajele complete, anexa II punctul 4 cere și cantitatea maximă: în grame sau kilograme pe animal pe zi, ca procent din rația zilnică ori raportat la kilogramul de furaj complet.",
          "Producătorul, dacă nu este același cu cel care răspunde de etichetare – litera (c).",
          "Durata minimă de valabilitate – litera (d).",
          "Lista materiilor prime, sub titlul „Compoziție”, în ordinea descrescătoare a greutății – litera (e).",
          "Constituenții analitici din anexa VI – litera (f).",
        ],
        more: [
          "Lista de la „Compoziție” este ordonată, dar nu trebuie să aibă procente. Procentul este obligatoriu doar pentru un ingredient scos în evidență pe ambalaj prin cuvinte sau imagini – articolul 17 alineatul (2) litera (a). Pentru furajele animalelor de fermă, dacă procentele nu sunt pe etichetă, cumpărătorul are dreptul să ceară compoziția cantitativă, pe care operatorul o dă cu o aproximație de plus sau minus 15 % – litera (b) a aceluiași alineat.",
        ],
      },
      {
        h: "Constituenții analitici: ce trebuie declarat",
        p: "Rubrica „Constituenți analitici” este partea cu cifre a etichetei. Anexa VI capitolul II stabilește ce se declară pentru furajele animalelor de la care se obțin alimente, în funcție de tipul furajului.",
        table: {
          caption:
            "Constituenți analitici obligatorii pentru furajele combinate ale animalelor de fermă",
          head: [
            "Tipul furajului",
            "Toate speciile",
            "În plus, la porcine și păsări",
            "În plus, la rumegătoare",
          ],
          rows: [
            [
              "Furaj complet",
              "proteine brute, fibre brute, grăsimi brute, cenușă brută, calciu, sodiu, fosfor",
              "lizină, metionină",
              "–",
            ],
            [
              "Furaj complementar mineral",
              "calciu, sodiu, fosfor",
              "lizină, metionină",
              "magneziu",
            ],
            [
              "Alt furaj complementar",
              "proteine brute, fibre brute, grăsimi brute, cenușă brută, sodiu; calciu dacă este cel puțin 5 %; fosfor dacă este cel puțin 2 %",
              "lizină, metionină",
              "magneziu dacă este cel puțin 0,5 %",
            ],
          ],
          note: "Regulamentul (CE) nr. 767/2009, anexa VI capitolul II punctul 1, versiunea consolidată din 26.12.2018.",
        },
        more: [
          "Valorile se referă la greutatea furajului așa cum este în sac, nu la substanța uscată, dacă eticheta nu spune altfel (anexa II punctul 1). De aceea se pot compara direct două furaje de același tip, dar nu un furaj uscat cu unul umed.",
          "La materiile prime vândute ca atare, declarațiile obligatorii sunt mai puține și depind de categorie (anexa V). La produsele și subprodusele din cereale, cum sunt tărâțele, se declară celuloza brută, iar amidonul, proteina și grăsimile doar peste un prag: 20 %, 10 % și respectiv 5 %. La boabele de cereale întregi, anexa nu cere nicio declarație.",
        ],
      },
      {
        h: "Cât de exacte sunt cifrele: toleranțele",
        p: "Cifra de pe etichetă este o valoare declarată, iar la un control oficial analiza poate ieși puțin diferită fără ca eticheta să fie considerată greșită. Marjele sunt în anexa IV partea A și acoperă atât abaterile de fabricație, cât și pe cele de analiză.",
        more: [
          `La proteina brută declarată între 8 și 24 %, toleranța este 12,5 % din valoarea declarată, în ambele sensuri. Un furaj cu 16 % pe etichetă poate avea la analiză între ${f(p16.min)} și ${f(p16.max)} %. La calciu, marja este mai largă: pentru 3,5 % declarat, între ${f(ca35.min)} și ${f(ca35.max)} %.`,
          "Urmarea practică: două furaje care diferă pe etichetă cu jumătate de punct de proteină nu pot fi deosebite, în realitate, pe baza acestei cifre.",
        ],
        table: {
          caption: "Intervalul admis la control pentru câteva valori declarate",
          head: ["Constituent", "Declarat pe etichetă", "Minim admis", "Maxim admis"],
          rows: EXAMPLES.map(([name, kind, declared]) => {
            const r = toleranceRange(kind, declared);
            return [name, `${f(declared)} %`, `${f(r.min)} %`, `${f(r.max)} %`];
          }),
          note: "Calculat din toleranțele anexei IV partea A pentru furajele animalelor de la care se obțin alimente.",
        },
      },
      {
        h: "Aditivii: ce apare și ce poți cere",
        p: "Nu toți aditivii trebuie trecuți pe etichetă. Anexa VI capitolul I cere, cu denumire, număr de identificare, cantitate adăugată și grupă funcțională, pe cei pentru care există un conținut maxim la cel puțin o categorie de animale de fermă, pe aditivii zootehnici, pe coccidiostatice și histomonostatice și pe cei adăugați peste conținutul maxim recomandat în actul lor de autorizare.",
        more: [
          "Vitaminele pot fi declarate fie la „Aditivi”, cu cantitatea adăugată, fie la „Constituenți analitici”, cu cantitatea totală garantată pe toată durata de valabilitate (punctul 2 din același capitol). Pentru aditivii care nu sunt pe etichetă, operatorul este obligat să comunice cumpărătorului, la cerere, denumirea, numărul de identificare și grupa funcțională (punctul 5); excepție fac compușii aromatizanți.",
          "Dacă pe sac este scos în evidență un aditiv, de exemplu printr-o mențiune mare pe față, acel aditiv trebuie să apară și în listă cu cantitatea lui (punctul 4).",
        ],
      },
      {
        h: "Termenul de valabilitate și lotul",
        p: "Articolul 17 alineatul (1) litera (d) prevede două formulări. „A se folosi înainte de”, urmată de zi, se pune pe furajele foarte perisabile. „A se folosi de preferință înainte de”, urmată de lună, se pune pe celelalte. Dacă eticheta are data fabricației, termenul poate fi dat și ca număr de zile sau luni de la acea dată.",
        more: [
          "Datele scrise cu cifre urmează ordinea zi, lună, an (anexa II punctul 2). Durata minimă de valabilitate este definită la articolul 3 ca perioada în care, în condiții corespunzătoare de păstrare, operatorul garantează proprietățile declarate: un sac ținut în umezeală nu mai este acoperit de data de pe etichetă.",
          "Lotul și eticheta merită păstrate până se termină sacul. Fără ele, o reclamație nu poate fi legată de o șarjă anume.",
        ],
      },
      {
        h: "Furajul vândut vrac sau din sac desfăcut",
        p: "Regula generală de la articolul 23 este că furajele se vând în ambalaje sigilate, al căror sigiliu se strică la deschidere. Sunt câteva excepții care privesc direct cumpărătorul mic.",
        list: [
          "Materiile prime pentru furaje – boabe, tărâțe, șroturi – pot fi vândute vrac.",
          "Furajele combinate pot fi vândute din sac desfăcut către utilizatorul final în cantități de cel mult 50 kg, dacă sunt luate direct dintr-un ambalaj sigilat.",
          "Pentru cantități de cel mult 20 kg vândute vrac utilizatorului final, mențiunile de etichetare pot fi aduse la cunoștință printr-o notă la punctul de vânzare (articolul 21 alineatul 6); tipul furajului și, la furajele combinate, specia și instrucțiunile se dau cel târziu odată cu factura.",
          "Furajul vândut vrac sau în ambalaj nesigilat este însoțit de un document cu toate mențiunile obligatorii (articolul 11 alineatul 2).",
        ],
        more: [
          "Când cumperi din sac desfăcut, poți cere să vezi eticheta sacului din care se cântărește: informațiile de pe ea ți se cuvin și ție.",
        ],
      },
      {
        h: "Ce nu are voie să promită eticheta",
        p: "Articolul 11 interzice etichetarea care induce în eroare asupra compoziției, proprietăților sau speciei pentru care este furajul, inclusiv sugerarea unei calități speciale pe care o au toate furajele asemănătoare. Articolul 13 alineatul (3) interzice afirmația că furajul previne, tratează sau vindecă o boală; excepție fac coccidiostaticele și histomonostaticele autorizate.",
        more: [
          "Mențiunile despre prezența sau absența unei substanțe ori despre o funcție anume sunt permise doar dacă sunt obiective și verificabile, iar operatorul poate prezenta autorității o justificare științifică (articolul 13 alineatul 1). Același alineat dă cumpărătorului dreptul de a semnala autorității competente îndoielile sale privind o asemenea mențiune.",
        ],
      },
    ],
    faqs: [
      {
        q: "Care este diferența dintre furaj complet și furaj complementar?",
        a: "Furajul complet este, prin compoziție, suficient pentru rația zilnică și se dă singur. Furajul complementar are un conținut ridicat de anumite substanțe și acoperă rația numai în combinație cu alte furaje, în doza din instrucțiunile de pe etichetă. Definițiile sunt la articolul 3 din Regulamentul (CE) nr. 767/2009.",
      },
      {
        q: "Furajul meu are 16 % proteină pe etichetă. Poate avea mai puțin în realitate?",
        a: `Da, în limita toleranței din anexa IV: la o valoare declarată între 8 și 24 %, abaterea admisă la control este 12,5 % din valoarea declarată, deci între ${f(p16.min)} și ${f(p16.max)} % pentru 16 % declarat.`,
      },
      {
        q: "Este obligatoriu ca eticheta să arate procentul fiecărui ingredient?",
        a: "Nu. Ingredientele se trec în ordinea descrescătoare a greutății, iar procentul este obligatoriu doar pentru un ingredient scos în evidență pe ambalaj. La furajele pentru animale de fermă, cumpărătorul poate cere compoziția cantitativă, care se comunică cu o aproximație de plus sau minus 15 %.",
      },
      {
        q: "Ce înseamnă „furaj mineral” pe un sac?",
        a: "Un furaj complementar care conține cel puțin 40 % cenușă brută, iar cenușa brută este partea anorganică a furajului (anexa II punctul 5 admite, la hrana animalelor de companie, chiar denumirea „materie anorganică”). Pe eticheta lui sunt obligatorii calciul, sodiul și fosforul, iar la cele pentru porci și păsări și lizina și metionina.",
      },
      {
        q: "Pe sacul de tărâțe sau de porumb de ce sunt mai puține informații?",
        a: "Pentru că sunt materii prime, nu furaje combinate. Li se aplică articolele 15 și 16 și declarațiile din anexa V, care sunt mai puține: la tărâțe, celuloza brută și, peste anumite praguri, amidonul, proteina și grăsimile; la boabele de cereale, niciuna.",
      },
    ],
    sources: [
      {
        label:
          "Regulamentul (CE) nr. 767/2009 privind introducerea pe piață și utilizarea furajelor: articolele 3, 11–17, 21 și 23, anexele I, II, IV, V și VI",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:02009R0767-20181226",
        note: "versiunea consolidată din 26.12.2018, textul în limba română",
      },
      {
        label: "Calcul propriu",
        note: "intervalele din tabelul de toleranțe, calculate din anexa IV partea A și verificate prin test",
      },
    ],
    related: [
      { to: "/depozitare-furaje", label: "Depozitarea furajelor" },
      { to: "/furaj-combinat", label: "Furaj combinat la sac de 30 kg" },
      { to: "/furaje-man", label: "Furaje la sac" },
      { to: "/calculator-reteta-furaj", label: "Calculator rețetă furaj: pătratul lui Pearson" },
      {
        to: "/micotoxine-furaje-porumb-mucegait",
        label: "Porumb mucegăit: micotoxine și limitele legale",
      },
      { to: "/cum-alegi-hrana-caini", label: "Cum alegi hrana pentru câini" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
