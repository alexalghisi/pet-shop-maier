import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Lumina în coteț iarna: câte ore adaugi, lună de lună",
  description:
    "Durata zilei la Gilău calculată pe luni și câte ore de lumină lipsesc până la 14 sau 16. Cum împarți orele pe temporizator și cât curent consumă becul.",
  label: "Lumina în coteț iarna",
  blurb: "Durata zilei pe luni la 46,76° N, orele de adăugat până la 14 și consumul becului.",
  cluster: "gaini",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/furajare-iarna", "/hranire-gaini-ouatoare"],
};

/** Latitude of the shop in Gilău (src/lib/seo.ts, BUSINESS.lat), rounded to two decimals. */
export const LATITUDE = 46.76;
/** Apparent sunrise/sunset: the sun's centre 0.833° below the horizon (refraction + half disc). */
const HORIZON_DEG = -0.833;
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const MONTHS = [
  "ianuarie",
  "februarie",
  "martie",
  "aprilie",
  "mai",
  "iunie",
  "iulie",
  "august",
  "septembrie",
  "octombrie",
  "noiembrie",
  "decembrie",
];
/** Hours of light in production: LOHMANN table 13 (14 h); upper end of the MSD range (16 h). */
export const TARGET_LOW = 14;
export const TARGET_HIGH = 16;

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Solar declination in radians for day `n` of a 365-day year (Spencer's Fourier series, 1971). */
export function declination(n: number): number {
  const g = (2 * Math.PI * (n - 1)) / 365;
  return (
    0.006918 -
    0.399912 * Math.cos(g) +
    0.070257 * Math.sin(g) -
    0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) +
    0.00148 * Math.sin(3 * g)
  );
}

/** Hours between sunrise and sunset on day `n` (1–365) at latitude `lat` (degrees north). */
export function dayLength(n: number, lat = LATITUDE): number {
  const d = declination(n);
  const cosH =
    (Math.sin(rad(HORIZON_DEG)) - Math.sin(rad(lat)) * Math.sin(d)) /
    (Math.cos(rad(lat)) * Math.cos(d));
  const h = Math.acos(Math.max(-1, Math.min(1, cosH)));
  return (2 * h * 180) / Math.PI / 15;
}

/** Mean day length of each calendar month, January first. */
export function monthlyDayLength(lat = LATITUDE): number[] {
  let n = 0;
  return DAYS_IN_MONTH.map((days) => {
    let sum = 0;
    for (let i = 0; i < days; i++) sum += dayLength(++n, lat);
    return sum / days;
  });
}

/** Hours of lamp light needed to bring a natural day of `daylight` hours up to `target`. */
export const hoursToAdd = (daylight: number, target: number) => Math.max(0, target - daylight);

/** First and last day of the year on which the natural day is at least `target` hours. */
export function daysAtLeast(
  target: number,
  lat = LATITUDE,
): { first: number; last: number } | null {
  const days: number[] = [];
  for (let n = 1; n <= 365; n++) if (dayLength(n, lat) >= target) days.push(n);
  return days.length ? { first: days[0]!, last: days[days.length - 1]! } : null;
}

/** "24 aprilie" for day 114 of a 365-day year. */
export function dateOfDay(n: number): string {
  let m = 0;
  let rest = n;
  while (rest > DAYS_IN_MONTH[m]!) rest -= DAYS_IN_MONTH[m++]!;
  return `${rest} ${MONTHS[m]}`;
}

/** Energy in kWh used by a lamp of `watts` burning `hoursPerDay` for `days`. */
export const lampKwh = (watts: number, hoursPerDay: number, days: number) =>
  (watts * hoursPerDay * days) / 1000;

/** kWh for one lamp kept on for the missing hours up to `target`, every day of the year. */
export function yearKwh(watts: number, target: number, lat = LATITUDE): number {
  return monthlyDayLength(lat).reduce(
    (sum, h, m) => sum + lampKwh(watts, hoursToAdd(h, target), DAYS_IN_MONTH[m]!),
    0,
  );
}

const LED_W = 9;
const INCANDESCENT_W = 60;

const f1 = (n: number) => n.toFixed(1).replace(".", ",");
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function page(): GuideBody {
  const months = monthlyDayLength();
  const dec = months[11]!;
  const jun = months[5]!;
  const shortest = Math.min(...Array.from({ length: 365 }, (_, i) => dayLength(i + 1)));
  const longest = Math.max(...Array.from({ length: 365 }, (_, i) => dayLength(i + 1)));
  const span = daysAtLeast(TARGET_LOW);
  const lightMonths = months
    .map((h, m) => ({ h, m, add: hoursToAdd(h, TARGET_LOW) }))
    .filter((x) => x.add > 0);

  return {
    intro: `La Gilău, ziua medie din decembrie are ${f1(dec)} ore, iar ghidurile de creștere a ouătoarelor lucrează cu 14 ore de lumină pe zi în perioada de ouat. Diferența de ${f1(hoursToAdd(dec, TARGET_LOW))} ore se acoperă cu un bec pus pe temporizator. Tabelul de mai jos arată câte ore lipsesc în fiecare lună și cât curent înseamnă asta.`,
    sections: [
      {
        h: "Cât durează ziua la Gilău, lună de lună",
        p: `Durata zilei depinde doar de latitudine și de dată. La 46,76° N, ziua cea mai scurtă a anului are ${f1(shortest)} ore, iar cea mai lungă ${f1(longest)} ore. Tabelul dă media fiecărei luni și diferența până la 14 și până la 16 ore.`,
        table: {
          caption: "Durata medie a zilei la Gilău (46,76° N) și orele de adăugat",
          head: ["Luna", "Zi naturală", "Până la 14 h", "Până la 16 h"],
          rows: months.map((h, m) => [
            cap(MONTHS[m]!),
            `${f1(h)} h`,
            `${f1(hoursToAdd(h, TARGET_LOW))} h`,
            `${f1(hoursToAdd(h, TARGET_HIGH))} h`,
          ]),
          note: "Calculat din declinația solară, de la răsărit la apus (centrul soarelui la 0,833° sub orizont), ca medie a zilelor din lună. Verificat cu algoritmul NOAA: diferențe sub 0,1 h.",
        },
        more: [
          span
            ? `Ziua naturală are cel puțin 14 ore aproximativ între ${dateOfDay(span.first)} și ${dateOfDay(span.last)}. În restul anului, un coteț fără bec rămâne sub prag. Calculul este astronomic: nu ține cont de nori, de dealurile din jur sau de mărimea ferestrelor cotețului.`
            : "La această latitudine ziua naturală nu ajunge la 14 ore.",
        ],
      },
      {
        h: "De unde vin cele 14 ore",
        p: "Programul de lumină din ghidul LOHMANN BROWN-CLASSIC (tabelul 13, adăposturi fără ferestre) urcă treptat de la 10 ore la 17 săptămâni până la 14 ore la 21 de săptămâni și rămâne la 14 ore până la sfârșitul perioadei de ouat. MSD Veterinary Manual dă pentru vârful de ouat un interval de 14–16 ore, iar pagina lui despre păsările din gospodărie vorbește de 13–16 ore.",
        more: [
          "Același manual explică ce se întâmplă fără bec: găinile ținute doar la lumină naturală se opresc din ouat când ziua scade și intră în năpârlire, de obicei pentru 3–4 luni. Lumina artificială le face să ouă și iarna.",
          "Un lucru de știut înainte de a monta becul: după MSD, lumina suplimentară crește numărul de ouă din lunile de iarnă, nu numărul total de ouă pe care îl face găina. Ouăle se mută în sezonul rece, nu se înmulțesc.",
        ],
      },
      {
        h: "Regula de bază: ziua găinii nu se scurtează",
        p: `Ghidul Lohmann pune două principii înaintea oricărui program: orele de lumină nu se cresc în perioada de creștere a puicuțelor până la stimularea planificată și nu se scad în perioada de ouat. MSD spune același lucru din partea cealaltă: producția poate scădea dacă durata sau intensitatea luminii se reduce în timpul ouatului. Într-o curte, ziua naturală scade singură de la ${f1(jun)} ore în iunie la ${f1(dec)} ore în decembrie, adică exact ce spun sursele să eviți.`,
        list: [
          `Pornește becul când ziua coboară sub 14 ore${span ? `, adică după ${dateOfDay(span.last)}` : ""}, nu în decembrie, când găinile s-au oprit deja.`,
          "Odată pornit, nu îl opri la mijlocul iernii: o zi scurtată brusc este un semnal de oprire a ouatului.",
          "Pentru adăposturile cu ferestre, exemplul Lohmann dat pentru Europa Centrală păstrează până la sfârșitul producției ziua lungă de vară, de aproximativ 17 ore. Varianta mai modestă din tabel este coloana „până la 16 h”, capătul de sus al intervalului dat de MSD.",
          "Puicuțele care nu au ajuns la vârsta de ouat nu primesc lumină în plus. MSD notează că puii eclozați toamna pot fi împinși de lumina crescută să ouă înainte de a fi dezvoltați, cu risc de prolaps.",
        ],
      },
      {
        h: "Cum împarți orele între dimineață și seară",
        p: "Exemplul Lohmann pentru adăposturi cu ferestre, dat pentru Europa Centrală, folosește o fereastră fixă: lumina se aprinde la 4:00 și se stinge la 21:00, iar un senzor oprește becul cât timp lumina de afară trece de 50–60 lux. Ghidul cere ca lumina artificială să nu pornească înainte de ora 4:00 (ora Europei Centrale, adică 5:00 în România).",
        more: [
          "Pentru 14 ore, aceeași logică dă o fereastră de tipul 5:00–19:00: becul arde de la 5:00 până se luminează și din nou de la apus până la 19:00. Pe 21 decembrie soarele răsare la Gilău în jurul orei 8:10 și apune pe la 16:40, deci becul merge cam trei ore dimineața și ceva peste două seara. Un temporizator cu două intervale face asta fără senzor; intervalele se mută o dată pe lună, după tabel.",
          "Nu lăsa becul aprins toată noaptea. Directiva 1999/74/CE, care obligă doar fermele de la 350 de găini în sus, cere în anexă un ritm de 24 de ore cu un întuneric neîntrerupt de aproximativ o treime din zi și o perioadă de crepuscul, cu lumină slabă, ca găinile să se liniștească fără tulburări sau răniri. MSD adaugă că lumina continuă stresează păsările, crește riscul de ciugulire între ele și le ia semnalul zilei care se lungește.",
          "De aici vine grija pentru seară: un bec care se stinge dintr-odată nu lasă acest timp de lumină slabă. Îl poate da un variator sau un al doilea bec, slab, care rămâne aprins puțin după cel principal.",
        ],
      },
      {
        h: "Cât de puternic trebuie să fie becul",
        p: "MSD cere cel puțin 10 lux la nivelul hrănitorii și dă o echivalență practică: un bec incandescent de 60 W la aproximativ 9 metri pătrați, atârnat la 2,1 m deasupra păsărilor. Tabelul Lohmann merge pe 10–15 lux în perioada de ouat.",
        more: [
          "Ghidul Lohmann pentru sisteme alternative descrie becurile incandescente ca ineficiente, pentru că dau mai multă căldură decât lumină, și LED-urile ca sursă eficientă și cu viață lungă, cu observația că nu toate modelele din comerț sunt potrivite pentru păsări. Mai important decât tipul becului este ca lumina să fie egală la nivelul păsărilor: colțurile întunecate atrag ouatul pe jos.",
        ],
      },
      {
        h: "Cât curent consumă lumina din coteț",
        p: `Consumul este puterea becului înmulțită cu orele de funcționare: un LED de ${LED_W} W aprins ${f1(hoursToAdd(dec, TARGET_LOW))} ore pe zi în decembrie consumă ${f1(lampKwh(LED_W, hoursToAdd(dec, TARGET_LOW), 31))} kWh în toată luna. Tabelul face calculul pentru lunile în care ziua e sub 14 ore, alături de becul incandescent de ${INCANDESCENT_W} W luat ca reper de MSD.`,
        table: {
          caption: "Consum lunar pentru completarea zilei la 14 ore, un singur bec",
          head: ["Luna", "Ore de bec pe zi", `LED ${LED_W} W`, `Incandescent ${INCANDESCENT_W} W`],
          rows: [
            ...lightMonths.map(({ m, add }) => [
              cap(MONTHS[m]!),
              `${f1(add)} h`,
              `${f1(lampKwh(LED_W, add, DAYS_IN_MONTH[m]!))} kWh`,
              `${f1(lampKwh(INCANDESCENT_W, add, DAYS_IN_MONTH[m]!))} kWh`,
            ]),
            [
              "Tot sezonul",
              "—",
              `${f1(yearKwh(LED_W, TARGET_LOW))} kWh`,
              `${f1(yearKwh(INCANDESCENT_W, TARGET_LOW))} kWh`,
            ],
          ],
          note: "kWh = W × ore pe zi × zilele lunii / 1000, cu orele din primul tabel. Pentru cost, înmulțește cu prețul pe kWh din factura ta.",
        },
        more: [
          `Pe tot sezonul, un LED de ${LED_W} W înseamnă ${f1(yearKwh(LED_W, TARGET_LOW))} kWh, față de ${f1(yearKwh(INCANDESCENT_W, TARGET_LOW))} kWh la becul incandescent. Varianta cu 16 ore tot anul ar cere ${f1(yearKwh(LED_W, TARGET_HIGH))} kWh pentru același LED.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Câte ore de lumină le trebuie găinilor ca să ouă iarna?",
        a: `Programul Lohmann ține 14 ore pe zi în perioada de ouat, iar MSD Veterinary Manual dă 14–16 ore. La Gilău, în decembrie, asta înseamnă ${f1(hoursToAdd(dec, TARGET_LOW))} ore de bec pe zi pentru pragul de 14 ore.`,
      },
      {
        q: "Pot lăsa becul aprins toată noaptea?",
        a: "Nu. MSD arată că lumina continuă stresează păsările și crește riscul de ciugulire, iar anexa Directivei 1999/74/CE ia ca reper un întuneric neîntrerupt de aproximativ o treime din zi, adică în jur de 8 ore.",
      },
      {
        q: "De când pornesc lumina?",
        a: span
          ? `Din momentul în care ziua naturală scade sub 14 ore: la Gilău, după ${dateOfDay(span.last)}. În septembrie lipsesc deja ${f1(hoursToAdd(months[8]!, TARGET_LOW))} ore pe zi.`
          : "Tot anul: ziua naturală nu ajunge la 14 ore.",
      },
      {
        q: "Face găina mai multe ouă pe an dacă are lumină iarna?",
        a: "După MSD Veterinary Manual, nu: lumina artificială crește numărul de ouă din perioada de iarnă, dar nu și numărul total de ouă.",
      },
      {
        q: "Dimineața sau seara se adaugă lumina?",
        a: "Exemplul Lohmann le folosește pe amândouă, într-o fereastră fixă, cu limita ca becul să nu pornească înainte de 4:00, ora Europei Centrale (5:00 în România). Seara, stingerea trebuie să lase un timp de lumină slabă, pe care Directiva 1999/74/CE îl numește perioadă de crepuscul, ca găinile să se liniștească fără tulburări sau răniri.",
      },
    ],
    sources: [
      {
        label:
          "LOHMANN BROWN-CLASSIC Layers, Management Guide (cage housing), cap. Lighting, p. 26–30, tabelul 13",
        href: "https://lohmann-breeders.com/files/downloads/MG/Cage/LB_MG_Cage_LB-Classic_EN.pdf",
        note: "programul de 14 ore, principiile, exemplul 4:00–21:00 pentru adăposturi cu ferestre",
      },
      {
        label: "LOHMANN Management Guide, Alternative Systems, cap. Lighting, p. 34–36",
        href: "https://lohmann-breeders.com/files/downloads/MG/Alternative%20breeds/LB_MG_Alternative%20Haltung_Printversion_EN_06.21_V02-24_high.pdf",
        note: "tipuri de becuri, lumină uniformă, colțuri întunecate",
      },
      {
        label: "MSD Veterinary Manual, Management of Laying Chickens",
        href: "https://www.msdvetmanual.com/poultry/nutrition-and-management-poultry/management-of-laying-chickens",
        note: "14–16 ore la vârful de ouat, minimum 10 lux la hrănitoare",
      },
      {
        label: "MSD Veterinary Manual, Laying and Reproduction in Backyard Poultry",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/laying-and-reproduction-in-backyard-poultry",
        note: "năpârlirea la lumină naturală, 13–16 ore, lumina continuă",
      },
      {
        label: "MSD Veterinary Manual, Common Management-Related Problems in Backyard Poultry",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/common-management-related-problems-in-backyard-poultry",
        note: "lumina și intrarea prea timpurie în ouat",
      },
      {
        label: "Directiva 1999/74/CE, art. 1 alin. (2) și anexa, pct. 3",
        href: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:01999L0074-20191214",
        note: "versiunea consolidată din 14.12.2019, citită din depozitul Oficiului pentru Publicații al UE",
      },
      {
        label: "Calcul propriu: durata zilei la 46,76° N și consumul becului",
        note: "latitudinea magazinului din datele site-ului; formulele sunt verificate prin test și comparate cu algoritmul NOAA (biblioteca astral), inclusiv orele de răsărit și apus din 21 decembrie",
      },
    ],
    related: [
      { to: "/de-ce-nu-oua-gainile", label: "De ce nu ouă găinile" },
      { to: "/furajare-iarna", label: "Furajarea animalelor iarna" },
      { to: "/hranire-gaini-ouatoare", label: "Hrănirea găinilor ouătoare" },
      { to: "/cat-costa-un-ou-de-casa", label: "Cât costă un ou de casă" },
      { to: "/furaje-gaini", label: "Furaje pentru găini" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
