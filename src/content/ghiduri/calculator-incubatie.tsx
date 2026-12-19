import { useEffect, useState } from "react";
import type { GuideBody, GuideMeta } from "@/lib/guides";

export const meta: GuideMeta = {
  title: "Calculator incubație: ziua de miraj și de eclozare",
  description:
    "Alegi specia și data la care ai pornit incubatorul și afli datele de miraj, ultima zi de întoarcere a ouălor și ziua sau intervalul în care ies puii.",
  label: "Calculator de incubație",
  blurb:
    "Specie și data pornirii: primești datele de miraj, ultima zi de întoarcere și ziua eclozării.",
  cluster: "incubatie",
  published: "2026-12-18",
  verified: "2026-12-19",
  linkedFrom: ["/oua-brahma-incubat", "/crestere-pui-de-o-zi"],
};

/** Days of incubation and last day of turning per species. */
export type SpeciesDays = { id: string; days: [number, number]; stopTurning: number };

/**
 * The same numbers as the species table of /tabel-incubatie-specii (Mississippi State
 * University Extension, Publication 1182, Table 3). A test compares the two lists.
 */
export const speciesDays = (): SpeciesDays[] => [
  { id: "gaina", days: [21, 21], stopTurning: 18 },
  { id: "prepelita", days: [17, 17], stopTurning: 15 },
  { id: "rata", days: [28, 28], stopTurning: 25 },
  { id: "rata-leseasca", days: [35, 37], stopTurning: 31 },
  { id: "gasca", days: [28, 34], stopTurning: 25 },
  { id: "curca", days: [28, 28], stopTurning: 25 },
  { id: "bibilica", days: [28, 28], stopTurning: 25 },
  { id: "fazan", days: [23, 28], stopTurning: 21 },
  { id: "porumbel", days: [17, 17], stopTurning: 15 },
];

/** First candling, in days after setting: 4–7 for hen eggs (MSU), 7–10 as the general mark (MSD). */
const FIRST_CANDLING_HEN: [number, number] = [4, 7];
const FIRST_CANDLING_GENERAL: [number, number] = [7, 10];
/** Second candling of hen eggs (MSU): after 14–16 days. */
const SECOND_CANDLING_HEN: [number, number] = [14, 16];

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** True for a real calendar date written YYYY-MM-DD. */
export function isIsoDate(iso: string): boolean {
  const m = ISO_DATE.exec(iso);
  if (!m) return false;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return d.toISOString().slice(0, 10) === iso;
}

/** Calendar date `n` days after `iso` (YYYY-MM-DD), computed in UTC so no time zone moves it. */
export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y!, m! - 1, d! + n)).toISOString().slice(0, 10);
}

/** 0 = Sunday … 6 = Saturday. */
export const weekday = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay();

export type Schedule = {
  firstCandling: [string, string];
  /** Only for hen eggs: the source gives a second test for them alone. */
  secondCandling?: [string, string] | undefined;
  /** Last date on which the eggs are still turned. */
  lastTurning: string;
  /** First and last expected hatching date (equal when the source gives one number). */
  hatch: [string, string];
};

/** Dates of one incubation: the day the eggs are set counts as day 0. */
export function schedule(speciesId: string, start: string): Schedule | undefined {
  const s = speciesDays().find((x) => x.id === speciesId);
  if (!s || !isIsoDate(start)) return undefined;
  const hen = s.id === "gaina";
  const first = hen ? FIRST_CANDLING_HEN : FIRST_CANDLING_GENERAL;
  const span = ([a, b]: [number, number]): [string, string] => [
    addDays(start, a),
    addDays(start, b),
  ];
  return {
    firstCandling: span(first),
    secondCandling: hen ? span(SECOND_CANDLING_HEN) : undefined,
    lastTurning: addDays(start, s.stopTurning),
    hatch: span(s.days),
  };
}

const WEEKDAYS = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];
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

/** "2027-03-22" → "luni, 22 martie 2027". */
export function formatDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${WEEKDAYS[weekday(iso)]}, ${d} ${MONTHS[m! - 1]} ${y}`;
}
const formatSpan = ([a, b]: [string, string]) =>
  a === b ? formatDay(a) : `${formatDay(a)} – ${formatDay(b)}`;

const speciesNames = (): Record<string, string> => ({
  gaina: "Găină",
  prepelita: "Prepeliță japoneză",
  rata: "Rață",
  "rata-leseasca": "Rață leșească",
  gasca: "Gâscă",
  curca: "Curcă",
  bibilica: "Bibilică",
  fazan: "Fazan",
  porumbel: "Porumbel",
});
const daysText = ([min, max]: [number, number]) => (min === max ? String(min) : `${min}–${max}`);

export function Tool() {
  const [species, setSpecies] = useState("gaina");
  const [start, setStart] = useState("");
  // Filled in after mount, so the server and the browser render the same first markup.
  useEffect(() => {
    const now = new Date();
    const iso = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
      .toISOString()
      .slice(0, 10);
    setStart((current) => current || iso);
  }, []);

  const names = speciesNames();
  const plan = schedule(species, start);
  const row = speciesDays().find((s) => s.id === species)!;

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-semibold" htmlFor="incubatie-specie">
            Specia
          </label>
          <select
            id="incubatie-specie"
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            className="mt-2 w-full rounded-md border border-border bg-card px-3 py-2"
          >
            {speciesDays().map((s) => (
              <option key={s.id} value={s.id}>
                {names[s.id]} ({daysText(s.days)} zile)
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold" htmlFor="incubatie-data">
            Data la care ai pus ouăle
          </label>
          <input
            id="incubatie-data"
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="mt-2 w-full rounded-md border border-border bg-card px-3 py-2"
          />
        </div>
      </div>

      {plan ? (
        <dl className="mt-6 space-y-3" aria-live="polite">
          <div>
            <dt className="text-sm text-muted-foreground">
              {plan.secondCandling ? "Primul miraj (după 4–7 zile)" : "Miraj (după 7–10 zile)"}
            </dt>
            <dd className="font-semibold">{formatSpan(plan.firstCandling)}</dd>
          </div>
          {plan.secondCandling ? (
            <div>
              <dt className="text-sm text-muted-foreground">Al doilea miraj (după 14–16 zile)</dt>
              <dd className="font-semibold">{formatSpan(plan.secondCandling)}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-sm text-muted-foreground">
              Ultima zi de întoarcere (ziua {row.stopTurning})
            </dt>
            <dd className="font-semibold">{formatDay(plan.lastTurning)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">
              Eclozare (după {daysText(row.days)} zile)
            </dt>
            <dd className="text-lg font-semibold text-primary">{formatSpan(plan.hatch)}</dd>
          </div>
        </dl>
      ) : (
        <p className="mt-6 text-muted-foreground">Alege data la care ai pus ouăle în incubator.</p>
      )}
    </div>
  );
}

export default function page(): GuideBody {
  const names = speciesNames();
  const exampleStart = "2027-03-01";
  const hen = schedule("gaina", exampleStart)!;
  const goose = schedule("gasca", exampleStart)!;
  const quail = schedule("prepelita", exampleStart)!;

  return {
    intro:
      "Calculatorul adună la data pornirii zilele de incubație ale speciei și îți arată când faci mirajul, care este ultima zi în care mai întorci ouăle și când ies puii. Duratele sunt cele din tabelul pe specii al site-ului, luate din ghidul de incubație al Universității de Stat din Mississippi.",
    sections: [
      {
        h: "Cum se numără zilele",
        p: "Ziua în care pui ouăle în incubator este ziua 0. Prima zi de incubație se încheie după 24 de ore, adică a doua zi la aceeași oră. „După 21 de zile” înseamnă deci data pornirii plus 21 de zile calendaristice.",
        more: [
          "Ora contează: ouăle puse seara împlinesc fiecare zi tot seara. Dacă ai pornit incubatorul la ora 20, ultima întoarcere se face în seara zilei afișate, iar ultima zi de incubație se împlinește tot la ora 20 a datei de eclozare.",
          "La speciile cu 21 sau 28 de zile, eclozarea cade în aceeași zi a săptămânii în care ai pornit, pentru că 21 și 28 se împart exact la 7. Ouăle de găină puse lunea eclozează lunea, peste trei săptămâni.",
        ],
      },
      {
        h: "Exemplu lucrat: ouă de găină puse pe 1 martie 2027",
        p: `Data pornirii este ${formatDay(exampleStart)}. Sursa recomandă primul miraj după 4–7 zile, deci între ${formatDay(hen.firstCandling[0])} și ${formatDay(hen.firstCandling[1])}; ouăle cu coajă albă se văd mai ușor și pot fi verificate mai devreme decât cele cu coajă închisă la culoare.`,
        more: [
          `Pentru ouăle la care nu ești sigur că embrionul trăiește, al doilea miraj se face după 14–16 zile: ${formatSpan(hen.secondCandling!)}.`,
          `Ouăle de găină nu se mai întorc după ziua 18, așa că ultima întoarcere este ${formatDay(hen.lastTurning)}. Din acel moment incubatorul rămâne închis.`,
          `Eclozarea este așteptată după 21 de zile: ${formatDay(hen.hatch[0])}.`,
          `Cu aceeași dată de pornire, ouăle de prepeliță japoneză ar ecloza ${formatDay(quail.hatch[0])}, iar cele de gâscă între ${formatDay(goose.hatch[0])} și ${formatDay(goose.hatch[1])}.`,
        ],
      },
      {
        h: "Duratele folosite de calculator",
        p: "Calculatorul nu are alte date decât cele din tabelul de mai jos. Unde sursa dă un interval de zile, rezultatul este un interval de date.",
        table: {
          caption: "Zilele adunate la data pornirii",
          head: [
            "Specie",
            "Zile de incubație",
            "Ultima zi de întoarcere",
            "Miraj, zile de la pornire",
          ],
          rows: speciesDays().map((s) => [
            names[s.id]!,
            daysText(s.days),
            `ziua ${s.stopTurning}`,
            s.id === "gaina"
              ? `${daysText(FIRST_CANDLING_HEN)} și ${daysText(SECOND_CANDLING_HEN)}`
              : daysText(FIRST_CANDLING_GENERAL),
          ]),
          note: "Zile de incubație și oprirea întoarcerii: Mississippi State University Extension, Publicația 1182, tabelul 3. Miraj la găină: aceeași publicație, secțiunea despre testarea fertilității. Miraj la celelalte specii: reperul general de 7–10 zile din MSD Veterinary Manual.",
        },
      },
      {
        h: "De ce diferă mirajul la găină de celelalte specii",
        p: "Publicația universității dă zile de miraj doar pentru ouăle de găină: un prim test după 4–7 zile și, pentru ouăle la care ai dubii, al doilea după 14–16 zile. Pentru celelalte specii nu dă zile separate.",
        more: [
          "Manualul veterinar MSD recomandă, pentru păsările de curte în general, cel puțin un miraj în timpul incubației, de obicei la 7–10 zile, după primul vârf de mortalitate embrionară; excepție fac ouăle cu coajă închisă la culoare. Calculatorul folosește acest reper la speciile pentru care nu există o valoare proprie în sursele citite.",
        ],
      },
      {
        h: "Cât de exactă este data eclozării",
        p: "Data afișată presupune că temperatura a fost cea corectă de la început până la sfârșit. Universitatea citată arată că un incubator prea cald dă eclozări timpurii, iar unul constant prea rece, eclozări întârziate, și că în ambele cazuri ies mai puțini pui.",
        more: [
          "Tot ea notează că puii de găină ar trebui să fie ieșiți din coajă până la sfârșitul zilei 21 și că cei eclozați după ziua 22 sunt de obicei slabi. Pagina universității despre duratele de incubație adaugă că zilele variază și după felul în care ouăle au fost adunate și păstrate înainte de incubație.",
          "Dacă puii apar cu o zi mai devreme sau mai târziu decât data calculată, primul lucru de verificat este termometrul, nu calendarul.",
        ],
      },
    ],
    faqs: [
      {
        q: "În câte zile ies puii de găină din incubator?",
        a: "După 21 de zile de la pornire. Ouăle puse într-o zi de luni eclozează în a treia zi de luni care urmează; ziua 21 se împlinește la ora la care au fost puse.",
      },
      {
        q: "Ziua în care pun ouăle este ziua 1?",
        a: "Nu. Calculatorul o tratează ca ziua 0: prima zi de incubație se încheie după 24 de ore. Astfel, „ziua 18” înseamnă data pornirii plus 18 zile.",
      },
      {
        q: "Când nu mai întorc ouăle?",
        a: "La găină, după ziua 18; la rață, curcă, bibilică și gâscă, după ziua 25; la prepelița japoneză și la porumbel, după ziua 15; la fazan, după ziua 21; la rața leșească, după ziua 31.",
      },
      {
        q: "De ce primesc un interval la gâscă, fazan și rață leșească?",
        a: "Pentru că sursa dă un interval de zile: 28–34 la gâscă, 23–28 la fazan și 35–37 la rața leșească. Durata depinde de rasă, pe care tabelul sursă nu o desparte.",
      },
    ],
    sources: [
      {
        label:
          "Mississippi State University Extension, Publicația 1182, „Hatching Quality Chicks”: tabelul 3 și secțiunile despre întoarcere și testarea fertilității",
        href: "https://extension.msstate.edu/publications/hatching-quality-chicks",
      },
      {
        label: "Mississippi State University Extension, „Important incubation factors”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/important-incubation-factors",
      },
      {
        label: "Mississippi State University Extension, „Incubation duration periods”",
        href: "https://extension.msstate.edu/agriculture/livestock/poultry/incubation-duration-periods",
      },
      {
        label:
          "MSD Veterinary Manual, „Laying and Reproduction in Backyard Poultry”, secțiunea despre incubație",
        href: "https://www.msdvetmanual.com/exotic-and-laboratory-animals/backyard-poultry/laying-and-reproduction-in-backyard-poultry",
      },
      {
        label: "Calcul propriu al datelor",
        note: "adunare de zile calendaristice, verificată prin test (treceri de lună, an bisect, zi a săptămânii)",
      },
    ],
    related: [
      { to: "/tabel-incubatie-specii", label: "Incubația pe specii: tabel" },
      { to: "/incubatie-oua-gaina", label: "Incubația ouălor de găină, zi cu zi" },
      {
        to: "/umiditate-incubator-pierdere-greutate",
        label: "Umiditatea: metoda cântăririi ouălor",
      },
      { to: "/de-ce-nu-eclozeaza-ouale", label: "De ce nu eclozează ouăle" },
      { to: "/crestere-pui-de-o-zi", label: "Creșterea puilor de o zi" },
      { to: "/calculator-furaje", label: "Calculator de furaje" },
      { to: "/ghiduri", label: "Toate ghidurile" },
    ],
  };
}
