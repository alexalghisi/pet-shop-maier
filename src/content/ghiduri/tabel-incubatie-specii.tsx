import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Incubația pe specii: zile, temperatură, umiditate",
  description:
    "Câte zile se clocesc ouăle de găină, prepeliță, rață, gâscă, curcă, bibilică, fazan și porumbel, la ce temperatură și umiditate și din ce zi nu se mai întorc.",
  label: "Incubația pe specii: tabel",
  blurb:
    "Zile de incubație, temperatură, umiditate și ziua opririi întoarcerii pentru nouă specii, din tabelul unei universități.",
  cluster: "incubatie",
  hub: true,
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/oua-brahma-incubat", "/crestere-pui-de-o-zi", "/hrana-prepelite"],
};

/**
 * One row of Table 3 in Mississippi State University Extension, Publication 1182
 * ("Hatching Quality Chicks"), read on 2026-12-19. Temperatures in °F as printed there:
 * dry bulb for a forced-air incubator, wet bulb for humidity.
 */
export type IncubationRow = {
  id: string;
  /** Incubation period in days: [shortest, longest]. */
  days: [number, number];
  dryF: number;
  /** Wet bulb until turning stops: [low, high]. */
  wetF: [number, number];
  /** "Do not turn eggs after" day. */
  stopTurning: number;
  /** Wet bulb during the last 3 days. */
  hatchWetF: number;
  /** Day from which the vents are opened wider. */
  ventDay: number;
};

/** The numbers of the source table. The calculator page carries the same days (tested). */
export const incubationRows = (): IncubationRow[] => [
  {
    id: "gaina",
    days: [21, 21],
    dryF: 100,
    wetF: [85, 87],
    stopTurning: 18,
    hatchWetF: 90,
    ventDay: 10,
  },
  {
    id: "prepelita",
    days: [17, 17],
    dryF: 100,
    wetF: [85, 86],
    stopTurning: 15,
    hatchWetF: 90,
    ventDay: 8,
  },
  {
    id: "rata",
    days: [28, 28],
    dryF: 100,
    wetF: [85, 86],
    stopTurning: 25,
    hatchWetF: 90,
    ventDay: 12,
  },
  {
    id: "rata-leseasca",
    days: [35, 37],
    dryF: 100,
    wetF: [85, 86],
    stopTurning: 31,
    hatchWetF: 90,
    ventDay: 15,
  },
  {
    id: "gasca",
    days: [28, 34],
    dryF: 99,
    wetF: [86, 88],
    stopTurning: 25,
    hatchWetF: 90,
    ventDay: 1,
  },
  {
    id: "curca",
    days: [28, 28],
    dryF: 99,
    wetF: [84, 86],
    stopTurning: 25,
    hatchWetF: 90,
    ventDay: 14,
  },
  {
    id: "bibilica",
    days: [28, 28],
    dryF: 100,
    wetF: [85, 87],
    stopTurning: 25,
    hatchWetF: 90,
    ventDay: 14,
  },
  {
    id: "fazan",
    days: [23, 28],
    dryF: 100,
    wetF: [86, 88],
    stopTurning: 21,
    hatchWetF: 92,
    ventDay: 12,
  },
  {
    id: "porumbel",
    days: [17, 17],
    dryF: 100,
    wetF: [85, 87],
    stopTurning: 15,
    hatchWetF: 90,
    ventDay: 8,
  },
];

export const fToC = (f: number) => ((f - 32) * 5) / 9;

/** Table 2 of the same publication: wet-bulb reading (°F) at each relative humidity. */
const RH_STEPS = [45, 50, 55, 60, 65, 70];
const WET_BULB_AT: Record<number, number[]> = {
  99: [80.5, 82.5, 84.5, 86.5, 88.0, 89.7],
  100: [81.3, 83.3, 85.3, 87.3, 89.0, 90.7],
};

/**
 * Relative humidity (%) for a wet-bulb reading at a dry-bulb temperature of 99 or 100 °F,
 * by straight-line interpolation between the neighbouring entries of the source table.
 * Returns undefined outside the table (below 45 % or above 70 %).
 */
export function relativeHumidity(dryF: number, wetF: number): number | undefined {
  const wet = WET_BULB_AT[dryF];
  if (!wet) return undefined;
  for (let i = 0; i < wet.length - 1; i++) {
    const lo = wet[i]!;
    const hi = wet[i + 1]!;
    if (wetF >= lo && wetF <= hi) return RH_STEPS[i]! + ((wetF - lo) / (hi - lo)) * 5;
  }
  return undefined;
}

const dec1 = (n: number) => n.toFixed(1).replace(".", ",");
const celsius = (f: number) => `${dec1(fToC(f))} °C`;
const percent = (dryF: number, wetF: number) => {
  const rh = relativeHumidity(dryF, wetF);
  return rh === undefined ? "peste 70 %" : `${Math.round(rh)} %`;
};
const percentRange = (dryF: number, [lo, hi]: [number, number]) => {
  const a = relativeHumidity(dryF, lo);
  const b = relativeHumidity(dryF, hi);
  return a === undefined || b === undefined
    ? "în afara tabelului"
    : `${Math.round(a)}–${Math.round(b)} %`;
};
const daysText = ([min, max]: [number, number]) => (min === max ? String(min) : `${min}–${max}`);

export default function page(): GuideBody {
  const names: Record<string, string> = {
    gaina: "Găină",
    prepelita: "Prepeliță japoneză",
    rata: "Rață",
    "rata-leseasca": "Rață leșească",
    gasca: "Gâscă",
    curca: "Curcă",
    bibilica: "Bibilică",
    fazan: "Fazan",
    porumbel: "Porumbel",
  };
  const rows = incubationRows();
  const hen = rows[0]!;

  return {
    intro:
      "Ouăle de găină eclozează în 21 de zile, cele de prepeliță japoneză și de porumbel în 17, cele de rață, curcă și bibilică în 28, cele de gâscă în 28–34, iar cele de rață leșească în 35–37. Tabelul de mai jos adaugă temperatura, umiditatea și ziua din care ouăle nu se mai întorc, toate luate din ghidul de incubație al Universității de Stat din Mississippi.",
    sections: [
      {
        h: "Tabelul pe specii",
        p: "Valorile sunt pentru un incubator cu ventilator. Sursa le dă în grade Fahrenheit, iar umiditatea ca temperatură a termometrului umed; aici sunt transformate în grade Celsius și în umiditate relativă, cu tabelul de conversie din aceeași publicație.",
        table: {
          caption: "Incubația artificială pe specii, incubator cu ventilator",
          head: [
            "Specie",
            "Zile de incubație",
            "Temperatură",
            "Umiditate până la oprirea întoarcerii",
            "Nu se mai întorc după",
            "Umiditate în ultimele 3 zile",
          ],
          rows: rows.map((r) => [
            names[r.id]!,
            daysText(r.days),
            celsius(r.dryF),
            `${percentRange(r.dryF, r.wetF)} (termometru umed ${dec1(fToC(r.wetF[0]))}–${celsius(r.wetF[1])})`,
            `ziua ${r.stopTurning}`,
            `${percent(r.dryF, r.hatchWetF)} (termometru umed ${celsius(r.hatchWetF)})`,
          ]),
          note: "Zilele, temperaturile și citirile termometrului umed: Mississippi State University Extension, Publicația 1182, tabelul 3. Gradele Celsius și procentele de umiditate sunt calculate din aceste valori; procentele vin din interpolarea tabelului 2 al aceleiași publicații, care se oprește la 70 %.",
        },
      },
      {
        h: "Cum se citește tabelul",
        p: `Temperatura din tabel se măsoară într-un incubator cu ventilator. Pentru un incubator fără ventilator, aceeași sursă cere cu 2–3 °F mai mult, adică aproximativ 1,1–1,7 °C în plus; pagina universității despre factorii de incubație precizează că temperatura se citește atunci la înălțimea părții de sus a ouălor: pentru găină, ${celsius(102)} în loc de ${celsius(hen.dryF)}.`,
        more: [
          `Umiditatea apare în sursă ca temperatură a termometrului umed. Transformată în umiditate relativă, înseamnă pentru găină ${percentRange(hen.dryF, hen.wetF)} până în ziua ${hen.stopTurning}. Textul publicației rotunjește aceeași recomandare la 58–60 % în primele 18 zile și la cel puțin 65 % în ultimele 3 zile, așa că procentele din tabel pot sta cu câteva unități sub cele din textul sursei.`,
          "Coloana „Nu se mai întorc după” arată ultima zi de întoarcere. După ea ouăle rămân nemișcate, pentru că embrionul își ia poziția de eclozare. La găină, rață, curcă și bibilică asta înseamnă ultimele trei zile; la prepeliță și la porumbel, ultimele două.",
          "Unde sursa dă un interval de zile (gâscă, rață leșească, fazan), durata depinde de rasă și de specia exactă, pe care tabelul nu le desparte. Pentru astfel de ouă, ziua eclozării nu se poate fixa dinainte mai precis decât intervalul din tabel.",
        ],
      },
      {
        h: "Ce diferă la rață și la gâscă",
        p: "La rața comună, temperatura și umiditatea sunt practic cele de la găină; se schimbă durata (28 de zile) și ziua opririi întoarcerii (25). Rața leșească are cea mai lungă incubație din tabel: 35–37 de zile, cu întoarcere până în ziua 31.",
        more: [
          "Gâsca se incubează, potrivit tabelului, cu jumătate de grad Celsius mai jos decât găina și cu umiditate ceva mai mare. Publicația notează că ouăle de gâscă eclozează mai bine dacă sunt stropite sau scufundate zilnic, timp de o jumătate de minut, în apă călduță, în a doua jumătate a incubației. Apa trebuie să fie caldă, nu rece: apa rece poate trage bacterii prin coajă.",
          "Aceeași publicație menționează că ouăle de rață ar ecloza mai bine în incubatoare fără ventilator decât în cele cu ventilator, fără să dea cifre.",
        ],
      },
      {
        h: "Aerisirea, pe specii",
        p: "Pe măsură ce embrionul crește, are nevoie de mai mult aer, așa că orificiile de aerisire se deschid treptat. Tabelul sursă dă și ziua din care se deschid mai mult.",
        table: {
          caption: "Ziua din care se deschide aerisirea",
          head: ["Specie", "Ziua"],
          rows: rows.map((r) => [names[r.id]!, String(r.ventDay)]),
          note: "Mississippi State University Extension, Publicația 1182, tabelul 3, rândul despre deschiderea ventilației. Tabelul are și un rând separat pentru deschiderea suplimentară, dacă e nevoie pentru controlul temperaturii, în jurul zilei opririi întoarcerii.",
        },
        more: [
          "Ghidul aceleiași universități pentru crescătorii de păsări de vânat avertizează că închiderea orificiilor în ultimele zile, ca să crească umiditatea, poate sufoca embrionii în coajă. Publicația 1182 ridică umiditatea altfel: prin mărirea suprafeței de apă, cu încă o tavă sau un burete ud.",
        ],
      },
      {
        h: "Unde sursele nu spun același lucru",
        p: "Manualul veterinar MSD dă pentru bibilică 27–28 de zile și pentru gâscă 28–33, față de 28, respectiv 28–34 în tabelul de mai sus. Pentru găină (21 de zile) și rață (28) cele două surse coincid.",
        more: [
          "Pentru umiditatea din ultimele zile, tabelul universității cere o creștere, dar un alt ghid al aceleiași universități, scris pentru crescătorii de păsări de vânat, spune că umiditatea poate rămâne neschimbată până la capăt dacă ouăle au fost păstrate bine și aerisirea este corectă, și că forțarea ei prin închiderea orificiilor scade eclozarea.",
          "Dacă incubatorul are instrucțiuni proprii, publicația recomandă să fie urmate acelea; valorile din tabel sunt pentru cazul în care lipsesc.",
        ],
      },
    ],
    faqs: [
      {
        q: "Câte zile se clocesc ouăle de rață?",
        a: "28 de zile la rața comună și 35–37 de zile la rața leșească, potrivit tabelului Universității de Stat din Mississippi. Întoarcerea se oprește după ziua 25, respectiv după ziua 31.",
      },
      {
        q: "Câte zile se clocesc ouăle de gâscă?",
        a: "Între 28 și 34 de zile, după rasă. Manualul veterinar MSD dă 28–33 de zile. Întoarcerea se oprește după ziua 25.",
      },
      {
        q: "Pot pune în același incubator ouă de specii diferite?",
        a: "Temperatura este aproape aceeași la toate speciile din tabel, iar universitatea citată spune că ouă de specii diferite pot sta în același incubator. Diferă însă durata și ziua opririi întoarcerii, deci ouăle trebuie pornite la date diferite ca să eclozeze împreună sau mutate într-un incubator separat pentru eclozare.",
      },
      {
        q: "Ce temperatură pun la un incubator fără ventilator?",
        a: `Cu 2–3 °F mai mult decât valoarea din tabel. Pentru găină, sursa indică 102 °F, adică ${celsius(102)}, măsurat la nivelul părții de sus a ouălor.`,
      },
      {
        q: "În câte zile ies puii de prepeliță?",
        a: "În 17 zile la prepelița japoneză (Coturnix), cu întoarcere până în ziua 15. Prepelița de Virginia, o altă specie, are 23–24 de zile în același tabel.",
      },
    ],
    sources: [
      {
        label:
          "Mississippi State University Extension, Publicația 1182, „Hatching Quality Chicks”: tabelul 2 (conversia termometrului umed), tabelul 3 (specii) și secțiunile despre temperatură, umiditate și întoarcere",
        href: "https://extension.msstate.edu/publications/hatching-quality-chicks",
      },
      {
        label:
          "Mississippi State University Extension, „Important incubation factors” (același tabel pe specii)",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/important-incubation-factors",
      },
      {
        label:
          "Mississippi State University Extension, „Hatchery Management Guide for Game Bird and Small Poultry Flock Owners”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/hatchery-management-guide-for-game-bird-and-small-poultry-flock-owners",
      },
      {
        label: "Mississippi State University Extension, „Pipped eggs that do not hatch”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/pipped-eggs-do-not-hatch",
      },
      {
        label: "Mississippi State University Extension, „Incubation temperature requirements”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/incubation-temperature-requirements",
      },
      {
        label:
          "MSD Veterinary Manual, „Laying and Reproduction in Backyard Poultry”, secțiunea despre incubație",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/laying-and-reproduction-in-backyard-poultry",
      },
      {
        label: "Calcul propriu",
        note: "transformarea din °F în °C și interpolarea umidității relative din tabelul 2 al publicației, verificate prin test",
      },
    ],
    related: [
      { to: "/calculator-incubatie", label: "Calculator de incubație" },
      { to: "/incubatie-oua-gaina", label: "Incubația ouălor de găină, zi cu zi" },
      {
        to: "/umiditate-incubator-pierdere-greutate",
        label: "Umiditatea: metoda cântăririi ouălor",
      },
      { to: "/de-ce-nu-eclozeaza-ouale", label: "De ce nu eclozează ouăle" },
      { to: "/crestere-pui-de-o-zi", label: "Creșterea puilor de o zi" },
      { to: "/oua-brahma-incubat", label: "Ouă Brahma de incubat" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
